import {waterCode,waterUniforms} from './water-surface.js?v=21323'
import {elbrusBounds} from './elbrus-places.js?v=4'
import {cliffProjection} from './crags.js?v=16'
import {reliefNoise} from './relief-noise.js?v=206'
import * as T from './three.module.min.js'

// Estimate local concavity and sky exposure from the actual survey edges.
// A planar slope has zero curvature even if its elevation changes rapidly.
// Keep a two-byte attribute per vertex, shared by all render tiles.
export function landform(geometry){
 const {position,normal}=geometry.attributes
 const p=position.array,n=normal.array,indices=geometry.index.array
 const count=position.count
 const curvature=new Float32Array(count),shelter=new Float32Array(count)
 const degree=new Uint16Array(count)
 for(let i=0;i<indices.length;i+=3){
  for(let k=0;k<3;k++){
   const a=indices[i+k],b=indices[i+(k+1)%3],u=3*a,v=3*b
   const x=p[v]-p[u],y=p[v+1]-p[u+1],z=p[v+2]-p[u+2]
   const length=Math.sqrt(x*x+y*y+z*z)
   if(!length)continue
   const rise=y/length
   // Each interior edge is visited in both directions by adjacent faces.
   curvature[a]+=(x*n[u]+y*n[u+1]+z*n[u+2])/length
   shelter[a]+=Math.max(0,rise)
   degree[a]++
  }
 }
 const values=new Uint8Array(count*2)
 for(let i=0;i<count;i++){
  const weight=1/Math.max(1,degree[i])
  values[2*i]=Math.round(127.5+127.5*Math.max(-1,Math.min(1,curvature[i]*weight*4)))
  values[2*i+1]=Math.round(255*Math.min(1,shelter[i]*weight*2))
 }
 geometry.setAttribute('landform',new T.BufferAttribute(values,2,true))
}

// Ground detail in metres. Gently warp the material boundaries, but
// keep colour and normals aligned so the shadows follow the same blades.
const groundCover=`
 uniform sampler2D grassDetail,grassNormal,forestFloor;
 uniform float groundReady;
 vec3 groundCover(vec3 colour,vec3 p,vec3 up,float distanceToEye,float moisture,float weight){
  float visible=(1.-smoothstep(36.,155.,distanceToEye))*weight;
  if(groundReady<1.||visible<.005)return colour;
  vec2 field=p.xz+vec2(.24,-.16)*p.y;
  float patchiness=texture2D(landGrain,field/74.).r-.5;
  float moss=texture2D(landGrain,(field+4.*patchiness)/19.).r-.5;
  vec2 uv=p.xz/2.+vec2(.18,-.09)*moss;
  vec2 earthUV=mat2(.78,.63,-.63,.78)*field/3.15;
  vec3 blades=texture2D(grassDetail,uv).rgb;
  vec3 soil=texture2D(forestFloor,earthUV).rgb;
  float cover=smoothstep(.16,.6,moisture+.61*patchiness+.37*moss+.16*(up.y-.72));
  vec3 detail=mix(soil,blades,cover);
  // Preserve the seasonal palette and the light already falling on the
  // ground. Use the normal map for small-scale changes in illumination.
  float albedo=dot(detail,vec3(.26,.65,.09));
  float grain=clamp(.42+5.4*albedo,.3,1.85);
  vec3 tint=detail/max(.055,albedo);
  vec3 surface=colour*mix(vec3(1.),clamp(tint,vec3(.56),vec3(1.62)),.5);
  surface*=grain;
  // Anchor small clumps with a second scale of soil and break up the
  // uniform colour of the pasture between individual shoots.
  float flecks=texture2D(landGrain,field/5.4).r-.5;
  surface*=clamp(1.+.56*patchiness+.62*moss+.52*flecks,.54,1.48);
  // A second scale of low grass bridges the spaces between the shoots.
  // Use the existing normal map as a mask for sunlit tips and darker roots.
  float lowCover=cover*(1.-smoothstep(12.,48.,distanceToEye));
  vec3 fineGrass=texture2D(grassNormal,uv*2.6+vec2(.13,.19)*flecks).rgb;
  float tips=clamp(dot(fineGrass.xy-.5,vec2(.9,.6)),-.32,.32);
  surface*=1.+lowCover*(tips*.54+.17*flecks);
  // Fresh sward is greener in hollows and paler on warm, dry ridges.
  // Suppress this tint on exposed soil, autumn grass and snow.
  float fresh=cover*(1.-fall)*(1.-snow);
  vec3 verdure=mix(vec3(1.16,1.07,.72),vec3(.84,1.13,.74),moisture);
  surface*=mix(vec3(1.),verdure,fresh);
  // Clover, bare earth and drying grass drift across the lawns in uneven
  // patches a few metres wide. One extra sample of the shared noise.
  float drift=texture2D(landGrain,mat2(.6,.8,-.8,.6)*field/33.+.31).r-.5;
  vec3 dryPatch=vec3(1.2,1.03,.72),lushPatch=vec3(.86,1.05,.92);
  surface*=mix(vec3(1.),mix(lushPatch,dryPatch,smoothstep(-.16,.2,drift+.4*moss)),.72*fresh);
  #if NUM_DIR_LIGHTS > 0
   vec3 sunDir=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
   vec2 tilt=texture2D(grassNormal,uv).xy*2.-1.;
   vec3 facet=normalize(up+vec3(tilt.x,0.,-tilt.y)*.52);
   float direct=clamp(dot(facet-up,sunDir),-.34,.34);
   surface*=1.+direct*cover*(1.-smoothstep(13.,68.,distanceToEye));
  #endif
  return mix(colour,surface,visible*.92);
 }
`

// Use the same projected terrain on either side of a survey boundary.
// Fine rock beds have a 21 m period. At flight altitude their repeats
// turn into stripes, so hand them off to a much wider footprint. Keep
// the UVs fixed in world space while the two scales crossfade.
const distantTerrain=`
 float distantTerrain(vec3 p,vec3 n,float rangeM){
  vec2 field=p.xz+vec2(.38,-.26)*p.y;
  vec2 dx=dFdx(field),dy=dFdy(field);
  float coverage=smoothstep(780.,2400.,rangeM);
  if(coverage<=0.||natural<.5||detailReady<1.)return 1.;
  mat2 turn=mat2(.83,.56,-.56,.83);
  float wash=textureGrad(landGrain,field/6200.,dx/6200.,dy/6200.).r-.5;
  // Use the unwarped footprint for mip selection. At grazing angles
  // a ridge should lose the subpixel detail before it starts to shimmer.
  vec2 meadowUV=(field+vec2(180.,-140.)*wash)/630.;
  vec2 screeUV=(turn*field+vec2(-230.,90.)*wash)/1060.;
  vec3 turf=textureGrad(turfMap,meadowUV,dx/630.,dy/630.).rgb;
  vec3 rubble=textureGrad(stoneMap,screeUV,turn*dx/1060.,turn*dy/1060.).rgb;
  // Measure contrast around the average albedo of each texture. A shaded
  // slope stays shaded and the colour of the vegetation survives autumn.
  float pasture=dot(turf,vec3(.27,.58,.15))-.12;
  float grit=dot(rubble,vec3(.27,.58,.15))-.067;
  float rock=smoothstep(.07,.34,1.-abs(n.y)+.12*wash);
  rock=max(rock,smoothstep(1240.,1980.,p.y+170.*wash));
  float grain=mix(pasture*5.6,grit*8.2,rock);
  float alpine=max(snow,smoothstep(1990.,2750.,p.y));
  float strength=mix(1.,.46,alpine);
  float remote=smoothstep(9800.,32000.,rangeM);
  float contrast=mix(grain+.42*wash,.78*wash,remote);
  return 1.+coverage*strength*clamp(contrast,-.34,.42);
 }
`

// The same rock material as Sulak Canyon. Project it on both vertical
// faces and the ground plane so the texture does not stretch up a cliff.
const mountainSurface=`
 varying vec2 slopeShape;
 uniform sampler2D cliffColor,cliffNormal;
 uniform float cliffReady;
 ${cliffProjection}
 vec3 mountainSurface(vec3 base,vec3 light,vec3 n,float rangeM){
  if(rangeM>=2400.||natural<.5||cliffReady<1.||detailReady<1.)return base;
  vec3 p=groundPos;
  float fade=1.-smoothstep(780.,2400.,rangeM);
  float nearWeight=1.-smoothstep(60.,420.,rangeM);
  vec2 xy=p.xz+p.y*vec2(.41,-.34);
  float broad=texture2D(landGrain,xy/1080.).r-.5;
  float variation=texture2D(landGrain,(xy+vec2(21.,-17.)*broad)/190.).r-.5;
  float grain=texture2D(landGrain,xy/46.).r-.5;
  vec2 fieldUV=mat2(.78,.63,-.63,.78)*(p.xz+vec2(9.,-6.)*variation);
  vec3 pasture=texture2D(turfMap,fieldUV/76.).rgb;
  vec3 turf=texture2D(turfMap,p.xz/11.).rgb;
  vec3 grass=mix(pasture,turf,.18+.45*nearWeight);
  // Northern exposures and hollows retain greener grass. Thin cover
  // on the ridges opens up into scree and bare rock.
  float hollow=slopeShape.x*2.-1.;
  float shade=slopeShape.y;
  float moisture=clamp(.45-.26*n.z+.46*broad+.39*variation+.22*grain+.33*hollow+.21*shade,0.,1.);
  vec3 meadow=mix(vec3(.205,.226,.077),vec3(.071,.222,.054),moisture);
  meadow=mix(meadow,vec3(.038,.15,.037),smoothstep(.61,.92,moisture+.21*grain));
  float lightness=clamp(.55+3.4*dot(grass,vec3(.24,.69,.07)),.48,1.47);
  meadow*=lightness*mix(.81,1.16,smoothstep(-.32,.33,broad+.55*variation));
  float sward=smoothstep(.09,.73,moisture+.32*grain+.24*variation);
  meadow*=mix(vec3(.94,1.,.96),vec3(.81,1.13,.87),sward);
  meadow*=mix(vec3(1.),vec3(.84,1.25,1.08),spring);
  meadow=mix(meadow,vec3(.292,.152,.043)*lightness,fall*.76);
  vec3 face;
  vec3 stone=cliffSurface(p,n,rangeM,broad,variation,fieldUV,face);
  float roughness=1.-abs(n.y)+.18*variation+.08*grain+.08*(face.r-.34)-.11*hollow-.06*moisture;
  float bare=smoothstep(.075,.38,roughness);
  bare=max(bare,smoothstep(1190.,1940.,p.y+140.*broad+83.*variation));
  meadow=groundCover(meadow,p,n,rangeM,moisture,(1.-bare)*(1.-snow));
  vec3 colour=mix(meadow,stone,bare);
  float drift=smoothstep(.25,.83,n.y+.21*variation+.13*grain);
  float ice=smoothstep(1980.,2660.,p.y+220.*broad+140.*variation);
  // Fine ripples in the snow are visible only on a nearby slope. Their
  // direction varies across the windward and sheltered sides of the ridge.
  vec2 wind=mat2(.92,.39,-.39,.92)*p.xz;
  float ripple=texture2D(landGrain,(wind+vec2(.22,.06)*p.y)/6.8).r-.5;
  float rippleWeight=1.-smoothstep(36.,220.,rangeM);
  vec3 frost=vec3(.73,.82,.9)*(.88+.17*grain+.13*variation+.22*ripple*rippleWeight);
  colour=mix(colour,frost,max(ice,snow)*drift);
  float exposure=clamp(1.03-.33*shade-.13*hollow,.66,1.12);
  vec3 sun=clamp(light,vec3(.025),vec3(1.13))*exposure;
  return mix(base,colour*sun,fade*.94);
 }
`

// Copernicus Sentinel-2 L2A, S2A_38TLP_20250823_0_L2A. Grid spans 32 by 40 km.
// Fine-scale albedo and normals from Poly Haven.
export function landscape(surfaces,hills,refresh,compact=false,airport,elbrusMap,regional=[]){
 const loader=new T.TextureLoader()
 const regionReady={value:0},detailReady={value:0}
 const cliffReady={value:0},groundReady={value:0}
 function load(name,progress,linear=false){
  const tx=loader.load(name+'.jpg',()=>{
   if(progress){
    if(compact&&progress===groundReady){
     const canvas=document.createElement('canvas')
     canvas.width=canvas.height=512
     const ctx=canvas.getContext('2d')
     if(ctx){
      ctx.drawImage(tx.image,0,0,512,512)
      tx.image=canvas
     }
    }
    progress.value+=progress===groundReady?1/3:.5
   }else{
    if(compact){
     // One texel per 20 m for the regional layer. The nearby terrain uses
     // its own fine textures and the street canvases at full resolution.
     const canvas=document.createElement('canvas')
     canvas.width=1600;canvas.height=2000
     const ctx=canvas.getContext('2d')
     if(ctx){
      ctx.drawImage(tx.image,0,0,canvas.width,canvas.height)
      tx.image=canvas
     }
    }
    regionReady.value=1
   }
   refresh()
  })
  if(!linear)tx.colorSpace=T.SRGBColorSpace
  if(progress)tx.wrapS=tx.wrapT=T.RepeatWrapping
  tx.anisotropy=4
  return {value:tx}
 }
 const shared={landGrain:{value:reliefNoise()},regionReady,regionMap:load('kislovodsk-august')}
 const fine={detailReady,turfMap:load('aerial_grass_rock',detailReady),stoneMap:load('rocky_terrain_02',detailReady)}
 const cliffs={cliffReady,cliffColor:load('cliff_side_diff_1k',cliffReady),
  cliffNormal:load('cliff_side_nor_gl_1k',cliffReady,true)}
 const ground={groundReady,grassDetail:load('sparse_grass_diff_1k',groundReady),
  grassNormal:load('sparse_grass_nor_gl_1k',groundReady,true),
  forestFloor:load('forest_ground_04_diff_1k',groundReady)}
 for(const obj of [...surfaces,hills]){
  if(!obj)continue
  const mat=obj.material,before=mat.onBeforeCompile
  const mountain=obj===hills||regional.includes(obj)
  if(mountain){
   landform(obj.geometry)
   obj.receiveShadow=true
  }
  const key=mat.customProgramCacheKey()
  const summit=!!elbrusMap&&mat.map===elbrusMap
  const local=!mountain&&obj!==airport&&!summit
  mat.customProgramCacheKey=()=>key+'landscape119'+[mountain,local,summit]
  mat.onBeforeCompile=(s,renderer)=>{
   before.call(mat,s,renderer)
   Object.assign(s.uniforms,shared,fine)
   if(mountain||local){
    Object.assign(s.uniforms,ground)
    s.fragmentShader=s.fragmentShader.replace('void main() {',groundCover+distantTerrain+'\nvoid main() {')
   }
   if(mountain){
    s.vertexShader='attribute vec2 landform; varying vec2 slopeShape;\n'+s.vertexShader.replace(
     '#include <begin_vertex>', '#include <begin_vertex>\n slopeShape=landform;')
    Object.assign(s.uniforms,cliffs)
    s.fragmentShader=s.fragmentShader.replace('void main() {',mountainSurface+'\nvoid main() {')
    // Use the incident light before seasonal colour replaces the ground.
    // Dividing the finished snow by the underlying grass clips the highlights.
    const light='(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)/max(diffuseColor.rgb,vec3(.045))'
    if(s.uniforms.strata){
     s.fragmentShader=s.fragmentShader.replace('mist=mix(mist*(1.-cap*.74)',`
      vec3 naturalSlope=mountainSurface(surface*relief,${light},norm,depth);
      surface=naturalSlope/max(relief,.01);
      float distant=distantTerrain(groundPos,norm,depth);
      surface*=mix(1.,distant,.36+.64*day);
      localSurface*=distant;
      mist=mix(mist*(1.-cap*.74)`)
    }else{
     s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 slopeNormal=inverseTransformDirection(normal,viewMatrix);
      float slopeDistance=length(vViewPosition);
      outgoingLight=mountainSurface(outgoingLight,${light},slopeNormal,slopeDistance);
      outgoingLight*=distantTerrain(groundPos,slopeNormal,slopeDistance);
      #include <opaque_fragment>`)
    }
   }
   // Continue the outermost texels of the Elbrus survey onto the neighbouring
   // terrain. Fade back to the regional palette over the first few ridges.
   if(obj!==hills&&elbrusMap&&obj.material.map===elbrusMap){
    // The detailed survey shares the outer range's aerial perspective.
    // Distance fog alone is too weak for the high-angle summit camera.
    s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`
     #include <fog_fragment>
     float air=smoothstep(2600.,19000.,length(vViewPosition));
     float farTint=smoothstep(6800.,24000.,length(vViewPosition));
     vec3 iceHaze=mix(fogColor,fogColor*vec3(.67,.85,1.),.54);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,iceHaze,air*.28+farTint*.26);
    `)
   }
   if(obj===hills&&elbrusMap){
    const {west,east,north,south}=elbrusBounds
    s.uniforms.elbrusSurvey={value:elbrusMap}
    s.fragmentShader='uniform sampler2D elbrusSurvey;\n'+s.fragmentShader.replace(
     'gl_FragColor.rgb=mix(localSurface,mix(surface*relief,tint,mist),farBlend);',`
     vec2 surveyMin=vec2(${west}.,54000.);
     vec2 surveyMax=vec2(${east}.,${south}.);
     vec2 outside=groundPos.xz-clamp(groundPos.xz,surveyMin,surveyMax);
     float border=length(outside);
     if(border<3500.){
      vec2 uv=(groundPos.xz-vec2(${west}.,${north}.))/vec2(${east-west}.,${south-north}.);
      vec2 edgeUV=clamp(uv,vec2(.001),vec2(.999));
      vec3 sampled=texture2D(elbrusSurvey,vec2(edgeUV.x,1.-edgeUV.y)).rgb;
      float band=1.-smoothstep(20.,3500.,border);
      float litSlope=clamp(.72+.29*norm.y+.21*norm.x,.55,1.15);
      vec3 exposed=sampled*litSlope*(1.+.21*crag+.26*fine);
      surface=mix(surface,exposed,band*.86*day);
      mist*=1.-band*.58;
     }
     gl_FragColor.rgb=mix(localSurface,mix(surface*relief,tint,mist),farBlend);`)
   }
   if(local)Object.assign(s.uniforms,waterUniforms())
   s.fragmentShader=(local?waterCode:'')+'uniform sampler2D landGrain,regionMap,turfMap,stoneMap; uniform float regionReady,detailReady;\n'+s.fragmentShader.replace('if(snow>0.){',`
    if(natural>.5){
     vec2 local=groundPos.xz/vec2(32000.,-40000.);
     float inSurvey=1.-smoothstep(.365,.495,max(abs(local.x),abs(local.y)));
     vec3 sat=texture2D(regionMap,local+.5).rgb;
     // Match the summer palette on both sides of the 16 km survey.
     // Keep neutral roofs, water and bright rock out of the vegetation mask.
     vec2 offset=abs(groundPos.xz+vec2(0.,1000.));
     float edge=max(offset.x,offset.y)-8000.;
     float belt=smoothstep(-2200.,-180.,edge);
     float dry=smoothstep(.004,.045,sat.r-sat.b)*smoothstep(.0,.03,sat.g-sat.b)
               *(1.-smoothstep(.20,.48,sat.r))*(1.-smoothstep(.0,.04,sat.g-sat.r));
     float luminance=dot(sat,vec3(.213,.715,.072));
     sat=mix(sat,luminance*vec3(.77,1.12,.52),dry*.86*smoothstep(-5200.,-1700.,edge));
     float rangeM=length(vViewPosition);
     float high=smoothstep(520.,1850.,cameraPosition.y-groundPos.y);
     float outer=smoothstep(4400.,6700.,length(groundPos.xz));
     vec3 grad=inverseTransformDirection(normal,viewMatrix);
     float slope=1.-abs(grad.y);
     float green=smoothstep(.002,.024,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
     float stream=smoothstep(.016,.052,diffuseColor.b-diffuseColor.r)*smoothstep(.01,.06,diffuseColor.g-diffuseColor.r);
     float weight=max(outer*high,high*.72);
     weight=max(weight,green*.36*smoothstep(100.,900.,rangeM));
     weight=mix(weight,.96,belt);
     // Match the satellite layer across the city and western survey edges.
     weight=max(weight,smoothstep(500.,1500.,rangeM)*smoothstep(6500.,7900.,offset.x));
     // Вдоль Подкумка у Мирного сохраняем контуры малых прудов и
     // берегового проезда при переходе к региональной текстуре.
     vec2 valley=abs(groundPos.xz-vec2(-7150.,-4930.));
     float shore=(1.-smoothstep(1030.,1180.,valley.x))*(1.-smoothstep(350.,530.,valley.y));
     weight*=1.-shore*(1.-smoothstep(900.,2400.,rangeM));
     // Preserve the narrow river and trail strokes at the edge of the survey.
     float gorge=step(420.,groundPos.z)*step(groundPos.x,-1080.);
     float bank=step(.004,diffuseColor.b-diffuseColor.r)*step(.01,diffuseColor.g-diffuseColor.r);
     float path=step(.33,diffuseColor.r)*step(.045,diffuseColor.r-diffuseColor.b);
     weight*=1.-gorge*max(bank,path)*.96*(1.-smoothstep(640.,1500.,rangeM));
     vec3 lit=outgoingLight/max(diffuseColor.rgb,vec3(.025));
     // Undo the distant mesh tint near the seam so illumination also matches.
     ${obj===hills?'lit/=mix(vec3(.68,.77,.71),vec3(1.),smoothstep(0.,3800.,surveyDistance(groundPos.xz)));':''}
     vec3 mapped=sat*clamp(lit,vec3(.04),vec3(2.2))*1.36;
     outgoingLight=mix(outgoingLight,mapped,regionReady*inSurvey*weight);
     ${local?`
     // Keep water, clearings and the painted roads free of slope grain.
     float vegetationWeight=green*(1.-stream)*(1.-max(bank,path)*gorge);
     float distant=distantTerrain(groundPos,grad,rangeM);
     outgoingLight*=mix(1.,distant,vegetationWeight);
     // Lawns and glades keep uneven tones beyond the close grass texture.
     if(vegetationWeight>.01&&rangeM<2600.){
      vec2 field=mat2(.8,.6,-.6,.8)*groundPos.xz;
      float broad=texture2D(landGrain,field/310.).r-.5,small=texture2D(landGrain,field.yx/47.).r-.5;
      float tone=clamp(broad*1.5+small*.9*(1.-smoothstep(250.,1100.,rangeM)),-.5,.5);
      vec3 sward=mix(vec3(.94,1.02,.9),vec3(1.38,1.12,.84),smoothstep(-.3,.34,tone))*(1.+.34*tone);
      outgoingLight*=mix(vec3(1.),sward,vegetationWeight*(1.-fall)*(1.-snow)*(1.-smoothstep(1500.,2600.,rangeM)));
     }
     `:''}
     ${local?`
     // Rivers and ponds painted on the ground: drifting ripples, a darker
     // channel and the sky in the surface. The strokes are flat colours.
     float pond=stream*(1.-snow)*(1.-smoothstep(900.,2600.,rangeM));
     if(pond>.02){
      vec3 ripple=waterWaves(groundPos.xz,vec2(.21,.16));
      vec3 body=outgoingLight*vec3(.62,.74,.7)*(.8+.42*ripple.z);
      outgoingLight=mix(outgoingLight,waterLight(body,ripple.xy*.1,normalize(cameraPosition-groundPos)),pond);
     }
     `:''}
     // Fine mottling for the local foothills between the road map and outer DEM.
     if(rangeM>900.){
      vec2 ridgeUV=groundPos.xz+groundPos.y*vec2(.55,-.37);
      float surfaceNoise=texture2D(landGrain,ridgeUV/740.).r-.5;
      float sunward=clamp(grad.x*.52-grad.z*.21,-.19,.19);
      float scale=smoothstep(900.,2450.,rangeM)*(1.-smoothstep(10000.,15500.,rangeM));
      outgoingLight*=1.+scale*(.67*surfaceNoise+sunward);
     }
     ${obj===airport?`
     // Aerial coverage must retain the slope, including where the land
     // cover in the foothills is a flat polygon or a single land-use colour.
     float reliefWeight=smoothstep(600.,1600.,rangeM);
     float ridges=texture2D(landGrain,(groundPos.xz+groundPos.y*.32)/1700.).r-.5;
     float fineNoise=texture2D(landGrain,groundPos.xz/510.).r-.5;
     float facing=clamp(.72*grad.x-.37*grad.z,-.42,.42);
     float crest=smoothstep(.03,.32,slope);
     float exposed=smoothstep(1250.,2150.,groundPos.y+220.*ridges);
     float alpine=smoothstep(2100.,3050.,groundPos.y+280.*ridges-260.*crest);
     vec3 cliffs=mix(vec3(.29,.27,.22),vec3(.86,.91,.99),alpine);
     float gravel=clamp(max(.67*crest,exposed)*(.8+.5*ridges),0.,1.);
     outgoingLight=mix(outgoingLight,lit*cliffs,gravel*reliefWeight*(1.-stream));
     outgoingLight*=1.+reliefWeight*(.58*ridges+.42*fineNoise+.9*facing);
     `:''}
     if(rangeM<1450.&&detailReady>.99){
      vec2 uv=groundPos.xz+groundPos.y*vec2(.31,-.23);
      vec2 oblique=mat2(.8,.6,-.6,.8)*uv;
      vec3 grass=texture2D(turfMap,uv/9.).rgb;
      vec3 meadow=texture2D(turfMap,oblique/53.).rgb;
      vec3 stone=texture2D(stoneMap,oblique/12.).rgb;
      vec3 debris=texture2D(stoneMap,uv/76.).rgb;
      float fine=1.-smoothstep(80.,390.,rangeM);
      float medium=1.-smoothstep(410.,1450.,rangeM);
      float cliff=smoothstep(.048,.205,slope+.06*(debris.r-.22));
      float relief=mix(dot(meadow,vec3(.27,.58,.15)),dot(grass,vec3(.27,.58,.15)),fine*.62);
      float detail=clamp(.53+relief*3.4,.51,1.67);
      vec3 grit=mix(debris,stone,fine*.78);
      vec3 scrub=outgoingLight*detail;
      vec3 escarpment=mix(scrub,grit*lit*.78,cliff*.88);
      ${obj!==hills&&elbrusMap&&obj.material.map===elbrusMap?`
      // The satellite image records both pasture and exposed stone.
      // Use the measured slope for the material transition instead of
      // switching textures when a single channel changes by a few levels.
      float snowCover=smoothstep(.3,.72,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
      float exposedRock=smoothstep(.04,.31,slope+.13*(debris.r-.22));
      float reliefDetail=mix(detail,clamp(.63+2.1*grit.r,.61,1.54),exposedRock);
      vec3 rockTint=vec3(.32,.29,.25)*lit*reliefDetail;
      vec3 base=mix(outgoingLight*reliefDetail,rockTint,.56*exposedRock);
      outgoingLight=mix(outgoingLight,base,medium*(1.-snowCover));
      `:'outgoingLight=mix(outgoingLight,escarpment,medium*green);'}
      ${local?`
      // Use the existing grass mask, leaving roads, water and buildings
      // to the painted survey. Do not tint the road shoulder or a path.
      float vegetation=green*(1.-stream)*(1.-max(bank,path)*gorge);
      float moisture=clamp(.41+.42*grad.z+.28*(meadow.g-.14),0.,1.);
      outgoingLight=groundCover(outgoingLight,groundPos,grad,rangeM,moisture,vegetation*(1.-snow));
      `:''}
      float exposed=gorge*smoothstep(.12,.32,slope+.06*(debris.r-.24))*(1.-max(bank,path));
      float band=sin(groundPos.y*3.8+.14*groundPos.z+.35*debris.r);
      vec3 limestone=lit*vec3(.38,.31,.21)*(.65+grit.r*1.25+band*.07);
      outgoingLight=mix(outgoingLight,limestone,exposed*.72);
      // Светлые выходы породы на южном склоне под лесной дорогой.
      // Отступ от края проезда растёт к востоку вместе с уклоном.
      float ridgeZ=mix(-6450.,-6290.,smoothstep(-80.,550.,groundPos.x));
      float ridgeSide=smoothstep(-330.,-250.,groundPos.x)*(1.-smoothstep(550.,700.,groundPos.x));
      float ridgeBand=smoothstep(0.,42.,groundPos.z-ridgeZ)*(1.-smoothstep(90.,175.,groundPos.z-ridgeZ));
      float outcrop=smoothstep(.02,.18,slope+.12*(debris.r-.3));
      outgoingLight=mix(outgoingLight,lit*vec3(.61,.57,.47)*(.48+grit.r*1.6),
                        ridgeSide*ridgeBand*outcrop*medium*green);
      float flow=sin(dot(uv,vec2(2.8,4.2))+11.*grit.r)*.07;
      outgoingLight*=1.+stream*medium*clamp(flow+grit.r-.16,-.25,.25);
     }
    }
    if(snow>0.){`)
  }
 }
 return {...shared,...cliffs,...fine}
}

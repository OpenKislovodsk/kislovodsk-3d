import {reliefNoise} from './relief-noise.js?v=206'
import * as T from './three.module.min.js'

// Copernicus Sentinel-2 L2A, S2A_38TLP_20250823_0_L2A. Grid spans 32 by 40 km.
// Fine-scale albedo from Poly Haven, aerial_grass_rock and rocky_terrain_02.
export function landscape(surfaces,hills,refresh,compact=false,airport){
 const loader=new T.TextureLoader()
 const regionReady={value:0},detailReady={value:0}
 function load(name,repeat){
  const tx=loader.load(name+'.jpg',()=>{
   if(repeat)detailReady.value+=.5
   else{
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
  tx.colorSpace=T.SRGBColorSpace
  if(repeat)tx.wrapS=tx.wrapT=T.RepeatWrapping
  tx.anisotropy=4
  return {value:tx}
 }
 const shared={landGrain:{value:reliefNoise()},regionReady,regionMap:load('kislovodsk-august',false)}
 const fine={detailReady,turfMap:load('aerial_grass_rock',true),stoneMap:load('rocky_terrain_02',true)}
 for(const obj of [...surfaces,hills]){
  if(!obj)continue
  const mat=obj.material,before=mat.onBeforeCompile
  const key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'landscape113'
  mat.onBeforeCompile=(s,renderer)=>{
   before.call(mat,s,renderer)
   Object.assign(s.uniforms,shared,fine)
   s.fragmentShader='uniform sampler2D landGrain,regionMap,turfMap,stoneMap; uniform float regionReady,detailReady;\n'+s.fragmentShader.replace('if(snow>0.){',`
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
      outgoingLight=mix(outgoingLight,escarpment,medium*green);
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
 return shared
}

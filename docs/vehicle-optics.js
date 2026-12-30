import * as T from './three.module.min.js'
import {trafficLens} from './traffic-lens.js?v=1'

// Lens centres and apertures in metres on the original, forward +Z meshes.
// A single mirrored drawing is projected onto each end of the actual shell.
const lenses={
 ...trafficLens,
 taxi:trafficLens.Volkswagen_PASSAT_2020_b6c08f2339,
 delivery:[[.729,1,.36,.22],[.76,.63,.26,.12]],
 niva:[[.55,.718,.21,.21],[.65,.729,.11,.17]],
 'VAZ-2101':[[.577,.635,.18,.18],[.515,.65,.26,.094]],
 'GAZ-24':[[.696,.644,.205,.205],[.711,.625,.168,.1]],
 BMW_X5_2020_e0cb9b7d5f:[[.63,.743,.38,.16],[.555,.974,.55,.14]],
 Dodge_CHALLENGER_2018_25a0a63d9c:[[.62,.665,.305,.14],[.47,.81,.57,.105]],
 Lamborghini_HURACAN_2021_196187b593:[[.66,.505,.34,.13],[.63,.65,.48,.11]],
 'UAZ-452':[[.462,1.046,.2,.2],[.73,1.005,.078,.198]],
 minibus:[[.735,1.084,.265,.237],[.866,1.29,.083,.38]],
 'GAZ-66':[[.658,1.215,.19,.19],[.61,.87,.16,.07]],
 'Ikarus-280':[[.914,.936,.205,.205],[.849,.89,.14,.14]]
}
export const lensFor=id=>lenses[id]

function drawLens(ctx,id,front,aperture){
 const [x,y,w,h]=aperture
 const ellipse=(a,b,r,s,color)=>{
  ctx.fillStyle=color
  ctx.beginPath();ctx.ellipse(a,b,r,s,0,0,Math.PI*2);ctx.fill()
 }
 function line(points,col,width){
  ctx.strokeStyle=col;ctx.lineWidth=width
  ctx.beginPath()
  for(const [x,y] of points)ctx.lineTo(x,y)
  ctx.stroke()
 }
 function panel(points,col){
  ctx.fillStyle=col;ctx.beginPath()
  for(const [x,y] of points)ctx.lineTo(x,y)
  ctx.closePath();ctx.fill()
 }
 ctx.translate(x,y)
 ctx.lineJoin='round';ctx.lineCap='round'
 if(!front){
  if(id.startsWith('Porsche_TAYCAN')||id.startsWith('Bugatti_CHIRON')){
   line([[-x,0],[w*.42,0],[w*.47,h*.18]],'#c21b24',h*.62)
   line([[-x,0],[w*.42,0],[w*.47,h*.18]],'#ef373d',h*.23)
  }else if(id.startsWith('BMW_X5')){
   panel([[-.275,.013],[-.21,.056],[.172,.078],[.255,.047],[.25,-.016],[.203,-.052],[-.225,-.056]],'#36181e')
   line([[-.249,.004],[-.155,.023],[.17,.043],[.215,.031],[.201,-.015],[.094,-.026],[-.221,-.028]],'#c21121',.022)
   line([[-.182,-.009],[.085,.002],[.19,.017]],'#e62d39',.014)
  }else if(id.startsWith('Dodge')){
   ctx.fillStyle='#3e141b'
   ctx.beginPath();ctx.roundRect(-.276,-.05,.552,.1,.028);ctx.fill()
   ctx.strokeStyle='#e32029';ctx.lineWidth=.016
   ctx.beginPath();ctx.roundRect(-.261,-.035,.522,.07,.025);ctx.stroke()
  }else if(id.startsWith('Lamborghini')){
   panel([[-.21,.035],[.226,.042],[.18,-.046],[-.15,-.056]],'#42141c')
   for(let i=0;i<3;i++){
    const a=-.172+i*.13
    line([[a,.016],[a+.055,-.027],[a+.121,.015]],'#ed2d25',.016)
   }
  }else{
   ctx.fillStyle='#bb1d29'
   ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,Math.min(w,h)*.12);ctx.fill()
   if(id==='niva')for(const v of [-.048,0,.048])line([[-.044,v],[.044,v]],'#ef3641',.02)
   else for(let i=1;i<5;i++)line([[-w*.46,(i/5-.5)*h],[w*.46,(i/5-.5)*h]],'#dd2531',.006)
  }
  return
 }
 if(id.startsWith('BMW_X5')){
  const shape=[[-.182,.021],[.125,.083],[.19,.055],[.196,.008],[.164,-.046],[.121,-.067],[-.135,-.067],[-.18,-.021]]
  panel(shape,'#26313a')
  line([[-.17,.016],[.11,.068],[.16,.062]],'#758a96',.008)
  for(const a of [-.085,.084]){
   ellipse(a,0,.059,.048,'#141c24')
   ellipse(a,.006,.038,.037,'#8cabbc')
   ellipse(a,.006,.031,.031,'#313b46')
   ellipse(a,.006,.02,.02,'#abc6d6')
   line([[a-.061,.014],[a-.055,-.031],[a-.025,-.049],[a+.026,-.049],[a+.055,-.025],[a+.059,.018]],'#ebf8ff',.012)
   line([[a-.034,.043],[a+.014,.048]],'#398adc',.006)
  }
 }else if(id.startsWith('Lamborghini')){
  panel([[-.164,-.028],[.167,.068],[.084,-.037],[-.1,-.064]],'#192830')
  line([[-.133,-.027],[.004,-.021],[.132,.04]],'#d5e8ef',.016)
  line([[.004,-.021],[.052,.006]],'#e8f8fe',.015)
 }else if(id==='minibus'){
  panel([[-.132,-.113],[-.08,.084],[.025,.118],[.124,.08],[.072,-.087]],'#505c65')
  ellipse(-.039,-.002,.068,.074,'#d5e0e4')
  line([[-.114,-.098],[.062,-.074],[.094,.07]],'#e4f2ee',.012)
 }else if((trafficLens[id]||id==='taxi'||id==='delivery')&&id!=='Lada-Niva'&&!id.startsWith('MINI_')){
  const a=w*.5,b=h*.5
  panel([[-a,-b*.5],[-a*.78,b*.58],[a*.7,b],[a,b*.44],[a*.84,-b*.68],[-a*.64,-b]],'#37424a')
  ellipse(-a*.17,0,Math.min(a*.58,b*.74),b*.74,'#daeaf1')
  line([[-a*.85,-b*.39],[-a*.48,-b*.69],[a*.43,-b*.53],[a*.83,b*.13]],'#ecf5fd',Math.min(.018,b*.27))
 }else{
  const circles=id.startsWith('Dodge')?[-.083,.083]:[0]
  const r=circles.length===1?w*.49:.063
  for(const a of circles){
   ellipse(a,0,r,r,'#a5b6ba')
   ellipse(a,0,r*.94,r*.94,'#2b343a')
   ellipse(a,0,r*.86,r*.86,'#c3d7dc')
   if(id==='niva'||circles.length===2){
    ellipse(a,0,r*.66,r*.66,'#313d42')
    ellipse(a,0,r*.32,r*.32,'#d3ecf4')
   }else{
    for(let k=-4;k<=4;k++){
     const v=k*r*.16,b=Math.sqrt(r*r*.66-v*v)
     line([[a+v,-b],[a+v,b]],'#96a6a8',.003)
    }
   }
  }
 }
}

function lensTexture(id,profile){
 const canvas=document.createElement('canvas')
 const size=trafficLens[id]?256:512
 canvas.width=canvas.height=size
 const ctx=canvas.getContext('2d')
 const scale=size/2.8
 for(const [end,aperture] of profile.entries()){
  for(const side of [-1,1]){
   ctx.save()
   ctx.setTransform(scale*side,0,0,-scale,size/2,(end+1)*size/2)
   if(end===0&&id==='VAZ-2101'){
    // Chrome grille bars, with dark air gaps and a central enamel badge.
    ctx.fillStyle='#272628';ctx.fillRect(0,.506,.493,.23)
    ctx.fillStyle='#aeb6ba'
    for(let j=0;j<12;j++)ctx.fillRect(0,.51+j*.019,.492,.006)
    ctx.fillRect(.478,.508,.01,.224)
    ctx.fillStyle='#b9bdbb';ctx.fillRect(0,.549,.043,.141)
    ctx.fillStyle='#901d21';ctx.fillRect(0,.554,.037,.13)
    ctx.fillStyle='#e5ecf0';ctx.fillRect(0,.599,.029,.011)
   }
   if(end===0&&id.startsWith('Dodge')){
    ctx.fillStyle='#20252a';ctx.fillRect(0,.563,.76,.157)
    ctx.beginPath();ctx.roundRect(.136,.834,.267,.056,.014);ctx.fill()
    ctx.beginPath();ctx.roundRect(0,.245,.7,.145,.018);ctx.fill()
    ctx.fillStyle='#373b3e'
    for(let j=0;j<6;j++){
     ctx.fillRect(0,.572+j*.024,.497,.005)
     ctx.fillRect(0,.258+j*.021,.644,.005)
    }
   }
   drawLens(ctx,id,end===0,aperture)
   ctx.restore()
  }
 }
 const texture=new T.CanvasTexture(canvas)
 texture.flipY=false
 texture.colorSpace=T.SRGBColorSpace
 return texture
}

// The same painted lens receives light in the garage, the yard and traffic.
// No billboard or transparent overlay can intersect a bumper or float off it.
export function installOptics(mesh,spec,profile=lensFor(spec[0])){
 if(!profile)return
 const [id,length]=spec
 const signals=new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*2),2)
 mesh.geometry.setAttribute('signals',signals)
 const material=mesh.material,compile=material.onBeforeCompile,key=material.customProgramCacheKey()
 if(mesh.geometry.attributes.lampPart){
  // The detailed models have separate glass and lamps. Shade the light
  // guides within the curved lens; leave the grille and surrounding paint intact.
  const bmw=id.startsWith('BMW_X5')
  const textured=!!mesh.geometry.attributes.uv
  material.onBeforeCompile=shader=>{
   compile.call(material,shader)
   shader.uniforms.bodyLength={value:length}
   shader.vertexShader='attribute vec2 signals; attribute float lampPart; varying vec2 lampPower; varying float lensPart; varying vec3 lensPoint;\n'+shader.vertexShader
    .replace('#include <begin_vertex>','#include <begin_vertex>\nlampPower=signals;lensPart=lampPart;lensPoint=position;')
   shader.fragmentShader='varying vec2 lampPower; varying float lensPart; varying vec3 lensPoint; uniform float bodyLength;\n'+shader.fragmentShader
    .replace('#include <opaque_fragment>',`
     vec3 point=lensPoint*bodyLength;
     float head=step(.9,lensPart)*step(lensPart,1.1);
     float tail=step(1.9,lensPart)*step(lensPart,2.1);
     ${bmw?`
      // Two projector lenses and their lower light guides.
      vec2 q=vec2(abs(point.x),point.y);
      if(head>.5){
       vec2 p=vec2(min(abs(q.x-.623),abs(q.x-.782)),q.y-.829);
       float radius=length(p);
       float rim=1.-smoothstep(.005,.012,abs(radius-.053));
       float guide=rim*step(p.y,.014);
       float projector=1.-smoothstep(.023,.034,radius);
       vec3 glass=mix(vec3(.013,.022,.032),vec3(.37,.5,.62),projector);
       outgoingLight=glass+vec3(.7,.82,.92)*guide;
       head=projector+guide*.87;
      }
      if(tail>.5){
       float band=abs(q.y-1.11-.14*(q.x-.62));
       float strip=1.-smoothstep(.012,.02,abs(band-.028));
       outgoingLight=vec3(.13,.004,.009)+vec3(.53,.006,.01)*strip;
       tail=strip;
      }
     `:textured?`
      // The original texture supplies the lenses and rear reflectors.
      vec2 q=vec2(abs(point.x),point.y);
      head=step(.4,lensPoint.z)*(1.-smoothstep(.072,.094,distance(q,vec2(${id==='UAZ-452'?'.49,1.01':'.58,.65'}))));
      tail=step(lensPoint.z,-.4)*step(.06,diffuseColor.r-diffuseColor.g)*step(.05,diffuseColor.r-diffuseColor.b);
     `:''}
     outgoingLight+=head*lampPower.x*vec3(1.24,1.18,1.05);
     outgoingLight+=tail*lampPower.y*vec3(1.55,.008,.004);
     #include <opaque_fragment>`)
  }
  material.customProgramCacheKey=()=>key+'-driver-lenses-'+id
  return signals
 }
 const texture=typeof document!=='undefined'?lensTexture(id,profile):null
 material.onBeforeCompile=shader=>{
  compile.call(material,shader)
  shader.uniforms.lensMap={value:texture}
  shader.uniforms.bodyLength={value:length}
  shader.vertexShader='attribute vec2 signals; varying vec3 lensPoint; varying vec2 lampPower;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nlensPoint=position;lampPower=signals;')
  shader.fragmentShader='uniform sampler2D lensMap; uniform float bodyLength; varying vec3 lensPoint; varying vec2 lampPower;\n'+shader.fragmentShader
   .replace('#include <opaque_fragment>',`
    if(abs(lensPoint.z)>.32&&lensPoint.y*bodyLength<1.4){
     bool front=lensPoint.z>0.;
     vec2 uv=lensPoint.xy*bodyLength/2.8;
     uv.x+=.5;
     uv.y=(front?.5:1.)-uv.y;
     vec4 lens=texture2D(lensMap,uv);
     float level=front?lampPower.x:lampPower.y;
     float glow=smoothstep(.1,.68,lens.r);
     vec3 emission=front?vec3(1.48,1.36,1.09)*glow:vec3(1.7,.012,.004)*lens.r;
     vec3 light=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.06));
     // Recessed lenses span triangles with different normals. Use the same
     // sky illumination across the glass so the housing cannot mask a lens.
     #if NUM_HEMI_LIGHTS > 0
      light=hemisphereLights[0].skyColor*.32;
     #endif
     outgoingLight=mix(outgoingLight,lens.rgb*clamp(light,vec3(.08),vec3(1.65))+level*emission,lens.a);
    }
    #include <opaque_fragment>`)
 }
 material.customProgramCacheKey=()=>key+'-vehicle-optics'
 material.addEventListener('dispose',()=>texture?.dispose())
 return signals
}

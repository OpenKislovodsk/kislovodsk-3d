// One water model for the mountain rivers, the lakes, the streams painted on
// the city ground and the waterfalls. Two scrolling samples of a small
// repeating wave map give the ripples; its mip levels calm them at a distance.
import * as T from './three.module.min.js'

const {PI,sin,cos,hypot,sqrt,round,min,max}=Math

let waves
function waveMap(){
 if(waves)return waves
 const n=128,height=new Float32Array(n*n),pixels=new Uint8Array(n*n*4)
 let seed=9173
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 // Whole periods across the tile keep every edge seamless.
 for(let k=0;k<34;k++){
  const a=random()*2*PI,f=2+random()*random()*17,u=round(f*cos(a)),v=round(f*sin(a))
  const size=1/(1.4+hypot(u,v)),phase=random()*2*PI
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const s=sin((u*i+v*j)*2*PI/n+phase)
   height[j*n+i]+=size*(s+.35*s*Math.abs(s))
  }
 }
 const at=(i,j)=>height[((j+n)%n)*n+(i+n)%n]
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const k=(j*n+i)*4
  pixels[k]=128+max(-127,min(127,(at(i-1,j)-at(i+1,j))*250))
  pixels[k+1]=128+max(-127,min(127,(at(i,j-1)-at(i,j+1))*250))
  pixels[k+2]=max(0,min(255,128+at(i,j)*92))
  pixels[k+3]=255
 }
 waves=new T.DataTexture(pixels,n,n)
 waves.wrapS=waves.wrapT=T.RepeatWrapping
 waves.magFilter=T.LinearFilter;waves.minFilter=T.LinearMipmapLinearFilter
 waves.generateMipmaps=true;waves.anisotropy=4;waves.needsUpdate=true
 return waves
}

// Shared by reference with every shader, so one call per frame moves it all.
export const water={
 waterClock:{value:0},waterSun:{value:new T.Vector3(0,1,0)},
 waterGlow:{value:new T.Color()},waterVeil:{value:new T.Vector2(1e6,2e6)},waterSky:{value:new T.Color('#bad8ec')},
 get waveMap(){return this.map??={value:waveMap()}}
}
export const waterUniforms=()=>({waterClock:water.waterClock,waterSun:water.waterSun,
 waterGlow:water.waterGlow,waterVeil:water.waterVeil,waterSky:water.waterSky,waveMap:water.waveMap})
export function updateWater(time,sun,haze,fog){
 if(fog)water.waterVeil.value.set(fog.near,fog.far)
 // Keep the scrolling offsets small enough for mobile precision.
 water.waterClock.value=time%3600
 water.waterSun.value.copy(sun.position).sub(sun.target.position).normalize()
 water.waterGlow.value.copy(sun.color).multiplyScalar(min(1.4,sun.intensity*.4))
 water.waterSky.value.copy(haze)
}

export const waterCode=`
 uniform sampler2D waveMap;
 uniform float waterClock;
 uniform vec3 waterSun,waterGlow,waterSky;
 uniform vec2 waterVeil;
 // xy: slope of the surface, z: wave height around .5.
 vec3 waterWaves(vec2 p,vec2 drift){
  vec3 a=texture2D(waveMap,p/9.+drift*waterClock/9.).xyz;
  vec3 b=texture2D(waveMap,mat2(.8,.6,-.6,.8)*p/3.7+(drift*1.6+vec2(.13,-.09))*waterClock/3.7).xyz;
  return vec3((a.xy+b.xy-1.),.5*(a.z+b.z));
 }
 vec3 waterLight(vec3 colour,vec2 slope,vec3 view){
  vec3 n=normalize(vec3(slope.x,1.,slope.y));
  float grazing=1.-clamp(dot(n,view),0.,1.);
  float mirror=.03+.75*pow(grazing,4.);
  vec3 r=reflect(-view,n);
  vec3 sky=mix(waterSky,waterSky*vec3(.48,.68,.92),clamp(r.y*1.4,0.,1.));
  float spark=pow(max(dot(r,waterSun),0.),190.);
  return mix(colour,sky,mirror)+waterGlow*spark*1.5;
 }
`

// Rivers built by roadMesh. `flow.x` runs from -1 to 1 between the banks with
// the half width packed into the multiples of 32; `flow.y` is the distance.
let stream
function streamMaterial(){
 if(stream)return stream
 stream=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 stream.customProgramCacheKey=()=>'mountain-stream'
 stream.onBeforeCompile=s=>{
  Object.assign(s.uniforms,waterUniforms())
  s.vertexShader='attribute vec2 flow;\nvarying vec3 vFlow;\nvarying vec3 vStream;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float halfWidth=floor(flow.x/32.+.5);
   vFlow=vec3(flow.x-32.*halfWidth,flow.y,halfWidth*.25);
   vStream=(modelMatrix*vec4(position,1.)).xyz;`)
  s.fragmentShader=waterCode+'varying vec3 vFlow;\nvarying vec3 vStream;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
   vec2 streamPoint=vec2(vFlow.x*vFlow.z,vFlow.y);
   vec3 rapid=waterWaves(streamPoint*vec2(1.25,.62),vec2(0.,-1.1));
   vec3 pebble=texture2D(waveMap,vStream.xz/2.3).xyz;
   float side=abs(vFlow.x)+(pebble.z-.5)*.5+(rapid.z-.5)*.16;
   // Uneven waterline over the wet stones of the bank.
   float wet=1.-smoothstep(.9,1.,side);
   vec3 bed=vec3(.27,.245,.19)*(.62+.8*pebble.z);
   vec3 deep=mix(vec3(.055,.17,.165),vec3(.13,.27,.25),smoothstep(.1,.85,side));
   float riffle=texture2D(waveMap,vec2(streamPoint.x*.3,streamPoint.y*.09-waterClock*.11)/2.).z;
   float white=smoothstep(.61,.88,rapid.z*.62+riffle*.42+.1*smoothstep(.55,.95,side));
   diffuseColor.rgb=mix(bed*mix(1.,.62,1.-smoothstep(1.,1.25,side)),mix(deep,vec3(.72,.82,.82),white*.8),wet);`)
   .replace('#include <opaque_fragment>',`
   outgoingLight=mix(outgoingLight,waterLight(outgoingLight,rapid.xy*.55,normalize(cameraPosition-vStream)),wet*(1.-.7*white));
   #include <opaque_fragment>`)
 }
 return stream
}
export function flowing(mesh,offsets){
 const rows=offsets.length,p=mesh.geometry.attributes.position,middle=rows>>1
 const w=offsets.at(-2)[0]>0?offsets.at(-2)[0]:offsets.at(-1)[0],packed=max(1,round(w*4))*32
 const flow=new Float32Array(p.count*2)
 let distance=0
 for(let i=0;i<p.count;i+=rows){
  const c=i+middle
  if(i)distance+=hypot(p.getX(c)-p.getX(c-rows),p.getY(c)-p.getY(c-rows),p.getZ(c)-p.getZ(c-rows))
  for(let j=0;j<rows;j++){
   flow[(i+j)*2]=packed+max(-15,min(15,offsets[j][0]/w))
   flow[(i+j)*2+1]=distance
  }
 }
 mesh.geometry.setAttribute('flow',new T.BufferAttribute(flow,2))
 mesh.material.dispose()
 mesh.material=streamMaterial()
 return mesh
}

let lake
export function lakeMaterial(){
 if(lake)return lake
 lake=new T.MeshLambertMaterial({color:'#2f6d70',side:T.DoubleSide})
 lake.customProgramCacheKey=()=>'mountain-lake'
 lake.onBeforeCompile=s=>{
  Object.assign(s.uniforms,waterUniforms())
  s.vertexShader='varying vec3 vStream;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvStream=(modelMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader=waterCode+'varying vec3 vStream;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 swell=waterWaves(vStream.xz,vec2(.11,.07));
   outgoingLight=waterLight(outgoingLight*(.84+.32*swell.z),swell.xy*.22,normalize(cameraPosition-vStream));
   #include <opaque_fragment>`)
 }
 return lake
}

// Falling sheet. uv.x crosses the fall, uv.y runs from the lip to the pool;
// `size` holds the width and height in metres.
export function fallMaterial(width,height,seed=0){
 return new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
  uniforms:{...waterUniforms(),size:{value:new T.Vector2(width,height)},seed:{value:seed}},
  vertexShader:'varying vec2 fall;\nvoid main(){fall=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:waterCode+`
  varying vec2 fall;
  uniform vec2 size;
  uniform float seed;
  void main(){
   // Water accelerates, so strands stretch and thin out on the way down.
   float drop=sqrt(max(fall.y,.0))*size.y;
   vec2 p=vec2((fall.x-.5)*size.x*(1.+.12*fall.y)+seed*3.7,drop);
   float broad=texture2D(waveMap,vec2(p.x*.46,p.y*.052-waterClock*.42)).z;
   float strand=texture2D(waveMap,vec2(p.x*1.35+.31,p.y*.085-waterClock*.71)).z;
   float grain=texture2D(waveMap,vec2(p.x*.9,p.y*.33-waterClock*1.7)).z;
   float body=broad*.55+strand*.45;
   float side=min(fall.x,1.-fall.x)*2.;
   float torn=smoothstep(0.,.34,side+(strand-.5)*.55);
   float lower=smoothstep(.72,1.,fall.y);
   float clear=smoothstep(.3,.62,body+.2*lower);
   vec3 tone=mix(vec3(.36,.52,.55),vec3(.96,.985,1.),clamp(clear*.85+grain*.35,0.,1.));
   vec3 light=waterSky*.62+waterGlow*.34;
   float alpha=torn*clamp(.3+.62*clear+.14*grain,0.,.97)*(1.-.38*lower);
   gl_FragColor=vec4(tone*light,alpha);
   #include <colorspace_fragment>
  }`})
}

// Spray at the foot of the falls. Its motion lives in the vertex shader:
// nothing is uploaded per frame. `sources` lists [x,y,z,radius,rise].
export function fallMist(sources,each,size){
 const count=sources.length*each,position=new Float32Array(count*3),drift=new Float32Array(count*4)
 let k=0
 for(const [x,y,z,radius,rise] of sources)for(let j=0;j<each;j++,k++){
  position.set([x,y,z],k*3)
  drift.set([j*2.39996,radius*(.35+.65*((j*.618)%1)),rise*(.4+.6*((j*.377)%1)),(j*.713+k*.137)%1],k*4)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(position,3))
 g.setAttribute('drift',new T.BufferAttribute(drift,4))
 const mist=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{waterClock:water.waterClock,waterSky:water.waterSky,size:{value:size}},
  vertexShader:`
  attribute vec4 drift;
  uniform float waterClock,size;
  varying float fade;
  void main(){
   float age=fract(drift.w+waterClock*.31);
   vec3 p=position+vec3(cos(drift.x),0.,sin(drift.x))*drift.y*(.25+age);
   p.y+=drift.z*(age*1.7-age*age*1.1);
   fade=smoothstep(0.,.12,age)*(1.-age);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   // Metres to pixels at the current zoom, for a 900 px high view.
   gl_PointSize=min(180.,size*(.5+age)*projectionMatrix[1][1]*450./max(.1,-eye.z));
  }`,
  fragmentShader:`
  uniform vec3 waterSky;
  varying float fade;
  void main(){
   float r=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(mix(waterSky,vec3(1.),.35*waterSky.g),.3*fade*pow(max(0.,1.-r),1.5));
   #include <colorspace_fragment>
  }`}))
 mist.frustumCulled=false
 mist.renderOrder=3
 return mist
}

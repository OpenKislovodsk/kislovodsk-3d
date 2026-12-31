import * as T from './three.module.min.js'

// Weather over the city. The same four choices give rain, thunder and fog,
// or snowfall, a blizzard and frosty haze when the season is winter.
export const skies=['clear','wet','storm','fog']
const {abs,cos,exp,floor,log,max,min,random,sin}=Math
const mix=(a,b,t)=>a+(b-a)*t
const smooth=(x,a,b)=>{const u=min(1,max(0,(x-a)/(b-a)));return u*u*(3-2*u)}

// Plain numbers, so the city's lighting can ease from one state to another.
export function forecast(kind,winter){
 const w={cloud:0,mist:0,rain:0,snowfall:0,storm:0,gust:0,wet:0}
 if(kind==='wet')Object.assign(w,winter?{cloud:.86,mist:.4,snowfall:.6,gust:.15}:{cloud:.9,mist:.28,rain:.6,gust:.15,wet:1})
 if(kind==='storm')Object.assign(w,winter?{cloud:1,mist:.72,snowfall:1,gust:1}:{cloud:1,mist:.42,rain:1,storm:1,gust:.7,wet:1})
 if(kind==='fog')Object.assign(w,{cloud:.82,mist:1,wet:winter?0:.45})
 return w
}

// Overcast light is weaker, greyer and has almost no shadows. Lamps and
// headlights come on under a storm cloud and in thick fog.
export function overcast(light,w){
 const {cloud,mist,storm}=w,{day}=light
 const grey=new T.Color('#1b212b').lerp(new T.Color('#b4bfc7'),day)
 grey.lerp(new T.Color('#0f141c').lerp(new T.Color('#79858f'),day),storm*.85)
 grey.lerp(new T.Color('#262c35').lerp(new T.Color('#cbd1d3'),day),max(0,mist-.5)*1.7)
 const lamps=(.42*storm+.3*smooth(mist,.6,1))*cloud
 return {...light,...w,
  intensity:light.intensity*(1-.88*cloud),
  ambient:light.ambient*(1-(.1*cloud+.2*storm)*day+.32*cloud*(1-day)),
  tint:light.tint.clone().lerp(new T.Color('#dfe7ee'),cloud*.8),
  upper:light.upper.clone().lerp(new T.Color('#dbe2e8').multiplyScalar(mix(.35,1,day)),cloud*.7),
  haze:light.haze.clone().lerp(grey,cloud),
  night:max(light.night,lamps),
  buildingLight:max(light.buildingLight,lamps)
 }
}

// Distance at which the haze closes. The point being looked at, `reach`
// metres away, always stays readable, and high above the cloud it is clear.
export function visibility(mist,reach,above){
 const low=mist*(1-smooth(above,900,2600))
 return low>0?{share:low,far:max(exp(mix(log(24000),log(190),low)),reach*mix(3.4,2.1,low))}:null
}
export function hazeFog(fog,mist,reach,above){
 const v=visibility(mist,reach,above)
 if(!v)return
 fog.far=min(fog.far,v.far)
 fog.near=min(fog.near,fog.far*mix(.25,.02,v.share),reach*.55)
}

// Drops live in a box that travels with the camera. Their place is a pure
// function of time, so one small constant buffer covers the whole city.
const fall=`
 attribute vec4 seed;
 uniform vec3 nearShift,farShift,box;
 uniform float amount;
 varying float fade;
 varying vec2 spot;
 vec3 place(out float layer){
  layer=step(.58,seed.w);
  float size=mix(1.,3.4,layer);
  vec3 b=box*size;
  vec3 p=mod(seed.xyz*b+(layer>.5?farShift:nearShift),b)-.5*b;
  vec3 edge=abs(p)/b*2.;
  float d=length(p);
  fade=(1.-smoothstep(.72,1.,max(edge.x,max(edge.y,edge.z))))*smoothstep(.7,2.4,d);
  return p;
 }
`
function shower(count,vertex,fragment,uniforms){
 const geometry=new T.InstancedBufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 geometry.setIndex([0,1,2,0,2,3])
 const seed=new Float32Array(count*4)
 let r=20261
 for(let i=0;i<seed.length;i++){r=r*48271%2147483647;seed[i]=r/2147483647}
 geometry.setAttribute('seed',new T.InstancedBufferAttribute(seed,4))
 geometry.instanceCount=0
 const mesh=new T.Mesh(geometry,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:fall+vertex,fragmentShader:fragment}))
 mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=996
 return mesh
}

// Ripples and droplets where the rain meets the ground around the viewer.
function splashes(count,colour){
 const geometry=new T.InstancedBufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3))
 geometry.setIndex([0,2,1,0,3,2])
 const spots=new T.InstancedBufferAttribute(new Float32Array(count*4),4)
 spots.setUsage(T.DynamicDrawUsage)
 geometry.setAttribute('spot',spots)
 const mesh=new T.Mesh(geometry,new T.ShaderMaterial({uniforms:{colour},transparent:true,depthWrite:false,side:T.DoubleSide,
  polygonOffset:true,polygonOffsetFactor:-2,
  vertexShader:`attribute vec4 spot;varying vec2 at;varying float age;
   void main(){at=position.xz;age=spot.w;gl_Position=projectionMatrix*viewMatrix*vec4(spot.xyz+position*(.03+.13*age),1.);}`,
  fragmentShader:`uniform vec3 colour;varying vec2 at;varying float age;
   void main(){
    float r=length(at),ring=smoothstep(.6,.84,r)*(1.-smoothstep(.86,1.,r)),core=(1.-smoothstep(0.,.35,r))*(1.-smoothstep(0.,.3,age));
    float a=(ring*.5+core*.8)*(1.-age);
    if(age<0.||a<.01)discard;
    gl_FragColor=vec4(colour*1.15+.08,a);
   }`}))
 mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=995
 const ages=new Float32Array(count).fill(9)
 return {mesh,update(dt,rain,camera,ground){
  const near=camera.position.y-ground(camera.position.x,camera.position.z)
  mesh.visible=rain>.02&&near<42
  if(!mesh.visible)return
  const live=floor(count*min(1,rain)),{x,z}=camera.position,e=camera.matrixWorld.elements
  const len=Math.hypot(e[8],e[10])||1,ux=-e[8]/len,uz=-e[10]/len
  for(let i=0;i<count;i++){
   ages[i]+=dt/.38
   if(ages[i]>1&&i<live){
    // Mostly in front of the viewer, denser close by.
    const d=1.4+(16+near*.8)*random()**1.5,a=(random()-.5)*2.4
    const u=x+d*(ux*cos(a)-uz*sin(a)),v=z+d*(uz*cos(a)+ux*sin(a))
    ages[i]=ages[i]>2?random():0
    spots.setXYZ(i,u,ground(u,v)+.03,v)
   }
   spots.setW(i,ages[i]>1?-1:ages[i])
  }
  spots.needsUpdate=true
 }}
}

// A strike is one bright pulse with a weak echo, so the screen never strobes.
export function flashAt(age){
 if(age<0||age>1.6)return 0
 const main=age<.05?age/.05:exp(-(age-.05)*6)
 const echo=age>.42?.3*min(1,(age-.42)/.05)*exp(-max(0,age-.47)*5):0
 return min(1,main+echo)
}
function lightning(){
 const segments=46,geometry=new T.BufferGeometry()
 const points=new T.BufferAttribute(new Float32Array(segments*4*3),3),index=[]
 for(let i=0;i<segments;i++)index.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2)
 geometry.setAttribute('position',points);geometry.setIndex(index)
 const material=new T.MeshBasicMaterial({color:0xe9efff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false})
 const mesh=new T.Mesh(geometry,material)
 mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=994
 function strike(camera,ground,distance){
  const e=camera.matrixWorld.elements,look=Math.atan2(-e[8],-e[10])+(random()-.5)*1.1
  const x=camera.position.x+sin(look)*distance,z=camera.position.z+cos(look)*distance
  const base=ground(x,z),top=max(base,camera.position.y)+650+distance*.22
  const ax=cos(look),az=-sin(look),width=distance*.0011
  let n=0
  function path(x,y,z,stop,steps,w,spread){
   for(let i=0;i<steps&&n<segments;i++){
    const h=(y-stop)/(steps-i),s=(random()-.5)*spread
    const u=x+ax*s,v=z+az*s,b=y-h*(.75+.5*random())
    const next=i===steps-1?stop:b,taper=w*(1-.5*i/steps)
    points.setXYZ(n*4,x-ax*taper,y,z-az*taper);points.setXYZ(n*4+1,x+ax*taper,y,z+az*taper)
    points.setXYZ(n*4+2,u-ax*taper,next,v-az*taper);points.setXYZ(n*4+3,u+ax*taper,next,v+az*taper)
    n++;x=u;y=next;z=v
    if(steps>12&&n<segments-8&&random()<.17)path(x,y,z,y-(y-stop)*(.2+.3*random()),6,w*.45,spread*1.5)
   }
  }
  path(x,top,z,base,24,width,distance*.055)
  geometry.setDrawRange(0,n*6);points.needsUpdate=true
 }
 return {mesh,material,strike}
}

export function weatherScene(scene,mobile,{ground,thunder,calm=false}){
 const colour={value:new T.Color()}
 const shared={nearShift:{value:new T.Vector3()},farShift:{value:new T.Vector3()},amount:{value:0},colour}
 const rainBox=new T.Vector3(22,16,22),snowBox=new T.Vector3(17,12,17)
 const rainCount=mobile?2600:7000,snowCount=mobile?2800:7600
 const rainSet={...shared,nearShift:{value:new T.Vector3()},farShift:{value:new T.Vector3()},box:{value:rainBox},lean:{value:new T.Vector3()}}
 const rain=shower(rainCount,`
  uniform vec3 lean;
  void main(){
   float layer;vec3 p=place(layer);
   vec3 way=normalize(lean);
   vec3 side=normalize(cross(way,p)+vec3(1e-5));
   float d=length(p),length_=mix(.42,1.1,layer)*(.75+.5*seed.w);
   vec3 world=cameraPosition+p+way*position.y*.5*length_+side*position.x*max(.004,d*.00085);
   spot=position.xy;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,`
  uniform vec3 colour;varying float fade;varying vec2 spot;
  void main(){
   float a=fade*.5*(1.-abs(spot.x)*.6)*(1.-spot.y*spot.y);
   if(a<.01)discard;
   gl_FragColor=vec4(colour*1.12+.1,a);
  }`,rainSet)
 const snowSet={...shared,nearShift:{value:new T.Vector3()},farShift:{value:new T.Vector3()},box:{value:snowBox},time:{value:0}}
 const snow=shower(snowCount,`
  uniform float time;
  void main(){
   float layer;vec3 p=place(layer);
   float k=seed.w*43.;
   p+=.22*vec3(sin(time*1.1+k),.3*sin(time*.9+k*1.7),cos(time*.8+k*2.3));
   vec4 view=viewMatrix*vec4(cameraPosition+p,1.);
   float size=(.011+.013*fract(k))*mix(1.,2.1,layer);
   view.xy+=position.xy*max(size,-view.z*.0017);
   spot=position.xy;
   gl_Position=projectionMatrix*view;
  }`,`
  uniform vec3 colour;varying float fade;varying vec2 spot;
  void main(){
   float a=fade*.9*(1.-smoothstep(.35,1.,length(spot)));
   if(a<.01)discard;
   gl_FragColor=vec4(min(vec3(1.),colour*1.25+.12),a);
  }`,snowSet)
 rain.name='Дождь';snow.name='Снегопад'
 const splash=splashes(mobile?70:190,colour),bolt=lightning()
 scene.add(rain,snow,splash.mesh,bolt.mesh)
 const still=calm||typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
 let last,strikeAt=Infinity,struck=-Infinity,rumble=null,flash=0,gustClock=0
 const fallen={rain:new T.Vector3(),snow:new T.Vector3()},wind=new T.Vector3()
 const wrap=(v,b,cam,size)=>{const o=(v-cam)%(b*size);return o<0?o+b*size:o}
 function move(set,box,travel,camera){
  const c=camera.position
  for(const [name,size] of [['nearShift',1],['farShift',3.4]])set[name].value.set(
   wrap(travel.x,box.x,c.x,size),wrap(travel.y,box.y,c.y,size),wrap(travel.z,box.z,c.z,size))
 }
 // state: numbers from forecast(), haze: the colour of the fog.
 function update(t,camera,state,haze,above){
  const dt=last==null?0:max(0,min(.1,t-last));last=t
  const open=1-smooth(above,500,1300)
  const wet=state.rain*open,white=state.snowfall*open
  haze.getRGB(colour.value,T.SRGBColorSpace)
  gustClock+=dt
  const gust=state.gust*(.75+.25*sin(gustClock*.7)*sin(gustClock*.23+1))
  rain.visible=wet>.01;snow.visible=white>.01
  if(rain.visible){
   wind.set(1.2+5*gust,-(9+3*state.rain),.6+2*gust)
   fallen.rain.addScaledVector(wind,dt)
   rainSet.lean.value.copy(wind)
   rain.geometry.instanceCount=floor(rainCount*min(1,wet))
   move(rainSet,rainBox,fallen.rain,camera)
  }
  if(snow.visible){
   wind.set(.35+7.5*gust,-(1.05+1.3*gust),.2+3*gust)
   fallen.snow.addScaledVector(wind,dt)
   snowSet.time.value=gustClock%1000
   snow.geometry.instanceCount=floor(snowCount*min(1,white))
   move(snowSet,snowBox,fallen.snow,camera)
  }
  for(const v of Object.values(fallen))for(const a of ['x','y','z'])if(abs(v[a])>1e6)v[a]=0
  splash.update(dt,wet,camera,ground)
  // Thunder follows the flash by the time sound needs to arrive.
  if(state.storm>.6){
   if(strikeAt===Infinity)strikeAt=t+2.5+3*random()
   if(t>=strikeAt){
    const distance=900+2300*random()
    if(!still)bolt.strike(camera,ground,distance)
    struck=t;strikeAt=t+7+11*random();rumble={at:t+distance/340,distance}
   }
  }else{strikeAt=Infinity;if(state.storm<.05)rumble=null}
  if(rumble&&t>=rumble.at){thunder?.(rumble.distance);rumble=null}
  flash=still?0:flashAt(t-struck)*state.storm
  bolt.mesh.visible=flash>.02&&above<4000;bolt.material.opacity=min(1,flash*1.3)
  return flash
 }
 return {update,get active(){return rain.visible||snow.visible||flash>0||strikeAt<Infinity||!!rumble},rain,snow,splash:splash.mesh}
}

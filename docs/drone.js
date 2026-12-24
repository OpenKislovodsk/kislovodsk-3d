const {max,min,sin,cos,PI}=Math
const clamp=(v,a,b)=>max(a,min(v,b))

export const MACH=1235 // Fixed reference for horizontal ground speed, km/h.
export function drone({camera,pilot,attitude}){
 return {move({right,forward,lift,turn,tilt,zoom,velocity,target,dt}){
  if(!dt)return
  let {X,Z,dist,yaw,pitch,cruise}=camera.read()
  // Blend a brief acceleration response with a milder cruising attitude.
  const blend=-Math.expm1(-dt/.13)
  const lean=(i,degrees)=>{
   const v=velocity[i],push=clamp(target[i],-1,1)-v
   const response=v*.42+(v*push>=0?push:0)
   return response*pilot.lean*degrees*PI/180
  }
  attitude.nose+=(lean(1,8)-attitude.nose)*blend
  attitude.bank+=(lean(0,10)-attitude.bank)*blend
  // Keep the existing vertical/zoom gain. Horizontal distances are in metres.
  const speed=.4*(1+(pilot.kph-110)/300)
  const scale=min(MACH,pilot.kph)/3.6/max(1,Math.hypot(right,forward)/dt)
  // The aircraft is the pivot. The bounded map target follows its heading.
  const angle=turn*1.1,mid=yaw+angle/2
  yaw+=angle
  const dx=scale*(right*cos(mid)-forward*sin(mid))
  const dz=-scale*(right*sin(mid)+forward*cos(mid))
  // An initial map orbit can already put the eye outside the survey.
  // Allow travel back in, without snapping it to the boundary.
  cruise.x=clamp(cruise.x+dx,min(-11360,cruise.x),max(6820,cruise.x))
  cruise.z=clamp(cruise.z+dz,min(-7300,cruise.z),max(6250,cruise.z))
  if(lift){
   const climb=max(clamp(dist*.25,12,240),cruise.y*.65)*speed
   cruise.y=min(42000000,cruise.y+lift*climb)
  }
  if(zoom)dist=clamp(dist*Math.exp(zoom*.85*speed),42,6800)
  if(tilt)pitch=clamp(pitch+tilt*.75,.15,1.5707)
  const reach=dist*cruise.lens*cos(pitch)
  X=cruise.x-reach*sin(yaw)
  Z=cruise.z-reach*cos(yaw)
  camera.write({X,Z,dist,yaw,pitch})
 }}
}

// Measure horizontal path length over elapsed time, independent of gaze.
export function groundSpeed(){
 const samples=[]
 let path=0
 return function sample(t,position){
  const last=samples.at(-1)
  if(!position||!last||t-last.t>500){
   path=0
   samples.length=0
   if(position)samples.push({t,x:position.x,z:position.z,path})
   return 0
  }
  if(t>last.t){
   const {x,z}=position
   path+=Math.hypot(x-last.x,z-last.z)
   samples.push({t,x,z,path})
   while(samples.length>2&&samples[1].t<=t-160)samples.shift()
  }
  const start=samples[0],end=samples.at(-1)
  return end===start?0:3600*(end.path-start.path)/(end.t-start.t)
 }
}

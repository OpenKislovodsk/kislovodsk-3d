const {max,min,sin,cos,PI}=Math
const clamp=(v,a,b)=>max(a,min(v,b))

export const MACH=1235 // Fixed reference for horizontal ground speed, km/h.
export function drone({camera,pilot,attitude}){
 return {move({right,forward,lift,turn,tilt,zoom,velocity,target,dt,cruising=false}){
  if(!dt)return
  let {X,Z,dist,yaw,pitch,cruise}=camera.read()
  if(cruising){
   right=0;forward=dt
   // Leave enough room for a banked turn even at the highest speed.
   const margin=min(cruise.x+11360,6820-cruise.x,cruise.z+7300,6250-cruise.z)
   const range=max(35,pilot.kph/3.6*1.6)
   if(margin<range*1.4){
    const delta=Math.atan2(cruise.x,cruise.z)-yaw
    const inward=clamp(Math.atan2(sin(delta),cos(delta))*1.6,-1,1)
    const weight=clamp((1.4*range-margin)/(.4*range),0,1)
    turn+=weight*(inward*dt-turn)
   }
  }
  // Blend a brief acceleration response with a milder cruising attitude.
  const blend=-Math.expm1(-dt/.13)
  const lean=(i,degrees)=>{
   const v=velocity[i],push=clamp(target[i],-1,1)-v
   const response=v*.42+(v*push>=0?push:0)
   return response*pilot.lean*degrees*PI/180
  }
  attitude.nose+=(lean(1,8)-attitude.nose)*blend
  const bank=cruising?-turn/dt*pilot.lean*10*PI/180:lean(0,10)
  attitude.bank+=(bank-attitude.bank)*blend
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

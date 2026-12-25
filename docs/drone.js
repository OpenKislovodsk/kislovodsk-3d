import {resortWest,resortEast,resortNorth,resortSouth} from './resort-roads.js?v=3'
import {maraWest,maraNorth,maraSouth} from './mara.js?v=6'
import {airportWest,airportEast,airportNorth} from './airport.js?v=1'
import {clampMap,south,west,plateauWest,labWest,labNorth,labSouth,gumWest,gumNorth,gumSouth} from './jily.js?v=26'
const {max,min,sin,cos,PI}=Math
const clamp=(v,a,b)=>max(a,min(v,b))

export const MACH=1235 // Fixed reference for horizontal ground speed, km/h.
export const margin=(x,z)=>Math.max(min(x-resortWest,resortEast-x,z-resortNorth,resortSouth-z),min(x-airportWest,airportEast-x,z-airportNorth,-7300-z),min(x-6820,airportEast-x,z-airportNorth,-6000-z),min(x-maraWest,-x-45300,z-maraNorth,maraSouth-z),min(x-gumWest,-x-11360,z-gumNorth,gumSouth-z),min(x+11360,6820-x,z+7300,6250-z),min(x-west,-x,z-6250,south-z),min(x-plateauWest,-x,z-6250,25200-z),min(x-labWest,-x,z-labNorth,labSouth-z))
export const cloudBand=(plane,kph)=>plane?max(48,kph/3.6*1.45):max(27,kph/3.6*4.2)
export function drone({camera,pilot,attitude,quad=()=>false}){
 return {move({right,forward,lift,turn,tilt,zoom,velocity,target,dt,cruising=false}){
  if(!dt)return
  let {X,Z,dist,yaw,pitch,cruise}=camera.read()
  if(cruising){
   right=0;forward=dt
   // Leave enough room for a banked turn even at the highest speed.
   const remaining=margin(cruise.x,cruise.z)
   const range=max(35,pilot.kph/3.6*1.6)
   if(remaining<range*1.4)cruise.returning=true
   if(remaining>cloudBand(true,pilot.kph)*3.3)cruise.returning=false
   if(cruise.returning){
    const delta=Math.atan2(cruise.x,cruise.z)-yaw
    const inward=clamp(Math.atan2(sin(delta),cos(delta))*1.6,-1,1)
    turn=inward*dt
   }
  }
  // Blend a brief acceleration response with a milder cruising attitude.
  const blend=-Math.expm1(-dt/.13)
  const lean=(i,degrees)=>{
   const v=velocity[i],push=clamp(target[i],-1,1)-v
   const response=v*.42+(v*push>=0?push:0)
   return response*pilot.lean*degrees*PI/180
  }
  // A camera quad pitches into motion and lifts its nose while braking.
  const fpv=i=>clamp(velocity[i]*.68+(target[i]-velocity[i])*1.75,-1,1)*pilot.lean*15*PI/180
  attitude.nose+=((quad()?fpv(1):lean(1,8))-attitude.nose)*blend
  const bank=cruising?-turn/dt*pilot.lean*10*PI/180:quad()?fpv(0):lean(0,10)
  attitude.bank+=(bank-attitude.bank)*blend
  // Keep the existing vertical/zoom gain. Horizontal distances are in metres.
  const speed=.4*(1+(pilot.kph-110)/300)
  const scale=min(MACH,pilot.kph)/3.6/max(1,Math.hypot(right,forward)/dt)
  // The aircraft is the pivot. The bounded map target follows its heading.
  const angle=turn*1.1,mid=yaw+angle/2
  yaw+=angle
  let dx=scale*(right*cos(mid)-forward*sin(mid))
  let dz=-scale*(right*sin(mid)+forward*cos(mid))
  // Carry a hovering helicopter through the whiteout even after key release.
  if(!cruising){
   const edge=margin(cruise.x,cruise.z)
   if(edge<cloudBand(false,pilot.kph))cruise.returning=true
   if(edge>cloudBand(false,pilot.kph)*3.3)cruise.returning=false
   if(cruise.returning){
    const gain=scale*dt/Math.hypot(cruise.x,cruise.z)
    dx=-cruise.x*gain;dz=-cruise.z*gain
   }
  }
  ;[cruise.x,cruise.z]=clampMap(cruise.x+dx,cruise.z+dz)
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

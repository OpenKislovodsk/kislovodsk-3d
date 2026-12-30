import {controlFlight,enterFlight,top} from './flight-control.js?v=2113'
import {resortWest,resortEast,resortNorth,resortSouth} from './resort-roads.js?v=4'
import {maraWest,maraNorth,maraSouth} from './mara.js?v=7'
import {airportWest,airportEast,airportNorth} from './airport.js?v=7'
import {south,west,plateauWest,labWest,labNorth,labSouth,gumWest,gumNorth,gumSouth} from './jily.js?v=37'
import {elbrusAir} from './elbrus-places.js?v=4'
const {max,min,sin,cos,PI}=Math
const clamp=(v,a,b)=>max(a,min(v,b))

export const MACH=1235 // Fixed reference for horizontal ground speed, km/h.
// The flight area is a union. Shared edges between adjacent surveys are not
// cloud walls, even when the aircraft flies exactly along a tile boundary.
const regions=[
 elbrusAir,
 [resortWest,resortEast,resortNorth,resortSouth],
 [airportWest,airportEast,airportNorth,-7300],[6820,airportEast,airportNorth,-6000],
 [maraWest,gumWest,maraNorth,maraSouth],[gumWest,-11360,gumNorth,gumSouth],
 [-11360,6820,-7300,6250],[west,0,6250,south],
 [plateauWest,0,6250,25200],[labWest,0,labNorth,labSouth]
]
const inside=(x,z)=>regions.some(([l,r,t,b])=>x>=l&&x<=r&&z>=t&&z<=b)
// A wide map view can put the camera beyond the surveyed area.
export function flightStart(x,z){
 if(inside(x,z))return [x,z]
 let distance=Infinity,point
 for(const [l,r,t,b] of regions){
  const u=clamp(x,l,r),v=clamp(z,t,b)
  const d=Math.hypot(u-x,v-z)
  if(d<distance){distance=d;point=[u,v]}
 }
 return point
}
const edges=[]
for(const [l,r,t,b] of regions){
 for(const [x,z,u,v,dx,dz] of [[l,t,r,t,0,-1],[l,b,r,b,0,1],[l,t,l,b,-1,0],[r,t,r,b,1,0]]){
  const horizontal=z===v
  const cuts=[horizontal?x:z,horizontal?u:v]
  for(const region of regions){
   for(const value of horizontal?region.slice(0,2):region.slice(2)){
    if(value>cuts[0]&&value<cuts[1])cuts.push(value)
   }
  }
  cuts.sort((a,b)=>a-b)
  for(let i=1;i<cuts.length;i++){
   const start=cuts[i-1],end=cuts[i],mid=(start+end)/2
   if(start===end||inside((horizontal?mid:x)+dx,(horizontal?z:mid)+dz))continue
   edges.push(horizontal?[start,end,z,z]:[x,x,start,end])
  }
 }
}
export function margin(x,z){
 let nearest=Infinity
 for(const [l,r,t,b] of edges){
  const dx=x-clamp(x,l,r),dz=z-clamp(z,t,b)
  nearest=min(nearest,dx*dx+dz*dz)
 }
 return Math.sqrt(nearest)*(inside(x,z)?1:-1)
}
export const cloudBand=(plane,kph)=>plane?max(48,kph/3.6*1.45):max(27,kph/3.6*4.2)
export function drone({camera,pilot,attitude,quad=()=>false,surface,floor=surface}){
 return {stop(){
  const cruise=camera.read().cruise
  if(cruise)cruise.yawRate=0
 },move({right,forward,lift,turn,tilt,zoom,velocity,target,dt,cruising=false,autopilot=false}){
  if(!dt)return
  let {X,Z,dist,yaw,pitch,cruise}=camera.read()
  if(!inside(cruise.x,cruise.z)){
   ;[cruise.x,cruise.z]=flightStart(cruise.x,cruise.z)
  }
  if(cruising){
   right=0;forward=dt
   // Leave enough room for a banked turn even at the highest speed.
   const remaining=margin(cruise.x,cruise.z)
   const range=max(35,pilot.kph/3.6*1.6)
   if(remaining<range*1.4)cruise.returning=true
   if(remaining>cloudBand(true,pilot.kph)*3.3)cruise.returning=false
   if(!autopilot){
    // Integrate the turn rate, including the coast after releasing the stick.
    const demand=clamp(turn/dt,-1,1),tau=.34
    const diff=demand-(cruise.yawRate??0),gain=-Math.expm1(-dt/tau)
    cruise.yawRate=demand-diff*(1-gain)
    turn=demand*dt-diff*tau*gain
   }
   if(cruise.returning){
    cruise.yawRate=0
    const reverse=cos(cruise.pathPitch??0)<0
    const delta=Math.atan2(cruise.x,cruise.z)-yaw-(reverse?PI:0)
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
  attitude.nose+=((cruising?0:quad()?fpv(1):lean(1,8))-attitude.nose)*blend
  // Lateral braking must not roll the camera past the horizon. The
  // airframe still leans during the manoeuvre and eases back to level.
  const bank=cruising?-turn/dt*pilot.lean*10*PI/180:quad()?lean(0,15):lean(0,10)
  attitude.bank+=(bank-attitude.bank)*blend
  // The zoom gain is independent of the aircraft’s vertical speed.
  const speed=.4*(1+(pilot.kph-110)/300)
  const airspeed=min(MACH,pilot.kph)/3.6
  let scale=airspeed/max(1,Math.hypot(right,forward)/dt)
  if(cruising&&!autopilot){
   // Resolve speed along the nose. Unlike rotor lift, climb depends on
   // airspeed and pitch, never on camera zoom or altitude above the map.
   // Pitch is continuous through both poles. On release settle to the
   // nearest horizontal attitude, including inverted flight.
   const before=cruise.pathPitch??0
   const demand=cruise.returning?0:clamp((lift||0)/dt,-1,1)
   const level=Math.round(before/PI-Math.sign(before)*1e-10)*PI
   const recovery=clamp((level-before)*(-Math.expm1(-dt/.13)),-dt*1.35,dt*1.35)
   cruise.pathPitch=before+(Math.abs(demand)>.005?demand*dt*PI/4:recovery)
   if(floor&&cruise.y>=top&&demand>0)cruise.pathPitch=level
   const angle=(before+cruise.pathPitch)*.5
   scale=airspeed*cos(angle)
   const turnAngle=cruise.pathPitch-before
   const vertical=airspeed*sin(angle)
   if(floor&&Math.abs(turnAngle)>1e-8){
    // Интегрируем вертикальную скорость на дуге, включая переход через предел набора.
    const limit=Math.asin(min(1,85/airspeed))
    const integral=theta=>{
     const a=theta-2*PI*Math.floor(theta/(2*PI))
     const t=a<=PI?a:2*PI-a
     const edge=min(t,PI-t,limit)
     const climb=airspeed*(1-cos(edge))
     if(t<=limit)return climb
     const plateau=min(85,airspeed)*(min(t,PI-limit)-limit)
     return t<=PI-limit?climb+plateau:2*airspeed*(1-cos(limit))+plateau-climb
    }
    cruise.y=min(top,cruise.y+dt*(integral(cruise.pathPitch)-integral(before))/turnAngle)
   }else if(angle)cruise.y=min(top,cruise.y+(floor?clamp(vertical,-85,85):vertical)*dt)
  }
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
  if(floor){
   if(cruise.vertical==null)enterFlight(cruise,floor,cruising)
   const heading=controlFlight(cruise,dx,dz,yaw,dt,cruising&&!autopilot?0:lift||0,cruising,surface,floor,target[3],quad())
   if(heading!==yaw){
    attitude.bank+=(yaw-heading)/dt*blend*.18
    yaw=heading
   }
  }
  const x=floor?cruise.x:cruise.x+dx,z=floor?cruise.z:cruise.z+dz
  if(inside(x,z)){
   cruise.x=x;cruise.z=z
  }else{
   // A turn begun right on the boundary needs a free inward heading.
   let inward=Math.atan2(cruise.x,cruise.z)
   const step=Math.abs(scale)*dt
   if(!inside(cruise.x-step*sin(inward),cruise.z-step*cos(inward))){
    const [l,r,t,b]=regions.find(([l,r,t,b])=>cruise.x>=l&&cruise.x<=r&&cruise.z>=t&&cruise.z<=b)
    inward=Math.atan2(cruise.x-(l+r)/2,cruise.z-(t+b)/2)
   }
   cruise.returning=true
   if(cruising)yaw=inward+(scale<0?PI:0)
   cruise.x-=step*sin(inward)
   cruise.z-=step*cos(inward)
  }
  if(!floor&&lift&&(!cruising||autopilot))cruise.y=min(top,cruise.y+lift*(cruising?85:24))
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

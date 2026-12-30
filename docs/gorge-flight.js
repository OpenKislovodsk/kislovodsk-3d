import {birchRiver} from './gorge-lines.js?v=3'
import {top} from './flight-control.js?v=2113'
import {margin} from './drone.js?v=2113'

export const scenicModes={
 paraglider:{name:'Параплан',speed:36,max:60,step:4,clearance:105,turn:.68,climb:3.2,descent:4.2},
 balloon:{name:'Воздушный шар',speed:14,max:24,step:2,clearance:155,turn:.31,climb:2.2,descent:2.8}
}
export const scenic=id=>Object.hasOwn(scenicModes,id)

const {sin,cos,atan2,hypot,min,max}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
const bearing=(x,z,u,v)=>atan2(x-u,z-v)
const angle=a=>atan2(sin(a),cos(a))

// Follow the surveyed river axis. A look-ahead along its length cuts across
// minor bends and avoids oscillation at closely spaced survey points.
const path=[]
let length=0
for(let i=0;i<birchRiver.length;i+=2){
 const x=birchRiver[i],z=birchRiver[i+1],last=path.at(-1)
 if(last)length+=hypot(x-last.x,z-last.z)
 path.push({x,z,d:length})
}
function closest(x,z){
 let best=Infinity,point=path[0]
 for(const p of path){
  const d=(x-p.x)**2+(z-p.z)**2
  if(d<best){best=d;point=p}
 }
 return point
}
function ahead(point,direction,range){
 const d=clamp(point.d+direction*range,0,length)
 const i=path.findIndex(p=>p.d>=d)
 if(!i)return path[0]
 const a=path[i-1],b=path[i],t=(d-a.d)/(b.d-a.d)
 return {x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)}
}

export function gorgeFlight({camera,pilot,floor},id){
 const spec=scenicModes[id]
 let auto=true,direction=1,heading,clearance,velocity
 function safe(x,z){
  let y=floor(x,z)
  for(const dx of [-10,10])for(const dz of [-10,10])y=max(y,floor(x+dx,z+dz))
  return y+14
 }
 function start(target){
  const {cruise:c}=camera.read()
  const p=target?closest(...target):closest(-2370,2240)
  direction=p.d>length-180?-1:1
  const next=ahead(p,direction,135)
  heading=bearing(p.x,p.z,next.x,next.z)
  clearance=spec.clearance
  velocity=spec.speed/3.6
  auto=true
  Object.assign(c,{x:p.x,z:p.z,y:min(top,safe(p.x,p.z)+clearance),vertical:0})
  camera.write({...camera.read(),X:p.x,Z:p.z,yaw:heading,pitch:.45,dist:100})
 }
 function toggle(){
  auto=!auto
  if(auto){
   const {cruise:c,yaw}=camera.read()
   const p=closest(c.x,c.z),next=ahead(p,1,120)
   direction=Math.abs(angle(bearing(p.x,p.z,next.x,next.z)-yaw))<Math.PI/2?1:-1
  }
 }
 function move({dt,turn=0,lift=0}){
  if(!dt)return
  const view=camera.read(),c=view.cruise
  if(!c)return
  const {x,z,y}=c
  if(Math.abs(turn)>.0001)auto=false
  if(auto){
   const p=closest(x,z)
   if((direction>0&&p.d>length-90)||(direction<0&&p.d<90))direction*=-1
   const next=ahead(p,direction,id==='balloon'?170:95)
   const error=angle(bearing(x,z,next.x,next.z)-heading)
   heading+=clamp(error,-spec.turn*dt,spec.turn*dt)
  }else heading+=turn*spec.turn
  if(margin(x,z)<90)heading+=clamp(angle(bearing(x,z,0,0)-heading),-dt,dt)
  velocity+=(pilot.kph/3.6-velocity)*(-Math.expm1(-dt/(id==='balloon'?3.2:.85)))
  const distance=velocity*dt
  const nx=x-distance*sin(heading),nz=z-distance*cos(heading)
  if(margin(nx,nz)>20){c.x=nx;c.z=nz}
  // Vertical input changes the desired clearance. The forward sample
  // anticipates a rising wall and the local envelope protects the basket.
  clearance=clamp(clearance+(lift>0?spec.climb:-spec.descent)*Math.abs(lift),18,520)
  const bottom=safe(c.x,c.z)
  const aheadY=safe(c.x-65*sin(heading),c.z-65*cos(heading))
  const goal=min(top,max(bottom+clearance,aheadY+30))
  const rate=clamp((goal-y)*.24,-spec.descent,spec.climb)
  c.y=clamp(y+rate*dt,bottom,top)
  c.vertical=(c.y-y)/dt
  const reach=view.dist*c.lens*cos(view.pitch)
  camera.write({...view,yaw:heading,X:c.x-reach*sin(heading),Z:c.z-reach*cos(heading)})
 }
 function restore(yaw){
  const {cruise:c}=camera.read()
  heading=yaw
  const bottom=safe(c.x,c.z)
  c.y=clamp(c.y,bottom+18,top)
  clearance=clamp(c.y-bottom,18,520)
  velocity=pilot.kph/3.6
  camera.write({...camera.read(),yaw})
  auto=false
 }
 return {
  start,move,toggle,restore,
  get auto(){return auto},
  snapshot(){return {auto,direction,heading,clearance,velocity}},
  resume(data){
   if(typeof data?.auto!=='boolean'||![1,-1].includes(data.direction)||
    ![data.heading,data.clearance,data.velocity].every(Number.isFinite)||
    data.clearance<18||data.clearance>520||data.velocity<0||data.velocity>spec.max/3.6)return false
   const view=camera.read(),c=view.cruise
   if(!c)return false
   ;({auto,direction,heading,clearance,velocity}=data)
   c.y=clamp(c.y,safe(c.x,c.z),top)
   camera.write({...view,yaw:heading})
   return true
  }
 }
}

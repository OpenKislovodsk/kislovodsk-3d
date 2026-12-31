import * as T from './three.module.min.js'
import {runwayLength,runwayPoint,runwayElevation,runwayDistance} from './kmv-flights.js?v=21323'
import {top,controlFlight} from './flight-control.js?v=2113'
import {airportWest,airportEast,airportNorth} from './airport.js?v=7'

const {sin,cos,atan2,min,max,PI,abs}=Math
const {clamp,lerp,smoothstep}=T.MathUtils
const gate=3900,contact=300,flare=120,slope=Math.tan(PI/60)
const gearHeight=2.62+.18
const begin=runwayPoint(0),end=runwayPoint(runwayLength)
const axis=new T.Vector2(end.x-begin.x,end.z-begin.z).normalize()
const runwayHeading=sign=>atan2(-axis.x*sign,-axis.y*sign)
const centre=runwayPoint(runwayLength/2)
export const canLand=p=>runwayDistance(p.x,p.z)<=12000

// Distance along the selected runway, measured from its threshold.
function station(f,d){
 return f.sign===1?d:runwayLength-d
}
function glide(f,d){
 const remaining=max(0,contact-d)
 const rise=remaining<flare?remaining**2/(2*flare):remaining-flare/2
 return runwayElevation(station(f,max(0,d)))+gearHeight+rise*slope
}
function vectorPath(f,p){
 const start=new T.Vector2(p.x,p.z)
 const target=runwayPoint(station(f,-gate))
 const end=new T.Vector2(target.x,target.z)
 const reach=clamp(start.distanceTo(end)*.35,450,1700)
 const a=start.clone().addScaledVector(new T.Vector2(-sin(f.yaw),-cos(f.yaw)),reach)
 a.clamp(new T.Vector2(airportWest,airportNorth),new T.Vector2(airportEast,-7300))
 const b=end.clone().addScaledVector(axis,-f.sign*550)
 const path=new T.CurvePath()
 const join=new T.CubicBezierCurve(start,a,b,end)
 // At high altitude, add descending circuits tangent to the final leg.
 path.add(join)
 const excess=p.y-glide(f,-gate)-join.getLength()*.16
 if(excess>0){
  const radius=1450,side=f.sign
  const normal=new T.Vector2(-axis.y,axis.x)
  const pivot=end.clone().addScaledVector(normal,radius)
  const angle=atan2(-normal.y,-normal.x)
  const turns=Math.ceil(excess/(2*PI*radius*.16))
  for(let i=0;i<turns;i++)path.add(new T.ArcCurve(pivot.x,pivot.y,radius,angle,angle+side*2*PI,side<0))
 }
 return path
}

export function beginApproach(p,yaw,kph){
 const sign=(p.x-centre.x)*axis.x+(p.z-centre.z)*axis.y<0?1:-1
 const f={sign,runway:sign===1?'12':'30',yaw,speed:clamp(kph/3.6,65,165),stage:'vector',distance:0}
 // Capture the glide path directly if already aligned with the runway.
 const along=(p.x-begin.x)*axis.x+(p.z-begin.z)*axis.y
 const d=station(f,along)
 const cross=(p.z-begin.z)*axis.x-(p.x-begin.x)*axis.y
 if(d>=-gate&&d<-600&&abs(cross)<45&&abs(p.y-glide(f,d))<35&&
    cos(yaw-runwayHeading(sign))>.985&&f.speed<105){
  f.stage='final'
  f.distance=d
  f.offset=cross
  f.error=p.y-glide(f,d)
  f.captureEnd=d+500
  return f
 }
 f.origin={x:p.x,z:p.z,y:p.y,yaw}
 f.path=vectorPath(f,p)
 f.length=f.path.getLength()
 f.initial=p.y
 return f
}

// The vector leg is deterministic. Save its origin rather than its Three.js
// curves or a sampled polyline to keep the checkpoint small.
export function snapshotApproach(f){
 const {stage,sign,yaw,speed,distance,offset,error,captureEnd,lift,origin}=f
 return {stage,sign,yaw,speed,distance,offset,error,captureEnd,lift,origin:stage==='vector'?origin:undefined}
}

export function resumeApproach(data){
 if(!data||!['vector','final','roll','parked','takeoff','around'].includes(data.stage)||
  ![1,-1].includes(data.sign)||![data.yaw,data.speed,data.distance].every(Number.isFinite)||
  data.speed<0||data.speed>185||data.distance< -gate)return null
 const {stage,sign,yaw,speed,distance,offset,error,captureEnd,lift,origin}=data
 const f={stage,sign,yaw,speed,distance,runway:sign===1?'12':'30'}
 if(stage==='vector'){
  if(!origin||![origin.x,origin.z,origin.y,origin.yaw].every(Number.isFinite)||
   !canLand(origin)||origin.y< -880||origin.y>top||distance<0)return null
  f.origin=origin
  f.path=vectorPath({sign,yaw:origin.yaw},origin)
  f.length=f.path.getLength()
  f.initial=origin.y
  if(!f.length||distance>f.length)return null
 }else{
  if(distance>runwayLength||stage==='parked'&&speed!==0)return null
  if(captureEnd!=null){
   if(![captureEnd,offset,error].every(Number.isFinite)||captureEnd< -gate||captureEnd>0||
    abs(offset)>45||abs(error)>35)return null
   Object.assign(f,{offset,error,captureEnd})
  }
  if(lift!=null){
   if(!Number.isFinite(lift)||lift<0||lift>150)return null
   f.lift=lift
  }
 }
 return f
}

export function depart(f){
 if(f.stage==='parked')f.stage='takeoff'
 else if(f.stage!=='roll'&&f.stage!=='takeoff')f.stage='around'
}

export function stepApproach(f,p,dt,floor){
 const {stage}=f
 let speed=0
 if(stage==='vector')speed=lerp(105,185,smoothstep(f.length-f.distance,2500,6500))
 if(stage==='final')speed=lerp(79,65,smoothstep(-f.distance,0,gate))
 if(stage==='takeoff')speed=85
 if(stage==='around')speed=115
 const acceleration=stage==='roll'?3.2:stage==='takeoff'?6.5:7
 const previous=f.speed
 f.speed+=clamp(speed-f.speed,-acceleration*dt,acceleration*dt)
 const travel=(previous+f.speed)*dt/2
 if(stage==='around'){
  f.yaw=controlFlight(p,-sin(f.yaw)*travel,-cos(f.yaw)*travel,f.yaw,dt,dt*.2,true,floor,floor)
  p.gear=max(0,(p.gear??0)-dt*.4)
  p.landingPitch=.12
  return p.y-floor(p.x,p.z)>160&&p.gear===0
 }
 if(stage==='vector'){
  f.distance=min(f.length,f.distance+travel)
  const u=f.distance/f.length
  const point=f.path.getPointAt(u),dir=f.path.getTangentAt(u)
  p.x=point.x;p.z=point.y
  f.yaw=atan2(-dir.x,-dir.y)
  const target=lerp(f.initial,glide(f,-gate),u)
  p.y=min(top,max(floor(p.x,p.z)+lerp(12,35,smoothstep(u,0,.1)),target))
  p.gear=smoothstep(f.distance,f.length-1500,f.length-500)
  if(u<1)return false
  f.distance=-gate
  f.stage='final'
 }else f.distance+=travel
 const d=f.distance
 const capture=f.captureEnd?1-smoothstep(d,f.captureEnd-500,f.captureEnd):0
 const point=runwayPoint(station(f,d),capture*(f.offset??0))
 p.x=point.x;p.z=point.z
 f.yaw=runwayHeading(f.sign)
 p.gear=1
 if(f.stage==='final'){
  p.y=glide(f,d)+capture*(f.error??0)
  p.landingPitch=lerp(.025,.085,smoothstep(d,contact-flare,contact))
  if(d>=contact)f.stage='roll'
 }else if(stage==='takeoff'){
  if(f.speed>=68)f.lift=(f.lift??0)+travel*.125
  p.y=runwayElevation(station(f,d))+gearHeight+(f.lift??0)
  p.landingPitch=.125*smoothstep(f.speed,58,70)
  p.gear=1-smoothstep(f.lift??0,12,55)
  return f.lift>=150
 }else{
  p.y=runwayElevation(station(f,d))+gearHeight
  p.landingPitch=.085*(1-smoothstep(d,contact,contact+155))
  if(!f.speed)f.stage='parked'
 }
 // Keep the main wheels on the asphalt as the nose rotates.
 p.y+=1.35*sin(p.landingPitch)*smoothstep(d,contact-flare,contact)
 return false
}

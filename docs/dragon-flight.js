import {inMap} from './jily.js?v=35'
import {top} from './flight-control.js?v=5'

const {sin,cos,min,max,abs,ceil,hypot}=Math
const clamp=(x,a,b)=>max(a,min(x,b))

// The body origin lies between the feet. A roof needs support at both
// feet and beneath the chest. Never treat a tree crown as a landing pad.
export function landingSite(x,z,yaw,level){
 const a=sin(yaw),b=cos(yaw)
 let low=Infinity,high=-Infinity
 for(const [u,v] of [[0,0],[-1.2,.55],[1.2,.55],[0,-1.7],[0,1.7]]){
  const y=level(x+u*b+v*a,z-u*a+v*b)
  if(!Number.isFinite(y))return null
  low=min(low,y);high=max(high,y)
 }
 return high-low<.76?high:null
}

export function dragonPilot(surface,ceiling,site){
 let action=0,launch=0
 function settle(p,y){
  p.y=y;p.grounded=true;p.bank=p.velocity=p.climb=0;launch=0
 }
 function start(p,restoring=false){
  action=launch=0
  p.bank=p.velocity=p.climb=p.action=p.show=0
  const pad=site(p.x,p.z,p.yaw)
  if(pad!=null&&(!restoring||abs(pad-p.y)<.8)){
   settle(p,pad);p.air=0
  }else{
   p.grounded=false;p.air=1
   p.y=max(surface(p.x,p.z)+3,restoring?p.y:ceiling(p.x,p.z)+5)
  }
  return p
 }
 function move(p,input,kph){
  const {dt,forward=0,lift=0,turn=0,right=0}=input
  if(!dt)return
  const steer=clamp((turn-right)/dt,-1,1)
  if(p.grounded){
   if(lift<=0&&forward<=0)return
   p.grounded=false;launch=1.35
  }
  p.yaw+=steer*dt*(1.12-.45*min(1,abs(p.velocity)/30))
  p.bank+=(steer*.48-p.bank)*-Math.expm1(-dt*4)
  const speed=kph/3.6
  const requested=clamp(forward/dt,-.35,1)*speed
  p.velocity+=(requested-p.velocity)*-Math.expm1(-dt*4)
  p.climb+=(clamp(lift/dt,-1,1)*min(21,speed*.62+5)-p.climb)*-Math.expm1(-dt*5)
 }
 function tick(p,dt,moving){
  action=max(0,action-dt)
  p.action=min(1,(2.6-action)*6,action*2.7)
  p.show+=(p.action-p.show)*-Math.expm1(-dt*3.4)
  p.air+=((p.grounded?0:1)-p.air)*-Math.expm1(-dt*(p.grounded?3.2:5.5))
  if(p.grounded)return
  if(!moving){
   p.velocity*=Math.exp(-dt*6);p.climb*=Math.exp(-dt*7);p.bank*=Math.exp(-dt*4)
  }
  const launching=launch>0
  launch=max(0,launch-dt)
  const travel=p.velocity*dt*(launching?1-launch/1.35:1)
  let y=min(top,p.y+dt*(launching?max(7,p.climb):p.climb))
  const n=max(1,ceil(abs(travel)/.72))
  for(let i=0;i<n;i++){
   const x=p.x-sin(p.yaw)*travel/n,z=p.z-cos(p.yaw)*travel/n
   if(!inMap(x,z)){p.velocity=0;break}
   const floor=surface(x,z)
   // Block a horizontal step into a facade. Climb with R to clear it.
   if(floor>y+.55&&floor>p.y+.55){p.velocity=0;break}
   p.x=x;p.z=z
   if(!launching&&p.climb<-.02&&y<=floor+1.12&&abs(p.velocity)<4){
    const pad=site(x,z,p.yaw)
    if(pad!=null&&pad<=p.y+1){settle(p,pad);return}
   }
   y=max(y,min(floor+(launching?0:1.05),p.y+dt*6))
  }
  p.y=y
 }
 return {start,move,tick,signal(){if(action<=.15)action=2.6}}
}

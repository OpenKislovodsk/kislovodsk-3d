import {inMap} from './jily.js?v=37'
import {top} from './flight-control.js?v=2113'
import {strideLength} from './dragon-gait.js?v=21130'

const {sin,cos,min,max,abs,ceil}=Math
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
 let action=0,launch=0,approach=null,descending=false
 let tap=0,tappedAt=0,roll=null,braking=0
 function resetFlight(p){
  tap=braking=0;roll=null
  p.strafe=p.trim=p.spin=p.dip=0
 }
 // A second distinct press within 320 ms starts a descending aileron roll.
 // The view and the wing joints follow the bank, not the full revolution.
 function doubleTap(p,side,now){
  if(p.grounded||launch>0||approach||descending||roll){tap=0;return false}
  const twice=side===tap&&now-tappedAt<=320
  tap=twice?0:side;tappedAt=now
  if(!twice||p.y-surface(p.x,p.z)<11)return false
  roll={side,time:0,speed:max(7,p.velocity)}
  p.strafe=braking=0
  return true
 }
 function footing(p){
  const pad=site.pose?.(p.x,p.z,p.yaw)
  p.restPitch=pad?.pitch??0;p.restRoll=pad?.roll??0
  p.gait.narrow=!!pad?.narrow
 }
 function settle(p,y){
  p.y=y;p.grounded=true;resetFlight(p);p.bank=p.velocity=p.climb=p.pivot=0;launch=0
  approach=null;footing(p)
 }
 function start(p,restoring=false){
  resetFlight(p);action=launch=0;approach=null;descending=false
  p.restPitch=p.restRoll=0
  p.bank=p.velocity=p.climb=p.action=p.show=p.pivot=0
  p.gait={phase:0,weight:0,turn:0}
  const pad=site(p.x,p.z,p.yaw)
  if(pad!=null&&(!restoring||abs(pad-p.y)<.8)){
   settle(p,pad);p.air=0
  }else{
   p.grounded=false;p.air=1
   p.y=max(surface(p.x,p.z)+3,restoring?p.y:ceiling(p.x,p.z)+5)
  }
  return p
 }
 // Only move the feet across continuous support. Small substeps prevent
 // stepping off a roof or crossing a wall when a frame is slow.
 function walk(p,dt){
  const distance=p.velocity*dt,angle=p.pivot*dt
  if(!distance&&!angle)return
  const n=max(1,ceil((abs(distance)+2*abs(angle))/.32))
  for(let i=0;i<n;i++){
   const yaw=p.yaw+angle/n
   const x=p.x-sin(yaw)*distance/n,z=p.z-cos(yaw)*distance/n
   const y=inMap(x,z)?site(x,z,yaw):null
   if(y==null||abs(y-p.y)>.36){
    p.velocity=0
    // Allow turning away from an obstacle while holding forward.
    const here=angle&&distance?site(p.x,p.z,yaw):null
    if(here!=null&&abs(here-p.y)<=.36){
     p.yaw=yaw;p.y=here
     p.gait.phase+=abs(angle/n)*1.6/strideLength
    }else p.pivot=0
    break
   }
   p.x=x;p.y=y;p.z=z;p.yaw=yaw
   p.gait.phase+=(distance||abs(angle)*1.6)/n/strideLength
  }
  footing(p)
 }
 function takeoff(p){
  if(!p.grounded)return
  p.grounded=false;p.pivot=0;launch=1.35;approach=null;descending=false
 }
 function move(p,input,kph){
  const {dt,forward=0,lift=0,turn=0,right=0}=input
  if(!dt)return
  if(roll)return
  descending=(input.target?.[2]??lift/dt)<-.02
  if(!descending)approach=null
  if(approach)return
  const steer=clamp((turn-(p.grounded?right:0))/dt,-1,1)
  if(p.grounded){
   if(descending){p.velocity=p.pivot=0;return}
   if(lift<=0){
    // Keyboard and touch already supply a smoothed displacement per frame.
    const pace=min(3.6,kph/3.6)
    p.velocity=clamp(forward/dt,-1,1)*pace*(forward<0?.625:1)
    p.pivot=steer*1.08
    return
   }
   takeoff(p)
  }
  p.yaw+=steer*dt*(1.12-.45*min(1,abs(p.velocity)/30))
  const side=clamp(right/dt,-1,1),throttle=clamp(forward/dt,-1,1)
  const speed=kph/3.6
  p.bank+=(clamp(steer*.43-side*.36,-.62,.62)-p.bank)*-Math.expm1(-dt*4)
  p.strafe+=(side*min(14,speed*.62)-p.strafe)*-Math.expm1(-dt*5)
  // Brake into a hover first. A sustained pull then backs up slowly.
  braking=throttle<-.08?braking+dt:0
  const pull=max(0,-throttle)
  p.trim+=(pull*.32-p.trim)*-Math.expm1(-dt*5)
  const requested=throttle>=0?throttle*speed:-pull*min(4.5,speed*.2)*clamp((braking-.48)/.44,0,1)
  p.velocity+=(requested-p.velocity)*-Math.expm1(-dt*(braking?7:4))
  p.climb+=(clamp(lift/dt,-1,1)*min(21,speed*.62+5)-p.climb)*-Math.expm1(-dt*5)
 }
 // Hold F over a roof to brake, line up the feet, then settle on the
 // actual roof. The coarse obstacle grid may include a much taller ridge.
 function land(p,dt){
  const dx=approach.x-p.x,dz=approach.z-p.z,r=Math.hypot(dx,dz)
  const step=min(1,dt*4.8/max(r,.001)),base=approach.y
  p.x+=dx*step;p.z+=dz*step
  p.velocity=p.strafe=0;p.trim*=Math.exp(-dt*6);p.bank*=Math.exp(-dt*6)
  const y=p.y-dt*clamp((p.y-base)*5,2.4,12)
  const target=max(base,min(p.y,base+(1-step)*r*.45))
  const next=max(y,target)
  p.climb=(next-p.y)/dt;p.y=next
  if(step===1&&next<=base+.02)settle(p,base)
 }
 function tick(p,dt,moving){
  action=max(0,action-dt)
  p.action=min(1,(2.6-action)*6,action*2.7)
  p.show+=(p.action-p.show)*-Math.expm1(-dt*3.4)
  p.air+=((p.grounded?0:1)-p.air)*-Math.expm1(-dt*(p.grounded?3.2:5.5))
  if(p.grounded){
   if(!moving)p.velocity=p.pivot=0
   walk(p,dt)
   const gait=p.gait,spin=abs(p.pivot)*1.6
   const pivot=spin>abs(p.velocity)?Math.sign(p.pivot):0
   const blend=-Math.expm1(-dt*12)
   gait.weight+=(min(1,max(spin,abs(p.velocity))/.95)-gait.weight)*blend
   gait.turn+=(pivot-gait.turn)*blend
   return
  }
  p.gait.weight=0
  if(!moving&&!roll){
   braking=0;p.strafe*=Math.exp(-dt*6);p.trim*=Math.exp(-dt*5)
   approach=null;descending=false
   p.velocity*=Math.exp(-dt*6);p.climb*=Math.exp(-dt*7);p.bank*=Math.exp(-dt*4)
  }
  const launching=launch>0
  launch=max(0,launch-dt)
  let drop=0
  if(roll){
   const duration=1.28,old=roll.time/duration
   roll.time=min(duration,roll.time+dt)
   const phase=roll.time/duration
   const smooth=t=>t*t*(3-2*t)
   p.velocity=roll.speed;p.climb=0;p.trim=0;p.bank*=Math.exp(-dt*6)
   p.spin=-roll.side*2*Math.PI*smooth(phase)
   p.dip=-.24*Math.sin(phase*Math.PI*2)
   drop=4.2*(smooth(phase)-smooth(old))
   if(phase===1){roll=null;p.spin=p.dip=0}
  }
  const scale=dt*(launching?1-launch/1.35:1)
  const travel=p.velocity*scale,lateral=p.strafe*scale
  let y=min(top,p.y+dt*(launching?max(7,p.climb):p.climb)-drop)
  if(dt>0&&!launching&&descending&&site.approach){
   if(!approach&&y<=surface(p.x,p.z)+7){
    const pad=site.approach(p.x,p.z,p.yaw)
    if(pad&&pad.y<=p.y+.55)approach=pad
   }
   if(approach){land(p,dt);return}
  }
  const n=max(1,ceil(Math.hypot(travel,lateral)/.72))
  const dx=(cos(p.yaw)*lateral-sin(p.yaw)*travel)/n
  const dz=(-sin(p.yaw)*lateral-cos(p.yaw)*travel)/n
  for(let i=0;i<n;i++){
   const x=p.x+dx,z=p.z+dz
   if(!inMap(x,z)){p.velocity=p.strafe=0;break}
   const floor=surface(x,z)
   // Block a horizontal step into a facade. Climb with R to clear it.
   if(floor>y+.55&&floor>p.y+.55){p.velocity=p.strafe=0;break}
   if(drop)y=max(y,min(p.y,floor+1.05+9*Math.abs(sin(p.spin))))
   p.x=x;p.z=z
   if(!launching&&p.climb<-.02&&y<=floor+1.12&&abs(p.velocity)<4){
    const pad=site(x,z,p.yaw)
    if(pad!=null&&pad<=p.y+1&&pad>=y-1.2){settle(p,pad);return}
   }
   y=max(y,min(floor+(launching?0:1.05),p.y+dt*6))
  }
  p.y=y
 }
 return {start,move,tick,takeoff,doubleTap,signal(){if(action<=.15)action=2.6}}
}

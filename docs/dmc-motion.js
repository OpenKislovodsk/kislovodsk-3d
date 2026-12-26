import {drone} from './drone.js?v=521'
import {top} from './flight-control.js?v=5'
import {MathUtils} from './three.module.min.js'

const {min,max,sin,cos,abs,atan2,hypot,ceil}=Math
const {smoothstep,clamp}=MathUtils
export const roadLimit=200,airLimit=1000
export const axles=[-1.297,1.146],halfTrack=.792,radius=.323

// Local -Z is forward. Fit the body to the tyre contact patches, including
// the unequal distances from the model origin to the front and rear axles.
export function contact(ground,x,z,yaw){
 const u=sin(yaw),v=cos(yaw),[a,b]=axles
 const sample=(dz,dx)=>ground(x+dz*u+dx*v,z+dz*v-dx*u)
 const fl=sample(a,-halfTrack),fr=sample(a,halfTrack)
 const rl=sample(b,-halfTrack),rr=sample(b,halfTrack)
 const front=(fl+fr)/2,rear=(rl+rr)/2
 return {y:rear+(front-rear)*b/(b-a),pitch:atan2(front-rear,b-a),
  roll:atan2(fr+rr-fl-rl,4*halfTrack),twist:clamp((fr-fl-rr+rl)/4,-.115,.115)}
}

export function timeDrive({camera,pilot,attitude},ground,blocked,clearance,roofSurface=()=>null){
 const controls={},fly=drone({camera,pilot:controls,attitude})
 return {move(input){
  const {dt,forward,lift,autopilot}=input
  if(!dt)return
  let {cruise:p,yaw,dist,pitch}=camera.read()
  const turn=clamp(input.turn-input.right,-dt,dt)
  if(autopilot){p.road=false;p.contact=null}
  if(p.roof&&lift<=0){
   const distance=forward*min(roadLimit,pilot.kph)/3.6
   const angle=turn*1.1*clamp(distance/dt/4,-1,1)
   const steps=max(1,ceil(abs(distance)/.6)),ds=distance/steps,da=angle/steps
   for(let i=0;i<steps&&ds;i++){
    const nextYaw=yaw+da,x=p.x-sin(yaw+da/2)*ds,z=p.z-cos(yaw+da/2)*ds
    const height=roofSurface(x,z,nextYaw)
    if(height===null||abs(height-p.y)>.12)break
    p.x=x;p.z=z;yaw=nextYaw;p.y=height;p.spin=(p.spin??0)-ds/radius
   }
   p.contact={y:p.y,pitch:0,roll:0,twist:0}
   attitude.bank=attitude.nose=0
   const reach=dist*p.lens*cos(pitch)
   camera.write({X:p.x-reach*sin(yaw),Z:p.z-reach*cos(yaw),dist,pitch,yaw})
   return
  }
  if(p.roof&&lift>0){p.roof=false;p.contact=null}
  if(p.road&&lift<=0){
   // Integrate in short steps so a long frame at 200 km/h cannot skip a wall.
   const distance=forward*min(roadLimit,pilot.kph)/3.6
   const angle=turn*1.1*clamp(distance/dt/4,-1,1)
   const steps=max(1,ceil(abs(distance)/.6)),ds=distance/steps,da=angle/steps
   for(let i=0;i<steps&&ds;i++){
    const x=p.x-sin(yaw+da/2)*ds,z=p.z-cos(yaw+da/2)*ds
    if(blocked(x,z,yaw+da))break
    p.x=x;p.z=z;yaw+=da
    p.spin=(p.spin??0)-ds/radius
   }
   p.contact=contact(ground,p.x,p.z,yaw)
   p.y=p.contact.y
   attitude.nose=0
   attitude.bank=-turn/dt*.24
   const reach=dist*p.lens*cos(pitch)
   camera.write({X:p.x-reach*sin(yaw),Z:p.z-reach*cos(yaw),dist,pitch,yaw})
   return
  }

  const {x,z}=p,agl=max(0,p.y-(p.contact?.y??ground(x,z)))
  const approach=!autopilot&&(!!p.contact||lift<0)
  // Reduce sink rate and horizontal speed near touchdown. Keep the shared
  // flight boundary recovery and its speed-dependent safety margin.
  controls.lean=pilot.lean
  controls.kph=min(pilot.kph,approach?roadLimit+(airLimit-roadLimit)*smoothstep(agl,2.5,18):airLimit)
  fly.move({...input,right:0,lift:0,turn,velocity:[-turn/dt,...input.velocity.slice(1)],target:[-turn/dt,...input.target.slice(1)]})
  p.road=false
  p.y=min(top,p.y+lift*min(airLimit/3.6,(lift>0?4:2)+agl*.85))
  if(!approach)return
  const view=camera.read(),heading=view.yaw
  const roof=roofSurface(p.x,p.z,heading)
  if(roof!==null&&p.y>=roof-3&&lift<=0){
   if(p.y<=roof+.015){
    p.y=roof;p.roof=true;p.returning=false
    p.contact={y:roof,pitch:0,roll:0,twist:0}
    attitude.bank=attitude.nose=0
   }else p.contact={y:roof,pitch:0,roll:0,twist:0}
   return
  }
  const dx=p.x-x,dz=p.z-z,steps=max(1,ceil(hypot(dx,dz)/.75))
  let floor=-Infinity
  for(let i=1;i<=steps;i++){
   const a=x+dx*i/steps,b=z+dz*i/steps
   const h=ground(a,b)
   if(blocked(a,b,heading)){
    const roof=max(h+3,clearance(a,b))
    // Stop before a facade when driving low. If already overhead,
    // hold above the roof until the full car is clear.
    if(p.y<roof&&p.contact&&p.contact.y+3>p.y){
     // Keep the map focus in step with the shortened flight path.
     const back=(steps-i+1)/steps
     p.x-=dx*back;p.z-=dz*back
     camera.write({...view,X:view.X-dx*back,Z:view.Z-dz*back})
     break
    }
    floor=max(floor,roof)
   }else floor=max(floor,h)
  }
  const support=contact(ground,p.x,p.z,heading)
  if(p.y<=support.y+.015&&lift<=0&&floor<support.y+1&&!blocked(p.x,p.z,heading)){
   p.road=true;p.returning=false;p.y=support.y
   attitude.bank=attitude.nose=0
  }else p.y=max(p.y,floor,support.y)
  p.contact=p.y-support.y<20?support:null
 }}
}

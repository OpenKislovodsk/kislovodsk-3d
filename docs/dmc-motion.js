import {driveArc} from './drive-arc.js?v=1'
import {drone} from './drone.js?v=2113'
import {top} from './flight-control.js?v=2113'
import {MathUtils} from './three.module.min.js'

const {min,max,sin,cos,abs,atan2,hypot,ceil}=Math
const {smoothstep,clamp}=MathUtils
export const roadLimit=200,airLimit=1000
export const dmcSize={length:4.3,width:1.98}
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
 let slip=0
 return {stop(){slip=0},move(input){
  const {dt,lift,autopilot,roadSpeed}=input
  const distance=input.forward*(roadSpeed??min(roadLimit,pilot.kph)/3.6)
  if(!dt)return
  let {cruise:p,yaw,dist,pitch}=camera.read()
  const turn=clamp(input.turn-input.right,-dt,dt)
  if(autopilot){p.road=false;p.contact=null}
  if((p.road||p.roof)&&lift<=0){
   const onRoof=p.roof
   const wall=onRoof?(x,z,a)=>{
    const y=roofSurface(x,z,a)
    return y===null||abs(y-p.y)>.12
   }:blocked
   const result=driveArc(p.x,p.z,yaw,dmcSize,distance/dt,turn/dt,dt,input.handbrake,slip,wall)
   slip=result.slip
   p.x=result.x;p.z=result.z;yaw=result.yaw
   p.spin=(p.spin??0)-result.travel/radius
   p.contact=onRoof?{y:roofSurface(p.x,p.z,yaw)??p.y,pitch:0,roll:0,twist:0}:contact(ground,p.x,p.z,yaw)
   p.y=p.contact.y
   attitude.nose=0
   attitude.bank=onRoof?0:-turn/dt*.24
   const reach=dist*p.lens*cos(pitch)
   camera.write({X:p.x-reach*sin(yaw),Z:p.z-reach*cos(yaw),dist,pitch,yaw})
   return !result.stopped
  }
  slip=0
  if(p.roof&&lift>0){p.roof=false;p.contact=null}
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

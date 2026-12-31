const {abs,sin,cos,min,max,hypot,ceil,exp}=Math

// Signed m/s. Integrate the car's heading separately from the direction
// of travel: locking the rear wheels lets the tail swing out under braking.
export function driveArc(x,z,yaw,vehicle,speed,steer,dt,handbrake,slip,blocked,contact){
 const length=vehicle.length||4,width=vehicle.width||1.8
 const v=abs(speed),scale=min(1,5/length)
 const loose=handbrake&&speed>0&&width>=1.5&&length<8?min(1,max(0,(v-4)/6)):0
 // Progressive lock near walking speed, then a soft speed-dependent limit.
 const rate=min(v/4.8,1.08)/hypot(1,v/18)
 const yawRate=Math.sign(speed)*steer*scale*(rate+loose*.85)
 const distance=speed*dt,angle=yawRate*dt
 // Bound both translation and the sweep of the outer bumper.
 const steps=max(1,ceil((abs(distance)+abs(angle)*hypot(length,width)/2)/.18))
 const ds=distance/steps,da=angle/steps
 const decay=exp(-dt/steps/(loose ? .48 : .19))
 const target=yawRate*loose*.48,cap=min(.78,max(0,(v-2)*.15))
 let travel=0
 for(let i=0;i<steps&&ds;i++){
  const nextSlip=max(-cap,min(cap,target+(slip-target)*decay))
  const course=yaw+da*.5-(slip+nextSlip)*.5
  const u=x-sin(course)*ds,w=z-cos(course)*ds
  if(blocked(u,w,yaw+da))return {x,z,yaw,travel,slip:0,stopped:true}
  x=u;z=w;yaw+=da;travel+=ds;slip=nextSlip
  if(contact)contact(x,z,yaw,speed)
 }
 return {x,z,yaw,travel,slip:ds&&abs(slip)>1e-5?slip:0,stopped:false}
}

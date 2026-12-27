// Distances in metres, local forward is -Z. Derive throttle response from
// displacement after collision handling so a blocked launch produces no lift.
export function atvLaunch(){
 let ready=true,rest=0,age=0,peak=0,previous=0,angle=0,omega=0
 let compression=0,velocity=0
 return {
  get angle(){return angle},
  get compression(){return compression},
  get active(){return !!(peak||angle||compression||velocity||rest>0&&rest<.35)},
  step(dt,travel,steer,grade,gas){
   if(dt<=0)return
   const speed=travel/dt,accel=(speed-previous)/dt
   const turning=Math.abs(steer)
   if(Math.abs(speed)<.24){
    rest+=dt
    if(rest>=.35&&!angle&&!peak)ready=true
   }else rest=0
   const throttle=gas??(speed>.6&&accel>5)
   if(ready&&throttle&&speed>.24&&travel>.001&&turning<.42&&Math.abs(grade)<.25&&travel<5){
    ready=false
    age=0
    peak=(gas ? .46 : Math.min(.48,.22+.012*accel))*Math.min(1,1+grade*1.6)
   }
   if(speed<-.24||speed>1.3)ready=false
   if(speed<0||turning>.55||rest>.12)peak=0
   // Roll off the driving moment instead of snapping the target to zero.
   if(gas===false||gas==null&&accel< -3)age=Math.max(age,.38)
   previous=speed
   // Integrate suspension and pitch at a bounded time step even at low FPS.
   const count=Math.ceil(dt*120),h=dt/count
   for(let i=0;i<count;i++){
    age+=h
    const u=Math.min(1,Math.max(0,(age-.38)/.58))
    const target=peak*(1-u*u*(3-2*u))
    if(u===1)peak=0
    omega+=(105*(target-angle)-14*omega)*h
    angle+=omega*h
    if(angle<=0){
     if(omega<0)velocity+=Math.min(1.45,.42-omega*1.36)
     angle=omega=0
    }
    velocity+=(-330*compression-22*velocity)*h
    compression+=velocity*h
    if(Math.abs(compression)<.00015&&Math.abs(velocity)<.002)compression=velocity=0
   }
  }
 }
}

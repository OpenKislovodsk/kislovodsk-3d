const {abs,atan2,cos,exp,hypot,max,min,PI,sin}=Math

// What a walker shows on screen, one step behind where the route puts them.
// Routes, detours and stops change from one frame to the next; a body turns
// over a few steps and eases between walking and standing. The steps follow
// the distance really covered, so a slowed walker never treads on the spot.
export function walkingGait(){
 const states=new Map()
 let previous,dt=0,frame=0
 function begin(t){
  dt=previous==null?0:max(0,min(.1,t-previous))
  previous=t;frame++
  if(frame%240===0)for(const [id,s] of states)if(frame-s.seen>2)states.delete(id)
 }
 // Returns {yaw,pace,steps}: pace 0 stands, 1 walks; steps counts metres.
 function follow(id,x,z,yaw,speed){
  let s=states.get(id)
  if(!s||frame-s.seen>2||hypot(x-s.x,z-s.z)>1.5){
   s={x,z,yaw,pace:speed>0?1:0,travel:speed,steps:s?.steps??0,seen:frame}
   states.set(id,s)
   return s
  }
  s.seen=frame
  if(!dt)return s
  const moved=hypot(x-s.x,z-s.z)
  s.x=x;s.z=z
  // Average over about ten frames: single short or long ones do not count.
  s.travel+=(moved/dt-s.travel)*(1-exp(-dt*7))
  const target=min(1,max(0,(s.travel-.12)/.4))
  s.pace+=(target-s.pace)*(1-exp(-dt*9))
  if(abs(target-s.pace)<.004)s.pace=target
  s.steps+=s.travel*dt
  const delta=atan2(sin(yaw-s.yaw),cos(yaw-s.yaw))
  const turn=delta*(1-exp(-dt*5)),most=PI*1.1*dt
  s.yaw+=max(-most,min(most,turn))
  return s
 }
 return {begin,follow}
}

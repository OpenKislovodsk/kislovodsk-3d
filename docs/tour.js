const {abs,sin,cos,hypot,atan2,min,max,PI}=Math
const clamp=(v,a,b)=>max(a,min(v,b))
const angle=a=>atan2(sin(a),cos(a))

// Two loops crossing near the park. Use stable catalogue keys, not display numbers.
export function airTour(keys){
 const route=['p2','p3','p11','p6','p2','p12','p8','p0','p5'].map(k=>keys.get(k))
 let index=-1,elapsed=0
 return (dt,c,yaw,kph,terrain)=>{
  elapsed+=dt
  const speed=kph/3.6
  const bearing=p=>angle(atan2(c.x-p.x,c.z-p.z)-yaw)
  const distance=p=>hypot(c.x-p.x,c.z-p.z)
  if(index<0){
   const cost=p=>distance(p)+abs(bearing(p))*max(180,speed*2)
   index=route.reduce((best,p,i)=>cost(p)<cost(route[best])?i:best,0)
  }
  if(distance(route[index])<max(55,speed*1.35))index=(index+1)%route.length
  const delta=bearing(route[index])
  const ahead=clamp(speed*2,24,280)
  const y=terrain(c.x-ahead*sin(yaw),c.z-ahead*cos(yaw))+93+38*sin(elapsed*.18)
  return {turn:clamp(delta*1.35,-1,1)*dt,forward:dt*max(.22,cos(delta)),lift:clamp((y-c.y)/26,-1,1)*dt}
 }
}

// Probe a fan of paths periodically, using the same obstacle test as manual travel.
export function groundTour(blocked){
 let wait=0,course,clearance=0
 return (dt,x,z,yaw,kph)=>{
  const speed=kph/3.6,range=max(5,speed*1.6)
  wait-=dt
  if(wait<=0){
   wait=.18
   let best=-Infinity
   for(const offset of [0,.38,-.38,.8,-.8,1.35,-1.35,1.95,-1.95,2.55,-2.55,PI]){
    const a=yaw+offset
    let d=.4
    for(;d<=range;d+=.65)if(blocked(x-d*sin(a),z-d*cos(a)))break
    const score=d/range-.1*abs(offset)-.12*abs(angle(a-(course??yaw)))
    if(score>best){best=score;course=a;clearance=d-.4}
    if(!offset&&d>range)break
   }
  }
  const delta=angle(course-yaw)
  const forward=dt*clamp(clearance/(speed*.7),0,1)*max(0,cos(delta))**3
  return {turn:dt*clamp(delta*1.6,-1,1),forward}
 }
}

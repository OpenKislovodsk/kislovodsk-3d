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

// A theme is exhausted before the next one starts. Keep the resort → sight
// sequence even if a different theme opens the tour.
export function eagleTour(atlas,random=Math.random){
 const groups=new Map(['spa','sight','market','shop','hotel','food'].map(k=>[k,[]]))
 for(const p of atlas.records){
  if(atlas.hidden.has(p.i))continue
  groups.get(p.k==='view'?'sight':p.k)?.push(p)
 }
 const themes=[...groups.keys()].filter(k=>groups.get(k).length)
 let queue=[],pending=[],theme,target,phase='approach',arc=0,lastBearing,rate=0,minHeight=0,above=false
 function next(c){
  const distance=p=>hypot(c.x-p.x,c.z-p.z)
  if(!pending.length){
   if(!queue.length){
    queue=themes.slice()
    for(let i=queue.length-1;i>0;i--){
     const j=Math.floor(random()*(i+1))
     ;[queue[i],queue[j]]=[queue[j],queue[i]]
    }
    if(queue.includes('spa')&&queue.includes('sight')){
     if(theme==='spa'||!theme&&queue[0]==='sight'){
      queue.splice(queue.indexOf('sight'),1)
      queue.splice(queue.indexOf('spa'),1)
      queue.unshift('sight');queue.push('spa')
     }else{
      queue.splice(queue.indexOf('sight'),1)
      queue.splice(queue.indexOf('spa')+1,0,'sight')
     }
    }
    if(queue[0]===theme&&queue.length>2){
     const other=queue.findIndex(k=>k!==theme&&k!=='sight')
     queue.unshift(queue.splice(other,1)[0])
    }
   }
   theme=queue.shift()
   pending=groups.get(theme).slice()
  }
  // Prefer short hops. Freeze mobile landmarks at departure for a stable orbit.
  pending.sort((a,b)=>distance(a)-distance(b))
  const [p]=pending.splice(Math.floor(random()**2*min(3,pending.length)),1)
  target={x:p.x,z:p.z,code:p.code}
  phase='approach'
 }
 return (dt,c,yaw,kph,terrain)=>{
  const agl=c.y-terrain(c.x,c.z)
  if(!target)above=agl>1000
  minHeight=max(minHeight,min(100,agl))
  if(!target||phase==='depart'&&agl>=995)next(c)
  const dx=c.x-target.x,dz=c.z-target.z,d=hypot(dx,dz)
  const bearing=atan2(dx,dz),speed=kph/3.6
  // Tangential vector field with radial correction and turn-rate feedforward.
  const radius=115
  const offset=PI/2-Math.atan((d-radius)/55)
  const steer=angle(bearing+offset-yaw)*1.6-speed*sin(offset)/max(radius,d)
  if(phase==='approach'&&agl>=995&&agl<=1001&&abs(d-radius)<22)phase='descend'
  if(phase==='descend'&&agl<=107&&abs(d-radius)<20){
   phase='circle';arc=0
  }else if(phase==='circle'){
   arc+=angle(lastBearing-bearing)
   if(arc>=2*PI)phase='depart'
  }
  lastBearing=bearing
  const low=phase==='descend'||phase==='circle'
  const goal=low?102:1000
  const desired=clamp((goal-agl)*.31,-23,19)
  rate+=clamp(desired-rate,-dt*5,dt*5)
  const focus=clamp((350-d)/190,0,1)
  return {forward:dt,turn:dt*clamp(steer/.748,-1,1),rate,
   altitude(y,x,z,step){
    const ground=terrain(x,z)
    if(y-ground<=1000)above=false
    return max(ground+minHeight,min(above?y:ground+1000,y+rate*step))
   },
   look:-offset*focus*.8,tilt:.56+focus*(atan2(agl,max(1,d))-.30),
   target,theme,phase}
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

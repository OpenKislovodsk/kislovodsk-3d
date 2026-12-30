import {entrySurface} from './podkumok.js?v=2'
import {flattenBuckets} from './sparse-grid.js?v=2125'
const {abs,sin,cos,hypot,min,max,floor,ceil,atan2,PI}=Math
const tile=32,key=(i,j)=>i*2048+j

// Index road surfaces once. Ordinary walking routes are split at the curb,
// including the places where a side street interrupts a pavement.
export function carriageway(map,margin=.6,minWidth=3.5){
 // Six numbers for each road segment. The buckets hold segment numbers.
 const grid=new Map(),data=[]
 // The links north of Chapaeva are two halves of a single road.
 // A sidewalk inferred on their inside edges would follow the double line.
 const entry=map.r[191]?.[2]
 const roads=entry?.[0]===735&&entry[1]===-4597?[...map.r,entrySurface]:map.r
 for(const [width,,line] of roads){
  if(width<minWidth)continue
  for(let j=2;j<line.length;j+=2){
   const x=line[j-2],z=line[j-1],dx=line[j]-x,dz=line[j+1]-z
   const l2=dx*dx+dz*dz,r=width/2+margin
   if(!l2)continue
   const item=data.length
   data.push(x,z,dx,dz,l2,r*r)
   for(let u=floor((min(x,x+dx)-r)/tile);u<=floor((max(x,x+dx)+r)/tile);u++)
    for(let v=floor((min(z,z+dz)-r)/tile);v<=floor((max(z,z+dz)+r)/tile);v++){
     const k=key(u,v)
     if(!grid.has(k))grid.set(k,[])
     grid.get(k).push(item)
    }
  }
 }
 const segments=new Float64Array(data)
 const flat=flattenBuckets(grid)
 return (u,v)=>{
  const bucket=grid.get(key(floor(u/tile),floor(v/tile)))
  if(bucket===undefined)return false
  for(let i=flat.starts[bucket];i<flat.starts[bucket+1];i++){
   const a=flat.items[i],x=segments[a],z=segments[a+1],dx=segments[a+2],dz=segments[a+3]
   const t=max(0,min(1,((u-x)*dx+(v-z)*dz)/segments[a+4]))
   if((u-x-t*dx)**2+(v-z-t*dz)**2<segments[a+5])return true
  }
  return false
 }
}

// Resolve the stripe centre from the final, possibly shifted stop line.
// Do not paint an extra crossing next to an existing surveyed one.
export function crosswalks(control,zebras,roads,terrain){
 const walks=[]
 for(const signal of control.signals){
  const {dx,dz,width,stop}=signal
  const j=stop.junction,gap=stop.gap-2.7
  if(j.crossingOnly){
   const stripe=zebras.find(([x,z])=>hypot(x-j.x,z-j.z)<1)
   if(stripe)add(...stripe.slice(0,4),j,true)
   if(hypot(j.x+243,j.z+334)<.05){
    const west=zebras.find(([x,z])=>x===-260&&z===-333)
    if(west)add(...west.slice(0,4),j,true)
   }
   continue
  }
  if(gap<j.width/2+1.1)continue
  let x=j.x-dx*gap,z=j.z-dz*gap,angle=atan2(dz,dx),w=width
  // At the covered overpass, both directions cross above the avenue.
  if(w>=12&&z< -4020&&z> -4145&&abs(x-589+(z+4080)*.26)<8)continue
  const existing=zebras.find(([u,v,,a])=>hypot(u-x,v-z)<7&&abs(cos(angle-a))>.88)
  if(existing){
   const [u,v,size,a]=existing
   if(hypot(u-x,v-z)>2.25||(u-x)*dx+(v-z)*dz<-.5)continue
   x=u;z=v;angle=a;w=size
  }
  add(x,z,w,angle,j,existing)
 }
 // Surveyed crossings away from signalised junctions. Keep the original
 // markings, including their orientation, and never invent a traffic light.
 for(const [x,z,w,angle] of zebras){
  if(control.signals.some(({stop:{junction:j}})=>hypot(x-j.x,z-j.z)<j.width/2+10))continue
  add(x,z,w,angle,null,true)
 }
 return walks

 function add(x,z,w,angle,j,existing){
  const u=-sin(angle),v=cos(angle),reach=w*.5+1.2
  if(!roads(x,z)||control.signals.some(a=>a.stop.junction!==j&&hypot(x-a.stop.junction.x,z-a.stop.junction.z)<a.stop.junction.width*.5+3))return
  if(reach>8.8&&!(x===716&&z===-4529)||walks.some(a=>hypot(a.x-x,a.z-z)<5.3))return
  const walkers=lanes(x,z,u,v,reach)
  if(!walkers.length)return
  if(!existing)zebras.push([x,z,w,angle,0])
  if(j)j.pedestrian=20
  walks.push({x,z,u,v,reach,walkers,junction:j,width:3.7,next:abs(x*3+z*7)%19})
 }
 function lanes(x,z,u,v,reach){
  const ends=[-1,1].map(s=>[x+s*u*reach,z+s*v*reach])
  if(ends.some(([a,b])=>roads(a,b)||terrain.blocked(a,b)))return []
  const walkers=[]
  for(const side of [-1,1]){
   const ox=x+side*v*.49,oz=z-side*u*.49
   let safe=true,last
   const steps=ceil(reach*2)
   for(let i=0;i<=steps;i++){
    const p=reach*(2*i/steps-1)
    const a=ox+u*p,b=oz+v*p,y=terrain.ground(a,b)
    if(terrain.blocked(a,b)||i&&abs(last-y)>.43||(!i||i===steps)&&roads(a,b)){
     safe=false;break
    }
    last=y
   }
   if(safe)walkers.push({side,ox,oz,speed:max(1.32,reach*2/11.5)+walks.length%4*.042,seed:500000+walks.length*131+side})
  }
  return walkers
 }
}

// A start permission is latched once. A pedestrian already crossing
// finishes the trip while car signals remain red for the clearance period.
export function stepCrossing(walk,agent,control,t,hold=0){
 const {u,v,reach,junction}=walk,{ox,oz,speed}=agent
 const duration=2*reach/speed
 if(hold>0&&agent.start!=null){
  agent.start+=hold
  const until=agent.start+duration+.12
  if(until>walk.until+.30||!walk.until){
   control.reserveCrossing?.(walk.x,walk.z,u,v,reach,until)
   walk.until=until
  }
 }
 if(agent.start!=null&&t>=agent.start+duration){
  agent.side*=-1
  agent.turn=agent.start+duration
  agent.start=null
 }
 if(!hold&&agent.start==null&&(agent.turn==null||t-agent.turn>2)&&
    (junction?control.canWalk(junction,t):t>=walk.next||t<walk.batchEnd)){
  const n=ceil(reach*2)
  let clear=true
  for(let k=0;k<=n;k++){
   const s=reach*(2*k/n-1)
   if(!control.clear(walk.x+u*s,walk.z+v*s,1.17)){clear=false;break}
  }
  // Only the first arrival requests a gap. Opposite walkers can share
  // the reservation, then leave a full interval for the queue to drain.
  if(clear&&!junction&&!(t<walk.batchEnd)){
   clear=control.canReserveCrossing(walk.x,walk.z,u,v,reach)
   if(clear){
    walk.batchEnd=t+.5
    walk.next=t+duration+18+abs(walk.x+walk.z)%12
   }else walk.next=t+.25
  }
  if(clear){
   const until=t+duration+.12
   if(!walk.until||walk.until<until){
    control.reserveCrossing?.(walk.x,walk.z,u,v,reach,until)
    walk.until=until
   }
   agent.start=t
  }
 }
 const moving=agent.start!=null,elapsed=moving?t-agent.start:0
 const p=agent.side*(reach-speed*elapsed)
 agent.x=ox+u*p;agent.z=oz+v*p
 agent.yaw=atan2(-agent.side*u,-agent.side*v)
 if(!moving&&agent.turn!=null)agent.yaw-=PI*max(0,1-(t-agent.turn)/1.15)
 agent.idle=!moving
 agent.elapsed=elapsed
 return agent
}

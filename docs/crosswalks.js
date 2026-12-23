const {abs,sin,cos,hypot,min,max,floor,ceil,atan2,PI}=Math
const tile=32,key=(i,j)=>i*2048+j

// Index road surfaces once. Ordinary walking routes are split at the curb,
// including the places where a side street interrupts a pavement.
export function carriageway(map){
 const grid=new Map()
 for(const [width,,line] of map.r){
  if(width<3.5)continue
  for(let j=2;j<line.length;j+=2){
   const x=line[j-2],z=line[j-1],dx=line[j]-x,dz=line[j+1]-z
   const l2=dx*dx+dz*dz,r=width/2+.6
   if(!l2)continue
   const item={x,z,dx,dz,l2,r2:r*r}
   for(let u=floor((min(x,x+dx)-r)/tile);u<=floor((max(x,x+dx)+r)/tile);u++)
    for(let v=floor((min(z,z+dz)-r)/tile);v<=floor((max(z,z+dz)+r)/tile);v++){
     const k=key(u,v)
     if(!grid.has(k))grid.set(k,[])
     grid.get(k).push(item)
    }
  }
 }
 return (u,v)=>{
  const list=grid.get(key(floor(u/tile),floor(v/tile)))
  if(!list)return false
  for(const a of list){
   const t=max(0,min(1,((u-a.x)*a.dx+(v-a.z)*a.dz)/a.l2))
   if((u-a.x-t*a.dx)**2+(v-a.z-t*a.dz)**2<a.r2)return true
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
  if(gap<j.width/2+1.1)continue
  let x=j.x-dx*gap,z=j.z-dz*gap,angle=atan2(dz,dx),w=width
  const existing=zebras.find(([u,v,,a])=>hypot(u-x,v-z)<7&&abs(cos(angle-a))>.88)
  if(existing){
   const [u,v,size,a]=existing
   if(hypot(u-x,v-z)>2.25||(u-x)*dx+(v-z)*dz<-.5)continue
   x=u;z=v;angle=a;w=size
  }
  const u=-sin(angle),v=cos(angle),reach=w*.5+1.2
  if(!roads(x,z)||control.signals.some(a=>a.stop.junction!==j&&hypot(x-a.stop.junction.x,z-a.stop.junction.z)<a.stop.junction.width*.5+3))continue
  if(reach>8.8||walks.some(a=>hypot(a.x-x,a.z-z)<5.3))continue
  const ends=[-1,1].map(s=>[x+s*u*reach,z+s*v*reach])
  if(ends.some(([a,b])=>roads(a,b)||terrain.blocked(a,b)))continue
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
  if(walkers.length){
   if(!existing)zebras.push([x,z,w,angle,0])
   j.pedestrian=20
   walks.push({x,z,u,v,reach,walkers,junction:j,width:3.7})
  }
 }
 return walks
}

// A start permission is latched once. A pedestrian already crossing
// finishes the trip while car signals remain red for the clearance period.
export function stepCrossing(walk,agent,control,t){
 const {u,v,reach,junction}=walk,{ox,oz,speed}=agent
 const duration=2*reach/speed
 if(agent.start!=null&&t>=agent.start+duration){
  agent.side*=-1
  agent.turn=agent.start+duration
  agent.start=null
 }
 if(agent.start==null&&(agent.turn==null||t-agent.turn>2)&&control.canWalk(junction,t)){
  const n=ceil(reach*2)
  let clear=true
  for(let k=0;k<=n;k++){
   const s=reach*(2*k/n-1)
   if(!control.clear(walk.x+u*s,walk.z+v*s,1.17)){clear=false;break}
  }
  if(clear){
   control.reserveCrossing?.(walk.x,walk.z,u,v,reach,t+duration+.12)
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

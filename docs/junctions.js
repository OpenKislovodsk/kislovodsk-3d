// Signals here represent a simulated traffic plan, not surveyed light positions.
const {min,max,hypot,abs,round,sqrt,floor,atan2}=Math
const red=0,amber=1,green=2

export function phase(stop,time){
 const j=stop.junction
 const slot=j.seconds
 const elapsed=(time+j.offset+slot*(j.groups-stop.group))%(slot*j.groups)
 return elapsed<slot-5?green:elapsed<slot-3?amber:red
}

export function junctions(routes){
 const nodes=new Map()
 for(const route of routes){
  route.controls=[[],[]]
  const width=route.road?.w||6
  function branch(x,z,dx,dz,s,reverse){
   const key=round(x*10)*1000000+round(z*10)
   if(!nodes.has(key))nodes.set(key,{x,z,arms:[],width:0})
   const j=nodes.get(key)
   j.width=max(j.width,width)
   j.arms.push({dx,dz,s,reverse,width,route})
  }
  for(const g of route.segments){
   branch(g.x,g.z,-g.dx,-g.dz,route.len-g.start,true)
   branch(g.x+g.dx*(g.end-g.start),g.z+g.dz*(g.end-g.start),g.dx,g.dz,g.end,false)
  }
 }
 const signals=[]
 for(const junction of nodes.values()){
  const {arms,x,z,width}=junction
  if(arms.length<3)continue
  // Keep the marked roundabout free of signal poles.
  const circle=hypot(x+341,z+616)<26
  arms.sort((a,b)=>b.width-a.width)
  const axes=[]
  for(const a of arms){
   let i=axes.findIndex(b=>abs(a.dx*b.dx+a.dz*b.dz)>.78)
   if(i<0){i=axes.length;axes.push(a)}
   a.group=i
  }
  if(axes.length<2)continue
  junction.groups=axes.length
  junction.lit=!circle&&(width>=7.5||width>=6&&arms.length>=4)&&arms.filter(a=>a.width>=4.8).length>=3
  junction.seconds=junction.lit?17:10
  junction.offset=abs(round(x*3+z*7))%(junction.seconds*axes.length)
  for(const a of arms){
   const {route,reverse,dx,dz,s}=a
   const travel=reverse?1:0
   const gap=min(route.len*.34,width/2+2.5)
   const stop={s,group:a.group,junction,gap}
   if(!reverse||!route.one){
    route.controls[travel].push(stop)
    if(junction.lit){
     const lateral=a.width/2+.75
     const px=x-dx*gap-dz*lateral,pz=z-dz*gap+dx*lateral
     signals.push({stop,dx,dz,x:px,z:pz,width:a.width})
    }
   }
   // A route can start on a junction. Keep the spawning car invisible
   // until the same axis has right of way.
   if(abs(s-route.len)<.001&&(reverse||!route.one))
    route.controls[1-travel].push({...stop,s:0})
  }
 }
 for(const route of routes)for(const controls of route.controls)controls.sort((a,b)=>a.s-b.s)
 return signals
}

// Minor streets yield to the first approaching stream. An approach can
// hold the intersection only for the time needed to cross it. This does
// not put an invisible red light on every side street.
function allowed(stop,time,gap,speed,length){
 const {junction:j,group}=stop
 if(j.lit)return phase(stop,time)===green
 if(gap>15)return true
 if(j.release>time)return j.owner===group
 j.owner=group
 j.release=time+min(6,max(2.5,(gap+j.width+length)/speed))
 return true
}

// Per-lane circular queues are rebuilt only when the time or density changes.
// Positions are always measured in the direction of travel.
export function trafficPlan(routes){
 const signals=junctions(routes)
 let last
 function arrange(fleet,t){
  const lanes=new Map()
  for(const car of fleet.values()){
   car.leader=null
   if(!car.to)continue
   const key=car.seed+':'+car.reverse+':'+car.lane
   if(!lanes.has(key))lanes.set(key,[])
   lanes.get(key).push(car)
   car.stops=routes[car.seed-1].controls[car.reverse?1:0]
   car.travel??=(t*car.speed+car.offset)%car.len
   car.velocity??=car.speed
   car.required=car.bus||car.truck?car.length:Math.max(car.length,5.65)
   car.next=0
  }
  for(const q of lanes.values()){
   if(q.length<2)continue
   q.sort((a,b)=>a.travel-b.travel)
   for(let i=0;i<q.length;i++)q[i].leader=q[(i+1)%q.length]
  }
 }
 function advance(fleet,t){
  const dt=last===undefined?0:min(.18,max(0,t-last))
  last=t
  // A pass for speed followed by a pass for distance avoids evaluation-order bias.
  for(const c of fleet.values()){
   if(!c.to)continue
   const {travel,stops,leader,len,required}=c
   const half=required*.5
   const free=max(2.6,c.speed)
   let room=Infinity
   if(leader){
    let lead=leader.travel-travel
    if(lead<0)lead+=len
    room=lead-half-leader.required*.5-1.23
   }
   while(c.next<stops.length&&stops[c.next].s<travel-half-1)c.next++
   const gate=stops[0]
   const spawning=travel<.001&&gate?.s===0&&!allowed(gate,t,0,free,required)
   if(spawning)room=0
   for(let k=c.next;k<stops.length;k++){
    const stop=stops[k],gap=stop.s-travel-half-stop.gap
    if(gap>32)break
    if(gap<-.01||allowed(stop,t,gap,free,required))continue
    // Once inside the decision distance at amber, finish crossing.
    if(stop.junction.lit&&phase(stop,t)===amber&&gap<c.velocity*c.velocity/8)continue
    room=min(room,gap)
   }
   const target=room<1e-5?0:min(free,sqrt(6*max(0,room)))
   const v=min(target,c.velocity+dt*2.4)
   c.braking=v<.35||v<c.velocity-.01
   c.velocity=v
   c.step=min(max(0,room),v*dt)
  }
  for(const c of fleet.values()){
   if(!c.to)continue
   c.travel+=c.step
   if(c.travel>=c.len){c.travel=0;c.next=0;c.velocity=0}
  }
 }
 return {signals,arrange,advance}
}

// Resolve residual overlaps at spawns, acute bends and merges. Use oriented
// footprints rather than centre distance so adjacent lanes stay populated.
export function spacing(){
 const cells=new Map(),pool=[]
 let count=0
 function reset(){cells.clear();count=0}
 function reserve(x,z,dx,dz,car){
  const a=pool[count]??={}
  a.x=x;a.z=z;a.dx=dx;a.dz=dz;a.half=car.required*.5+.1;a.w=car.truck||car.bus?1.12:1.04
  const key=floor(x/8)*4000+floor(z/8)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   for(let b=cells.get(key+i*4000+j);b;b=b.prev){
    const u=x-b.x,v=z-b.z
    if(u*u+v*v>55)continue
    const dot=abs(dx*b.dx+dz*b.dz),cross=abs(dx*b.dz-dz*b.dx)
    if(abs(u*dx+v*dz)>a.half+dot*b.half+cross*b.w)continue
    if(abs(u*dz-v*dx)>a.w+cross*b.half+dot*b.w)continue
    if(abs(u*b.dx+v*b.dz)>b.half+dot*a.half+cross*a.w)continue
    if(abs(u*b.dz-v*b.dx)>b.w+cross*a.half+dot*a.w)continue
    return false
   }
  }
  a.prev=cells.get(key);cells.set(key,a);count++
  return true
 }
 return {reserve,reset}
}

export function signalLights(sites,group,T,batch,put,upload,height,mobile){
 const limit=mobile?72:170
 const frame=batch(new T.BoxGeometry(),new T.MeshLambertMaterial(),limit*9,group)
 const pole=batch(new T.CylinderGeometry(.5,.5,1,10),new T.MeshLambertMaterial(),limit*3,group)
 const lenses=batch(new T.SphereGeometry(.5,12,8),new T.MeshBasicMaterial(),limit*3,group)
 const lit=[0xff2316,0xffb904,0x23ff76],off=[0x40191a,0x43351e,0x0b3025]
 let visible=[],px=Infinity,pz=Infinity,second=-1
 function build(x,z){
  px=x;pz=z
  const distance=a=>(a.x-x)**2+(a.z-z)**2
  visible=sites.filter(a=>distance(a)<(mobile?210:330)**2).sort((a,b)=>distance(a)-distance(b)).slice(0,limit)
  pole.count=frame.count=0
  for(const a of visible){
   const {dx,dz,x,z}=a
   a.y=height(x,z)
   const yaw=atan2(dx,dz)
   const part=(m,u,y,v,w,h,d,col)=>put(m,x+u*dz+dx*v,a.y+y,z-u*dx+dz*v,w,h,d,col,yaw)
   part(pole,0,1.85,0,.102,3.8,.102,0x59636a)
   part(pole,0,.25,0,.21,.54,.21,0x34383d)
   part(pole,0,.58,0,.14,.075,.14,0xf6e7c2)
   part(frame,0,3.21,-.09,.58,1.43,.26,0xdadbd8)
   part(frame,0,3.21,-.18,.53,1.38,.25,0x171e21)
   for(let k=0;k<3;k++){
    part(frame,0,3.78-k*.4,-.39,.39,.042,.27,0x262c2d)
    part(frame,0,3.61-k*.4,-.301,.37,.37,.038,0x090f11)
   }
   // Painted stop line covers only the approaching side.
   const w=a.width*.45
   part(frame,-.75-w*.5,.104,-.3,w,.035,.33,0xe4e0c9)
  }
  upload(frame,pole)
 }
 return (t,x,z)=>{
  if(hypot(x-px,z-pz)>55){build(x,z);second=-1}
  if(floor(t)===second)return
  second=floor(t);lenses.count=0
  for(const a of visible){
   const active=phase(a.stop,t)
   for(let k=0;k<3;k++)put(lenses,a.x-.334*a.dx,a.y+3.61-.4*k,a.z-.334*a.dz,.317,.317,.088,k===active?lit[k]:off[k],atan2(a.dx,a.dz))
  }
  upload(lenses)
 }
}

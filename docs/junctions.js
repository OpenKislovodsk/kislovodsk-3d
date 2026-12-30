import {roadLinks} from './links.js?v=2129'
import {roadPose} from './vehicles.js?v=2129'
import {meetsVehicle,vehicleOverlap,vehicleContact} from './walkTraffic.js?v=2129'
// Signals here represent a simulated traffic plan, not surveyed light positions.
const {min,max,hypot,abs,round,sqrt,floor,atan2}=Math
const red=0,amber=1,green=2

export function phase(stop,time){
 const j=stop.junction
 const slot=j.seconds
 const elapsed=(time+j.offset)%(slot*j.groups+(j.pedestrian||0))-slot*stop.group
 if(elapsed<0)return red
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
  // The standalone crossings on Pobedy have a pedestrian phase
  // but only one vehicle axis. Rechnoy is an unsignalled side street.
  const boulevard=hypot(x+243,z+334)<.05
  const crossingOnly=arms.length===2&&(boulevard||(x===-406&&z===-418)||(x===-122&&z===-1358)||(x===-49&&z===-1639)||(hypot(x-83,z+2139)<.05))
  const herzen=x===586&&z===-131
  const shcherbakova=x===1766&&z===-1203
  const krasnogvardeyskaya=x===1584&&z===-1305
  const kh=round(x)===1157&&round(z)===-2592
  const schoolEngels=round(x)===1227&&round(z)===-2694
  const kalinina=round(x)===1321&&round(z)===-2824
  const oktyabrskayaEngels=round(x)===1021&&round(z)===-2374
  const unsignalled=kh||schoolEngels||kalinina||oktyabrskayaEngels||herzen||shcherbakova||krasnogvardeyskaya||(x===-342&&z===-691)||(x===-149&&z===-1258)||(x===-89&&z===-1486)
  if(arms.length<3&&!crossingOnly)continue
  // Keep the marked roundabout free of signal poles.
  const circle=hypot(x+341,z+616)<26
  arms.sort((a,b)=>b.width-a.width)
  const axes=[]
  for(const a of arms){
   let i=axes.findIndex(b=>abs(a.dx*b.dx+a.dz*b.dz)>.78)
   if(i<0){i=axes.length;axes.push(a)}
   a.group=i
  }
  if(axes.length<2&&!crossingOnly)continue
  junction.entries=[]
  junction.groups=axes.length
  junction.crossingOnly=crossingOnly
  junction.lit=(x===-306&&z===128)||crossingOnly||!unsignalled&&!circle&&(width>=7.5||width>=6&&arms.length>=4)&&arms.filter(a=>a.width>=4.8).length>=3
  junction.seconds=junction.lit?17:10
  junction.pedestrian=crossingOnly?20:0
  junction.offset=abs(round(x*3+z*7))%(junction.seconds*axes.length)
  for(const a of arms){
   const {route,reverse,dx,dz,s}=a
   const travel=reverse?1:0
   // Stop before the three surveyed crossings at Karla Libknekhta.
   const setback=herzen?15:x===-306&&z===128&&dz>.75?19:boulevard?(dx>0?22:5):crossingOnly?4.7:x===-178&&z===-1171?(abs(dx)>.8?16:dz>0?17:15):width/2+4.9
   const gap=min(route.len*.34,setback)
   const stop={s,group:a.group,junction,gap,dx,dz,left:abs(s-route.len)<.001&&route.paths?route.paths[travel].turn<-.31:classify(route,reverse,s,dx,dz)}
   if(!reverse||!route.one){
    route.controls[travel].push(stop)
    if(herzen||shcherbakova)stop.yield=abs(dx)>.7
    if(krasnogvardeyskaya)stop.yield=abs(dx)<.7
    if(kh||schoolEngels)stop.yield=route.name!=='улица Энгельса'
    if(kalinina)stop.yield=route.name!=='улица Калинина'
    junction.entries.push(stop)
    if(junction.lit){
     const lateral=a.width/2+.75
     const px=x-dx*gap-dz*lateral,pz=z-dz*gap+dx*lateral
     signals.push({stop,dx,dz,x:px,z:pz,width:a.width})
    }
   }
   // A route can start on a junction. Keep the spawning car invisible
   // until the same axis has right of way.
   if(abs(s-route.len)<.001&&(reverse||!route.one))
    route.controls[1-travel].push({...stop,s:0,dx:-dx,dz:-dz,left:false})
  }
 }
 // A short connector may carry a car across another controlled node.
 // Share its phase, without creating a second pole or zebra crossing.
 for(const route of routes)for(const [i,path] of (route.paths||[]).entries()){
  if(i&&route.one)continue
  for(const via of path.via||[]){
   const j=nodes.get(round(via.x*10)*1000000+round(via.z*10))
   const approach=j?.entries?.find(a=>!a.connector&&a.s>0&&a.dx*via.dx+a.dz*via.dz>.999)
   if(!approach)continue
   const stop={...approach,s:via.s,left:via.left,connector:true,approach}
   route.controls[i].push(stop);j.entries.push(stop)
  }
 }
 for(const route of routes)for(const controls of route.controls)controls.sort((a,b)=>a.s-b.s)
 return signals
}

// Spatial hash of occupied rectangles. A move replaces the old rectangle
// only after it clears both earlier moves and cars still waiting for a turn.
function occupancy(ground){
 const heads=new Array(131072).fill(null),longBodies=new Set()
 const cell=(x,z)=>floor(x/10)*4099+floor(z/10)
 function add(a){
  if(a.half>4.5)longBodies.add(a)
  const k=cell(a.x,a.z)&131071
  a.prev=null;a.link=heads[k]
  if(a.link)a.link.prev=a
  heads[k]=a
 }
 function remove(a){
  longBodies.delete(a)
  if(a.prev)a.prev.link=a.link
  else heads[cell(a.x,a.z)&131071]=a.link
  if(a.link)a.link.prev=a.prev
 }
 function relocate(p,next){
  // Within a cell the existing links already point at the same mutable pose.
  const changed=cell(p.x,p.z)!==cell(next.x,next.z)
  if(changed)remove(p)
  p.x=next.x;p.z=next.z;p.dx=next.dx;p.dz=next.dz
  if(changed)add(p)
 }
 function clear(x,z,radius,onLevel){
  const k=cell(x,z),n=Math.ceil((radius+(longBodies.size?10:4))/10)
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
   for(let a=heads[(k+i*4099+j)&131071];a;a=a.link){
    if(a.crossing)continue
    if(onLevel?meetsVehicle(x,z,a,radius)&&onLevel(a):abs((x-a.x)*a.dx+(z-a.z)*a.dz)<a.half+radius&&
       abs((x-a.x)*a.dz-(z-a.z)*a.dx)<a.w+radius)return false
   }
  }
  return true
 }
 // Project approaching cars onto the stripe normal. A walker waits if
 // any driver would have to brake harder than 3 m/s² on the next step.
 function crossing(x,z,u,v,reach,frame){
  const k=cell(x,z)
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   for(let a=heads[(k+i*4099+j)&131071];a;a=a.link){
    if(a.crossing)continue
    const rate=a.dx*v-a.dz*u
    if(abs(rate)<.35)continue
    const rx=x-a.x,rz=z-a.z,d=(rx*v-rz*u)/rate
    if(d<=0||d>35||abs((rx-d*a.dx)*u+(rz-d*a.dz)*v)>reach+a.w)continue
    const gap=d-a.half-(1.8+a.w*abs(a.dx*u+a.dz*v))/abs(rate)
    if(frame==null){
     if(gap<a.velocity*a.velocity/6+.15*a.velocity-.01)return false
    }else{
     a.crossRoom=a.crossFrame===frame?min(gap,a.crossRoom):gap
     a.crossFrame=frame
    }
   }
  }
  return true
 }
 function blocked(a,except,vehicleOnly=false){
  const key=cell(a.x,a.z),{half}=a
  function overlaps(b){
   if(b===except||vehicleOnly&&b.crossing)return false
   return vehicleOnly?vehicleContact(a,b,ground):vehicleOverlap(a,b)
  }
  for(const b of longBodies){
   const reach=half+b.half+a.w+b.w
   if(abs(a.x-b.x)<=reach&&abs(a.z-b.z)<=reach&&overlaps(b))return true
  }
  const cells=half>4.5?2:1
  for(let i=-cells;i<=cells;i++)for(let j=-cells;j<=cells;j++){
   for(let b=heads[(key+i*4099+j)&131071];b;b=b.link)if(overlaps(b))return true
  }
  return false
 }
 return {add,remove,relocate,blocked,crossing,vacant:clear,clear(){heads.fill(null);longBodies.clear()}}
}

// The x,z plane points east and south. A negative cross product is a left turn.
function classify(route,reverse,s,dx,dz){
 const after=reverse?route.len-s-4:s+4
 const g=route.segments.find(seg=>seg.start<=after&&seg.end>=after)
 if(!g)return false
 return (dx*g.dz-dz*g.dx)*(reverse?-1:1)<-.31
}

function canEnter(c,stop,time,gap,room){
 const j=stop.junction
 if(j.lit&&phase(stop,time)!==green)return false
 // Leave the box clear when a stationary queue extends past its exit.
 // Moving the line upstream does not move the far edge of the road.
 const edge=(j.width||6)*.5
 if(room<gap+stop.gap+edge+c.required&&c.leader?.velocity<1)return false
 if(gap>14)return true
 if(!j.lit&&!stop.left&&!stop.yield&&c.zones.length)return true
 if(!j.lit&&c.zones.some(a=>a.start<=c.travel&&a.end>=c.travel))return true

 for(const other of j.entries){
  const b=other.first
  if(!b||b===c||other===stop)continue
  const distance=other.s-b.travel
  const opposite=stop.dx*other.dx+stop.dz*other.dz<-.72
  if(distance<=-b.required/2-edge)continue
  const inside=distance<other.gap+b.required/2-.01
  if(inside){
   // A stopped car still occupies the box. A driver waiting upstream
   // behind another passage must not close the entire junction.
   if(b.velocity<.1&&(distance>edge+b.required/2||b.wait>2&&c.zones.length||needsExit(b,c,++traversal)))continue
   if(other.group!==stop.group||opposite&&(stop.left||other.left))return false
  }else if(stop.yield&&other.yield===false&&distance<other.gap+b.required/2+2+3*b.velocity){
   if((b.velocity>.3||!b.leader)&&!needsExit(b,c,++traversal))return false
  }else if(stop.left&&opposite&&!other.left&&distance<=other.gap+3+max(4,b.velocity*3.5)){
   if(j.lit&&phase(other,time)!==green)continue
   if(b.velocity<.1&&b.leader?.velocity<1&&b.leader.travel-b.travel<10)continue
   if(b.velocity<.1&&b.zones.some(a=>a.start>=b.travel&&a.start-b.travel<12&&a.other.count))continue
   if(!needsExit(b,c,++traversal))return false
  }
 }
 if(j.lit||gap>3)return true
 // At an uncontrolled junction, retain the turn of the longest waiting
 // approach. Resolve simultaneous arrivals by group, not fleet iteration.
 if(!(j.release>time))for(const a of j.entries){
  const b=a.first
  if(!b||b===c||a.group===stop.group)continue
  const ahead=a.s-b.travel-a.gap-b.required/2
  if(ahead<-.01||ahead>3)continue
  if(b.leader?.velocity<1&&b.leader.travel-b.leader.required/2-1.23<a.s+edge+b.required)continue
  if(stop.yield===false&&a.yield)continue
  if(a.left&&!stop.left)continue
  const delta=(b.wait||0)-(c.wait||0)
  if(delta>0||delta===0&&(stop.left&&!a.left||a.left===stop.left&&a.group<stop.group))return false
 }
 if(j.release>time&&j.owner!==stop.group)return false
 if(j.release==null||j.release<=time){
  j.owner=stop.group;j.release=time+3
 }
 return true
}

// Each pair names two incompatible intervals of lane arclength.
// Hold a passage until the last vehicle has actually cleared it.
function passages(rows){
 const byLane=new Map()
 function arm(key,start,end){
  if(!byLane.has(key))byLane.set(key,[])
  const a={key,start:start-1.75,end:end+1,count:0}
  byLane.get(key).push(a)
  return a
 }
 for(const [a,x,y,b,u,v] of rows){
  const left=arm(a,x,y),right=arm(b,u,v)
  left.other=right;right.other=left
 }
 for(const list of byLane.values())list.sort((a,b)=>a.start-b.start)
 return byLane
}
// A queue may span multiple crossings. Follow the actual blocking
// cars and priority requests. If they lead back to the waiting driver,
// let that driver clear the queue. Red lights and occupied gates still
// veto the move independently. Traversal stamps break unrelated cycles.
let traversal=0
function needsExit(head,driver,stamp){
 if(head===driver)return true
 if(!head?.active||head.visited===stamp||head.velocity>1)return false
 head.visited=stamp
 const front=head.leader
 if(front&&front.travel-head.travel<9&&needsExit(front,driver,stamp))return true
 for(const a of head.zones){
  if(a.start<head.travel||a.start-head.travel>1)continue
  const b=a.other
  if(b.count)for(const owner of b.queue){
   if(owner.travel<b.start)break
   if(owner.travel<=b.end&&needsExit(owner,driver,stamp))return true
  }
  if(b.request>head.priority&&needsExit(b.requester,driver,stamp))return true
 }
 return false
}
// Do not stop a free approach for a turn whose exit is already
// backed up. Keep the request on the occupied side to let it drain.
function exitBlocked(head,arm){
 for(const a of head.zones){
  if(a.start!==arm.start||a.other===arm.other||!a.other.count)continue
  for(const owner of a.other.queue){
   if(owner.travel<a.other.start)break
   if(owner.travel<=a.other.end&&owner.wait>3)return true
  }
 }
 return false
}
function freePath(c,s){
 const list=c.zones
 for(let i=c.zone;i<list.length&&list[i].start<=s;i++){
  if(list[i].end<s||c.active&&c.travel>=list[i].start)continue
  const other=list[i].other
  if(other.request>max(1,c.priority||0)){
   if(!(c.wait>2))return false
   // Bound the exception so a side street cannot starve in heavy traffic.
   const blocked=other.request<12&&exitBlocked(other.requester,other)
   if(!blocked&&!needsExit(other.requester,c,++traversal))return false
  }
  if(list[i].other.count)return false
 }
 return true
}
function occupy(c,s){
 const list=c.zones
 while(c.zone<list.length&&list[c.zone].end<s)c.zone++
 for(let i=c.zone;i<list.length&&list[i].start<=s;i++){
  const a=list[i]
  if(a.end>=s&&(c.travel<a.start||!c.active))a.count++
 }
}
function release(c,s){
 const list=c.zones
 for(let i=c.zone;i<list.length&&list[i].start<=c.travel;i++){
  const a=list[i]
  if(a.end>=c.travel&&a.end<s)a.count--
 }
}
export function trafficPlan(routes,rows=[],ground,makeTour){
 const zones=passages(rows)
 const signals=junctions(routes),grid=occupancy(ground),owners=new WeakMap()
 // Stop upstream of a shared section, so a waiting car never owns
 // the entry it is supposed to leave clear for cross traffic.
 for(const [key,list] of zones){
  const [id,reverse]=key.split(':')
  for(let i=0;i<list.length;){
   const start=list[i].start
   let end=list[i].end,k=i+1
   while(k<list.length&&list[k].start<end+2)end=max(end,list[k++].end)
   for(;i<k;i++){list[i].start=start;list[i].end=end}
  }
  for(const stop of routes[id-1].controls[reverse==='true'?1:0]){
   if(stop.s<20||stop.connector)continue
   const line=stop.s-stop.gap-2.8
   for(const a of list){
    if(a.start<=line+1&&a.end>=line-1&&a.start>0&&stop.s-a.start<80){
     const extra=line-a.start+1.55
     stop.gap+=extra
     const head=signals.find(h=>h.stop===stop)
     if(head){head.x-=head.dx*extra;head.z-=head.dz*extra}
     break
    }
   }
  }
 }
 // The physical approach can move upstream when passages are merged.
 // A through connector has its own arclength but uses that same paint.
 for(const route of routes)for(const list of route.controls)for(const stop of list)
  if(stop.approach)stop.gap=stop.approach.gap
 const tour=makeTour?.(routes)
 const link=routes.every(r=>r.paths)?roadLinks(routes):()=>null
 if(tour){
  tour.seed=routes.length+1
  routes=[...routes,tour]
 }
 const stops=routes.flatMap(r=>r.controls.flat())
 const lanes=new Map(),next={}
 let last,serial=0,walker,viewer
 const probe={},rear={},arrival={}
 function walkerBlocks(p){
  if(!walker)return false
  if(walker.half)return vehicleContact(walker,p,ground)
  return meetsVehicle(walker.x,walker.z,p)&&(!ground||abs(ground(p.x,p.z)-walker.y)<1.65)
 }
 function walkerRoom(c){
  const p=c.pose
  if(!walker||(p.x-walker.x)**2+(p.z-walker.z)**2>(23+(walker.half??0))**2)return Infinity
  const gap=walker.half?3.5:1
  const look=min(c.end-c.travel,18)
  probe.half=p.half;probe.w=p.w
  for(let step=.75;step<look+.75;step+=.75){
   const ahead=min(step,look)
   if(walkerBlocks(locate(c,c.travel+ahead,probe)))return max(0,ahead-gap)
  }
  return Infinity
 }
 const requests=[],crossingSpace=[]
 function reserveCrossing(x,z,dx,dz,half,until){
  // Keep every part within the same hash neighbourhood as a car.
  const n=Math.ceil(half/2.8)
  for(let i=0;i<n;i++){
   const d=half*((2*i+1)/n-1)
   const a={x:x+d*dx,z:z+d*dz,dx,dz,half:half/n,w:.93,crossing:true,until}
   if(!i)a.stripe={x,z,dx,dz,half}
   crossingSpace.push(a);grid.add(a)
  }
 }
 function locate(c,s,p){
  return roadPose(c.segments,c.reverse?c.len-s:s,c.lane,c.reverse,p)
 }
 function admit(c){
  const p=locate(c,c.travel,c.pose)
  if(!freePath(c,c.travel)||walkerBlocks(p)||grid.blocked(p))return false
  occupy(c,c.travel)
  grid.add(p);c.active=p.active=true
  return true
 }
 // Protect the receiving lane before a car enters a turn. When the
 // next two junctions share a short block, a conflicting driver must
 // not enter the second one while the turn is still in progress.
 const blockedLinks=new Set()
 for(const [id,list] of zones){
  const [seed,rev,lane]=id.split(':'),reverse=rev==='true'
  const b=link({seed,reverse,lane},true)
  if(!b)continue
  const r=routes[seed-1],end=r.len+r.paths[+reverse].extra
  const target=zones.get(b.seed+':'+b.reverse+':'+b.lane)
  if(!target)continue
  for(const a of target){
   if(a.start>b.travel)break
   const other=a.other
   if(a.end<b.travel||other.key===id)continue
   if(list.some(v=>v.end>=end&&v.other.key===other.key&&v.other.start===other.start))continue
   const dst=routes[b.seed-1]
   const short=dst.controls[+b.reverse].some(s=>s.s>b.travel&&s.s-s.gap-b.travel<38)
   const far=dst.paths[+b.reverse]
   if(short||dst.len-b.travel<38&&(!far.extra||abs(far.turn)>.15))blockedLinks.add(b)
  }
 }
 const transfers=[],waitingDrivers=[]
 function continuation(c,onward=c.excursion){
  const next=link(c,onward)
  if(!next||blockedLinks.has(next))return null
  if(next.lateral!=null){
   // The receiving lane must be free before this car changes queues.
   const segments=c.segments.slice()
   segments.merge=c.segments.merge
   segments.laneJoin={end:c.reverse?c.len-c.end:c.end,lateral:next.lateral}
   c.segments=segments
  }
  return next
 }
 function extendRide(c){
  if(c.tour||c.excursion)return
  c.excursion=true
  const path=routes[c.seed-1].paths?.[+c.reverse]
  if(!path)return
  const oldEnd=c.end
  c.end=c.len+path.extra
  c.link=continuation(c)
  if(c.link)c.destination=false
  else c.end=oldEnd
 }
 function driveOn(c){
  const path=routes[c.seed-1].paths?.[+c.reverse]
  if(!path)return
  const oldEnd=c.end
  c.end=c.len+path.extra
  c.link=continuation(c,true)
  if(c.link)c.destination=false
  else c.end=oldEnd
 }
 // Close by, or ahead of the camera as far as a car can be made out.
 function inView(p){
  if(!viewer)return false
  const u=p.x-viewer.x,v=p.z-viewer.z,d=hypot(u,v)
  return d<viewer.near||d<viewer.far&&u*viewer.dx+v*viewer.dz>d*.35
 }
 function bind(c,t){
   const route=routes[c.seed-1]
   c.segments=route.paths?.[c.reverse?1:0].segments||route.segments
   // Yermolova at z=1457 and the school approach on Ostrovskogo at x=-1304.
   const school=route.segments[0].x===-1375&&route.segments[0].z===-1804
   // Measure it in travel coordinates for both directions and reset on transfer.
   const hump=route.segments[0].x===-1073&&route.segments[0].z===1316
    ?route.segments.find(g=>g.x===-1185&&g.z===1430):school?route.segments.find(g=>g.x===-1364&&g.z===-1814):null
   const station=hump?hump.start+(school?(-1304-hump.x)/hump.dx:(1457-hump.z)/hump.dz):0
   const kh=route.name==='Хасановская улица'&&route.segments.find(g=>{
    if(!g.dx)return false
    const span=(1166.6-g.x)/g.dx
    return span>=0&&span<=g.end-g.start&&abs(g.z+span*g.dz+2585.82)<1
   })
   const speedBump=kh?kh.start+(1166.6-kh.x)/kh.dx:hump?station:null
   c.hump=speedBump==null?null:c.reverse?route.len-speedBump:speedBump
   c.end??=c.len
   c.link=c.destination?null:continuation(c)
   c.stops=route.controls[c.reverse?1:0]
   c.travel??=(t*c.speed+c.offset)%c.len
   c.velocity??=c.speed
   c.required=max(c.length,c.bus||c.truck?0:5.65)
   c.pose??={half:c.required/2+.14,w:c.tour?1.34:1.18,body:{rankModel:c.rankModel??0,bus:c.bus,truck:c.truck,taxi:c.taxi}}
   owners.set(c.pose,c)
   c.pose.velocity=c.velocity
   c.entry=route.entry??min(c.len*.5,c.stops[0]?.s===0?c.stops[0].gap+17:c.stops[0]?.s<20?0:7)
   c.next=0
   const key=c.seed+':'+c.reverse+':'+c.lane
   if(!lanes.has(key))lanes.set(key,[])
   c.queue=lanes.get(key)
   c.zones=zones.get(key)||[]
   for(const a of c.zones)a.queue=c.queue
   // A missing continuation is never a reason to fade in the junction.
   // Plan a destination on the approach, before entering the intersection.
   if(route.paths&&!c.link&&!c.destination&&(c.end>c.len||c.stops.some(s=>c.len-s.s<16))){
    const start=c.hops?c.travel:c.entry
    for(let d=c.len-24;d>start+10;d-=3){
     if(c.stops.some(s=>abs(s.s-d)<s.gap+10))continue
     c.end=d;c.destination=true
     if(!c.hops&&c.travel>=d-2)c.travel=c.entry
     break
    }
   }
   c.zone=0
   if(c.active)while(c.zone<c.zones.length&&c.zones[c.zone].end<c.travel)c.zone++
 }
 // Only change queues after the bumper has cleared the junction.
 // Reserve the new footprint before giving up the old right of way.
 function transfer(c,t){
  const b=c.link,r=routes[b.seed-1],p=c.pose
  const path=r.paths[+b.reverse]
  next.half=p.half;next.w=p.w
  roadPose(path.segments,b.reverse?r.len-b.travel:b.travel,b.lane,b.reverse,next)
  if(walkerBlocks(next)||grid.blocked(next,p))return false
  release(c,Infinity)
  grid.remove(p)
  c.active=false
  c.seed=b.seed;c.reverse=b.reverse;c.lane=b.lane;c.travel=b.travel
  c.destination=false
  c.end=r.len+path.extra;c.len=r.len
  c.step=0;c.leader=null;c.ticket=null;c.priority=0;c.wait=0
  c.hops=(c.hops||0)+1
  bind(c,t)
  while(c.next<c.stops.length&&c.stops[c.next].s<c.travel)c.next++
  // Distribute destinations along open blocks, away from intersections.
  // Keep cars on the arterial network for several blocks. Local trips
  // may end between junctions, while a rider uses every available link.
  const through=c.excursion||c.link&&r.main&&c.hops<4
  for(let d=c.travel+25+20*c.rank;!through&&d<min(c.len-19,c.end);d+=8){
   if(c.stops.some(s=>abs(s.s-d)<s.gap+10))continue
   c.end=d;c.destination=true;c.link=null
   break
  }
  Object.assign(p,next)
  occupy(c,c.travel)
  grid.add(p);c.active=true
  transfers.push(c)
  return true
 }
 function arrange(fleet,t,player){
  walker=player
  grid.clear();lanes.clear()
  for(const a of crossingSpace)grid.add(a)
  for(const c of fleet.values()){
   if(!c.to&&!c.active)continue
   c.home??={seed:c.seed,lane:c.lane,reverse:c.reverse,len:c.len,end:c.end??c.len}
   bind(c,t)
   if(c.active&&walker?.half&&walkerBlocks(c.pose)){
    // A layer can be switched back on after driving through a hidden queue.
    release(c,Infinity)
    c.active=c.pose.active=false
    c.travel=c.entry;c.velocity=0;c.zone=0;c.next=0
   }
   if(c.active){grid.add(c.pose);c.queue.push(c)}
  }
  for(const c of fleet.values()){
   if(!c.to||c.active||c.restartAt>t)continue
   // Wait off the road for a free entry instead of popping into a jam.
   // The initial view can start partway through the historical service.
   // Subsequent departures always use the terminal. Never force a bus
   // into a junction or a gap already occupied by the ordinary fleet.
   if(c.tour&&c.onPobeda){
    c.onPobeda=false
    for(let s=c.tour.pobedaStart+150;s<c.tour.pobedaEnd-100;s+=36){
     if(c.stops.some(stop=>abs(stop.s-s)<stop.gap+c.required+12))continue
     c.travel=s
     if(admit(c)){c.queue.push(c);break}
    }
    if(c.active)continue
   }
   if(!c.tour&&c.travel>c.entry&&!c.zones.some(a=>a.start<=c.travel&&a.end>=c.travel)&&!c.stops.some(s=>abs(s.s-c.travel)<s.gap+c.required/2)&&admit(c))c.queue.push(c)
   else{c.travel=c.entry;c.velocity=0;c.active=false}
  }
  for(const q of lanes.values())q.sort((a,b)=>b.travel-a.travel)
 }
 function move(c,step){
  const p=c.pose
  if(!freePath(c,c.travel+step))return false
  next.half=p.half;next.w=p.w
  locate(c,c.travel+step,next)
  // Check intermediate orientations as well on tight bends and slow frames.
  const distance=sqrt((next.x-p.x)**2+(next.z-p.z)**2)
  const sweep=distance+3.6*sqrt((next.dx-p.dx)**2+(next.dz-p.dz)**2)
  const close=walker&&(p.x-walker.x)**2+(p.z-walker.z)**2<(8+(walker.half??0))**2
  const interval=close?.28:.65
  if(sweep>(close?interval:1.3)){
   const n=Math.ceil(sweep/interval)
   for(let i=1;i<n;i++){
    locate(c,c.travel+step*i/n,next)
    if(walkerBlocks(next)||grid.blocked(next,p))return false
   }
   locate(c,c.travel+step,next)
  }
  if(walkerBlocks(next)||grid.blocked(next,p))return false
  release(c,c.travel+step)
  occupy(c,c.travel+step)
  grid.relocate(p,next)
  c.travel+=step
  c.wheelTravel=(c.wheelTravel??0)+distance
  return true
 }
 function advance(fleet,t,player,view){
  walker=player;viewer=view
  waitingDrivers.length=0
  let waitingDriver=null,waitingDistance=Infinity
  const dt=last===undefined?0:min(.15,max(0,t-last))
  last=t;serial++
  for(let i=crossingSpace.length-1;i>=0;i--){
   const a=crossingSpace[i]
   if(t>=a.until){grid.remove(a);crossingSpace.splice(i,1)}
  }
  for(const s of stops)s.first=null
  for(const c of fleet.values()){
   if(!c.active){
    if(!c.to||c.retry>serial||c.restartAt>t)continue
    c.retry=serial+6
    // Never let a car materialise where the viewer is looking.
    if(!c.tour&&inView(locate(c,c.entry,arrival)))continue
    const gate=c.stops[0]
    if(gate?.s===0){
     const j=gate.junction
     if(j.lit&&phase(gate,t)!==green)continue
    }
    const tail=c.queue.at(-1)
    if(tail&&tail.travel<c.entry+(tail.required+c.required)*.5+1.25)continue
    const first=c.queue[0]
    if(first&&!routes[c.seed-1].paths&&first.travel>c.len+c.entry-(first.required+c.required)*.5-1.25)continue
    if(c.zones.some(a=>a.start<=c.entry&&a.end>=c.entry&&a.other.count))continue
    if(c.zones.some(a=>a.start<=c.entry&&a.end>=c.entry&&a.other.request))continue
    if(!admit(c))continue
    c.enteredAt=t
    c.queue.push(c)
   }
   if(c.pose.ridden)extendRide(c)
   else if(!c.link&&!c.tour&&c.to&&c.end-c.travel<45){
    // The trip would end in plain sight. Drive on to the next street, or wait
    // at the kerb until nobody is looking.
    const seen=inView(c.pose)
    if(seen&&!c.held)driveOn(c)
    c.held=seen&&!c.link
   }else c.held=false
   if(c.pose.ridden)c.pose.street=c.tour?c.tour.segments.find(g=>g.end>=c.travel)?.street:routes[c.seed-1].name
   const list=c.stops
   while(c.next<list.length&&list[c.next].s+list[c.next].gap+c.required/2<c.travel)c.next++
   for(let i=c.next;i<list.length;i++){
    const stop=list[i]
    if(stop.s-c.travel>55)break
    if(stop.connector&&i>0&&c.travel<list[i-1].s)break
    if(!stop.first||stop.first.travel<c.travel)stop.first=c
   }
  }
  for(const {stripe:s} of crossingSpace)if(s)grid.crossing(s.x,s.z,s.dx,s.dz,s.half,serial)
  for(const a of requests){a.request=0;a.requester=null}
  requests.length=0
  for(const q of lanes.values()){
   let leader=null
   for(const c of q){
    c.leader=leader
    let free=max(2.6,c.speed)
    const half=c.required*.5
    if(c.hump!=null){
     const before=c.hump-c.travel
     if(before>=-half)free=min(free,sqrt(9+4*max(0,before-half)))
    }
    const ahead=leader||(!routes[c.seed-1].paths&&q.length>1?q.at(-1):null)
    let room=ahead?ahead.travel+(leader?0:c.len)-c.travel-half-ahead.required*.5-1.23:Infinity
    leader=c
    const platform=c.tour?.serviceStops[c.platform??0]
    if(platform!=null){
     const remaining=platform-c.travel
     if(remaining<=.01){
      c.departAt??=t+12
      if(t<c.departAt)room=0
      else{c.platform=(c.platform??0)+1;c.departAt=null}
     }else room=min(room,remaining)
    }
    if(c.pose.crossFrame===serial)room=min(room,c.pose.crossRoom)
    for(let i=c.next;i<c.stops.length;i++){
     const stop=c.stops[i],gap=stop.s-c.travel-half-stop.gap
     if(gap>32)break
     if(gap>=-.001&&!canEnter(c,stop,t,gap,room))room=min(room,gap)
    }
    const playerRoom=walkerRoom(c)
    // Brake toward an occupied passage before attempting the final
    // displacement. The commit check below covers simultaneous arrivals.
    const mayRequest=min(room,playerRoom)>.01
    if(c.ticket!=null&&c.travel>=c.ticket)c.ticket=null
    c.priority=c.ticket==null?0:c.priority+dt
    for(let k=c.zone;k<c.zones.length;k++){
     const zone=c.zones[k],distance=zone.start-c.travel
     if(distance>24)break
     if(distance>0&&distance<1&&mayRequest){
      // Retain priority during takeoff until the front car enters.
      if(c.ticket==null){c.ticket=zone.start;c.priority=c.wait||0}
      if(c.priority>1){zone.request=c.priority;zone.requester=c;requests.push(zone)}
     }
     if(distance>0&&c.link&&zone.end>=c.end&&zone.count)room=min(room,distance-.25)
     if(distance>0&&zone.other.count)room=min(room,distance-.25)
     if(distance>0&&c.leader&&c.leader.travel<zone.end+7&&c.leader.velocity<1&&c.wait<5)
      room=min(room,distance-.25)
    }
    const waiting=playerRoom<=.2&&playerRoom<=room&&c.velocity<.6&&!walkerBlocks(c.pose)
    // A queue inherits the cause only across a short gap to its stopped leader.
    c.waitingForPlayer=waiting||!!(c.leader?.waitingForPlayer&&room<=.35&&c.velocity<.6)
    if(c.waitingForPlayer&&hypot(c.pose.x-walker.x,c.pose.z-walker.z)<38)waitingDrivers.push(c.pose)
    if(waiting){
     const distance=(walker.x-c.pose.x)**2+(walker.z-c.pose.z)**2
     if(distance<waitingDistance){waitingDriver=c.pose;waitingDistance=distance}
    }
    if(c.pose.ridden&&!c.link){
     // Hold at the last legal destination until the rider steps off.
     room=min(room,max(0,c.end-c.travel-.05))
     c.pose.atEnd=c.end-c.travel<.1
    }else{
     c.pose.atEnd=false
     if(c.held)room=min(room,max(0,c.end-c.travel-.05))
    }
    room=min(room,playerRoom)
    const target=room<.0001?0:min(free,sqrt(6*room))
    const v=min(target,c.velocity+dt*3.2)
    c.braking=v<.35||v<c.velocity-.01
    c.velocity=v
    c.step=min(max(0,room),v*dt)
   }
  }
  for(const q of lanes.values()){
   let kept=0
   for(const c of q){
    const leaving=!c.to&&t-c.start>=3&&!c.pose.ridden
    if(!leaving&&c.link&&c.travel+c.step>=c.end){
     const rest=c.end-c.travel
     if((!rest||move(c,rest))&&transfer(c,t))continue
     c.velocity=0;c.braking=true;c.step=0
    }else if(leaving||c.travel+c.step>=c.end){
     release(c,Infinity);c.zone=0
     grid.remove(c.pose)
     c.excursion=c.held=false
     c.active=c.pose.active=false;c.priority=0;c.ticket=null;c.next=0;c.wait=0;c.velocity=0;c.travel=c.entry
     if(c.tour){
      c.platform=0;c.departAt=null;c.restartAt=t+12
     }
     if(c.hops||c.destination){
      Object.assign(c,c.home)
      c.hops=0;c.destination=false
      bind(c,t)
      c.travel=c.entry
     }
     // Local journeys share the same streets with cross-town traffic.
     // Do not funnel every trip on a long street into its last junction.
     if(c.link&&c.len>130&&c.rank<.55){
      for(let d=c.len*(.48+.75*c.rank);d>60;d-=9){
       if(c.stops.some(a=>abs(a.s-d)<a.gap+12)||c.zones.some(a=>a.start<d&&a.end>d))continue
       c.end=d;c.destination=true;c.link=null
       break
      }
     }
     continue
    }
    if(c.step&&!move(c,c.step)){
     c.velocity=0;c.braking=true
    }
    if(c.tour){
     locate(c,max(0,c.travel-5.35),rear)
     const {dx,dz}=c.pose
     c.rearAngle=max(-.48,min(.48,atan2(rear.dx*dz-rear.dz*dx,rear.dx*dx+rear.dz*dz)))
    }
    c.pose.velocity=c.velocity
    c.wait=c.velocity<.1?(c.wait||0)+dt:0
    q[kept++]=c
   }
   q.length=kept
  }
  // Avoid stepping a car twice when its destination follows its source.
  for(const c of transfers){
   const q=c.queue
   let i=q.length
   while(i&&q[i-1].travel<c.travel)i--
   q.splice(i,0,c)
  }
  transfers.length=0
  return waitingDriver
 }
 function canWalk(j,t){
  const elapsed=(t+j.offset)%(j.seconds*j.groups+j.pedestrian)-j.seconds*j.groups
  return j.lit&&elapsed>=3&&elapsed<7
 }
 // Detach only after a real move, never while probing spawn positions.
 function takeHits(driver,hit){
  grid.vacant(driver.x,driver.z,hypot(driver.half,driver.w)+.1,p=>{
   const c=owners.get(p)
   if(!c?.active||p.ridden||!hit(p,c))return false
   release(c,Infinity)
   grid.remove(p)
   const i=c.queue.indexOf(c)
   if(i>=0)c.queue.splice(i,1)
   c.active=p.active=false;c.zone=c.next=c.priority=c.wait=c.velocity=0
   c.ticket=null;c.travel=c.entry;c.restartAt=(last??0)+15
   if(c.tour){c.platform=0;c.departAt=null}
   return false
  })
 }
 return {takeHits,vehicleBlocked:p=>grid.blocked(p,null,true),signals,tour,arrange,advance,waitingDrivers,canWalk,reserveCrossing,canReserveCrossing:grid.crossing,clear:grid.vacant}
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
   // At the circus and Pobedy 45 both lines are painted on the sloping road texture.
   if(a.stop.junction.x===-49&&a.stop.junction.z===-1639||hypot(a.stop.junction.x-83,a.stop.junction.z+2139)<.05)continue
   const w=a.width*.45
   part(frame,.75+w*.5,.104,0,w,.035,.33,0xe4e0c9)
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

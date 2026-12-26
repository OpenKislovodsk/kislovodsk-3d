import {reservoirPavedPath} from './reservoirRoad.js?v=2'

const {abs,hypot,min,max,floor,round,sin}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
export function trafficRoutes(d,city,streetsByPath,lampSites=[]){
 let routes=[]
 let streets=new Map(d.r.map(([w,n,a])=>[a.slice(0,4).join(),n]))
 const lines=[]
 for(let [one,a] of city.lines){
  const road=streetsByPath.get(a.join())
  const name=streets.get(a.slice(0,4).join())||''
  if(road&&(road.split===0||road.w<4.8))one=1
  // No through traffic in the park, on the Cascade service drive or
  // in the blind branches of Moskovskaya.
  if(name==='Московская улица'&&(a[1]===-1993||a.at(-1)===-922))continue
  // Through trips leave Moskovskaya at Rechnoy. The remaining service
  // spur has no through connection. Retain its geometry for pedestrians.
  if(name==='Московская улица'&&a[0]===53&&a[1]===-1188){
   const fork=a.findIndex((x,i)=>!(i%2)&&x===74&&a[i+1]===-1333)
   if(fork>0)a=a.slice(fork)
  }
  if(name==='улица Володарского'||a[0]===576&&a[1]===43&&a.at(-1)===120)continue
  if(road?.walk)continue
  // Keep the existing route slot, but stop simulated trips and schematic
  // streetlights at the field track rather than following it downhill.
  if(name==='Резервуарная улица'&&a[0]===-134&&a[1]===2631)a=reservoirPavedPath(a)
  // The last bend at the gallery is a pedestrian terrace. Keep the
  // original centreline for walkers and stop the vehicle path before it.
  if(name==='улица Алексея Реброва'&&a.at(-2)===-212&&a.at(-1)===-86){
   const end=a.findIndex((x,i)=>i%2===0&&x===-207&&a[i+1]===-44)
   if(end>0)a=[...a.slice(0,end),-207.2,-35]
  }
  lines.push({points:a,road,one,name,width:road?.w||6,join:[]})
 }
 // Herzen becomes eastbound only beyond the side street. Split after
 // joining short links so the final five metres reach Sanatornaya and
 // the other route seeds used by the conflict table stay stable.
 const joined=continuous(lines)
 for(const street of joined.slice()){
  // At the fork on Aviatsii, through traffic follows the lower branch.
  // Trim after joining so the independent lower street keeps its seed.
  if(street.name==='улица Авиации'&&street.points[0]===-668){
   const fork=street.points.findIndex((x,i)=>!(i%2)&&x===-1153&&street.points[i+1]===-44)
   if(fork>0)street.points=street.points.slice(0,fork+2)
  }
  // Keep through traffic off the single-track gravel descent below the fork.
  if(street.name==='Эльбрусская улица'&&street.points[0]===-786){
   const fork=street.points.findIndex((x,i)=>!(i%2)&&x===-891&&street.points[i+1]===-334)
   if(fork>0)street.points=street.points.slice(0,fork+2)
  }
  if(street.name!=='улица Герцена')continue
  const a=street.points
  const east=a.findIndex((x,i)=>!(i%2)&&x===959&&a[i+1]===-31)
  const fork=a.findIndex((x,i)=>!(i%2)&&x===814&&a[i+1]===-71)
  if(east<0||fork<0)continue
  const step=east>fork?2:-2,points=[]
  for(let i=fork;i!==east+step;i+=step)points.push(a[i],a[i+1])
  street.points=east>fork?a.slice(0,fork+2):a.slice(fork)
  joined.push({...street,points,one:1,road:{...street.road,w:5.5,lanes:1,split:0}})
 }
 // Подъезд к «Лучу» есть в карте, но отсутствует в исходных city.lines.
 // Одна полоса в обоих направлениях, без фонового потока и фонарей под крышей.
 const approach=d.r[157]?.[2],passage=d.r[1828]?.[2]
 if(approach?.slice(-2).join()==='13,187'&&passage?.join()==='13,187,-4,201'){
  const points=[...approach,...passage.slice(2)]
  joined.push({points,road:{w:3.5,lanes:1,a:points},one:0,name:'Проезд у санатория «Луч»',service:true})
 }
 for(const {points:a,road,one,name,service} of joined){
  const fieldTrack=[144,2648,2988,195,349,1341,1360,2905,2906,3133].some(id=>d.r[id]&&road?.a===d.r[id][2])
  const unlit=service||fieldTrack||[1940,1941,1942,1943,616,620,1258,633,3170,1329,145,148,263,1317,1298,1303,142,791,2058,2081,2075,2076,2072,2056,2083,489,147,146,831,730,1063,987].some(id=>d.r[id]&&road?.a===d.r[id][2])
  let segments=[],len=0,next=12
  for(let i=2;i<a.length;i+=2){
   let x=a[i-2],z=a[i-1],dx=a[i]-x,dz=a[i+1]-z,s=hypot(dx,dz)
   if(!s)continue
   dx/=s;dz/=s
   segments.push({x,z,dx,dz,start:len,end:len+s})
   // Полевой проезд на западной окраине проходит без уличного освещения.
   while(!unlit&&next<len+s){
    lampSites.push([x+(next-len)*dx-max(4,(road?.w||0)/2+.68)*dz,z+(next-len)*dz+max(4,(road?.w||0)/2+.68)*dx,dx,dz])
    next+=42
   }
   len+=s
  }
  if(len<22)continue
  let mid=segments[floor(segments.length/2)],central=clamp(1.48-hypot(mid.x+220,mid.z+560)/1120,0,1)
  let main=/Первомайский|Кирова|Куйбышева|Победы|Вокзальная|проспект Ленина|Дзержинского|Желябова|проспект Мира|40 лет Октября/.test(name)
  // Retain the seed slot for the surveyed foot passage, since signal
  // conflicts and links use stable one-based positions in this array.
  const gatedClub=a[0]===1202&&a[1]===-500&&a.at(-2)===1392&&a.at(-1)===-432
  const dirtLane=name==="улица Войкова"&&a[0]===1820&&a[1]===-379
  // No simulated through trips along the narrow tracks of Spokoyny.
  const spokoyny=name==='Спокойный переулок'&&(a[0]===-423||a[0]===-643)
  const footOnly=spokoyny||dirtLane||gatedClub||a[0]===-283&&a[1]===933&&a.at(-2)===-215&&a.at(-1)===937
  // Two local approaches terminate at the park. Keep the road network
  // connected, but avoid feeding the cul-de-sacs like city through routes.
  const parkAccess=name==='улица Декабристов'&&a[0]===1366&&a[1]===-313||
    name==='улица Софьи Перовской'&&a.at(-2)===1257&&a.at(-1)===-135
  routes.push({name,segments,len,one,road,central,main,footOnly,fieldTrack,parkAccess,service,seed:routes.length+1})
 }
 return exits(routes)
}

function mixSeed(n){let a=Math.sin(n*127.1+319.9)*43758.5453;return a-floor(a)}
// Lane geometry is independent of how many residents are driving today.
export function laneSamples(routes){
 const lanes=new Map()
 for(const car of generateTrips(routes,18,5,true))lanes.set([car.seed,car.reverse,car.lane].join(':'),car)
 return lanes
}
export function demand(roadRoutes,time,flow){
 return generateTrips(roadRoutes,time,flow,false)
}
function generateTrips(roadRoutes,time,flow,forLanes){
 let morning=clamp(1-abs(time-8.5)/1.8,0,1),evening=clamp(1-abs(time-18)/2.3,0,1)
 let peak=max(morning*.88,evening),normal=clamp(min(time-5,23-time)/2,0,1)
 let density=flow
 // Redistribute excess rush-hour demand to longer feeder streets.
 // Keep the requested fleet size, even when short links fill up.
 const vehicles=[],counts=[]
 let excess=0,capacity=0

 for(let route of roadRoutes){
  if(route.footOnly||route.fieldTrack||route.service)continue
  let {len,seed,one,central,main}=route
  let jam=peak*central*(main?1:.06)
  let amount=density*len*((1+central*2.15+(main?.85:0))/142+jam*.088)
  if(route.parkAccess)amount*=.16
  // A dead end carries local trips only. Keep at most one car per
  // direction on a short street, even when the city is at peak demand.
  const local=route.deadEnd&&!forLanes
  if(local)amount=min(amount*.16,2*Math.ceil(len/400))
  let n=min(floor(len/(one?12:7)),floor(amount+mixSeed(seed+11)))
  const limit=floor(len/(one?22:12))
  const spare=route.parkAccess||local?0:max(0,limit-n)*(len>400?1:0)
  excess+=max(0,n-limit);capacity+=spare
  counts.push({route,n:min(n,limit),spare,jam})
 }
 let share=0
 for(const {route,n:base,spare,jam} of counts){
  let {len,seed,one,main}=route
  share+=spare*excess/max(1,capacity)
  const n=base+round(share)
  share-=round(share)
  let speed=(main?8+mixSeed(seed)*3:4.5+mixSeed(seed)*2.5)*(1-.55*jam)
  for(let i=0;i<n;i++){
   let reverse=!one&&i%2===1,sub=one?i:floor(i/2),total=one?n:reverse?floor(n/2):Math.ceil(n/2)
   let r=mixSeed(seed*103+i),u=mixSeed(seed*211+i),bus=main&&r<.095,truck=r>=.095&&r<.127,taxi=r>.94
   let length=bus?6.16:truck?6.48:taxi?4.68:3.72+u*1.6
   let color=taxi?'#fff3c9':bus?'#f7f6f1':truck?'#365c7a':u<.44?'#161921':u<.85?'#f7f6f2':u<.96?'#91979c':u<.992?'#324d6b':'#ab362d'
   let lane=1.6
   if(route.road){
    const {w,split,lanes}=route.road
    const count=one?lanes:reverse?split:lanes-split
    // A one-way carriageway can be mapped only a few metres from
    // its opposing twin. Keep traffic in the right-hand lane there.
    lane=one?w*(.5-.5/lanes):w*(.5-(sub%max(1,count)+.5)/lanes)
    if(!one&&lanes===2)lane=max(1.58,lane)
   }
   const path=route.paths[+reverse]
   // Shevchenko now ends at the dirt lane. Generate departures only,
   // avoiding trips that would terminate inside its final junction.
   if(!reverse&&route.name==="переулок Шевченко"&&route.segments[0].x===1764&&!path.extra)continue
   vehicles.push({end:len+path.extra,lane,rankModel:mixSeed(seed*7331+i*47),rank:mixSeed(seed*8192+i),key:seed+"-"+i+"-"+total,segments:path.segments,len,reverse,offset:(sub+mixSeed(seed+Number(reverse)))*len/total,speed,length,color,bus,truck,taxi,jam,seed})
  }
 }
 if(normal<1){
  const keep=round(vehicles.length*(.1+.9*normal))
  // Keep a stable subset while the clock is scrubbed.
  vehicles.sort((a,b)=>a.rank-b.rank)
  vehicles.length=keep
 }
 return vehicles
}

// Map lines split at changes of road attributes. Match compatible ends
// first, keeping one-way geometry in the mapped direction.
function continuous(lines){
 const ends=new Map()
 for(const l of lines){
  for(const end of [0,1]){
   const p=l.points,i=end?p.length-2:0,j=end?i-2:2
   const x=p[i],z=p[i+1],key=x+','+z
   const length=hypot(x-p[j],z-p[j+1])
   if(!length)continue
   if(!ends.has(key))ends.set(key,[])
   ends.get(key).push({l,end,dx:(x-p[j])/length,dz:(z-p[j+1])/length})
  }
 }
 for(const list of ends.values()){
  const pairs=[]
  for(const a of list)for(const b of list){
   if(a.l.points.length+b.l.points.length>200||a.l===b.l||!!a.l.one!==!!b.l.one||a.l.one&&(!a.end||b.end))continue
   const dot=-a.dx*b.dx-a.dz*b.dz
   const same=a.l.name&&a.l.name===b.l.name
   if(!same||dot<.7||abs(a.l.width-b.l.width)>.6)continue
   pairs.push({a,b,score:dot+(same?1:0)})
  }
  for(const {a,b} of pairs.sort((a,b)=>b.score-a.score)){
   if(a.l.join[a.end]||b.l.join[b.end])continue
   a.l.join[a.end]=b;b.l.join[b.end]=a
  }
 }
 const result=[]
 function chain(l,end){
  const first=l,points=[]
  while(l&&!l.seen){
   l.seen=true
   const p=l.points
   if(end)for(let i=p.length-(points.length?4:2);i>=0;i-=2)points.push(p[i],p[i+1])
   else points.push(...p.slice(points.length?2:0))
   const next=l.join[1-end]
   l=next?.l;end=next?.end
  }
  result.push({...first,points})
 }
 for(const l of lines)if(!l.seen){
  if(!l.join[0])chain(l,0)
  else if(!l.one&&!l.join[1])chain(l,1)
 }
 for(const l of lines)if(!l.seen)chain(l,0)
 return result
}

// Continue an arriving car along the best legal outgoing arm to a
// mid-block destination. Keep the original arclength at the junction.
function exits(routes){
 const nodes=new Map(),degree=new Map(),key=(x,z)=>round(x*10)+','+round(z*10)
 function link(x,z,dx,dz,length,r){
  const k=key(x,z)
  if(!nodes.has(k))nodes.set(k,[])
  nodes.get(k).push({x,z,dx,dz,length,r})
 }
 for(const r of routes)for(const g of r.segments){
  if(r.footOnly)continue
  const {x,z,dx,dz}=g,l=g.end-g.start
  for(const k of [key(x,z),key(x+l*dx,z+l*dz)])degree.set(k,(degree.get(k)||0)+1)
  link(x,z,dx,dz,l,r)
  if(!r.one)link(x+l*dx,z+l*dz,-dx,-dz,l,r)
 }
 for(const r of routes){
  // Use the drivable graph, not the number of bends in a polyline.
  // A junction inside the route means the street also serves through trips.
  const first=r.segments[0],last=r.segments.at(-1)
  const start=key(first.x,first.z),end=key(last.x+last.dx*(last.end-last.start),last.z+last.dz*(last.end-last.start))
  const openEnd=degree.get(start)===1||degree.get(end)===1
  r.deadEnd=openEnd&&!r.footOnly&&!r.one&&!r.main&&
   !r.segments.some(g=>g.start>0&&degree.get(key(g.x,g.z))>2)
  r.paths=[]
  for(const reverse of [false,true]){
   const p=r.segments.slice(),g=reverse?p[0]:p.at(-1)
   let dx=reverse?-g.dx:g.dx,dz=reverse?-g.dz:g.dz
   let x=reverse?g.x:g.x+dx*(g.end-g.start),z=reverse?g.z:g.z+dz*(g.end-g.start)
   let extra=0,turn=0,last=0
   const via=[],legs=[]
   // Look past short connectors. A trip may finish only on the far
   // side of a junction, with space before the next approach.
   const target=14,margin=12,approach=8
   for(let n=0;n<48;n++){
    const k=key(x,z),arms=nodes.get(k)||[]
    const possible=arms.filter(a=>a.dx*dx+a.dz*dz>-.5)
    function score(a){
     const deadEnd=a.length<margin&&degree.get(key(x+a.dx*a.length,z+a.dz*a.length))===1
     const sameStreet=a.r.name&&a.r.name===r.name
     return (deadEnd?-3:0)+a.dx*dx+a.dz*dz+(sameStreet?.6:0)
    }
    const a=possible.sort((a,b)=>score(b)-score(a))[0]
    if(extra&&degree.get(k)>2){
     if(extra-last>=margin+approach){extra=min(last+target,extra-approach);break}
     if(a){
      via.push({x,z,s:r.len+extra,dx,dz,left:dx*a.dz-dz*a.dx<-.31})
      last=extra
     }
    }
    if(!a)break
    if(!extra){
     turn=dx*a.dz-dz*a.dx
     // The outgoing street can have fewer lanes than the approach.
     const road=a.r.road
     if(a.r.one&&a.r.name==='улица Герцена')p.merge={at:reverse?0:r.len,offset:0}
     else if(r.one&&r.name==='улица Герцена'&&road?.lanes===3)p.merge={at:r.len,offset:road.w/3}
     else if(road&&road.lanes===2&&!a.r.one)p.merge={at:reverse?0:r.len,offset:max(1.58,road.w/4)}
    }
    dx=a.dx;dz=a.dz
    legs.push({x,z,dx,dz,start:extra})
    x+=a.length*dx;z+=a.length*dz;extra+=a.length
    if(extra>=last+target+margin){extra=last+target;break}
   }
   for(let i=0;i<legs.length&&legs[i].start<extra;i++){
    const {x,z,dx,dz,start}=legs[i],end=min(extra,legs[i+1]?.start??extra)
    if(reverse)p.unshift({x:x+(end-start)*dx,z:z+(end-start)*dz,dx:-dx,dz:-dz,start:-end,end:-start})
    else p.push({x,z,dx,dz,start:r.len+start,end:r.len+end})
   }
   r.paths.push({segments:p,extra,turn,via})
  }
 }
 return routes
}

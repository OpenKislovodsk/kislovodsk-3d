import {forestBays} from '../docs/forestLot.js'
import {ravineBays} from '../docs/birchRavine.js'
import {climbBays} from '../docs/parkClimb.js'
import {fortYardBays} from '../docs/fortYard.js'
import {clinicDriveBays} from '../docs/clinicDrive.js'
import {clinicBays} from '../docs/clinicCourt.js'
import {mirWallBays} from '../docs/mirWall.js'
import {plazaBays} from '../docs/mirPlaza.js'
import {rowBays} from '../docs/rowStreet.js'
import {shaRowBays} from '../docs/rowSha.js'
import {eskRowBays} from '../docs/rowEsk.js'
import {gorBays} from '../docs/gorLane.js'
import {luchBays} from '../docs/luchStreet.js'
import {safBays} from '../docs/safNorth.js'
import {woodBays} from '../docs/woodGate.js'
import {lakeBays} from '../docs/lakeStreet.js'
import {ostBays} from '../docs/ostStreet.js'
import {kirBays} from '../docs/kirStreet.js'
import {zanBays} from '../docs/zanStreet.js'
import {medBays} from '../docs/medStreet.js'
import {octBays} from '../docs/octStreet.js'
import {erBays} from '../docs/erStreet.js'
import {lomBays} from '../docs/lomStreet.js'
import {podBays} from '../docs/podStreet.js'
import {voyBays,prepareVoy} from '../docs/voyStreet.js'
import {pruBays} from '../docs/pruStreet.js'
import {olBays} from '../docs/olStreet.js'
import {pikBays} from '../docs/pikStreet.js'
import {profBays} from '../docs/profStreet.js'
import {zhukBays} from '../docs/zhukStreet.js'
import {dobBays} from '../docs/dobStreet.js'
import {dekBays} from '../docs/dekStreet.js'
import {linBays} from '../docs/linStreet.js'
import {gubBays} from '../docs/gubStreet.js'
import {kuiBays} from '../docs/kuiStreet.js'
import {ozBays} from '../docs/ozStreet.js'
import {kutBays} from '../docs/kutStreet.js'
import {telBays} from '../docs/telStreet.js'
import {krupBays} from '../docs/krupStreet.js'
import {rubBays} from '../docs/rubStreet.js'
import {kubBays} from '../docs/kubStreet.js'
import {shirBays} from '../docs/shirStreet.js'
import {mosBays} from '../docs/mosStreet.js'
import {velBays} from '../docs/velStreet.js'
import {zetBays} from '../docs/zetStreet.js'
import {ermBays} from '../docs/ermStreet.js'
import {katBays} from '../docs/katStreet.js'
import {kurgBays} from '../docs/kurgStreet.js'
import {interBays} from '../docs/interStreet.js'
import {oktBays} from '../docs/oktStreet.js'
import {marketBays} from '../docs/marketStreet.js'
import {darBays} from '../docs/darStreet.js'
import {lerBays} from '../docs/lerStreet.js'
import {kolBays} from '../docs/kolStreet.js'
import {geBays} from '../docs/geStreet.js'
import {sanBays} from '../docs/sanWalk.js'
import {perBays} from '../docs/perovskaya.js'
import {dzBays} from '../docs/dzNorth.js'
import {zhBays} from '../docs/zhStreet.js'
import {replacedBay} from '../docs/parking.js'
import {carriageway,crosswalks,stepCrossing} from '../docs/crosswalks.js'
import conflicts,{excludedBays} from '../docs/conflicts.js'
import {roadLinks} from '../docs/links.js'
import {spacing} from './check-footprints.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {trafficRoutes,demand} from '../docs/traffic.js'
import {postOfficeJunction} from '../docs/bridges.js'
import {trafficPlan,phase} from '../docs/junctions.js'
import {roadPose} from '../docs/vehicles.js'
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const city=JSON.parse(read('city.json')),map=JSON.parse(read('map.json'))
prepareVoy(map,city)
postOfficeJunction(map,city)
const streets=new Map(map.r.map(([w,name,path],i)=>{
 const [count,back]=tags[i]||[],lanes=count||Math.max(1,Math.round(w/3.2))
 return [path.join(),{w,lanes,walk:tags[i]?.[3],split:back??Math.max(1,Math.floor(lanes/2))}]
}))
const routes=trafficRoutes(map,city,streets)
const luch=routes.find(r=>r.name==='Проезд у санатория «Луч»')
assert.ok(!luch.one&&!luch.footOnly)
assert.deepEqual(luch.segments.slice(-2).map(s=>[s.x,s.z]),[[19,184],[13,187]])
assert.ok(![...demand(routes,12,100).values()].some(v=>v.seed===luch.seed))
assert.ok(routes.some(r=>r.footOnly&&r.name==='улица Войкова'&&r.segments[0].x===1820))
const descent=routes.find(route=>route.name==='Эльбрусская улица'&&route.segments[0].x===-786)
const lastHill=descent.segments.at(-1)
assert.ok(Math.hypot(lastHill.x+lastHill.dx*(lastHill.end-lastHill.start)+891,
 lastHill.z+lastHill.dz*(lastHill.end-lastHill.start)+334)<.01,'Through route must end at the paved fork')
const fleet=new Map(demand(routes,18,5).map(c=>[c.key,{...c,to:1}]))
const approaches=routes.filter(r=>r.parkAccess)
assert.equal(approaches.length,2)
for(const route of approaches){
 const count=[...fleet.values()].filter(c=>c.seed===route.seed).length
 assert.ok(count>0&&count<=12,'Light access traffic on '+route.name)
}
assert.equal(routes.filter(r=>r.name==='Спокойный переулок'&&r.footOnly).length,2)
assert.equal(routes.filter(r=>r.footOnly).length,5)
assert.ok(routes.some(r=>r.footOnly&&r.name==="Клубная улица"))
assert.ok([...fleet.values()].every(c=>!routes[c.seed-1].footOnly))
const plan=trafficPlan(routes,conflicts)
const east=routes.find(r=>r.one&&r.name==='улица Герцена')
assert.ok(east&&east.segments.every(g=>g.dx>0))
assert.equal(east.segments[0].x,814)
const eastbound=[...fleet.values()].filter(v=>v.seed===east.seed)
assert.ok(eastbound.length&&eastbound.every(v=>!v.reverse))
const herzenLinks=roadLinks(routes)
assert.equal(routes[herzenLinks(eastbound[0]).seed-1].name,'Санаторная улица')
assert.ok([...fleet.values()].some(v=>herzenLinks(v)?.seed===east.seed))
const priority=routes.flatMap(r=>r.controls.flat()).filter(s=>s.junction.x===586&&s.junction.z===-131)
assert.ok(priority.some(s=>s.yield)&&priority.some(s=>s.yield===false))
assert.ok(priority.every(s=>!s.junction.lit))
assert.equal(plan.signals.filter(a=>Math.hypot(a.stop.junction.x-83,a.stop.junction.z+2139)<.05).length,2)
const local=routes.filter(r=>r.deadEnd)
assert.ok(local.length>200)
const counts=new Map()
for(const c of fleet.values())counts.set(c.seed,(counts.get(c.seed)||0)+1)
for(const r of local)assert.ok((counts.get(r.seed)||0)<=2*Math.ceil(r.len/400),r.name)
const rechnoy=local.find(r=>r.name==='Речной переулок'&&r.segments[0].x===-114)
assert.ok(rechnoy&&counts.get(rechnoy.seed)>0&&counts.get(rechnoy.seed)<=4)
assert.ok(fleet.size>16000)
assert.ok(conflicts.length>7000)
const zebras=JSON.parse(read('scene.js').match(/const zebraSites=(.*)/)[1])
const crossings=crosswalks(plan,zebras,carriageway(map),{ground:()=>0,blocked:()=>false})
assert.ok(crossings.some(a=>a.x===-1116&&a.z===825.59&&a.walkers.length),'Katykhina bus stops')
assert.ok(crossings.some(a=>a.x===-313.5&&a.z===114.25&&a.junction?.lit))
const boulevard=plan.signals.filter(a=>a.stop.junction.x===-243&&a.stop.junction.z===-334)
assert.deepEqual(boulevard.map(a=>a.stop.gap).sort((a,b)=>a-b),[5,22])
assert.deepEqual(crossings.filter(a=>a.junction===boulevard[0].stop.junction).map(a=>a.x).sort((a,b)=>a-b),[-260,-243])

const circus=crossings.filter(w=>w.x===-49&&w.z===-1639)
assert.equal(circus.length,1)
assert.ok(circus[0].junction?.crossingOnly)
const circusSignals=plan.signals.filter(a=>a.stop.junction===circus[0].junction)
assert.equal(circusSignals.length,2)
for(const head of circusSignals)assert.equal(head.stop.gap,4.7)
for(const z of [-780,-944,-1699,-1766.11])assert.ok(crossings.some(w=>w.z===z&&!w.junction&&w.walkers.length),'Kirova '+z)
for(const [x,z] of [[-545,-1567],[-598,-1295]]){
 const sites=crossings.filter(q=>q.x===x&&q.z===z)
 assert.equal(sites.length,1)
 assert.equal(sites[0].walkers.length,2)
}
assert.ok(crossings.some(a=>a.x===1019&&a.walkers.length))
assert.ok(crossings.some(a=>a.x===-1305&&a.walkers.length))
for(const x of [-427.18,-384])assert.ok(crossings.some(a=>a.x===x&&a.walkers.length),'Podgornaya and Artyoma '+x)
assert.ok(crossings.some(a=>a.x===-1556&&a.walkers.length),'Lomonosova near Krylova')
console.log('crossings',crossings.length)
plan.arrange(fleet,0)
const grid=spacing(),steps=Number(process.env.STEPS||120)
const parked=JSON.parse(read('parking.json')).concat(zhBays(map.r),dzBays(map.r),perBays(map.r),sanBays(map.r),geBays(map.r),kolBays(map.r),lerBays(map.r),darBays(map.r),marketBays(map.r),oktBays(map.r),interBays(map.r),kurgBays(map.r),katBays(map.r),ermBays(map.r),zetBays(map.r),velBays(map.r),mosBays(map.r),shirBays(map.r),kubBays(map.r),rubBays(map.r),krupBays(map.r),telBays(map.r),kutBays(map.r),ozBays(map.r),kuiBays(map.r),gubBays(map.r),linBays(map.r),dekBays(map.r),dobBays(map.r),zhukBays(map.r),profBays(map.r),pikBays(map.r),olBays(map.r),pruBays(map.r),voyBays(map.r),podBays(map.r),lomBays(map.r),erBays(map.r),octBays(map.r),medBays(map.r),zanBays(map.r),kirBays(map.r),ostBays(map.r),lakeBays(map.r),woodBays(map.r),safBays(map.r),luchBays(map.r),gorBays(map.r),rowBays(map.r),shaRowBays(map.r),eskRowBays(map.r),mirWallBays(map.r),plazaBays(),clinicDriveBays(map.r),clinicBays(),fortYardBays(map.r),climbBays(),ravineBays(),forestBays()).flatMap(([x,z,a],i)=>excludedBays.has(i)||replacedBay(i)?[]:[{x,z,dx:Math.sin(a),dz:Math.cos(a),required:5.65}])
const visited=new Set()
let transfers=0,multiple=0
let red=0,passed=0,walks=0,contacts=0,exits=0
// Follow the original Podgornaya / Daryalsky queue as well as its
// location. Vehicle IDs repeat after the end of an individual trip.
const watched=['137-16-20','137-18-20','137-19-19','137-21-19','137-23-19','302-1-2','302-3-2']
let localMax=0,localLong=0
let lowWater=Infinity,minActive=Infinity
const humpDirections=new Set(),schoolDirections=new Set()
let checks=0,restarts=0,moving=0,active=0,stopped=0,maxIdle=0
for(let i=0;i<steps;i++){
 plan.advance(fleet,i/10)
 for(const w of crossings)for(const a of w.walkers){
  stepCrossing(w,a,plan,i/10)
  if(a.idle)continue
  if(a.elapsed===0)walks++
  if(!plan.clear(a.x,a.z,.26))contacts++
 }
 grid.reset()
 moving=active=stopped=localLong=0
 for(const b of parked)assert.ok(grid.reserve(b.x,b.z,b.dx,b.dz,b))
 for(const c of fleet.values()){
  if(c.pending){
   assert.ok(c.active,'Lost car at junction '+c.key)
   if(c.pending.seed===c.seed&&c.pending.reverse===c.reverse&&c.pending.lane===c.lane){
    assert.equal(c.pending.travel,c.travel)
    assert.ok(Math.hypot(c.pose.x-c.lastX,c.pose.z-c.lastZ)<3)
    transfers++
    if(c.hops>1)multiple++
   }
  }
  c.pending=null
  if(!c.active)continue
  if(c.link&&c.end-c.travel<2){
   c.pending=c.link
   c.lastX=c.pose.x;c.lastZ=c.pose.z
  }
  if(i>0&&c.hump!=null&&Math.abs(c.travel-c.hump)<2){
   assert.ok(c.velocity<=3.001,'Speed hump')
   if(routes[c.seed-1].name==='улица Островского')schoolDirections.add(c.reverse)
   else humpDirections.add(c.reverse)
  }
  if(i%10===0)visited.add(c.seed)
  active++
  if(c.travel>c.len&&c.travel-c.step<=c.len)exits++
  if(c.step>0&&c.velocity>0)for(let k=c.next;k<c.stops.length;k++){
   const stop=c.stops[k]
   const line=stop.s-stop.gap-c.required/2
   if(line>c.travel)break
   if(stop.junction.lit&&line>=c.travel-c.step-1e-8&&c.travel>line+.00001){
    if(phase(stop,i/10)!==2)red++
    else passed++
   }
  }
  const {x,z,dx,dz}=roadPose(c.segments,c.reverse?c.len-c.travel:c.travel,c.lane,c.reverse,{})
  assert.ok(x===c.pose.x&&z===c.pose.z)
  if(!grid.reserve(x,z,dx,dz,c))assert.fail('Contact at step '+i+' for '+c.key)
  if(c.velocity>.1){
   moving++
   if(c.idle>=20)restarts++
   c.idle=0
  }else{
   c.idle=(c.idle||0)+1
   if(c.idle>400)stopped++
   if((x+425)**2+(z-1044)**2<900){
    localMax=Math.max(localMax,c.idle)
    if(c.idle>400)localLong++
   }
   maxIdle=Math.max(maxIdle,c.idle)
  }
  checks++
 }
 if(i%600===599)console.log('seconds',(i+1)/10,{active,moving,stopped,red,contacts,maxIdle:maxIdle/10})
 lowWater=Math.min(lowWater,moving);minActive=Math.min(minActive,active)
}
console.log({transfers,multiple,visited:visited.size,roads:routes.length})
assert.ok(transfers>0)
console.log({red,passed,walks,contacts,exits,minActive,lowWater})
assert.equal(red,0);assert.equal(contacts,0)
assert.ok(restarts>0&&passed>0&&exits>0&&walks>0)
if(steps>=600){assert.equal(humpDirections.size,2);assert.equal(schoolDirections.size,2)}
console.log({steps,cars:fleet.size,parked:parked.length,checks,active,moving,restarts,stoppedOver40s:stopped,longestStop:maxIdle/10})
if(steps>=6100){
 console.log({podgornayaLongest:localMax/10,podgornayaOver40:localLong})
 console.table(watched.map(id=>{
  const c=fleet.get(id)
  return {id,active:c.active,wait:c.active?c.idle/10:0}
 }))
}
if(stopped){
 const queues=new Map()
 for(const c of fleet.values()){
  if(!c.active||c.idle<=400)continue
  const head=c.queue.find(v=>v.idle>400)
  queues.set(head,(queues.get(head)||0)+1)
 }
 console.table([...queues].sort((a,b)=>b[1]-a[1]).slice(0,10).map(([head,count])=>({
  street:routes[head.seed-1].name||head.seed,x:Math.round(head.pose.x),z:Math.round(head.pose.z),
  count,seconds:head.idle/10
 })))
}

assert.ok(minActive>fleet.size*.85&&lowWater>fleet.size*.62)
if(steps>=6100){
 assert.equal(visited.size,routes.length)
 assert.ok(multiple>0)
}

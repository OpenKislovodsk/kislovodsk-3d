import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import conflicts from '../docs/conflicts.js'
import {postOfficeJunction} from '../docs/bridges.js'
import {prepareVoy} from '../docs/voyStreet.js'
import {trafficRoutes,demand} from '../docs/traffic.js'
import {trafficPlan,phase} from '../docs/junctions.js'
import {bindIkarusWheels,ikarusRoute,ikarusTrip} from '../docs/ikarus.js'
import {carGeometry} from '../docs/vehicles.js'
import {plateRegion,plateTile,plateText} from '../docs/vehicle-details.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const city=JSON.parse(read('city.json')),map=JSON.parse(read('map.json'))
prepareVoy(map,city)
postOfficeJunction(map,city)
const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const streets=new Map(map.r.map(([w,name,path],i)=>{
 const [count,back,,walk]=tags[i]||[],lanes=count||Math.max(1,Math.round(w/3.2))
 return [path.join(),{w,lanes,walk,split:back??Math.max(1,Math.floor(lanes/2))}]
}))
const roads=trafficRoutes(map,city,streets)
const plan=trafficPlan(roads,[],undefined,ikarusRoute)
assert.ok(plan.tour,'All reconstructed legs follow legal directed roads')
assert.ok(plan.tour.len>13000&&plan.tour.len<15000)
const pobeda=plan.tour.segments.filter(g=>g.street==='проспект Победы')
assert.ok(pobeda.filter(g=>g.dz>0).reduce((sum,g)=>sum+g.end-g.start,0)>4000)
assert.ok(pobeda.filter(g=>g.dz<0).reduce((sum,g)=>sum+g.end-g.start,0)>4000)
assert.ok(pobeda.every(g=>g.lane>=1.58&&g.lane<=1.65))
const bus={...ikarusTrip(plan.tour),to:1},fleet=new Map([[bus.key,bus]])
plan.arrange(fleet,0)
let wasActive=false,arrival=false,platformWait=0,signalWait=0,articulation=0
for(let i=0;i<25000;i++){
 const time=i*.1,last=bus.travel
 plan.advance(fleet,time)
 if(wasActive&&!bus.active){
  arrival=true
  assert.ok(last>plan.tour.end-1)
  break
 }
 articulation=Math.max(articulation,Math.abs(bus.rearAngle||0))
 wasActive=bus.active
 if(!bus.active)continue
 if(bus.velocity<.01&&bus.departAt>time)platformWait+=.1
 for(const stop of bus.stops.slice(bus.next,bus.next+3)){
  const line=stop.s-stop.gap-bus.length/2
  if(!stop.junction.lit||phase(stop,time)===2)continue
  assert.ok(!(last<line-.01&&bus.travel>line+.01),'Bus crosses a red signal')
  if(bus.velocity<.01&&Math.abs(bus.travel-line)<.01)signalWait++
 }
}
assert.ok(arrival,'The bus reaches the terminal')
assert.ok(platformWait>11.8&&platformWait<12.2)
assert.ok(signalWait>0)
assert.ok(articulation>.12&&articulation<=.48,'The rear section follows bends')
// At maximum density the initial service starts on a free section of
// Pobeda. Changing the traffic slider must not add a second bus.
const busy=trafficPlan(roads,conflicts,undefined,ikarusRoute)
const cars=new Map(demand(roads,18,5).map(c=>[c.key,{...c,to:1}]))
const service={...ikarusTrip(busy.tour,true),to:1}
cars.set(service.key,service)
busy.arrange(cars,0)
assert.ok(service.active&&service.travel>busy.tour.pobedaStart&&service.travel<busy.tour.pobedaEnd)
const departure=service.travel
for(let i=0;i<160;i++)busy.advance(cars,i*.1)
assert.ok(service.travel>departure+10)
assert.equal([...cars.values()].filter(c=>c.tour).length,1)
const before=service.travel
busy.arrange(cars,16)
assert.equal(service.travel,before)
assert.equal(service.queue.filter(c=>c===service).length,1)
const glb=readFileSync(new URL('../docs/cars/yard/Ikarus-280.glb',import.meta.url))
const mesh=carGeometry(Uint8Array.from(glb).buffer)
const axle=bindIkarusWheels(mesh),{position,wheelPivot}=mesh.attributes
const tagged=Array.from({length:6},()=>0)
for(let i=0;i<position.count;i++){
 if(!wheelPivot.getZ(i))continue
 const k=axle.findIndex(p=>Math.abs(p[1]-wheelPivot.getY(i))<.00001)
 tagged[k+(position.getX(i)<0?0:3)]++
}
assert.ok(tagged.every(n=>n>100), 'All three axles have rolling wheels: '+tagged)
const groups=new Set(),ordinary=new Set(),ordinarySlots=new Set(),chironSlots=new Set()
for(let i=0;i<1024;i++){
 const rank=i/1024
 groups.add(plateRegion(plateTile('Bugatti_CHIRON_2018_705cf3261f',rank)))
 const car=plateTile('Lada-Priora',rank)
 ordinary.add(plateRegion(car))
 ordinarySlots.add(car)
 chironSlots.add(plateTile('Bugatti_CHIRON_2018_705cf3261f',rank))
}
assert.deepEqual(groups,new Set(['95','777']))
assert.equal(ordinarySlots.size,120)
assert.equal(chironSlots.size,8)
assert.ok([...chironSlots].every(tile=>!ordinarySlots.has(tile)))
for(const region of ['26','126','777','178','161','196','174','36'])assert.ok(ordinary.has(region),region)
for(const rank of [0,.46,.99]){
 const tile=plateTile('Ikarus-280',rank)
 assert.ok(!ordinarySlots.has(tile)&&!chironSlots.has(tile))
 assert.equal(plateText(tile),'А001МР')
 assert.equal(plateRegion(tile),'97')
 const niva=plateTile('niva',rank)
 assert.equal(plateTile('Niva-Sport',rank),niva)
 assert.ok(niva!==tile&&!ordinarySlots.has(niva)&&!chironSlots.has(niva))
 assert.equal(plateText(niva),'Т818АУ')
 assert.equal(plateRegion(niva),'09')
}
console.log('Ikarus completes the trip with traffic lights and a Gagarina stop; plate regions validated')

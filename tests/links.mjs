import conflicts from '../docs/conflicts.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {trafficRoutes,demand} from '../docs/traffic.js'
import {postOfficeJunction} from '../docs/bridges.js'
import {trafficPlan} from '../docs/junctions.js'
import {roadPose} from '../docs/vehicles.js'
import {roadLinks} from '../docs/links.js'
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const city=JSON.parse(read('city.json')),map=JSON.parse(read('map.json'))
postOfficeJunction(map,city)
const streets=new Map(map.r.map(([w,name,path],i)=>{
 const [count,back]=tags[i]||[],lanes=count||Math.max(1,Math.round(w/3.2))
 return [path.join(),{w,lanes,walk:tags[i]?.[3],split:back??Math.max(1,Math.floor(lanes/2))}]
}))
const routes=trafficRoutes(map,city,streets)
const plan=trafficPlan(routes,conflicts)
const lanes=new Map(demand(routes,18,5).map(c=>[[c.seed,c.reverse,c.lane].join(),c]))
const link=roadLinks(routes)
let exits=0,linked=0,worst=0,reverse=0,turns=0
for(const [id,c] of lanes){
 const to=link(c)
 if(c.end===c.len){assert.equal(to,null);continue}
 exits++
 if(!to)continue
 linked++
 const b=lanes.get([to.seed,to.reverse,to.lane].join())
 assert.ok(b&&b.seed!==c.seed,id)
 assert.ok(!b.reverse||!routes[b.seed-1].one,id)
 assert.ok(to.travel>=0&&to.travel<=b.len&&to.travel<b.end,id)
 for(const s of routes[b.seed-1].controls[+b.reverse]){
  if(s.s>=to.travel)assert.ok(s.s-to.travel>=s.gap+3.24,id)
 }
 const pose=(a,t)=>roadPose(a.segments,a.reverse?a.len-t:t,a.lane,a.reverse,{})
 const p=pose(c,c.end),q=pose(b,to.travel)
 worst=Math.max(worst,Math.hypot(p.x-q.x,p.z-q.z))
 assert.ok(worst<=.5&&p.dx*q.dx+p.dz*q.dz>=.99,id)
 if(b.reverse)reverse++
 if(Math.abs(routes[c.seed-1].paths[+c.reverse].turn)>.5)turns++
}
// The two single-track sections of Spokoyny previously contributed
// four directed exits, all linked. Preserve every other exit and link.
assert.equal(routes.filter(r=>r.name==='Спокойный переулок'&&r.footOnly).length,2)
assert.ok([...lanes.values()].every(c=>routes[c.seed-1].name!=='Спокойный переулок'))
assert.ok(exits>=1503-4&&linked>=1397-4&&linked/exits>.92&&reverse>600&&turns>900)
console.log({lanes:lanes.size,exits,linked,worst,reverse,turns})

// Geometry alone is insufficient on a short block with two independent
// reservations. Verify the final connections used by the renderer.
for(const c of lanes.values())c.to=1
plan.arrange(lanes,0)
const enabled=[...lanes.values()].filter(c=>c.link)
assert.ok(enabled.length>=1300&&enabled.length<=linked)
const at=(name,x,z)=>routes.find(r=>r.name===name&&r.segments[0].x===x&&r.segments[0].z===z).seed
for(const [source,target] of [[at('улица Желябова',11,-722),at('проспект Дзержинского',586,-131)],[at('улица Семашко',225,-142),at('Вокзальная улица',188,-89)]]){
 const car=enabled.find(c=>c.seed===source&&!c.reverse)
 assert.equal(car?.link.seed,target)
}
console.log('Routable after clearance checks:',enabled.length)

// Board a car whose ordinary destination is a short way down the block.
// It must continue onto legal lanes and stay under the same roof.
const ride=demand(routes,18,5).find(c=>c.seed===150&&!c.reverse)
assert.ok(ride)
Object.assign(ride,{travel:59,end:92,destination:true,to:1,velocity:7})
const service=new Map([[ride.key,ride]])
const excursion=trafficPlan(routes,conflicts)
excursion.arrange(service,0)
assert.ok(ride.active)
const poseBefore=ride.pose
ride.pose.ridden=true
const streetsTaken=new Set()
for(let i=0;i<3000;i++){
 const {x,z}=ride.pose
 excursion.advance(service,i*.1)
 assert.ok(ride.active&&ride.pose===poseBefore)
 assert.ok(Math.hypot(ride.pose.x-x,ride.pose.z-z)<2)
 assert.ok(!ride.reverse||!routes[ride.seed-1].one)
 streetsTaken.add(ride.seed)
}
assert.ok(streetsTaken.size>=6&&ride.wheelTravel>1900)
console.log('Five-minute roof ride',Math.round(ride.wheelTravel),'m across',streetsTaken.size,'road sections')

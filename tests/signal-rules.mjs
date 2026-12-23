import conflicts from '../docs/conflicts.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {trafficRoutes} from '../docs/traffic.js'
import {postOfficeJunction} from '../docs/bridges.js'
import {trafficPlan} from '../docs/junctions.js'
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
let checked=0
for(const route of routes)for(const stop of route.controls.flat()){
 if(!stop.connector||!stop.junction.lit)continue
 const j=stop.junction
 const head=plan.signals.find(h=>h.stop.junction===j&&h.dx*stop.dx+h.dz*stop.dz>.999)
 assert.ok(head)
 assert.ok(Math.abs(stop.gap-((j.x-head.x)*head.dx+(j.z-head.z)*head.dz))<.001)
 checked++
}
assert.ok(checked>=3)
console.log('Connector stop lines checked:',checked)

function road(dx,dz,width=6){
 const segments=[-70,0].map(t=>({x:t*dx,z:t*dz,dx,dz,start:t+70,end:t+140}))
 return {segments,road:{w:width},len:140}
}
const car=(seed,offset)=>({seed,offset,speed:9,len:140,to:1,lane:1.5,length:4.5,reverse:false})
// A second red light holds the leading driver just beyond the junction.
{
 const roads=[road(1,0),road(0,1)]
 const sim=trafficPlan(roads)
 const stop=roads[0].controls[0][0]
 const front=car(1,81),tail=car(1,52)
 const fleet=new Map([[0,front],[1,tail]])
 sim.arrange(fleet,0)
 assert.ok(front.active)
 roads[0].controls[0].push({s:90,gap:6.175,group:1,junction:{lit:true,seconds:17,offset:0,groups:2,entries:[]}})
 for(let i=0;i<115;i++)sim.advance(fleet,i/10)
 assert.ok(tail.wait>5)
 assert.ok(tail.travel+tail.required/2<=stop.s-stop.gap+.001)
}
// A tie is resolved identically regardless of insertion order. An
// already waiting driver gets the next opening ahead of a newcomer.
for(const swap of [false,true])for(const waiting of [false,true]){
 const sim=trafficPlan([road(1,0,4),road(0,1,4)])
 const a=car(1,60.275),b=car(2,60.275)
 const fleet=new Map((swap?[b,a]:[a,b]).map(c=>[c.seed,c]))
 sim.arrange(fleet,0)
 assert.ok(a.active&&b.active)
 a.velocity=b.velocity=0
 if(waiting)b.wait=6
 sim.advance(fleet,0)
 sim.advance(fleet,.1)
 assert.ok((waiting?b:a).velocity>0)
 assert.equal((waiting?a:b).velocity,0)
 for(let i=2;i<80;i++)sim.advance(fleet,i/10)
 assert.ok(a.travel>75&&b.travel>75)
}
// Both queues have been held for longer than three seconds on red.
// A driver turning left must still yield on the first green tick.
for(const swap of [false,true]){
 const routes=[road(1,0),road(-1,0),road(0,1)]
 const sim=trafficPlan(routes)
 const a=car(1,59.275),b=car(2,59.275)
 routes[0].controls[0][0].left=true
 const fleet=new Map((swap?[b,a]:[a,b]).map(c=>[c.seed,c]))
 sim.arrange(fleet,0)
 a.velocity=b.velocity=0
 for(let k=280;k<=340;k++)sim.advance(fleet,k/10)
 assert.ok(b.velocity>0)
 assert.equal(a.velocity,0)
}
console.log('Blocked exit, arrival order and opposing traffic after red passed')

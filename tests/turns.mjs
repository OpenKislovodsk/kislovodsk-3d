import conflicts from '../docs/conflicts.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {trafficRoutes,demand} from '../docs/traffic.js'
import {postOfficeJunction} from '../docs/bridges.js'
import {trafficPlan} from '../docs/junctions.js'
import {roadPose} from '../docs/vehicles.js'
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const city=JSON.parse(read('city.json')),map=JSON.parse(read('map.json'))
postOfficeJunction(map,city)
const streets=new Map(map.r.map(([w,name,path],i)=>{
 const [count,back]=tags[i]||[],lanes=count||Math.max(1,Math.round(w/3.2))
 return [path.join(),{w,lanes,walk:tags[i]?.[3],split:back??Math.max(1,Math.floor(lanes/2))}]
}))
const routes=trafficRoutes(map,city,streets)
trafficPlan(routes,conflicts)
const lanes=new Map(demand(routes,18,5).map(c=>[[c.seed,c.reverse,c.lane].join(),c]))
let exits=0,turns=0,links=0
for(const [name,c] of lanes){
 const route=routes[c.seed-1],i=Number(c.reverse),path=route.paths[i]
 const stop=route.controls[i].find(a=>Math.abs(a.s-c.len)<.001)
 if(!stop)continue
 exits++
 if(Math.abs(path.turn)>.5)turns++
 const pose=s=>roadPose(path.segments,c.reverse?c.len-s:s,c.lane,c.reverse,{})
 for(const a of [stop,...route.controls[i].filter(a=>a.connector)]){
  if(a.connector)links++
  assert.ok(c.end-a.s>=12,name+' ends at intersection')
  const e=pose(c.end-2)
  assert.ok(Math.hypot(e.x-a.junction.x,e.z-a.junction.z)>8,name+' fades inside junction')
  let prev=pose(a.s-8)
  for(let k=-79;k<=80;k++){
   const p=pose(a.s+k/10),x=p.x-prev.x,z=p.z-prev.z
   assert.ok(x*p.dx+z*p.dz>0,name+' reverses')
   assert.ok(Math.hypot(x,z)<.45&&p.dx*prev.dx+p.dz*prev.dz>.98,name+' jumps')
   prev=p
  }
 }
 if(c.seed===284&&!c.reverse){
  const p=pose(c.len+8)
  assert.ok(p.x>-423&&p.x< -421&&p.dz>.98,'Vokzalnaya left turn must finish in the receiving lane')
 }
}
assert.ok(turns>100&&links>0&&exits>1000)
console.log({exits,turns,links})

import conflicts,{excludedBays} from '../docs/conflicts.js'
import {spacing} from './check-footprints.js'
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
 return [path.join(),{w,lanes,split:back??Math.max(1,Math.floor(lanes/2))}]
}))
const routes=trafficRoutes(map,city,streets)
const fleet=new Map(demand(routes,18,5).map(c=>[c.key,{...c,to:1}]))
const plan=trafficPlan(routes,conflicts)
assert.equal(fleet.size,19205)
assert.ok(conflicts.length>7000)
plan.arrange(fleet,0)
const grid=spacing(),steps=Number(process.env.STEPS||120)
const parked=JSON.parse(read('parking.json')).flatMap(([x,z,a],i)=>excludedBays.has(i)?[]:[{x,z,dx:Math.sin(a),dz:Math.cos(a),required:5.65}])
let checks=0,restarts=0,moving=0,active=0,stopped=0,maxIdle=0
for(let i=0;i<steps;i++){
 plan.advance(fleet,i/10)
 grid.reset()
 moving=active=stopped=0
 for(const b of parked)assert.ok(grid.reserve(b.x,b.z,b.dx,b.dz,b))
 for(const c of fleet.values()){
  if(!c.active)continue
  active++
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
   maxIdle=Math.max(maxIdle,c.idle)
  }
  checks++
 }
 assert.ok(active>fleet.size*.85&&moving>fleet.size*.62)
}
assert.ok(restarts>0)
console.log({steps,cars:fleet.size,parked:parked.length,checks,active,moving,restarts,stoppedOver40s:stopped,longestStop:maxIdle/10})

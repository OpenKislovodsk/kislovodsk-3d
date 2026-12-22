import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {trafficPlan,phase,spacing,signalLights} from '../docs/junctions.js'
import {postOfficeJunction} from '../docs/bridges.js'

function route(a,road={w:6},one=false){
 let len=0
 const segments=[]
 for(let i=2;i<a.length;i+=2){
  const x=a[i-2],z=a[i-1],u=a[i]-x,v=a[i+1]-z,d=Math.hypot(u,v)
  if(!d)continue
  segments.push({x,z,dx:u/d,dz:v/d,start:len,end:len+d})
  len+=d
 }
 return {segments,one,road,len}
}
const roads=[route([-70,0,0,0,70,0]),route([0,-70,0,0,0,70])]
const plan=trafficPlan(roads)
assert.equal(plan.signals.length,4)
const x=roads[0].controls[0][0],z=roads[1].controls[0][0]
for(let i=0;i<=700;i++)assert.ok(phase(x,i/10)!==2||phase(z,i/10)!==2)
const car=(seed,offset)=>({seed,offset,speed:9,len:140,to:1,lane:1.5,length:4.5,reverse:false})
const leader=car(2,48),follower=car(2,33),other=car(1,42)
const fleet=new Map([[1,leader],[2,follower],[3,other]])
plan.arrange(fleet,0)
let stopped=0,passed=0
for(let i=0;i<1500;i++){
 const time=i*.05
 plan.advance(fleet,time)
 const clearance=(leader.travel-follower.travel+140)%140
 assert.ok(clearance>6.8)
 assert.ok(!(Math.abs(leader.travel-70)<4&&Math.abs(other.travel-70)<4))
 if(leader.velocity<.001&&phase(z,time)===0){
  stopped++
  assert.ok(leader.braking&&leader.travel+leader.required/2<=z.s-z.gap+.01)
 }
 if(stopped&&leader.travel>80)passed++
}
assert.ok(passed>0&&stopped>0)

const space=spacing(),item={required:5.8}
assert.ok(space.reserve(0,0,1,0,item))
assert.ok(!space.reserve(2,-1,0,1,item))
assert.ok(space.reserve(0,3,1,0,item))
space.reset()
assert.ok(space.reserve(0,0,0,1,item))
const data=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url)))
const city=data('city.json'),map=data('map.json')
postOfficeJunction(map,city)
const names=new Map(map.r.map(([w,name,a])=>[a.join(),{w,name}]))
const routes=city.lines.map(([one,a])=>route(a,names.get(a.join()),one)).filter(r=>r.len>=22)
const simulation=trafficPlan(routes)
const nodes=new Set(simulation.signals.map(s=>s.stop.junction))
assert.ok(nodes.size>20)
const parent=new T.Group()
function batch(g,m,n,parent){
 const mesh=new T.InstancedMesh(g,m,n)
 parent.add(mesh);return mesh
}
const put=(m,x,y,z,w,h,d,col)=>{
 assert.ok([x,y,z,w,h,d,col].every(Number.isFinite))
 assert.ok(m.count++<m.instanceMatrix.count)
}
for(const mobile of [true,false]){
 const update=signalLights(simulation.signals,parent,T,batch,put,()=>{},()=>0,mobile)
 update(0,-317,-812)
 update(20,586,-131)
 assert.ok(parent.children.at(-1).count>0)
}
console.log('Simulated junctions:',nodes.size,'signals:',simulation.signals.length,'stop, restart, queue spacing and conflicts passed')

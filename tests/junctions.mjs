import {spacing} from './check-footprints.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {trafficPlan,phase,signalLights} from '../docs/junctions.js'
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
const vash=route([1690,-1245,1766,-1203,1836,-1163],{w:5.5})
const shcher=route([1806,-1273,1766,-1203,1726,-1133],{w:5.5})
assert.equal(trafficPlan([vash,shcher]).signals.length,0)
for(const controls of vash.controls)assert.equal(controls[0].yield,true)
for(const controls of shcher.controls)assert.equal(controls[0].yield,false)

const mainVash=route([1514,-1345,1584,-1305,1654,-1265],{w:5.5})
const krasno=route([1544,-1235,1584,-1305,1624,-1375],{w:5.5})
assert.equal(trafficPlan([mainVash,krasno]).signals.length,0)
for(const controls of mainVash.controls)assert.equal(controls[0].yield,false)
for(const controls of krasno.controls)assert.equal(controls[0].yield,true)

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
 // Herzen at Dzerzhinsky has priority signs, not signal heads.
 assert.ok(!simulation.signals.some(s=>s.stop.junction.x===586&&s.stop.junction.z===-131))
 update(20,simulation.signals[0].x,simulation.signals[0].z)
 assert.ok(parent.children.at(-1).count>0)
}
console.log('Simulated junctions:',nodes.size,'signals:',simulation.signals.length,'stop, restart, queue spacing and conflicts passed')

// A left turn shares the green phase with oncoming through traffic.
// Reverse the insertion order as well, so priority cannot depend on it.
for(const swap of [true,false]){
 const lanes=[route([-70,0,0,0,0,-70]),route([70,0,0,0,-70,0])]
 const sim=trafficPlan(lanes)
 const turn=car(1,48),straight=car(2,43)
 const queue=new Map(swap?[[1,straight],[2,turn]]:[[1,turn],[2,straight]])
 sim.arrange(queue,0)
 assert.equal(turn.stops[0].left,true)
 let yielded=false,cleared=false
 for(let frame=0;frame<210;frame++){
  sim.advance(queue,frame*.05)
  if(straight.travel<=77){
   assert.ok(turn.travel<=62)
   if(turn.velocity===0)yielded=true
  }else if(turn.travel>80)cleared=true
 }
 assert.ok(yielded&&cleared)
}

// Six vehicles approach a red light, queue bumper to bumper, then leave
// in order with no teleport, overtaking or simultaneous launch.
{
 const sim=trafficPlan([route([-70,0,0,0,70,0]),route([0,-70,0,0,0,180])])
 const cars=Array.from({length:6},(_,i)=>({...car(2,55-i*9),len:250}))
 const queue=new Map(cars.map((c,i)=>[i,c]))
 sim.arrange(queue,0)
 const started=[]
 for(let i=0;i<640;i++){
  const t=i*.05
  sim.advance(queue,t)
  for(const [k,c] of cars.entries()){
   assert.ok(c.active)
   if(k)assert.ok(cars[k-1].travel-c.travel>=6.879)
   if(t===14)assert.ok(c.velocity===0&&c.braking)
   if(t>=17&&c.velocity>0&&!started.includes(k))started.push(k)
  }
 }
 assert.deepEqual(started,[0,1,2,3,4,5])
 assert.ok(cars[5].travel>70)
}
console.log('Oncoming priority, queue of six, full stop and ordered restart passed')

// A folded lane meets a second road twice. The queue tail occupies
// the first passage while the head needs permission for the second.
{
 const a='1:false:1.5',b='2:false:1.5'
 const sim=trafficPlan([route([0,0,140,0]),route([0,40,140,40])],[
  [a,49,60,b,51,65],[a,68,78,b,51,65]
 ])
 const front={...car(1,61.1),speed:2.6},tail=car(1,47),side=car(2,47)
 const queue=new Map([[0,front],[1,tail],[2,side]])
 sim.arrange(queue,0)
 let held=false
 for(let i=0;i<154;i++){
  sim.advance(queue,i/10)
  if(front.wait>1&&side.wait>1)held=true
  if(side.travel>=49.25&&side.travel<=66){
   for(const c of [front,tail]){
    assert.ok(c.travel<47.25||c.travel>61)
    assert.ok(c.travel<66.25||c.travel>79)
   }
  }
 }
 assert.ok(held&&front.travel>79&&tail.travel>61&&side.travel>66)
}

// Podgornaya: the side road crosses both directions. A waiting driver
// on that road must not close the free direction while the exit is full.
{
 const a='1:false:1.5',b='2:false:1.5',c='3:false:1.5'
 const roads=[0,30,60].map(y=>route([0,y,140,y]))
 const sim=trafficPlan(roads,[[a,50,70,b,50,70],[b,50,70,c,50,70]])
 const light={lit:true,offset:0,seconds:17,groups:2,entries:[]}
 roads[0].controls[0].push({s:69,group:1,junction:light,gap:6})
 const blocked=car(1,46),side=car(2,36),free=car(3,12)
 const queue=new Map([[0,blocked],[1,side],[2,free]])
 sim.arrange(queue,0)
 for(let i=0;i<=210;i++){
  sim.advance(queue,i/10)
  if(i===115){
   assert.ok(blocked.wait>3&&side.wait>3)
   assert.ok(free.travel>70)
  }
  if(i<170&&blocked.travel<71)assert.ok(side.travel<48.25)
 }
 assert.ok(side.travel>48.25)
}

// Rechnoy has no traffic lights. The congress centre has one zebra
// with opposing heads and a shared all-red interval.
const congressHeads=simulation.signals.filter(({stop:{junction:j}})=>j.x===-122&&j.z===-1358)
assert.equal(congressHeads.length,2)
assert.ok(!simulation.signals.some(({stop:{junction:j}})=>j.x===-149&&j.z===-1258))
assert.ok(!simulation.signals.some(({stop:{junction:j}})=>j.x===-89&&j.z===-1486))
const walkNode=congressHeads[0].stop.junction
assert.equal(walkNode.groups,1)
assert.equal(walkNode.pedestrian,20)
import {carriageway,crosswalks} from '../docs/crosswalks.js'
const circusHeads=simulation.signals.filter(({stop:{junction:j}})=>j.x===-49&&j.z===-1639)
assert.equal(circusHeads.length,2)
const circusNode=circusHeads[0].stop.junction
assert.ok(circusNode.crossingOnly)
const circusStripe=[[-49,-1639,12.8,-1.3258,0]]
let starts=0,greens=0
for(let i=0;i<370;i++){
 const t=i/10
 const lights=circusHeads.map(head=>phase(head.stop,t))
 assert.equal(lights[0],lights[1])
 if(lights[0]===2)greens++
 if(simulation.canWalk(circusNode,t)){
  starts++
  assert.equal(lights[0],0)
 }
}
assert.ok(starts&&greens)
const stripes=[[-122,-1358,12.8,-1.3102,0]]
const congressWalks=crosswalks({signals:congressHeads},stripes,carriageway(map),{ground:()=>0,blocked:()=>false})
assert.equal(stripes.length,1)
assert.equal(congressWalks.length,1)
assert.equal(congressWalks[0].junction,walkNode)
for(let t=0;t<37;t++){
 const phases=congressHeads.map(head=>phase(head.stop,t))
 assert.equal(phases[0],phases[1])
 if(simulation.canWalk(walkNode,t))assert.equal(phases[0],0)
}
import {studio} from '../docs/studio.js'
import {clearance} from '../docs/clearance.js'
import {citySites} from '../docs/civic.js'
const buildingScene=new T.Scene()
const facade=studio(null,{sign(){},part(id,g,m){
 const mesh=new T.InstancedMesh(g,new T.MeshBasicMaterial(),1)
 mesh.setColorAt(0,new T.Color())
 mesh.setMatrixAt(0,new T.Matrix4().fromArray(m))
 buildingScene.add(mesh)
}})
citySites.find(([id])=>id==='congress')[3](facade,()=>0)
import {crossingBlock} from '../docs/pobedy-crossing.js'
crossingBlock(facade,()=>0)
const terrain=clearance(buildingScene,[],{site:new T.Group()},new T.Mesh(new T.BoxGeometry()),()=>0)
const circusWalks=crosswalks({signals:circusHeads},circusStripe,carriageway(map),terrain)
assert.equal(circusWalks.length,1)
assert.equal(circusWalks[0].junction,circusNode)
assert.equal(circusWalks[0].walkers.length,2)
assert.equal(circusStripe.length,1)
assert.equal(crosswalks({signals:congressHeads},stripes,carriageway(map),terrain).length,1)

// The paired roadside signs must not make the driveway zebra impassable.
import {driveDetails} from '../docs/administration.js'
driveDetails(facade,()=>0)
const driveTerrain=clearance(buildingScene,[],{site:new T.Group()},new T.Mesh(new T.BoxGeometry()),()=>0)
const driveWalks=crosswalks({signals:[]},[[-127,-1390,3.5,-2.8799,0]],carriageway(map),driveTerrain)
assert.equal(driveWalks.length,1)
assert.equal(driveWalks[0].walkers.length,2)

const stop45=simulation.signals.filter(({stop:{junction:j}})=>j.x===83&&j.z===-2139)
assert.equal(stop45.length,2)
const node45=stop45[0].stop.junction
assert.ok(node45.crossingOnly)
let walks45=0
for(let t=0;t<40;t++){
 if(!simulation.canWalk(node45,t))continue
 walks45++
 assert.ok(stop45.every(head=>phase(head.stop,t)===0))
}
assert.ok(walks45>0)

import assert from 'node:assert/strict'
import {trafficRoutes,demand} from '../docs/traffic.js'
import {trafficPlan} from '../docs/junctions.js'
import {roadPose} from '../docs/vehicles.js'
const roads=[
 [6,'A',[-100,0,0,0]],[6,'A',[0,0,100,0]],
 [6,'B',[100,0,200,0]],[6,'C',[100,-100,100,0]],
 [6,'улица Володарского',[0,50,100,50]],
 [6,'Московская улица',[100,-1993,100,-1900]]
]
const routes=trafficRoutes({r:roads},{lines:roads.map(([,name,p])=>[name==='C'?1:0,p])},new Map())
assert.equal(routes.length,3)
assert.equal(routes[0].len,200)
const [path]=routes[0].paths
assert.ok(path.extra>10)
assert.equal(roadPose(path.segments,210,1.6,false,{}).x,110)
assert.equal(demand(routes,18,0).length,0)
const car=demand(routes,18,5)[0]
Object.assign(car,{offset:166,to:1})
const fleet=new Map([[car.key,car]])
const plan=trafficPlan(routes)
plan.arrange(fleet,0)
let crossed=false
for(let i=0;i<800;i++){
 const last=car.travel
 plan.advance(fleet,i/10)
 assert.ok(car.active&&car.travel>=last)
 if(car.travel>car.len+9){crossed=true;break}
}
assert.ok(crossed)
console.log('Through route, turning restrictions, disabled demand and blocked roads passed')

// Keep the same vehicle object, mesh selection and world trajectory even
// when refreshing density on the frame following a street change.
const identity=car.key,model=car.rankModel,source=car.seed,target=car.link
assert.ok(target&&target.seed!==source)
let travelled=0,joined=false
for(let i=0;i<90&&travelled<32;i++){
 const {x,z}=car.pose
 plan.advance(fleet,90+i/10)
 assert.ok(car.active&&fleet.get(identity)===car)
 assert.equal(car.rankModel,model)
 const ds=Math.hypot(car.pose.x-x,car.pose.z-z)
 assert.ok(ds<=car.speed*.15+.5)
 travelled+=ds
 if(car.seed!==source&&!joined){
  assert.equal(car.seed,target.seed)
  assert.equal(car.travel,target.travel)
  assert.ok(car.velocity>0)
  plan.arrange(fleet,90+i/10)
  assert.equal(car.queue.filter(v=>v===car).length,1)
  joined=true
 }
}
assert.ok(joined&&travelled>=32)
console.log('Continuous street change and fleet refresh passed')

const reservoirAxis=[-134,2631,-314,1976,-314,1946,-302,1920,-251,1847]
const reservoirRows=[[5.5,'Резервуарная улица',reservoirAxis]]
const reservoirLamps=[]
const [reservoirRoute]=trafficRoutes(
 {r:reservoirRows},{lines:[[0,reservoirAxis]]},new Map(),reservoirLamps)
assert.equal(reservoirRoute.segments[0].z,1988)
assert.ok(reservoirRoute.len>100)
assert.ok(reservoirLamps.length&&reservoirLamps.every(([,z])=>z<1988))
assert.equal(reservoirAxis[1],2631)
console.log('Rezervuarnaya traffic and lamps end before the field track')

// A bend is not a junction. A street that meets another road halfway
// along its length still serves through traffic beyond its first block.
const branch=[0,0,80,0,160,20,320,20]
const feeder=[0,-190,0,0,0,210]
const cross=[160,20,160,220]
function network(paths){
 return trafficRoutes({r:paths.map(p=>[6,'',p])},{lines:paths.map(p=>[0,p])},new Map())
}
const blind=network([branch,feeder])
const connected=network([branch,feeder,cross])
assert.ok(blind[0].deadEnd)
assert.ok(!connected[0].deadEnd)
assert.ok(connected[2].deadEnd)
const trips=(roads,flow)=>demand(roads,18,flow).filter(c=>c.seed===1)
assert.equal(trips(blind,0).length,0)
assert.ok(trips(blind,1).length<=1)
assert.equal(trips(blind,5).length,2)
assert.ok(trips(connected,5).length>trips(blind,5).length)
assert.ok(blind[0].paths[1].extra>0)

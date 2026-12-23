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

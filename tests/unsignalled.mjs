import assert from 'node:assert/strict'
import {carriageway,crosswalks,stepCrossing} from '../docs/crosswalks.js'
import {crossingLights} from '../docs/walk-signals.js'
import {trafficPlan} from '../docs/junctions.js'

const terrain={ground:()=>0,blocked:()=>false}
const roads=carriageway({r:[[7,'',[-70,0,70,0]]]})
const stripes=[[0,0,7,0],[.5,0,7,0],[30,30,7,0]]
function trial(offset,reverse){
 const plan=trafficPlan([{road:{w:7},len:140,segments:[{x:-70,z:0,dx:1,dz:0,start:0,end:140}]}])
 const car={seed:1,offset,speed:9,len:140,to:1,lane:1.5,length:4.5,reverse}
 const fleet=new Map([[1,car]])
 plan.arrange(fleet,0)
 const walks=crosswalks(plan,stripes,roads,terrain)
 assert.equal(walks.length,1)
 assert.equal(stripes.length,3)
 assert.equal(crossingLights(null,walks,plan,terrain),undefined)
 const walk=walks[0]
 assert.equal(walk.walkers.length,2)
 let braking=false,stopped=false,resumed=false
 for(let i=0;i<=200;i++){
  const t=i*.05
  plan.advance(fleet,t)
  for(const agent of walk.walkers){
   stepCrossing(walk,agent,plan,t)
   if(!i)assert.equal(agent.idle,offset===60)
   if(!agent.idle)assert.ok(plan.clear(agent.x,agent.z,.26))
  }
  if(car.velocity>1&&car.velocity<8&&car.braking)braking=true
  if(car.active&&car.velocity<.1){
   assert.ok(car.travel+car.required/2<69)
   stopped=true
  }
  if(stopped&&car.travel>76)resumed=true
 }
 for(const a of walk.walkers)assert.ok(a.idle&&a.turn>0&&!roads(a.x,a.z))
 if(offset===60)assert.ok(!stopped)
 else assert.ok(braking&&stopped&&resumed)
}
for(const reverse of [false,true]){
 trial(60,reverse) // inside braking distance, wait at kerb
 trial(42,reverse) // room to yield smoothly and resume
}
console.log('Unsignalised crossings passed in both directions')

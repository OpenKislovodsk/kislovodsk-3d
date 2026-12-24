import assert from 'node:assert/strict'
import {pedestrianSpacing} from '../docs/pedestrianSpacing.js'
import {createParking} from '../docs/parking.js'
import {trafficPlan} from '../docs/junctions.js'
import {meetsVehicle,walkerRadius} from '../docs/walkTraffic.js'

function stoppingScenario(reverse,y){
 const route={len:150,road:{w:7},segments:[{x:-75,z:0,dx:1,dz:0,start:0,end:150}]}
 const plan=trafficPlan([route],[],()=>0)
 const car={seed:1,offset:50,speed:9,len:150,to:1,lane:1.5,length:4.5,reverse}
 const fleet=new Map([[1,car]])
 plan.arrange(fleet,0)
 const player={x:0,z:reverse?-1.5:1.5,y}
 let reported=false
 for(let i=0;i<155;i++){
  const blocker=plan.advance(fleet,i*.05,player)
  if(blocker)reported=true
  if(!y)assert.ok(plan.clear(player.x,player.z,walkerRadius,()=>true))
 }
 if(y){
  assert.ok(!reported&&car.travel>85,'the bridge above does not stop traffic below')
  return
 }
 assert.ok(reported&&car.braking&&car.velocity<.1)
 assert.ok(car.travel<72)
 for(let i=155;i<230;i++)assert.equal(plan.advance(fleet,i*.05,{...player,z:15}),null)
 assert.ok(car.travel>82&&car.velocity>0,'the same car restarts after the player leaves')
}
for(const reverse of [false,true]){
 stoppingScenario(reverse,0)
 stoppingScenario(reverse,6)
}

// The position query includes parked cars even when they are behind the view.
const fetchParking=globalThis.fetch
try{
 globalThis.fetch=async()=>({ok:true,json:async()=>[]})
 const parking=createParking({add(){}},false,[],[],[[79.6,0,Math.PI/2,0]])
 await parking.ready
 const terrain={ground:()=>0,blocked:()=>false}
 const blocked=(x,z,y=0)=>parking.topAt(x,z,y,terrain,()=>false,()=>[2.3,1.1])!=null
 assert.ok(blocked(81.7,0))
 assert.ok(!blocked(81.7,1.5))
 assert.ok(!blocked(81.7,0,5))
 const parked=(x,z,y,radius)=>parking.topAt(x,z,y,terrain,()=>false,()=>[2.3,1.1],radius)!=null
 const crowd=pedestrianSpacing()
 let last=-Infinity
 for(let i=0;i<240;i++){
  const walker={motionId:1,x:74+i*.05,z:0,y:0,yaw:Math.PI/2,speed:1.4}
  crowd.update(i/30,[walker],null,(_,x,z)=>Math.abs(z)<.75?0:NaN,parked)
  assert.ok(walker.available&&!parked(walker.x,walker.z,walker.y,.425))
  last=walker.x
 }
 assert.ok(last>76&&last<77,'pedestrians stop on the narrow pavement before the bumper')
 const inside={motionId:2,x:79.6,y:0,z:0,yaw:0,speed:1.4}
 const upstairs={...inside,motionId:3,y:5}
 crowd.update(9,[inside,upstairs],null,w=>w.y,parked)
 assert.equal(inside.available,false,'a new pedestrian cannot spawn in a parked vehicle')
 assert.ok(upstairs.available,'the same position is clear on a separate upper deck')
}finally{globalThis.fetch=fetchParking}

// Cars behind the blocked driver join the queue, then fall silent when
// the pedestrian moves away. Traffic in a different lane stays quiet.
{
 const route={len:170,road:{w:7},segments:[{x:-95,z:0,dx:1,dz:0,start:0,end:170}]}
 const plan=trafficPlan([route],[],()=>0)
 const fleet=new Map([0,1,2,3].map(i=>[i,{seed:1,offset:72-i*11,speed:9,len:170,to:1,lane:1.5,length:4.5,reverse:false}]))
 const other={seed:1,offset:70,speed:0,len:170,to:1,lane:8,length:4.5,reverse:false}
 fleet.set(4,other)
 plan.arrange(fleet,0)
 for(let i=0;i<=200;i++)plan.advance(fleet,i*.05,{x:0,z:1.5,y:0})
 assert.deepEqual(plan.waitingDrivers,[...fleet.values()].slice(0,4).map(c=>c.pose))
 plan.advance(fleet,10.05,null)
 assert.equal(plan.waitingDrivers.length,0)
}

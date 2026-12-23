import assert from 'node:assert/strict'
import {walk} from '../docs/walk.js'
import {createParking} from '../docs/parking.js'
import {trafficPlan} from '../docs/junctions.js'
import {meetsVehicle,walkerRadius,walkingHorn} from '../docs/walkTraffic.js'

function walkingScenario(){
 let view={X:0,Z:0,yaw:0,pitch:0}
 const car={x:0,z:-4,dx:0,dz:1,half:2.2,w:.95}
 const pedestrian=walk({
  camera:{read:()=>({...view}),write:next=>{view=next}},
  blocked:()=>false,blockedOnFoot:(x,z)=>meetsVehicle(x,z,car),pilot:{x:1,y:1}
 })
 assert.ok(pedestrian.enter())
 pedestrian.jump()
 pedestrian.tick(.25)
 assert.ok(pedestrian.lift>.6)
 pedestrian.move({forward:3,right:0,turn:0,tilt:0,sprint:true})
 assert.ok(view.Z< -1&&view.Z>-1.8,'jumping or running through a car is blocked')
 pedestrian.jump()
 pedestrian.tick(.7)
 assert.equal(pedestrian.lift,0)
 pedestrian.move({forward:0,right:1,turn:0,tilt:0,sprint:true})
 assert.ok(view.X>3.4)
 pedestrian.move({forward:3,right:0,turn:0,tilt:0,sprint:false})
 assert.ok(view.Z<-6,'the pedestrian can walk around the vehicle')
}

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

walkingScenario()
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
 const blocked=(x,z,y=0)=>parking.blocked(x,z,y,terrain,()=>false,()=>[2.3,1.1])
 assert.ok(blocked(81.7,0))
 assert.ok(!blocked(81.7,1.5))
 assert.ok(!blocked(81.7,0,5))
}finally{globalThis.fetch=fetchParking}

// A waiting driver plays a short, rate-limited horn and shows the text cue.
const status={hidden:true},started=[]
const graph={
 connect(node){return node},disconnect(){},frequency:{},
 gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},
 start(at){started.push(at)},stop(){}
}
globalThis.document={hidden:false}
globalThis.AudioContext=class{
 state='running'
 currentTime=3
 destination={}
 createGain(){return graph}
 createOscillator(){return {...graph,frequency:{}}}
}
const horn=walkingHorn(status)
horn.wake()
const driver={x:1,z:1}
horn.update(1,driver,0,0,0)
assert.equal(status.hidden,true)
horn.update(1.8,driver,0,0,0)
assert.equal(status.hidden,false)
assert.deepEqual(started,[3,3])
horn.update(2,driver,0,0,0)
assert.equal(started.length,2)
horn.update(3,null)
assert.equal(status.hidden,true)
console.log('Pedestrian collision, sprint, jumping, vehicle yielding, resuming and horn cue passed')

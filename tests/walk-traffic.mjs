import assert from 'node:assert/strict'
import {walk} from '../docs/walk.js'
import {readFileSync} from 'node:fs'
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
 for(let i=0;i<40;i++)pedestrian.tick(.025)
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
{
 let view={X:0,Z:0,yaw:0,pitch:0}
 const top=(x,z)=>Math.abs(x)<1&&z<=-.75&&z>=-5?1.5:null
 const walker=walk({camera:{read:()=>({...view}),write:v=>{view=v}},pilot:{x:1,y:1},
   vehicleTop:top,blockedOnFoot:(x,z,feet)=>top(x,z)!=null&&(feet==null||feet<1.39)})
 const move=(forward,right=0)=>walker.move({forward,right,turn:0,tilt:0,sprint:true})
 assert.ok(walker.enter())
 move(1)
 assert.ok(view.Z>-.75,'cannot walk into the car from the ground')
 walker.jump()
 for(let i=0;i<18;i++)walker.tick(.025)
 move(.32)
 for(let i=0;i<22;i++)walker.tick(.025)
 assert.ok(view.Z<-.75)
 assert.equal(walker.lift,1.5,'lands on the roof')
 walker.jump()
 for(let i=0;i<12;i++)walker.tick(.025)
 assert.ok(walker.lift>2.55,'can jump again from the roof')
 for(let i=0;i<50;i++)walker.tick(.025)
 assert.equal(walker.lift,1.5)
 move(0,.55)
 for(let i=0;i<30;i++)walker.tick(.025)
 assert.equal(walker.lift,0,'can step off the vehicle')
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
}finally{globalThis.fetch=fetchParking}

// A waiting driver plays a short, rate-limited horn and shows the text cue.
const status={hidden:true},started=[]
const graph={connect(node){return node},disconnect(){},gain:{},pan:{}}
globalThis.document={hidden:false}
const sample=readFileSync(new URL('../docs/car-horn.wav',import.meta.url))
assert.equal(sample.toString('ascii',0,4),'RIFF')
globalThis.fetch=async()=>({ok:true,arrayBuffer:async()=>sample})
globalThis.AudioContext=class{
 state='running'
 destination={}
 decodeAudioData(){return Promise.resolve({duration:.55})}
 createGain(){return {...graph,gain:{}}}
 createBufferSource(){return {...graph,start(){started.push(this.buffer.duration)}}}
}
const horn=walkingHorn(status)
horn.wake()
await new Promise(done=>setImmediate(done))
globalThis.fetch=fetchParking
const driver={x:1,z:1}
horn.update(1,driver,0,0,0)
assert.equal(status.hidden,true)
horn.update(1.8,driver,0,0,0)
assert.equal(status.hidden,false)
assert.deepEqual(started,[.55])
horn.update(2,driver,0,0,0)
assert.equal(started.length,1)
horn.update(3,null)
assert.equal(status.hidden,true)
console.log('Pedestrian collision, roof landing and jumping, vehicle yielding, resuming and recorded horn passed')

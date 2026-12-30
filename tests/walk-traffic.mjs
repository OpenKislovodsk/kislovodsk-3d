import assert from 'node:assert/strict'
import {walk} from '../docs/walk.js'
import {pedestrianSpacing} from '../docs/pedestrianSpacing.js'
import {readFileSync} from 'node:fs'
import {createParking} from '../docs/parking.js'
import {trafficPlan} from '../docs/junctions.js'
import {cars} from '../docs/garage.js'
import {twoWheelers,vehicleContact,meetsVehicle,walkerRadius,walkingHorn,carTop,vehicleOverlap,vehicleFootprint,vehicleSurface} from '../docs/walkTraffic.js'

// Below the map datum, a driver still sits on the road, even after a descent.
{
 let view={X:0,Z:0,yaw:0,pitch:0}
 const motor={length:16.5}
 const driver=walk({
  camera:{read:()=>({...view}),write:next=>{view=next}},
  pilot:{kph:20},ride:()=>motor,terrain:(x,z)=>-61+z*.1,
  startCar:()=>view,blocked:{slide:(x,z,u,v)=>z+v< -2?[0,0]:[u,v]}
 },null)
 assert.ok(driver.enter())
 const drive=forward=>driver.move({dt:.2,forward,right:0,turn:0,tilt:0})
 drive(1)
 assert.equal(driver.lift,0)
 assert.ok(view.Z< -1.7&&view.Z>=-2)
 const stopped=view.Z
 drive(-1)
 assert.ok(view.Z>stopped)
 assert.equal(driver.lift,0)
 const surface=vehicleSurface((x,z)=>-61+.1*z,0,0,0,-1,16.5,2.5)
 assert.ok(Math.abs(surface.y+60.985)<.001)
 assert.ok(Math.abs(Math.tan(surface.slope)+.1)<.001)
 const crest=vehicleSurface((x,z)=>-61-Math.abs(z)*.1,0,0,0,-1,16.5,2.5)
 assert.ok(crest.y> -61.1,'The floor clears a crest between the axles')
 const bank=vehicleSurface((x,z)=>-61+.1*x,0,0,0,1,4.5,1.8)
 assert.ok(Math.abs(bank.y+60.985)<.001&&Math.abs(bank.slope)<1e-9)
 assert.ok(Math.abs(Math.tan(bank.roll)-.1)<1e-6,'A car leans with the cross slope')
}

{
 const route={len:150,road:{w:7},segments:[{x:-75,z:0,dx:1,dz:0,start:0,end:150}]}
 const plan=trafficPlan([route],[],()=>-61)
 const car={seed:1,offset:50,speed:9,len:150,to:1,lane:1.5,length:4.5,reverse:false}
 const fleet=new Map([[1,car]])
 const bus={...vehicleFootprint(0,1.5,-Math.PI/2,{length:16.5,width:2.5}),y:-61}
 plan.arrange(fleet,0)
 for(let i=0;i<155;i++){
  plan.advance(fleet,i*.05,bus)
  assert.ok(!vehicleOverlap(car.pose,bus))
 }
 assert.ok(car.velocity<.1)
 const rear={...bus,x:car.pose.x+bus.half+car.pose.half-.1}
 assert.ok(plan.vehicleBlocked(rear))
 assert.ok(!plan.vehicleBlocked({...rear,z:-1.5}))
 assert.ok(!plan.vehicleBlocked({...rear,y:-55}))
 for(let i=155;i<245;i++)plan.advance(fleet,i*.05,null)
 assert.ok(car.travel>82)
}

// A stopped player must be visible to every approaching driver, including
// the ends of a long vehicle on a grade. A separate deck must stay open.
for(const spec of [...cars,...Object.values(twoWheelers)]){
 const ground=x=>x*.22
 const route={len:150,road:{w:7},segments:[{x:-75,z:0,dx:1,dz:0,start:0,end:150}]}
 const plan=trafficPlan([route],[],ground)
 const car={seed:1,offset:50,speed:9,len:150,to:1,lane:1.5,length:4.5,reverse:false}
 const fleet=new Map([[1,car]])
 const player=vehicleFootprint(0,1.5,-Math.PI/2,spec)
 plan.arrange(fleet,0)
 for(let i=0;i<170;i++){
  plan.advance(fleet,i*.05,player)
  assert.ok(!vehicleOverlap(car.pose,player))
 }
 assert.ok(car.velocity<.1)
 const rear={...player,x:car.pose.x+player.half+car.pose.half-.1}
 assert.ok(plan.vehicleBlocked(rear))
 assert.ok(!plan.vehicleBlocked({...rear,y:ground(rear.x)+5}))
}
{
 const bus=vehicleFootprint(0,0,-Math.PI/2,cars.at(-1))
 const car=vehicleFootprint(10,0,Math.PI/2,cars[0])
 assert.ok(vehicleContact(bus,car,x=>x*.22))
 assert.ok(!vehicleContact(bus,{...car,y:6},()=>0))
}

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
 const bus={...vehicleFootprint(89,0,-Math.PI/2,{length:16.5,width:2.5}),y:0}
 assert.ok(parking.vehicleBlocked(bus,terrain,()=>false,()=>[2.3,1.1]))
 assert.ok(!parking.vehicleBlocked({...bus,z:3},terrain,()=>false,()=>[2.3,1.1]))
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
{
 const route={len:80,road:{w:7},segments:[{x:-40,z:0,dx:1,dz:0,start:0,end:40},
  {x:0,z:0,dx:0,dz:1,start:40,end:80}]}
 const plan=trafficPlan([route],[],()=>0)
 const car={seed:1,offset:19,speed:6,len:80,to:1,lane:1.5,length:4.5,reverse:false}
 const fleet=new Map([[1,car]])
 plan.arrange(fleet,0)
 let view={X:car.pose.x,Z:car.pose.z+1.65,yaw:0,pitch:0}
 const contact=(x,z)=>{
  if(!plan.clear(x,z,walkerRadius,()=>true))return {pose:car.pose,top:carTop(x,z,car.pose,1.45)}
  return null
 }
 let sidesBlocked=false
 const passenger=walk({camera:{read:()=>({...view}),write:v=>{view=v}},pilot:{x:1,y:1},
  vehicleAt:contact,blockedOnFoot:(x,z,feet)=>sidesBlocked||feet+.12<(contact(x,z)?.top??0)})
 assert.ok(passenger.enter())
 passenger.jump()
 for(let i=0;i<18;i++)passenger.tick(.025)
 passenger.move({forward:.8,right:0,turn:0,tilt:0,sprint:false})
 for(let i=0;i<25;i++)passenger.tick(.025)
 assert.equal(passenger.riding,car.pose)
 const offset=Math.hypot(view.X-car.pose.x,view.Z-car.pose.z)
 for(let i=0;i<300;i++){
  plan.advance(fleet,i*.05,passenger.riding?null:{x:view.X,z:view.Z,y:0})
  passenger.follow()
  assert.equal(passenger.riding,car.pose)
  assert.ok(Math.abs(Math.hypot(view.X-car.pose.x,view.Z-car.pose.z)-offset)<1e-6)
 }
 assert.ok(car.pose.z>35&&car.pose.atEnd,'the ride follows the bend and waits safely at the destination')
 assert.equal(view.yaw,0,'the passenger can look independently of the car')
 sidesBlocked=true
 passenger.jump()
 assert.equal(passenger.riding,car.pose,'a blocked landing cannot put the passenger inside an obstacle')
 sidesBlocked=false
 passenger.jump()
 assert.equal(passenger.riding,undefined)
 assert.equal(car.pose.ridden,false)
 for(let i=0;i<75;i++)passenger.tick(.025)
 assert.equal(passenger.riding,undefined,'one jump dismounts without pressing a direction')
 assert.equal(passenger.lift,0)
 assert.ok(!contact(view.X,view.Z))
}

// A waiting driver plays a short, rate-limited horn and shows the text cue.
const status={hidden:true},started=[],gains=[]
let lastSource,enabled=true
const graph={connect(node){return node},disconnect(){},gain:{},pan:{}}
globalThis.document={hidden:false}
const sample=readFileSync(new URL('../docs/car-horn.wav',import.meta.url))
assert.equal(sample.toString('ascii',0,4),'RIFF')
globalThis.fetch=async()=>({ok:true,arrayBuffer:async()=>sample})
globalThis.AudioContext=class{
 state='running'
 destination={}
 decodeAudioData(){return Promise.resolve({duration:.55})}
 createGain(){const gain={};gains.push(gain);return {...graph,gain}}
 createBufferSource(){return {...graph,start(){lastSource=this;started.push(this.buffer.duration)},stop(){this.onended()}}}
}
const horn=walkingHorn(status,()=>enabled)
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
const queue=[{x:4,z:0},{x:11,z:0},{x:18,z:0}]
horn.update(6,queue,0,0,0)
for(const t of [6.7,7.5,8.3,10.8]){
 horn.update(t,queue,0,0,0)
 lastSource.onended()
}
assert.equal(started.length,5)
assert.ok(gains[1].value>gains[2].value&&gains[2].value>gains[3].value)
assert.equal(gains[1].value,gains[4].value,'the first driver repeats after the other two')
enabled=false
horn.update(13,queue,0,0,0)
assert.equal(started.length,5)
horn.update(14,null)
console.log('Pedestrian collision, roof landing and jumping, vehicle yielding, resuming and recorded horn passed')

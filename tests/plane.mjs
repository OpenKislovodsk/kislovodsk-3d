import test from 'node:test'
import assert from 'node:assert/strict'
import {drone,MACH,margin,flightStart} from '../docs/drone.js'
import {inMap} from '../docs/jily.js'

function aircraft(kph,yaw=0){
 const state={cruise:{x:0,z:0,lens:1},dist:150,pitch:.3,yaw}
 const camera={read:()=>state,write:view=>Object.assign(state,view)}
 const flight=drone({camera,pilot:{lean:1,kph},attitude:{nose:0,bank:0}})
 const step=(options={})=>flight.move({dt:.1,right:0,forward:0,turn:0,velocity:[0,0],target:[0,0],cruising:true,...options})
 return {step,state}
}
test('Plane keeps its speed without keys and cannot strafe or reverse',()=>{
 const {step,state}=aircraft(360)
 for(let i=0;i<100;i++)step(i<10?{right:.1,forward:-.1}:{})
 assert.equal(state.cruise.x,0)
 assert.equal(state.cruise.z,-1000)
 step({turn:.1})
 assert.ok(state.cruise.x<0&&state.cruise.z< -1000)
})
test('Plane turns inside the survey without stopping at maximum speed',()=>{
 for(let i=0;i<16;i++){
  const {step,state:{cruise:c}}=aircraft(MACH,i*Math.PI/8)
  for(let j=0;j<1800;j++){
   const {x,z}=c
   step()
   assert.ok(Math.abs(Math.hypot(c.x-x,c.z-z)-MACH/36)<.001)
   assert.ok(inMap(c.x,c.z))
  }
 }
})
test('Helicopter still hovers and can move sideways',()=>{
 const {step,state:{cruise:c}}=aircraft(180)
 step({cruising:false})
 assert.equal(c.z,0)
 step({cruising:false,right:.1})
 assert.equal(c.x,5)
})

test('Plane crosses internal seams and keeps moving at the mountain boundary',()=>{
 assert.deepEqual(flightStart(-21000,27500),[-21000,25200])
 assert.ok(margin(-11000,6250)>1000)
 assert.ok(margin(-11360,9100)>1000)
 assert.ok(margin(-18400,34500)>1000)
 for(const [x,z,yaw] of [[-14010,30243,5.764],[-11000,6200,Math.PI],[-18400,27500,Math.PI/2],[-29800,30500,Math.PI/2],[-130000,72000,Math.PI/2]]){
  const {step,state:{cruise:c}}=aircraft(MACH,yaw)
  Object.assign(c,{x,z})
  for(let i=0;i<900;i++){
   const {x,z}=c
   step()
   assert.ok(inMap(c.x,c.z))
   assert.ok(Math.abs(Math.hypot(c.x-x,c.z-z)-MACH/36)<.001)
  }
 }
})
test('Jet pitch changes flight path at constant airspeed, independent of zoom and elevation',()=>{
 for(const sign of [-1,1]){
  const heights=[]
  for(const [y,dist] of [[400,85],[4200,1600]]){
   const {step,state}=aircraft(360)
   const c=state.cruise
   c.y=y;state.dist=dist
   for(let i=0;i<20;i++){
    const {y,z}=c
    step({lift:sign*.1})
    assert.ok(Math.abs(Math.hypot(c.y-y,c.z-z)-10)<.00001)
   }
   assert.ok(c.pathPitch*sign>.51)
   heights.push(c.y-y)
   assert.ok((c.y-y)*sign>80)
   for(let i=0;i<25;i++)step()
   assert.ok(Math.abs(c.pathPitch)<.00001)
  }
  assert.ok(Math.abs(heights[0]-heights[1])<.00001)
 }
})

test('Jet coasts after a turn, can reverse heading and complete a circle',()=>{
 const {step,state}=aircraft(360)
 step({turn:.1})
 const initial=state.yaw
 assert.ok(initial>0&&initial<.04)
 step()
 assert.ok(state.yaw>initial)
 for(let i=0;i<60;i++)step({turn:.1})
 assert.ok(state.yaw>2*Math.PI)
})
test('Jet loops through inverted flight at constant speed and recovers level',()=>{
 const {step,state:{cruise:c}}=aircraft(360)
 c.y=700
 for(let i=1;i<=80;i++){
  step({lift:.1})
  if(i===40){
   assert.ok(Math.abs(c.pathPitch-Math.PI)<1e-6)
   assert.ok(c.y>950)
  }
 }
 assert.ok(Math.abs(c.pathPitch-2*Math.PI)<1e-6)
 assert.ok(Math.abs(c.y-700)<1e-6&&Math.abs(c.z)<1e-6)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {drone} from '../docs/drone.js'
import {keyboardNavigation} from '../docs/movement.js'
import {altitude,ceiling,datum,enterFlight} from '../docs/flight-control.js'
import {elbrusTerrain} from '../docs/elbrus.js'
import {summit} from '../docs/elbrus-places.js'

const {surface}=elbrusTerrain(readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url)).buffer)
const floor=(x,z)=>surface(x,z)+8

function craft(plane,x,z,y,yaw=0){
 const cruise={x,z,y,lens:1}
 const state={cruise,yaw,pitch:.32,dist:1200}
 const camera={read:()=>state,write:v=>Object.assign(state,v)}
 const pilot={lean:1,kph:plane?1200:300}
 const attitude={nose:0,bank:0}
 const flight=drone({camera,pilot,attitude,surface,floor})
 enterFlight(cruise,floor,plane)
 const step=(input={})=>flight.move({dt:.05,forward:.05,turn:0,right:0,lift:0,velocity:[0,1],target:[0,1],cruising:plane,...input})
 return {state,cruise,step,attitude}
}

test('Altimeter separates sea level from the actual height under the aircraft',()=>{
 const [x,z]=summit
 assert.deepEqual(altitude({x,z,y:6000-datum},surface),{sea:6000,agl:358})
 assert.deepEqual(altitude({x,z,y:ceiling-datum},surface),{sea:8000,agl:2358})
})
test('The ceiling applies to saved flights and sustained climbs, without preventing descent',()=>{
 for(const plane of [true,false]){
  const {cruise,step}=craft(plane,...summit,42000000)
  assert.equal(cruise.y+datum,ceiling)
  for(let i=0;i<50;i++)step({forward:0,lift:.05})
  assert.equal(cruise.y+datum,ceiling)
  for(let i=0;i<20;i++)step({forward:0,lift:-.05})
  assert.ok(cruise.y+datum<ceiling)
  assert.ok(cruise.y+datum>=ceiling-(plane?85:24))
 }
})
test('Low approaches bank around the ridge without an altitude jump or terrain penetration',()=>{
 for(const plane of [true,false]){
  const {cruise,step,state}=craft(plane,-22620,62500,4400)
  let steered=false
  for(let i=0;i<420;i++){
   step()
   assert.ok(cruise.y>=floor(cruise.x,cruise.z))
   assert.equal(cruise.y,4400)
   if(Math.abs(state.yaw)>.1)steered=true
  }
  assert.ok(steered)
  assert.ok(Math.abs(cruise.x+22620)>100)
 }
})
test('A high pass stays on course and a hover cannot descend into the summit',()=>{
 const {cruise,step,state}=craft(true,-22620,62500,5400)
 for(let i=0;i<200;i++)step()
 assert.ok(cruise.z<60840)
 assert.equal(cruise.y,5400)
 assert.equal(state.yaw,0)
 const heli=craft(false,...summit,0)
 for(let i=0;i<120;i++)heli.step({forward:0,lift:-.05})
 assert.ok(heli.cruise.y>=surface(...summit)+12)
 assert.deepEqual([heli.cruise.x,heli.cruise.z],summit)
})

test('A helicopter climbs over a roof instead of hanging in front of it, and flies straight near the ground',()=>{
 const ground=()=>0,roofs=(x,z)=>z<-60&&z>-90?30:8
 const fly=(quad,input={})=>{
  const cruise={x:0,z:0,y:13,lens:1},state={cruise,yaw:0,pitch:.3,dist:60}
  const flight=drone({camera:{read:()=>state,write:v=>Object.assign(state,v)},pilot:{lean:1,kph:100},
   attitude:{nose:0,bank:0},quad:()=>quad,surface:ground,floor:roofs})
  enterFlight(cruise,roofs,false)
  let rise=0
  for(let i=0;i<200;i++){
   const before=cruise.y
   flight.move({dt:.05,forward:.05,turn:0,right:0,lift:0,velocity:[0,1],target:[0,1],...input})
   rise=Math.max(rise,cruise.y-before)
   assert.ok(cruise.y>=roofs(cruise.x,cruise.z)+5)
  }
  return {cruise,state,rise}
 }
 for(const quad of [false,true]){
  const {cruise,state,rise}=fly(quad)
  assert.ok(cruise.z<-150)
  assert.equal(state.yaw,0)
  assert.ok(cruise.y<=36)
  assert.ok(rise<=.71)
 }
 // Holding descent keeps the pilot's choice: the roof still stops the craft.
 assert.ok(fly(false,{lift:-.05}).cruise.z>-60)
})

test('One second of vertical input travels the same distance at different frame rates',()=>{
 for(const plane of [true,false]){
  const results=[]
  for(const hz of [20,30,60,120]){
   const {cruise,step}=craft(plane,-22620,62500,5600)
   for(let i=0;i<hz;i++)step({dt:1/hz,forward:0,lift:1/hz})
   results.push(cruise.y-5600)
  }
  assert.ok(Math.min(...results)>(plane?45:12))
  assert.ok(Math.max(...results)-Math.min(...results)<.01)
 }
})

test('Aircraft arrows, panel and Q/E turn the same way, including a short tap',t=>{
 const input=new EventTarget()
 const old={window:globalThis.window,document:globalThis.document,performance:globalThis.performance}
 let clock=0
 Object.assign(globalThis,{window:input,document:new EventTarget(),performance:{now:()=>clock}})
 t.after(()=>Object.assign(globalThis,old))
 const buttons=['KeyA','KeyD','KeyQ','KeyE'].map(key=>({
  dataset:{key},classList:{add(){},remove(){}},setPointerCapture(){}
 }))
 const panel={querySelectorAll:()=>buttons}
 const $=id=>id==='#flightGuide'?panel:id==='#flightSpeed'?{disabled:false}:null
 let plane=false,aircraft=true
 const attitude={nose:0,bank:0}
 const noop=()=>{}
 const state={cruise:{x:0,z:0,y:1000,lens:1},dist:60,yaw:0,pitch:.2}
 const modes=drone({camera:{read:()=>state,write:v=>Object.assign(state,v)},pilot:{lean:1,kph:300},attitude})
 const keys=keyboardNavigation({$,modes,attitude,refresh:noop,flying:()=>true,plane:()=>plane,aircraft:()=>aircraft,
  busy:()=>false,wake:noop,begin:noop,holdAltitude:noop})
 const press=(code,shiftKey=false,ms=500)=>{
  keys.stop()
  state.yaw=state.cruise.x=state.cruise.z=0
  const event=type=>input.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),{code,shiftKey}))
  event('keydown')
  clock+=ms
  for(let i=0;i<ms;i+=10)keys.step(clock-ms+i+10)
  event('keyup')
  for(let i=0;i<120;i++)keys.step(clock+=10)
  return state.yaw
 }
 for(plane of [false,true]){
  const left=press('ArrowLeft')
  assert.ok(left>.5)
  assert.ok(Math.abs(press('ArrowRight')+left)<.001)
  assert.ok(Math.abs(press('KeyA')-left)<.001)
  assert.ok(Math.abs(press('KeyE')+left)<.001)
  assert.ok(press('ArrowLeft',false,10)>.05)
 }
 plane=false
 assert.equal(press('KeyD',true),0)
 assert.ok(state.cruise.x>30)
 aircraft=false
 assert.equal(press('ArrowLeft'),0)
 assert.ok(state.cruise.x< -30)
})

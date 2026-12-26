import assert from 'node:assert/strict'
import {labWalk,labBlocked} from '../docs/labyrinth.js'
import {labyrinthVisit,nearestTrail,trailPoint} from '../docs/labyrinth-visit.js'
import {walk} from '../docs/walk.js'

const [x,z]=labWalk[0]
const buttons=[{},{},{}],title={},status={}
const panel={hidden:true,querySelectorAll:()=>buttons,querySelector:tag=>tag==='strong'?title:status}
const [main,shortcut,car]=buttons
let camera={X:x,Z:z,yaw:2,pitch:0},landing,driving=true,parked=false
const pedestrian=walk({
 camera:{read:()=>camera,write:v=>{camera=v}},startCar:()=>landing,
 blocked:labBlocked,terrain:()=>0,pilot:{kph:5}
},null)
const visit=labyrinthVisit(panel,()=>({
 x:camera.X,z:camera.Z,driving,walking:!driving,parked,
 available:true,speed:0,pace:5/3.6
}),point=>{
 landing=point
 parked=true;driving=false
 assert.ok(pedestrian.enter())
},(dx,dz,dt)=>{
 const {yaw}=camera
 pedestrian.move({forward:-dx*Math.sin(yaw)-dz*Math.cos(yaw),
  right:dx*Math.cos(yaw)-dz*Math.sin(yaw),turn:0,tilt:0,dt,roadSpeed:1})
},()=>{driving=true;parked=false;camera={X:x,Z:z,yaw:2,pitch:0}})
globalThis.document={hidden:false}
visit.update(0)
assert.equal(panel.hidden,false)
assert.equal(car.hidden,true)
main.onclick()
for(let i=0;i<4500;i++){
 visit.update(.08)
 assert.ok(!labBlocked(camera.X,camera.Z))
}
const end=trailPoint(Infinity)
assert.ok(Math.hypot(camera.X-end.X,camera.Z-end.Z)<.04)
assert.equal(car.hidden,false)
main.onclick()
for(let i=0;i<240;i++)visit.update(.08)
const entrance=labWalk.at(-3)
assert.ok(Math.hypot(camera.X-entrance[0],camera.Z-entrance[1])<.04)
car.onclick()
visit.update(0)
shortcut.onclick()
assert.equal(nearestTrail(camera.X,camera.Z).gap,0)
assert.deepEqual([camera.X,camera.Z],entrance)
delete globalThis.document
console.log('Khudes trailhead, full walk, rock passage, exit and return passed')

import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {party,companion} from '../docs/companions.js'
import {pedestrians} from '../docs/pedestrians.js'

for(const park of [false,true]){
 const path={park,width:2.5}
 assert.equal(party(path,0,.05)[0][2],'owner')
 assert.equal(party(path,0,.25)[1][2],'child')
 assert.equal(party(path,0,.33).filter(p=>p[2]==='child').length,2)
 assert.equal(party(path,0,.4).length,3)
 assert.equal(party({...path,width:1},0,.25).length,1)
}
for(let seed=0;seed<3;seed++){
 const hand=[.237,.91,.34]
 for(let i=0;i<60;i++){
  const pieces=[]
  companion((...a)=>pieces.push(a),i/30,i/30,seed,hand,(r,f)=>.1*f)
  assert.ok(pieces.flat().every(Number.isFinite))
  const leash=pieces.slice(-6)
  let [x,y,z]=hand
  for(const [a,b,c,,len,,,angle,side] of leash){
   const dy=(len-.012)*Math.cos(angle),dz=(len-.012)*Math.sin(angle)
   assert.ok(Math.hypot(a-side/2-x,b-dy/2-y,c-dz/2-z)<1e-6)
   x+=side;y+=dy;z+=dz
  }
  const collar=pieces[3]
  assert.ok(Math.hypot(collar[0]-x,collar[1]-y,collar[2]-z)<.05)
 }
}
const camera=new T.PerspectiveCamera(80,2,.1,500)
camera.position.set(0,26,0)
camera.lookAt(0,0,0)
const ground={blocked:()=>false,ground:()=>0}
const deck=[-18,18].map(z=>new T.Vector3(0,0,z))
for(const mobile of [false,true]){
 const world=new T.Scene()
 const people=pedestrians(world,{p:[],r:[]},ground,mobile,deck)
 const bodies=world.getObjectByName('Пешеходы'),shadows=world.getObjectByName('Тени пешеходов')
 for(let i=0;i<=600;i++){
  people.update(i/10,camera)
  // Ten people and one dog across five parties, including both U-turns.
  assert.equal(shadows.count,11)
  assert.ok(bodies.count<bodies.instanceMatrix.count)
  const xyz=shadows.instanceMatrix.array
  for(let j=0;j<shadows.count;j++){
   assert.ok(Math.abs(xyz[16*j+12])<2)
   assert.ok(Math.abs(xyz[16*j+14])<18)
  }
 }
 people.enabled=false
 people.update(61,camera)
 assert.equal(bodies.count+shadows.count,0)
}
// A busy two-metre trail, with people meeting in opposing directions.
const trail=new T.Scene()
const hikers=pedestrians(trail,{p:[[2,'',[0,-10,0,90]]],r:[]},ground)
camera.position.set(0,74,40)
camera.lookAt(0,0,40)
const marks=trail.getObjectByName('Тени пешеходов')
let largest=0
for(let i=0;i<1600;i++){
 hikers.update(i*.1,camera)
 largest=Math.max(largest,marks.count)
 for(let j=0;j<marks.count;j++){
  assert.ok(Math.abs(marks.instanceMatrix.array[16*j+12])<1)
 }
}
assert.ok(largest>4)
console.log('Families, pairs, groups, leash, passing and turns passed')

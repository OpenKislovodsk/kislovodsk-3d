import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {pedestrians} from '../docs/pedestrians.js'
import {pedestrianSpacing} from '../docs/pedestrianSpacing.js'

const actor=(id,x,z,yaw=0,idle=false)=>({motionId:id,x,y:0,z,yaw,speed:1.45,idle})
function clear(people){
 for(const [i,a] of people.entries()){
  if(a.available===false)continue
  for(const b of people.slice(i+1)){
   if(b.available===false||Math.abs(a.y-b.y)>.95)continue
   assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>=.85-1e-7,JSON.stringify({ids:[a.motionId,b.motionId],poses:[[a.x,a.z],[b.x,b.z]]}))
  }
 }
}

// Everyone behind a stopped person keeps room to stand, including when
// analytical route positions have already moved through the stopped person.
const queue=pedestrianSpacing()
const pavement=(_,x)=>Math.abs(x)<.17?0:NaN
const player={x:0,y:0,z:.93}
let q
for(let i=0;i<=660;i++){
 const t=i/30
 q=[actor(1,0,0,0,true),...Array.from({length:7},(_,j)=>
  actor(j+2,0,Math.min(4,t*1.35-(j+1)*1.1)))]
 queue.update(t,q,player,pavement)
 clear(q)
 assert.equal(q.filter(p=>p.available).length,q.length)
}
assert.equal(q[0].z,0)
assert.ok(q[1].z<-.8)
for(let i=1;i<q.length;i++)assert.ok(q[i-1].z-q[i].z>.75)
for(let i=661;i<=870;i++){
 q=Array.from({length:8},(_,j)=>actor(j+1,0,11-j*1.1))
 queue.update(i/30,q,null,pavement)
 clear(q)
}
assert.ok(q.at(-1).z>0,'the tail should move once the aisle is free')


const passing=pedestrianSpacing()
for(let i=0;i<=240;i++){
 const t=i/30
 const people=[actor(1,-3+t,0,Math.PI/2),actor(2,3-t,0,-Math.PI/2)]
 passing.update(t,people,null,(_,x,z)=>Math.abs(z)<1.18?0:NaN)
 clear(people)
 if(i===240){
  assert.ok(people[0].x>2)
  assert.ok(people[1].x< -2)
 }
}
const landing=pedestrianSpacing()
const sameXZ=[actor(1,0,0),{...actor(2,0,0),y:3},{...actor(3,0,0),strict:true}]
landing.update(0,sameXZ,null,w=>w.y)
assert.equal(sameXZ[0].available,true)
assert.equal(sameXZ[1].available,true)
assert.equal(sameXZ[2].available,false)
// Recreate the walkway next to the fountain with the player in its path.
const scene=new T.Scene()
const camera=new T.PerspectiveCamera(70,1.7,.1,500)
camera.position.set(-190,6,-264.7)
camera.lookAt(-225,0,-264.7)
const crowd=pedestrians(scene,{p:[],r:[]},{
 ground:()=>0,
 blocked:(x,z)=>Math.abs(x+190)<12&&Math.abs(z+278)<12
})
const shadows=scene.getObjectByName('Тени пешеходов')
const anchor={x:-190,y:0,z:-264.7}
const matrix=new T.Matrix4()
let closest=Infinity,speaker=false
for(let i=0;i<950;i++){
 const t=i/25
 crowd.update(t,camera,13,false,anchor)
 speaker||=!!crowd.speaker(t)
 const poses=[]
 for(let j=0;j<shadows.count;j++){
  shadows.getMatrixAt(j,matrix)
  const m=matrix.elements
  if(Math.abs(m[0]-.32)>.01)continue
  poses.push([m[12],m[14]])
 }
 for(let j=0;j<poses.length;j++)for(let k=j+1;k<poses.length;k++){
  closest=Math.min(closest,Math.hypot(poses[j][0]-poses[k][0],poses[j][1]-poses[k][1]))
 }
}
assert.ok(speaker,'a blocked pedestrian still speaks')
assert.ok(closest>=.6399,`the bodies enter each other at ${closest} metres`)

console.log('Crowd queues, release, overtaking, spawn checks and separate floors passed')

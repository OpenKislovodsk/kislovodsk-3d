import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {ember} from '../docs/ember.js'

const {body,update,eye}=ember()
const find=name=>body.getObjectByName(name)
function pose(params){
 update(params)
 body.updateMatrixWorld(true)
}
const bounds=o=>new T.Box3().setFromObject(o,true)
const size=()=>bounds(body).getSize(new T.Vector3())

test('indexed anatomy exceeds the detail target without effects or rider',()=>{
 pose({})
 assert.ok(body.isGroup)
 let count=0
 body.traverse(o=>{
  if(!o.isMesh||o.material.isShaderMaterial||o.parent===find('Rider'))return
  const g=o.geometry,P=g.attributes.position,I=g.index.array
  const a=new T.Vector3(),b=a.clone(),c=a.clone(),faces=new Set()
  for(let i=0;i<I.length;i+=3){
   a.fromBufferAttribute(P,I[i])
   b.fromBufferAttribute(P,I[i+1])
   c.fromBufferAttribute(P,I[i+2])
   assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-18,o.name+' triangle '+i/3)
   const key=[I[i],I[i+1],I[i+2]].sort((x,y)=>x-y).join(',')
   assert.ok(!faces.has(key),o.name)
   faces.add(key)
  }
  count+=faces.size
 })
 assert.ok(count>=135580,String(count))
})

test('Small roofs bring both claw centres in without lifting the heels',()=>{
 pose({gait:{narrow:true}})
 for(const toes of body.getObjectsByProperty('name','Talons and flexors')){
  const box=bounds(toes),p=box.getCenter(new T.Vector3())
  assert.ok(Math.abs(box.min.y)<1e-5&&Math.abs(p.x)<.81&&Math.abs(p.z)<.23)
 }
})

test('ground contacts, axis, span and flapping',()=>{
 pose({})
 const ground=size()
 assert.ok(ground.z>=14&&ground.z<=18&&ground.x<5)
 assert.ok(Math.abs(bounds(body).min.y)<1e-5)
 assert.ok(bounds(find('Horned muzzle')).min.z< -7)
 for(const name of ['Talons and flexors','Carpal hooks']){
  const pair=body.getObjectsByProperty('name',name)
  assert.equal(pair.length,2)
  for(const limb of pair)assert.ok(Math.abs(bounds(limb).min.y)<1e-5)
 }
 pose({air:1})
 assert.ok(size().x>18&&size().x<24)
 assert.ok(bounds(find('Talons and flexors')).min.y>.06)
 const wing=find('Vascular membrane')
 pose({time:.31,air:1})
 const top=bounds(wing).max.y
 pose({time:1,air:1})
 assert.ok(top-bounds(wing).max.y>2)
})

test('absolute time drives skin, steering and bank through takeoff and landing',()=>{
 const axial=find('Axial armour')
 const tail=()=>axial.skeleton.bones.at(-1).position.clone()
 pose({})
 const initial=tail()
 for(const air of [.04,.3,.64,1,.65,.1]){
  pose({air,time:1.9,speed:22,steer:.7,bank:.48,dt:1/60})
  assert.ok(Number.isFinite(size().length()))
  assert.ok(tail().distanceTo(initial)>.05)
  const [a,b]=body.getObjectsByProperty('name','Carpal hooks')
  assert.notEqual(a.position.y,b.position.y)
 }
 pose({})
 assert.deepEqual(tail(),initial)
})

test('first-person view keeps reins and dragon, fire follows the skull',()=>{
 assert.deepEqual(eye,[0,4.18,-2.65])
 pose({first:true,action:1,night:1,air:1,time:3})
 assert.equal(find('Rider head and braids').visible,false)
 assert.ok(find('Riding gear and reins').visible&&find('Skull').visible)
 const fire=find('Fire breath')
 assert.ok(!fire.children.some(o=>o.isLight),'a breath never changes the scene light count')
 assert.equal(fire.parent,find('Skull'))
 assert.ok(fire.visible&&fire.userData.glow>0&&find('Jaw').rotation.x<-.55)
 for(const name of ['Flame','Smoke','Sparks']){
  const mesh=find(name)
  assert.ok(mesh.geometry.instanceCount>25)
  assert.equal(mesh.material.uniforms.power.value,1)
  assert.equal(mesh.material.uniforms.clock.value,3)
 }
 pose({})
 assert.ok(!fire.visible&&fire.userData.glow===0&&find('Rider head and braids').visible)
 assert.ok(find('Jaw').rotation.x>-.1)
})

test('Drogon walks on diagonal pairs with wings folded and no submerged claws',()=>{
 for(let i=0;i<16;i++){
  const phase=i/16
  pose({gait:{phase,weight:1,turn:0}})
  const box=bounds(body)
  assert.ok(Math.abs(box.min.y)<1e-5&&box.max.x-box.min.x<5)
  if(i===4||i===12){
   const hind=body.getObjectsByProperty('name','Talons and flexors')
   const front=body.getObjectsByProperty('name','Carpal hooks')
   const lifted=i===4?0:1
   assert.ok(bounds(hind[lifted]).min.y>.3&&bounds(front[1-lifted]).min.y>.3)
   assert.ok(bounds(hind[1-lifted]).min.y<.001&&bounds(front[lifted]).min.y<.001)
  }
 }
})

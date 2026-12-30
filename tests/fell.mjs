import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {fell} from '../docs/fell.js'

const {body,update,eye}=fell()
const part=name=>body.getObjectByName(name)
const bounds=(obj=body)=>{
 body.updateMatrixWorld(true)
 return new T.Box3().setFromObject(obj,true)
}
const span=()=>bounds().getSize(new T.Vector3()).x

test('standalone indexed geometry and beast budget, excluding rider and reins',()=>{
 assert.ok(body.isGroup)
 update()
 const box=bounds(),size=box.getSize(new T.Vector3())
 assert.ok(Math.abs(box.min.y)<1e-5)
 assert.ok(size.z>=14&&size.z<=18&&size.x<5)
 assert.ok(Math.abs(box.max.z+box.min.z)<.1)
 let count=0,total=0
 const a=new T.Vector3(),b=a.clone(),c=a.clone()
 body.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry,idx=g.index.array,p=g.attributes.position
  for(const name of ['position','normal','color'])assert.ok(g.attributes[name].array.every(Number.isFinite),o.name)
  for(let i=0;i<idx.length;i+=3){
   a.fromBufferAttribute(p,idx[i])
   b.fromBufferAttribute(p,idx[i+1]).sub(a)
   c.fromBufferAttribute(p,idx[i+2]).sub(a)
   if(!(b.cross(c).lengthSq()>0))assert.fail(o.name+' zero area at '+i)
  }
  total+=idx.length/3
 })
 part('Beast').traverse(o=>{if(o.isMesh)count+=o.geometry.index.count/3})
 assert.ok(count>=135580)
 console.log({beast:count,total,standing:size.toArray(),eye})
})

test('On a small roof both feet come forward and stay planted',()=>{
 update({gait:{narrow:true}})
 for(const s of [-1,1]){
  const box=bounds(part('Foot '+s)),p=box.getCenter(new T.Vector3())
  assert.ok(Math.abs(box.min.y)<1e-5&&Math.abs(p.x)<.81&&Math.abs(p.z)<.23)
 }
})

test('ground contact, takeoff, staggered stroke and banking',()=>{
 for(let i=0;i<=20;i++){
  const air=i/20
  update({time:i*.117,dt:1/60,speed:5,air})
  const y=Math.min(...[-1,1].map(s=>bounds(part('Foot '+s)).min.y))
  assert.ok(y>=-1e-5,'foot below ground at '+air)
  if(!i)assert.ok(y<1e-5)
  if(i===20)assert.ok(y>.1)
 }
 update({time:2,air:1,speed:24})
 const width=span()
 console.log({glideSpan:width})
 assert.ok(width>18&&width<24)
 update({time:.44,air:1})
 const top=bounds(part('Wing 1')).max.y
 update({time:1.21,air:1})
 assert.ok(top-bounds(part('Wing 1')).max.y>3)
 update({time:2,air:1,speed:24,bank:.6})
 assert.ok(bounds(part('Wing 1')).max.y>bounds(part('Wing -1')).max.y)
})

test('cry, first person, steering and absolute pose reset',()=>{
 update()
 const jaw=part('Jaw').rotation.x,head=part('Skull').position.clone()
 const tail=part('Spine').geometry.attributes.position
 const x=tail.getX(414*112)
 assert.deepEqual(eye,[0,4.57,-2.4])
 update({time:1,action:1,first:true,steer:1,night:1,air:1})
 assert.ok(part('Jaw').rotation.x<jaw-.6)
 assert.ok(part('Skull').position.y>head.y)
 assert.notEqual(tail.getX(414*112),x)
 assert.equal(part('Hood').visible,false)
 for(const name of ['Gauntlets and sword','Rein -1','Rein 1'])assert.ok(part(name).visible)
 update()
 assert.equal(part('Hood').visible,true)
 assert.equal(part('Jaw').rotation.x,jaw)
 assert.equal(tail.getX(414*112),x)
})

test('The mount alternates its planted foot and reverses the gait when backing up',()=>{
 for(const phase of [.25,-.25]){
  update({gait:{phase,weight:1,turn:0}})
  const lifted=phase>0?-1:1
  assert.ok(span()<5)
  assert.ok(bounds(part('Foot '+lifted)).min.y>.25)
  assert.ok(Math.abs(bounds(part('Foot '+(-lifted))).min.y)<1e-5)
 }
})

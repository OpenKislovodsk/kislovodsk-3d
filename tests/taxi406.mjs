import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {taxi406} from '../docs/taxi406.js'

test('406 silhouette, ground contact and non-human triangle budget',t=>{
 const {body,eye}=taxi406()
 assert.ok(body.isGroup)
 const box=new T.Box3().setFromObject(body,true),size=box.getSize(new T.Vector3())
 t.diagnostic(JSON.stringify({size,eye}))
 assert.ok(Math.abs(box.min.y)<1e-6)
 assert.ok(Math.abs(box.max.x+box.min.x)<1e-5)
 assert.ok(Math.abs(box.max.z+box.min.z)<1e-4)
 assert.ok(size.x>1.8&&size.x<2.2&&size.y>1.5&&size.y<1.7&&size.z>4.6&&size.z<5)
 assert.ok(eye[0]<0&&eye[1]>1&&eye[1]<1.32&&eye[2]>0)
 let total=0,vehicle=0,degenerate=0
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 body.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry,idx=g.index.array
  const person=o.parent.name==='Grip'||o.parent.name==='Driver'||o.parent.parent?.name==='Driver'
  for(let i=0;i<idx.length;i+=3){
   a.fromBufferAttribute(g.attributes.position,idx[i])
   b.fromBufferAttribute(g.attributes.position,idx[i+1])
   c.fromBufferAttribute(g.attributes.position,idx[i+2])
   const area=b.sub(a).cross(c.sub(a)).lengthSq()
   if(!(area>1e-22)){degenerate++;continue}
   total++
   if(!person)vehicle++
  }
 })
 t.diagnostic(JSON.stringify({total,vehicle,degenerate}))
 assert.equal(degenerate,0)
 assert.ok(vehicle>=135580)
})

test('steering, reverse travel, first person, instruments and night lighting',()=>{
 const {body,update}=taxi406()
 const get=name=>body.getObjectByName(name)
 const wheels=body.getObjectsByProperty('name','Rolling wheel')
 assert.equal(wheels.length,4)
 const hand=get('Grip'),before=hand.getWorldPosition(new T.Vector3())
 const lamp=body.children[0].children.find(o=>o.material?.emissive.getHex()===0xfff1cc)
 const day=lamp.material.emissiveIntensity,needle=get('Needle 240').rotation.z
 update({time:1,dt:.02,speed:14,first:true,steer:1,night:1})
 assert.equal(get('Head').visible,false)
 assert.ok(get('Steering wheel').rotation.z>0)
 assert.ok(hand.visible&&hand.getWorldPosition(new T.Vector3()).distanceTo(before)>.1)
 assert.ok(get('Needle 240').rotation.z<needle)
 assert.ok(lamp.material.emissiveIntensity>day)
 for(const w of wheels){
  assert.ok(w.rotation.x<0)
  assert.equal(w.parent.rotation.y>0,w.parent.position.z<0)
 }
 update({time:2,dt:.02,speed:-14,steer:-1,first:false,night:0})
 assert.ok(get('Head').visible)
 assert.ok(get('Front steering').rotation.y<0)
 for(const w of wheels)assert.ok(Math.abs(w.rotation.x)<1e-6)
})

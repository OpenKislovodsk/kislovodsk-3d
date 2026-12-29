import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {razor} from '../docs/razor.js'

const {body,update,eye}=razor()
function named(name){
 const found=[]
 body.traverse(o=>{if(o.name===name)found.push(o)})
 return found
}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,`${a} vs ${b}`)

test('Razor builds without DOM, centred and grounded',()=>{
 assert.ok(body.isGroup)
 const box=new T.Box3().setFromObject(body,true)
 close(box.min.y,0)
 close(box.max.x,-box.min.x)
 close(box.max.z,-box.min.z)
 const size=box.getSize(new T.Vector3())
 assert.ok(size.x>2 && size.x<2.3 && size.z>4.6 && size.z<5 && size.y>1.6 && size.y<1.9)
 assert.ok(eye.length===3 && eye.every(Number.isFinite))
 assert.ok(eye[0]<0 && eye[1]>1 && eye[1]<1.2 && eye[2]>0)
 console.log('XYZ metres',size.toArray(),'eye',eye)
})

test('finite nondegenerate indexed triangles, unique to one micrometre',()=>{
 body.updateMatrixWorld(true)
 const ids=new Map(),faces=new Set(),points=[new T.Vector3(),new T.Vector3(),new T.Vector3()]
 let vehicle=0
 body.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry,idx=g.index.array
  const {position,normal}=g.attributes
  assert.ok(normal.count===position.count && normal.array.every(Number.isFinite))
  const verts=[]
  for(let i=0;i<position.count;i++){
   const v=points[0].fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld)
   assert.ok(Number.isFinite(v.lengthSq()))
   const key=v.toArray().map(x=>Math.round(x*1e6)).join(',')
   if(!ids.has(key))ids.set(key,ids.size)
   verts.push(ids.get(key))
  }
  for(let i=0;i<idx.length;i+=3){
   const keys=[]
   for(let j=0;j<3;j++){
    points[j].fromBufferAttribute(position,idx[i+j]).applyMatrix4(o.matrixWorld)
    keys.push(verts[idx[i+j]])
   }
   const [a,b,c]=points
   assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-20,o.name)
   const face=keys.sort().join(',')
   assert.ok(!faces.has(face),'duplicate in '+o.name)
   faces.add(face)
  }
  let parent=o
  while(parent && parent.name!=='driver' && parent.name!=='glove')parent=parent.parent
  if(!parent)vehicle+=idx.length/3
 })
 console.log('Triangles',faces.size,'without driver',vehicle)
 assert.ok(vehicle>=135580)
})

test('cockpit, steering, wheel travel and night lighting',()=>{
 const helmet=body.getObjectByName('helmet'),wheel=body.getObjectByName('steering')
 const speed=body.getObjectByName('speedometer').geometry.attributes.color
 const initial=speed.array.slice(),lamps=body.getObjectByName('projectors').material
 const day=lamps.color.r
 assert.equal(named('wheel').length,4)
 assert.equal(named('glove').length,2)
 for(const steer of [-1,1]){
  update({time:4,dt:.05,speed:14,steer,first:true,night:1})
  body.updateMatrixWorld(true)
  assert.ok(!helmet.visible && lamps.color.r>day)
  assert.ok(wheel.rotation.z*steer<0)
  assert.notDeepEqual(speed.array,initial)
  for(const hub of named('front hub'))assert.ok(hub.rotation.y*steer<0)
  for(const hub of named('rear hub'))close(hub.rotation.y,0)
  for(const hand of named('glove')){
   assert.ok(hand.visible && hand.parent===wheel)
   const wrist=hand.getWorldPosition(new T.Vector3())
   assert.ok(named('forearm').some(arm=>arm.localToWorld(new T.Vector3(0,1,0)).distanceTo(wrist)<1e-5))
  }
 }
 for(const tire of named('wheel'))close(tire.rotation.x,-1.4/.369)
 update({time:5,speed:-14,dt:.1})
 assert.ok(helmet.visible)
 for(const tire of named('wheel'))close(tire.rotation.x,0)
 close(lamps.color.r,day)
})

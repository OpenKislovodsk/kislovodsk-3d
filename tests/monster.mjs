import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {monster} from '../docs/monster.js'

const {body,update,eye}=monster()
const part=name=>body.getObjectByName(name)
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,`${x} != ${y}`)

test('truck rests on the tread and is centred on both horizontal axes',()=>{
 assert.ok(body.isGroup)
 const box=new T.Box3().setFromObject(body,true)
 near(box.min.y,0)
 near(box.min.x,-box.max.x)
 near(box.min.z,-box.max.z)
 const size=box.getSize(new T.Vector3())
 assert.ok(size.x>3.6&&size.y>3&&size.z>5)
 console.log('metres (width, height, length)',size.toArray())
})

test('count actual non-degenerate triangles, excluding the pilot and gloves',()=>{
 const a=new T.Vector3(),b=a.clone(),c=a.clone(),checked=new Set()
 let all=0,truck=0
 function count(o,human=false){
  human||=o.name==='driver'||o.name==='gloves'
  if(o.isMesh){
   const {attributes:{position:p},index:{array:idx}}=o.geometry
   all+=idx.length/3
   if(!human)truck+=idx.length/3
   if(!checked.has(o.geometry)){
    checked.add(o.geometry)
    for(let i=0;i<idx.length;i+=3){
     a.fromBufferAttribute(p,idx[i])
     b.fromBufferAttribute(p,idx[i+1])
     c.fromBufferAttribute(p,idx[i+2])
     assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-20,o.name)
    }
   }
  }
  for(const child of o.children)count(child,human)
 }
 count(body)
 assert.ok(truck>=135580)
 console.log({all,truck})
})

test('steering, signed rolling distance, driver and dashboard respond to motion',()=>{
 const hubs=body.children.filter(o=>['front','rear'].includes(o.name))
 assert.equal(hubs.length,4)
 const leds=part('km/h').geometry.attributes.color
 const before=leds.array.slice(),arm=part('arm').quaternion.clone()
 update({time:1,dt:.1,speed:8.4,steer:1,night:1})
 for(const hub of hubs){
  near(hub.children[0].rotation.x,-1)
  near(hub.rotation.y,hub.name==='front'?-.38:0)
  assert.equal(hub.children[0].children[0].geometry,part('traction').geometry)
 }
 assert.ok(part('steering').rotation.z<0)
 assert.ok(part('helmet').rotation.y<0)
 assert.ok(part('arm').quaternion.angleTo(arm)>.01)
 assert.ok(part('headlamps').material.color.r>1)
 assert.notDeepEqual(leds.array,before)
 update({time:1.1,dt:.1,speed:-8.4})
 near(part('wheel').rotation.x,0)
 near(part('steering').rotation.z,0)
})

test('first person has clear forward vision and an unobstructed digital speedometer',()=>{
 update({first:true})
 body.updateMatrixWorld(true)
 assert.equal(part('helmet').visible,false)
 const objects=[]
 body.traverseVisible(o=>{if(o.isMesh)objects.push(o)})
 assert.ok(objects.includes(part('fingers')))
 const origin=new T.Vector3(...eye)
 function hit(direction){
  return new T.Raycaster(origin,direction.normalize(),.01,5).intersectObjects(objects,false)[0]
 }
 assert.equal(hit(new T.Vector3(0,0,-1)),undefined)
 for(const x of [.226,.384])for(const y of [2.574,2.656]){
  const h=hit(new T.Vector3(x,y,-.743).sub(origin))
  assert.ok(!h||h.distance>=origin.distanceTo(new T.Vector3(x,y,-.743))-.001)
 }
 update({first:false})
 assert.ok(part('helmet').visible)
})

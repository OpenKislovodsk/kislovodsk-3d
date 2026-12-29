import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Box3, Vector3} from '../docs/three.module.min.js'
import {vespa} from '../docs/vespa.js'

const {body,update,eye}=vespa()
const get=name=>body.getObjectByName(name)
const bounds=()=>new Box3().setFromObject(body,true)
const close=(x,y,tolerance=1e-6)=>assert.ok(Math.abs(x-y)<tolerance,`${x} compared to ${y}`)

test('native scale, centre, ground contact and non-degenerate indexed geometry',()=>{
 assert.ok(body.isGroup)
 const box=bounds(),size=box.getSize(new Vector3())
 close(box.min.y,0)
 close(box.max.x,-box.min.x)
 close(box.max.z,-box.min.z,.0001)
 assert.ok(size.x>.8&&size.x<1&&size.y>1.6&&size.y<1.9&&size.z>1.8&&size.z<2)
 assert.ok(get('front wheel').parent.position.z<0&&get('rear wheel').position.z>0)
 const a=new Vector3(),b=new Vector3(),c=new Vector3()
 let total=0,scooter=0,meshes=0
 body.traverse(node=>{
  if(!node.isMesh)return
  meshes++
  const {attributes:{position,normal,color},index}=node.geometry
  assert.equal(position.count,normal.count)
  assert.equal(position.count,color.count)
  assert.ok(normal.array.every(Number.isFinite))
  let owner=node
  while(owner&&owner.name!=='rider'&&owner.name!=='glove')owner=owner.parent
  for(let i=0;i<index.count;i+=3){
   a.fromBufferAttribute(position,index.array[i])
   b.fromBufferAttribute(position,index.array[i+1])
   c.fromBufferAttribute(position,index.array[i+2])
   assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-23,node.parent.name)
   total++
   if(!owner)scooter++
  }
 })
 assert.ok(scooter>=135580)
 assert.ok(meshes<40)
 console.log({size,eye,total,scooter,meshes})
})

test('steering, roll, throttle, rider and view from the helmet',()=>{
 update()
 const front=get('front wheel'),rear=get('rear wheel'),bars=get('handlebars')
 const initial=eye.slice(),dial=get('speed needle'),zero=dial.rotation.z
 const glove=get('glove'),start=glove.getWorldPosition(new Vector3())
 const lamp=bars.children.find(g=>g.material?.emissive.getHex()===0xffedc1)
 const day=lamp.material.emissiveIntensity
 update({time:1,dt:.05,speed:9,steer:1,first:true,night:1})
 close(front.rotation.x,-.45/.235)
 close(rear.rotation.x,front.rotation.x)
 close(front.parent.rotation.y,bars.rotation.y)
 assert.ok(bars.rotation.y>0&&get('lean').rotation.z>0)
 assert.ok(dial.rotation.z<zero)
 assert.ok(lamp.material.emissiveIntensity>day)
 assert.ok(!get('helmet').visible&&get('speedometer').visible)
 assert.ok(eye[0]<0&&eye[1]>1.3&&eye[2]>-.25)
 assert.ok(start.distanceTo(glove.getWorldPosition(new Vector3()))>.01)
 for(const steer of [-1,0,1]){
  update({time:2,steer,speed:12,first:true})
  close(bounds().min.y,0,.003)
  const wrists=get('rider').children.filter(g=>g.name==='forearm')
  const gloves=bars.children.filter(g=>g.name==='glove')
  assert.equal(wrists.length,2)
  assert.equal(gloves.length,2)
  for(const [i,arm] of wrists.entries()){
   const end=arm.localToWorld(new Vector3(0,1,0))
   const hand=gloves[i].localToWorld(new Vector3(0,.009,.057))
   close(end.distanceTo(hand),0)
   assert.ok(gloves[i].visible)
  }
 }
 update({dt:.05,speed:-9})
 close(front.rotation.x,0)
 assert.ok(get('helmet').visible)
 update()
 assert.deepEqual(eye,initial)
 update({bank:-.2})
 close(get('lean').rotation.z,-.2)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {drone,margin,MACH} from '../docs/drone.js'
import {mist} from '../docs/excursion.js'
import {traveller} from '../docs/travellers.js'

test('All six animated bodies stay finite, with a bounded number of draw calls',()=>{
 for(const id of ['walk','bike','moto','niva','plane','drone']){
  const {body,animate}=traveller(id)
  let calls=0
  for(let i=0;i<64;i++){
   animate(.05,Math.cos(i),i*.1,.17,.5)
   body.updateMatrixWorld()
   body.traverse(m=>{
    assert.ok(m.matrixWorld.elements.every(Number.isFinite))
    if(i===0&&m.isMesh){
     calls++
     assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
    }
   })
  }
  assert.ok(calls>1&&calls<=10,id)
 }
})
test('Clear centre, wet cloud core and opaque outer boundary',()=>{
 assert.equal(mist(0,320,0),0)
 assert.ok(mist(-3680,312,-2650)>.8)
 assert.equal(mist(6819,3100,0),1)
})
test('Full speed and sustained opposing input cannot pin an aircraft to a corner',()=>{
 for(const cruising of [true,false])for(const x of [-11359,6819])for(const z of [-7299,6249]){
  const cruise={x,y:340,z,lens:1}
  const v={cruise,yaw:Math.atan2(-x,-z),pitch:.3,dist:80}
  const m=drone({camera:{read:()=>v,write:p=>Object.assign(v,p)},pilot:{kph:cruising?MACH:300,lean:1},attitude:{nose:0,bank:0}})
  let clear=false
  for(let i=0;i<240;i++){
   const dt=i%2?.2:.016
   m.move({dt,cruising,turn:dt,right:0,forward:dt,velocity:[0,1],target:[0,1]})
   const d=margin(cruise.x,cruise.z)
   assert.ok(d>=0)
   if(d>(cruising?1500:840)){clear=true;break}
  }
  assert.ok(clear)
 }
})

import {excursion} from '../docs/excursion.js'
import {Scene,PerspectiveCamera} from '../docs/three.module.min.js'
test('Camera zoom preserves the pivot, clears previous models and restores map clipping',t=>{
 const context={createRadialGradient:()=>({addColorStop(){}}),fillRect(){}}
 globalThis.document={createElement:()=>({getContext:()=>context})}
 t.after(()=>delete globalThis.document)
 const scene=new Scene(),cam=new PerspectiveCamera(45,1.6,.65,120000),view=excursion(scene)
 const pilot={x:100,y:145,z:230}
 for(const id of ['plane','drone','walk','bike','moto','niva']){
  const frame=time=>view.view(cam,id,pilot,0,{yaw:0,pitch:0},()=>0,()=>false,{bank:0,nose:0},10,0,time,100)
  frame(0)
  const d=cam.position.z
  view.wheel(340);frame(150)
  assert.ok(cam.position.z>d)
  assert.equal(view.position.z,pilot.z)
  assert.ok(cam.position.toArray().every(Number.isFinite))
  view.stop(cam)
  assert.equal(cam.near,.65)
  assert.ok(scene.children.every(o=>!o.visible))
 }
})

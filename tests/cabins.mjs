import test from 'node:test'
import assert from 'node:assert/strict'
import {cars} from '../docs/garage.js'
import {driverCabin} from '../docs/cabins.js'
import {interiors} from '../docs/cabin-art.js'
import {handlebars} from '../docs/handlebars.js'
import {Scene,PerspectiveCamera,Quaternion} from '../docs/three.module.min.js'

// Smoke-test the actual models, material switches and render targets, without a GPU.
test('Each vehicle can enter, animate and leave its cabin with the renderer restored',t=>{
 const noop=()=>{}
 const gradient={addColorStop:noop}
 const ctx=new Proxy({createLinearGradient:()=>gradient},{get:(o,k)=>o[k]??noop})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>delete globalThis.document)
 let target=null,frames=0
 const gl={autoClear:true,domElement:{clientHeight:800},getRenderTarget:()=>target,
  setRenderTarget:r=>{target=r},clearDepth:noop,
  render(scene,eye){
   frames++;scene.updateMatrixWorld(true)
   scene.traverseVisible(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
   assert.ok(eye.projectionMatrix.elements.every(Number.isFinite))
  }}
 const draw=driverCabin(),cam=new PerspectiveCamera(68,1.6,.1,1000),world=new Scene()
 const keys=[...cars.map(c=>c.key),'plane','drone']
 assert.deepEqual(Object.keys(interiors).sort(),keys.slice().sort())
 assert.equal(new Set(Object.values(interiors).map(s=>s.style)).size,keys.length)
 for(const key of keys){
  const before=frames
  for(const opacity of [1,.5]){
   cam.rotation.y=opacity===1?0:2.9
   draw(gl,cam,{key,turn:.6,orientation:new Quaternion(),speed:opacity*60,opacity,
    alt:345,slope:.15,bank:.24,yaw:1.75,limit:120,reverse:false},.3,world)
   assert.equal(target,null)
   assert.equal(gl.autoClear,true)
  }
  assert.equal(frames-before,key==='Ikarus-280'?4:['plane','drone'].includes(key)?2:3)
 }
 const bars=handlebars()
 for(const id of ['bike','moto']){
  bars.select(id)
  bars.draw(gl,170,1.4,0,.4,24,{yaw:.2,pitch:.1})
  assert.equal(gl.autoClear,true)
 }
})

import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from '../docs/three.module.min.js'
import {panorama} from '../docs/panorama.js'
import {visibleTrees} from '../docs/visible-trees.js'
import {mipChain} from '../docs/road-mips.js'
import {roadStream} from '../docs/road-stream.js'

test('Linear-light mipmaps retain full-size pixels and handle odd last levels',()=>{
 const data=Uint8Array.from([0,255,0,255,255,255,0,255,0,255,0,255,255,255,0,255])
 const levels=mipChain(data,2)
 assert.equal(levels[0].data,data)
 assert.deepEqual([...levels[1].data],[188,255,0,255])
 assert.deepEqual(mipChain(new Uint8Array(144),6).map(l=>l.width),[6,3,1])
 assert.equal(roadStream({}),null)
})

test('Panorama caches opaque objects alone and releases them on movement',()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera()
 const wall=new T.Mesh(),window=new T.Mesh(),vehicle=new T.Mesh()
 window.material.transparent=true
 scene.add(wall,window,vehicle)
 let target,complete=true,frames=[]
 const renderer={
  getContext:()=>({getParameter:()=>4,FRAMEBUFFER_COMPLETE:true,checkFramebufferStatus:()=>complete}),
  shadowMap:{},getDrawingBufferSize:s=>s.set(1280,720),
  setRenderTarget:t=>{target=t},
  render(){frames.push([!!target,wall.visible,window.visible,vehicle.visible])}
 }
 const cache=panorama(renderer,scene,camera,[wall,window])
 const normal=[false,true,true,true],motion=[false,false,true,true]
 for(let i=0;i<4;i++)cache.draw(true)
 assert.deepEqual(frames,[normal,normal,[true,true,false,false],motion,motion])
 assert.ok(wall.visible&&cache.active)
 cache.reset()
 assert.equal(cache.active,false)
 cache.draw(false)
 assert.deepEqual(frames.at(-1),normal)
 complete=false
 for(let i=0;i<3;i++)cache.draw(true)
 assert.deepEqual(frames.at(-1),normal)
 assert.equal(cache.active,false)
})

test('Camera culling restores tree matrices and colours for shadow and map passes',()=>{
 const camera=new T.PerspectiveCamera(60,1,.1,100)
 const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),3)
 for(let i=0;i<3;i++){
  m.setMatrixAt(i,new T.Matrix4().makeTranslation(i===2?6:0,0,i===0?10:-10))
  m.setColorAt(i,new T.Color(i+1))
 }
 const before=m.instanceMatrix.array.slice(),rgb=m.instanceColor.array.slice()
 const draw=visibleTrees([m],()=>{})
 draw(camera)
 assert.equal(m.count,2)
 assert.equal(m.instanceMatrix.array[14],-10)
 camera.rotation.y=Math.PI
 camera.updateMatrixWorld()
 draw(camera)
 assert.equal(m.count,1)
 assert.equal(m.instanceMatrix.array[14],10)
 draw(null)
 assert.equal(m.count,3)
 assert.deepEqual(m.instanceMatrix.array,before)
 assert.deepEqual(m.instanceColor.array,rgb)
})

import assert from 'node:assert/strict'
import {test} from 'node:test'
import {PackedValues} from '../docs/packed-values.js'
import {studio} from '../docs/studio.js'
import {mobileStartup,recoverGraphics} from '../docs/graphics-recovery.js'
import * as T from '../docs/three.module.min.js'

test('Static buffers preserve values across page boundaries and release the staging storage',()=>{
 for(const Type of [Float32Array,Uint8Array,Uint32Array]){
  const list=new PackedValues(Type,7)
  const expected=[]
  for(let i=0;i<32;i++){
   const values=[i,i+1,i+2]
   list.push(...values)
   expected.push(...values)
  }
  assert.equal(list.length,expected.length)
  assert.deepEqual(list.take(),new Type(expected))
  assert.equal(list.pages.length,0)
 }
})

test('Mobile batches preserve geometry, labels and colours',()=>{
 function make(compact){
  const scene=new T.Scene(),art=studio(scene,null,compact)
  art.level('public')
  art.identify('Школа')
  const p=art.place(155,22,531,.58)
  for(let i=0;i<167;i++)p.box(i*.72,1,0,1,1.6,.34,'#afb3ac')
  art.finish()
  return scene.children[0]
 }
 const normal=make(false),mobile=make(true)
 assert.deepEqual(mobile.instanceMatrix.array,normal.instanceMatrix.array)
 assert.deepEqual(mobile.userData.labels,normal.userData.labels)
 assert.equal(mobile.instanceColor.normalized,true)
 assert.ok(mobile.instanceColor.array.byteLength<normal.instanceColor.array.byteLength)
 for(let i=0;i<normal.count;i++){
  const col=mobile.instanceColor
  assert.ok(Math.abs(col.getX(i)-normal.instanceColor.getX(i))<=1/255)
  assert.ok(Math.abs(col.getY(i)-normal.instanceColor.getY(i))<=1/255)
  assert.ok(Math.abs(col.getZ(i)-normal.instanceColor.getZ(i))<=1/255)
 }
})

test('Only interrupted starts count as recovery attempts',t=>{
 const data=new Map()
 globalThis.window=new EventTarget()
 globalThis.location={pathname:'/map/'}
 globalThis.sessionStorage={getItem:key=>data.get(key),setItem:(key,value)=>data.set(key,value),removeItem:key=>data.delete(key)}
 t.after(()=>{delete globalThis.window;delete globalThis.location;delete globalThis.sessionStorage})
 t.mock.timers.enable({apis:['setTimeout']})
 assert.equal(mobileStartup(false).attempt,0)
 assert.equal(data.size,0)
 assert.equal(mobileStartup(true).attempt,0)
 assert.equal(mobileStartup(true).attempt,1)
 assert.equal(mobileStartup(true).attempt,2)
 window.dispatchEvent(new Event('pagehide'))
 assert.equal(mobileStartup(true).attempt,0)
 t.mock.timers.tick(90000)
 assert.equal(data.size,0)
})

test('Recovered WebGL cancels the fallback and requests a new frame',t=>{
 const canvas=new EventTarget()
 globalThis.window=new EventTarget()
 globalThis.document={body:{append(){}},createElement:()=>({setAttribute(){},remove(){}})}
 t.after(()=>{delete globalThis.window;delete globalThis.document})
 t.mock.timers.enable({apis:['setTimeout']})
 let refreshes=0,fallbacks=0
 recoverGraphics(canvas,()=>refreshes++,()=>fallbacks++)
 const lose=()=>{
  const event=new Event('webglcontextlost',{cancelable:true})
  canvas.dispatchEvent(event)
  assert.ok(event.defaultPrevented)
 }
 lose()
 canvas.dispatchEvent(new Event('webglcontextrestored'))
 t.mock.timers.tick(15000)
 assert.equal(refreshes,1)
 assert.equal(fallbacks,0)
 lose()
 t.mock.timers.tick(12000)
 assert.equal(fallbacks,1)
})

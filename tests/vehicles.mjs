import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {vehicles,carGeometry,chooseModel} from '../docs/vehicles.js'

const root=new URL('../docs/cars/',import.meta.url)
const catalog=JSON.parse(readFileSync(new URL('fleet.json',root)))
const credits=readFileSync(new URL('index.html',root),'utf8')
const files=readdirSync(root).filter(f=>f.endsWith('.glb'))
assert.equal(files.length,144)
for(const f of files)assert.ok(credits.includes('href="'+f+'"'))
assert.ok(!credits.includes('by-nc'))
const read=url=>Uint8Array.from(readFileSync(url)).buffer
const entries=Object.values(catalog).flat()
assert.equal(catalog.local.length,9)
assert.equal(entries.length,126)
for(const [name,len,h,w] of entries){
 const g=carGeometry(read(new URL(name+'.glb',root)))
 g.computeBoundingBox()
 const box=g.boundingBox,s=box.getSize(new T.Vector3())
 assert.ok(g.index.count<=54000&&g.index.array.every(i=>i<g.attributes.position.count))
 assert.ok(g.attributes.normal.array.every(Number.isFinite))
 assert.ok(Math.abs(s.z-1)<.001&&Math.abs(box.min.y)<.001&&Math.abs(s.x*len-w)<.01&&Math.abs(s.y*len-h)<.01,name)
 assert.ok(h<2.5&&w<2.5&&h>.9,name)
}
assert.equal(new Set(Array.from({length:10000},(_,i)=>chooseModel(catalog,i/10000))).size,entries.length)
let loads=0
globalThis.fetch=async url=>({ok:true,json:async()=>catalog,arrayBuffer:async()=>{loads++;return read(url)}})
for(const mobile of [true,false]){
 const scene=new T.Group(),cam=new T.PerspectiveCamera(60,1,.1,2000)
 cam.updateMatrixWorld()
 const fleet=vehicles(scene,mobile,m=>m.geometry.setAttribute('carOpacity',new T.InstancedBufferAttribute(new Float32Array(32),1)))
 await fleet.ready
 const frame=async(rank,z=-15)=>{
  fleet.begin(cam)
  const result=fleet.draw({rankModel:rank},cam.position,0,0,z,1,.1,.7)
  fleet.finish()
  await new Promise(done=>setImmediate(done))
  return result
 }
 const before=loads
 await frame(.1,15);await frame(.2,-175)
 assert.equal(loads,before)
 for(let i=0;i<36;i++){
  let rank=i/36
  await frame(rank)
  const model=await frame(rank)
  assert.equal(model[0],chooseModel(catalog,rank)[0])
  assert.ok(scene.children.length<=(mobile?10:24))
  const mesh=scene.getObjectByName(model[0])
  assert.ok(mesh.visible&&mesh.count===1)
  assert.ok(Math.abs(mesh.geometry.attributes.carOpacity.getX(0)-.7)<.001)
 }
}
console.log('144 credited GLBs, 126 traffic models, dimensions, orientation matrix, visibility and cache limits passed')

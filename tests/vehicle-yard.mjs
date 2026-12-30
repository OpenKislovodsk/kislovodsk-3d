import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {fleetYardMarkings,inspectionBays,terminalBays} from '../docs/bus-yard.js'
import {createParking} from '../docs/parking.js'
import {terrainSurface} from '../docs/clearance.js'
import {carGeometry,vehicles} from '../docs/vehicles.js'
import {serviceBody,services,sedan} from '../docs/serviceVehicles.js'
import {garageByKey} from '../docs/garage-cars.js'
import {yardAssets} from '../docs/yard-assets.js'

const root=new URL('../docs/cars/',import.meta.url)
const catalog=JSON.parse(readFileSync(new URL('fleet.json',root)))
const geometryData=url=>Uint8Array.from(readFileSync(url)).buffer
const marks=fleetYardMarkings()
const elevation=new Int16Array(geometryData(new URL('../elevation.bin',root)))
const height=(x,z)=>elevation[x/20+400+801*(z/20+450)]/10-880
const terrain={ground:(x,z)=>terrainSurface(height,x,z)+.05,blocked:()=>false}
let networkReads=0
globalThis.fetch=async url=>({
 ok:true,
 json:async()=>url.pathname.endsWith('parking.json')?[]:catalog,
 arrayBuffer:async()=>{networkReads++;return geometryData(url)}
})

let triangles=0
for(const mobile of [false,true]){
 const group=new T.Group(),camera=new T.PerspectiveCamera(60,1.25,.1,2000)
 const fleet=vehicles(group,mobile,mesh=>{
  mesh.geometry.setAttribute('carOpacity',new T.InstancedBufferAttribute(new Float32Array(32),1))
 })
 const parking=createParking(group,mobile,[],[])
 await Promise.all([fleet.ready,parking.ready])
 const bays=inspectionBays(fleet.inspectionModels())
 assert.ok(bays.some(bay=>bay.model[0]==='Ikarus-280'))
 assert.ok(bays.every(bay=>bay.showcase))
 assert.ok(terminalBays(services.bus).every(bay=>!bay.showcase))
 if(!mobile)for(const bay of bays){
  const [name,length]=bay.model,asset=yardAssets[name]
  const file=garageByKey.get(name)?.file??(asset?'yard/'+asset[1]:name)
  const geometry=name==='delivery'?serviceBody(services.truck):name==='taxi'?serviceBody(services.taxi,carGeometry(geometryData(new URL(sedan+'.glb',root)))):
   carGeometry(geometryData(new URL(file+'.glb',root)))
  geometry.computeBoundingBox()
  triangles+=geometry.index.count/3
  const {min,max}=geometry.boundingBox,box=[min.x,max.x,min.z,max.z].map(value=>value*length)
  const theta=.325,c=Math.cos(theta),s=Math.sin(theta)
  const u=(bay.x-655)*c-(bay.z+5132)*s,v=(bay.x-655)*s+(bay.z+5132)*c
  const angle=bay.yaw-theta
  const corners=[]
  for(const x of box.slice(0,2))for(const z of box.slice(2))
   corners.push([u+x*Math.cos(angle)+z*Math.sin(angle),v-x*Math.sin(angle)+z*Math.cos(angle)])
  assert.ok(corners.every(([ix,iz])=>Math.abs(ix)<31.8&&Math.abs(iz)<56.8),name)
  const xs=corners.map(([x])=>x),zs=corners.map(([,z])=>z)
  assert.ok(!marks.some(([x,X,z,Z])=>x<Math.max(...xs)&&X>Math.min(...xs)&&z<Math.max(...zs)&&Z>Math.min(...zs)),
   'Painted bay sides overlap '+name)
  geometry.dispose()
 }
 parking.fillInspection(bays)
 camera.position.set(655,terrain.ground(655,-5150)+163,-5150)
 camera.lookAt(655,terrain.ground(655,-5132),-5132)
 camera.updateMatrixWorld()
 const frame=async()=>{
  fleet.begin(camera)
  parking.update(camera,terrain,()=>false,fleet.draw)
  fleet.finish()
  await new Promise(resolve=>setImmediate(resolve))
 }
 for(let i=0;i<=bays.length;i++)await frame()
 const loaded=bays.filter(({model:[id]})=>group.getObjectByName(id)?.visible)
 assert.equal(loaded.length,bays.length,`Gallery view has ${loaded.length}/${bays.length} GLBs on ${mobile?'mobile':'desktop'}`)
 const streamed=networkReads
 camera.lookAt(655,terrain.ground(655,-5132)+400,-5132)
 camera.updateMatrixWorld()
 await frame()
 await frame()
 assert.ok(loaded.every(({model:[id]})=>group.getObjectByName(id)), 'Looking away must retain the yard meshes')
 camera.lookAt(655,terrain.ground(655,-5132),-5132)
 camera.updateMatrixWorld()
 await frame()
 assert.equal(networkReads,streamed,'Turning back should not re-request the yard meshes')
 assert.ok(loaded.every(({model:[id]})=>group.getObjectByName(id)?.visible))
 if(!mobile){
  const matrix=new T.Matrix4(),vertex=new T.Vector3()
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,30)
  const target=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  let picked=0
  let deepest=0
  for(const {model:[name]} of loaded){
   const mesh=group.getObjectByName(name),positions=mesh.geometry.attributes.position
   assert.equal(mesh.count,1,name)
   mesh.getMatrixAt(0,matrix)
   const indices=mesh.geometry.index
   let hit=false
   for(let i=0;i<indices.count;i+=3){
    a.fromBufferAttribute(positions,indices.getX(i))
    b.fromBufferAttribute(positions,indices.getX(i+1)).sub(a)
    c.fromBufferAttribute(positions,indices.getX(i+2)).sub(a)
    if(Math.abs(c.cross(b).y)<1e-9)continue
    target.fromBufferAttribute(positions,indices.getX(i+2))
     .add(a).add(b.add(a)).multiplyScalar(1/3).applyMatrix4(matrix)
    ray.ray.origin.copy(target).add(new T.Vector3(0,15,0))
    hit=fleet.pick(ray)?.id===name
    break
   }
   assert.ok(hit,'Walking inspection must be able to select '+name+' at a real surface')
   picked++
   for(let i=0;i<positions.count;i++){
    vertex.fromBufferAttribute(positions,i).applyMatrix4(matrix)
    deepest=Math.max(deepest,terrain.ground(vertex.x,vertex.z)+.075-vertex.y)
   }
   assert.ok(deepest<.06,'Pavement covers more than the tread of '+name)
  }
  assert.equal(picked,bays.length)
  const bicycle=group.getObjectByName('mountain-bicycle')
  bicycle.getMatrixAt(0,matrix)
  const box=bicycle.geometry.boundingBox
  const y=box.max.y-(box.max.y-box.min.y)*.04
  const z=box.max.z-(box.max.z-box.min.z)*.04
  ray.ray.origin.set(box.min.x-.1,y,z).applyMatrix4(matrix)
  ray.ray.direction.set(1,0,0).transformDirection(matrix)
  ray.far=(box.max.x-box.min.x+.2)*bays.find(b=>b.model[0]==='mountain-bicycle').model[1]
  assert.equal(fleet.pick(ray),null,'Empty air inside the bicycle outline is not a selectable surface')
  console.log(`Maximum pavement penetration ${Math.round(deepest*1000)} mm`)
 }
 camera.position.set(0,4,0)
 camera.lookAt(0,4,-20)
 camera.updateMatrixWorld()
 const before=networkReads
 await frame()
 await frame()
 assert.equal(networkReads,before,'No yard assets requested from an unrelated block')
 assert.ok(group.children.filter(mesh=>mesh.isInstancedMesh&&bays.some(bay=>bay.model[0]===mesh.name)).length<=(mobile?10:24))
 if(!mobile)console.log(`${bays.length} exhibit models, ${triangles.toLocaleString('en')} indexed triangles`)
}

// A transient error must not make a yard vehicle disappear for the rest of the session.
const now=Date.now,fetch=globalThis.fetch,warn=console.warn
let time=1000,attempts=0
try{
 Date.now=()=>time
 console.warn=()=>{}
 globalThis.fetch=async url=>{
  if(url.pathname.endsWith('/fleet.json'))return {ok:true,json:async()=>catalog}
  if(url.pathname.endsWith('.bin'))return {ok:false}
  if(++attempts===1)return {ok:false}
  return {ok:true,arrayBuffer:async()=>geometryData(url)}
 }
 const group=new T.Group(),camera=new T.PerspectiveCamera(60,1,.1,100)
 const fleet=vehicles(group,false,mesh=>mesh.geometry.setAttribute('carOpacity',new T.InstancedBufferAttribute(new Float32Array(32),1)))
 await fleet.ready
 const model=fleet.inspectionModels().find(([name])=>name==='mountain-bicycle')
 const display={model,showcase:true,inspection:true,parked:true}
 const ray=new T.Raycaster(new T.Vector3(0,model[2]/2,0),new T.Vector3(0,0,-1))
 camera.updateMatrixWorld()
 const frame=async()=>{
  fleet.begin(camera)
  fleet.draw(display,camera.position,0,0,-4,0,0,1)
  fleet.finish()
  await new Promise(resolve=>setImmediate(resolve))
 }
 await frame()
 assert.equal(fleet.pick(ray),null,'An unavailable mesh cannot be selected as a visible vehicle')
 await frame()
 assert.equal(attempts,1)
 time+=2000
 await frame()
 await frame()
 assert.equal(attempts,2)
 assert.equal(group.getObjectByName(model[0])?.visible,true)
}finally{
 Date.now=now
 globalThis.fetch=fetch
 console.warn=warn
}

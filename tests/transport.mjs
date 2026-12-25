import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {roadPose,vehicles} from '../docs/vehicles.js'
import {services} from '../docs/serviceVehicles.js'
import {createParking,replacedBay} from '../docs/parking.js'

const docs=new URL('../docs/',import.meta.url)
const bytes=url=>Uint8Array.from(readFileSync(url)).buffer
const segments=[
 {x:0,z:0,dx:1,dz:0,start:0,end:20},
 {x:20,z:0,dx:0,dz:1,start:20,end:40}
]
for(const reverse of [true,false]){
 let prev
 for(let i=0;i<=400;i++){
  const pos=roadPose(segments,reverse?40-i/10:i/10,1.6,reverse,{})
  if(prev){
   assert.ok(Math.hypot(pos.x-prev.x,pos.z-prev.z)<.2)
   assert.ok(pos.dx*(pos.x-prev.x)+pos.dz*(pos.z-prev.z)>0)
  }
  prev=pos
 }
 assert.equal(roadPose(segments,5,1.6,reverse,{}).z,reverse?-1.6:1.6)
}
globalThis.fetch=async url=>({ok:true,json:async()=>JSON.parse(readFileSync(url)),arrayBuffer:async()=>bytes(url)})
const camera=new T.PerspectiveCamera(60,1.5,.1,1000)
camera.updateMatrixWorld()
for(const mobile of [false,true]){
 const group=new T.Group()
 const fleet=vehicles(group,mobile,m=>m.geometry.setAttribute('carOpacity',new T.InstancedBufferAttribute(new Float32Array(32),1)))
 await fleet.ready
 for(const [type,model] of Object.entries(services)){
  for(let i=0;i<2;i++){
   fleet.begin(camera)
   const result=fleet.draw({[type]:true},camera.position,0,0,-20,Math.PI/2,.1,.92)
   if(i)assert.equal(result[0],model[0])
   fleet.finish()
   await new Promise(done=>setImmediate(done))
  }
  const m=group.getObjectByName(model[0])
  const transform=new T.Matrix4()
  m.getMatrixAt(0,transform)
  const dir=new T.Vector3(0,0,1).transformDirection(transform)
  assert.ok(dir.x>.99&&dir.y>0)
  assert.ok(m.visible&&m.count===1)
  const g=m.geometry
  g.computeBoundingBox()
  assert.ok(g.index.array.every(j=>j<g.attributes.position.count))
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  const {min,max}=g.boundingBox
  assert.ok(Math.abs((max.z-min.z)*model[1]-model[1])<.13)
  assert.ok(Math.abs(max.y*model[1]-model[2])<.085)
 }
}
const rows=JSON.parse(readFileSync(new URL('parking.json',docs)))
const level={ground:()=>0,blocked:()=>false}
for(const mobile of [true,false]){
 // This old bay is now occupied by chain bollards on Herzen.
 camera.position.set(463.73,23,-88.44)
 camera.lookAt(463.73,0,-103.44)
 camera.updateMatrixWorld()
 const promenade=createParking(new T.Group(),mobile,[],[])
 await promenade.ready
 promenade.update(camera,level,()=>false,b=>{
  assert.ok(b.x!==463.73||b.z!==-103.44)
  return false
 })
 for(const kind of [0,1,2]){
  const target=rows.find((b,i)=>!replacedBay(i)&&b[3]===kind&&b[0]<400&&Math.hypot(b[0],b[1])<1050)
  assert.ok(target)
  const [x,z]=target
  camera.position.set(x,23,z+15)
  camera.lookAt(x,0,z)
  camera.updateMatrixWorld()
  const group=new T.Group(),lot=createParking(group,mobile,[],[])
  await lot.ready
  let count=0
  for(let j=0;j<3;j++){
   const now=[]
   lot.update(camera,level,()=>false,b=>{now.push(b);return false})
   if(j===0)count=now.length
   assert.equal(now.length,count)
   assert.ok(now.some(b=>b.kind===kind&&b.x===x&&b.z===z))
   for(const m of group.children){
    assert.ok(m.count<=m.instanceMatrix.count)
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
   }
  }
  const blocked=new T.Group(),noLot=createParking(blocked,mobile,[],[])
  await noLot.ready
  noLot.update(camera,level,()=>true,()=>assert.fail('bridge parking'))
  assert.ok(blocked.children.every(m=>!m.visible))
 }
}
console.log('Continuous right-hand turns, uphill service vehicles, curb, yard, resort and bridge exclusion passed')

// All lamp centres must be on a real triangle of the correct end of the car.
const {carGeometry,lampPositions,carLabel}=await import('../docs/vehicles.js')
const list=JSON.parse(readFileSync(new URL('cars/fleet.json',docs)))
const mat=new T.MeshBasicMaterial({side:T.DoubleSide})
const roadModels=Object.values(list).flat()
for(const model of roadModels){
 const [name,length]=model
 const g=carGeometry(bytes(new URL('cars/'+name+'.glb',docs)))
 const lights=lampPositions(g,model),mesh=new T.Mesh(g,mat)
 assert.equal(lights.length,4,name)
 assert.ok(!carLabel(name).includes('_'))
 for(const lamp of lights){
  const sign=lamp.front?1:-1
  const ray=new T.Raycaster(new T.Vector3(lamp.x/length,lamp.y/length,sign),new T.Vector3(0,0,-sign))
  const hit=ray.intersectObject(mesh)[0]
  assert.ok(hit&&Math.abs(lamp.z-hit.point.z*length-sign*.007)<.001,name)
 }
}
const parent=new T.Group()
const fleet=vehicles(parent,false,()=>{})
await fleet.ready
camera.position.set(0,1,0);camera.lookAt(0,1,-10);camera.updateMatrixWorld()
const ray=new T.Raycaster()
ray.setFromCamera({x:0,y:0},camera)
fleet.begin(camera)
fleet.draw({bus:true},camera.position,0,0,-13,Math.PI/2,0,1)
assert.match(fleet.pick(ray).name,/ГАЗель/)
const parkedModel=list.local.find(([id])=>id==='VAZ-2104')
fleet.draw({parked:true,model:parkedModel},camera.position,0,0,-6,0,0,1)
assert.ok(fleet.pick(ray).parked)
assert.equal(fleet.pick(ray).id,'VAZ-2104')
parent.visible=false
assert.equal(fleet.pick(ray),null)
console.log(roadModels.length*4,'attached lamp centres plus picking, nearest parking and hidden layer passed')

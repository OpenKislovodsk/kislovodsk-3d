import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {carGeometry,vehicles} from '../docs/vehicles.js'
import {bindVehicleWheels} from '../docs/vehicle-wheels.js'
import {trafficPlan} from '../docs/junctions.js'
import {demand,trafficRoutes} from '../docs/traffic.js'
import {chineseCars} from '../docs/yard-assets.js'
import {sedan,serviceBody,services} from '../docs/serviceVehicles.js'

const root=new URL('../docs/cars/',import.meta.url)
const catalog=JSON.parse(readFileSync(new URL('fleet.json',root)))
const load=url=>Uint8Array.from(readFileSync(url)).buffer
const geometry=file=>carGeometry(load(new URL(file+'.glb',root)))
const fleet=[...Object.values(catalog).flat(),...chineseCars,...Object.values(services)]
for(const model of fleet){
 const [id,length,height]=model
 const mesh=id==='minibus'?serviceBody(model,geometry('GAZelle-Next')):id==='delivery'?serviceBody(model,geometry('delivery')):
  geometry(id==='taxi'?sedan:chineseCars.includes(model)?'yard/'+id:id)
 const pivots=bindVehicleWheels(mesh,model)
 assert.equal(pivots.filter(Boolean).length,4,id)
 const {position,wheelPivot}=mesh.attributes
 assert.equal(wheelPivot.count,position.count,id)
 assert.ok(pivots[0][1]<0&&pivots[1][1]>0&&pivots[2][1]<0&&pivots[3][1]>0,id)
 for(const axle of [0,1])assert.ok(Math.abs(pivots[axle][1]-pivots[axle+2][1])*length<.15,id)
 for(const [y,,inverseRadius] of pivots){
  const radius=1/inverseRadius
  assert.ok(radius>.19&&radius<.46,id)
  assert.ok(Math.abs(y*length-radius)<.08,id)
 }
 const tagged=pivots.map(()=>0)
 for(let i=0;i<position.count;i++){
  const inv=wheelPivot.getZ(i)
  if(!inv)continue
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  const k=(x<0?0:2)+(wheelPivot.getY(i)<0?0:1)
  assert.ok(Math.hypot(y-wheelPivot.getX(i),z-wheelPivot.getY(i))*length<1/inv+.14,id)
  assert.ok(y*length<Math.min(.98,height*.85),id)
  tagged[k]++
 }
 assert.ok(tagged.every(n=>n>60),id)
 assert.ok(tagged.reduce((a,b)=>a+b)<position.count*.85,id)
}

globalThis.fetch=async url=>({ok:true,json:async()=>catalog,arrayBuffer:async()=>load(url)})
const scene=new T.Group(),camera=new T.PerspectiveCamera(60,1,.1,400)
camera.updateMatrixWorld()
const vehiclesAt=vehicles(scene,false,m=>{
 m.geometry.setAttribute('carOpacity',new T.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count),1))
 m.material.onBeforeCompile=source=>{source.vertexShader='// opacity\n'+source.vertexShader}
})
await vehiclesAt.ready
const moving={rankModel:0,wheelTravel:1.25},parked={rankModel:0,parked:true,wheelTravel:20}
function draw(){
 vehiclesAt.begin(camera)
 vehiclesAt.draw(moving,camera.position,-1,0,-15,0,0,1)
 vehiclesAt.draw(parked,camera.position,1,0,-15,0,0,1)
 vehiclesAt.finish()
}
draw()
await new Promise(resolve=>setImmediate(resolve))
draw()
const mesh=scene.getObjectByName(catalog.local[0][0])
const distances=mesh.geometry.attributes.wheelTravel
assert.equal(mesh.count,2)
assert.deepEqual(Array.from(distances.array.slice(0,2)),[1.25,0])
draw()
assert.deepEqual(Array.from(distances.array.slice(0,2)),[1.25,0],'Stopping freezes the roll')
moving.wheelTravel=2.25
draw()
assert.deepEqual(Array.from(distances.array.slice(0,2)),[2.25,0],'Only the moving car advances')
const shader={uniforms:{},...T.ShaderLib.lambert}
mesh.material.onBeforeCompile(shader)
assert.match(shader.vertexShader,/attribute vec3 wheelPivot;/)
assert.match(shader.vertexShader,/objectNormal.yz = wheelTurn \* objectNormal.yz;/)
assert.match(shader.vertexShader,/transformed.yz = wheelPivot.xy \+ wheelTurn/)
assert.doesNotMatch(shader.vertexShader,/cabinVisible/)
assert.match(shader.fragmentShader,/diffuseColor.a=1.0;/)
assert.doesNotMatch(shader.fragmentShader,/diffuseColor.a\*=.50/)
assert.match(shader.vertexShader,/\/\/ opacity/)
assert.match(mesh.material.customProgramCacheKey(),/wheel-v1/)

const bend=[-120,0,0,0,55,-60,55,-120,175,-120]
const routes=trafficRoutes({r:[[6,'Улица',bend]]},{lines:[[0,bend]]},new Map())
const car=demand(routes,18,5).find(car=>!car.reverse)
Object.assign(car,{offset:94,to:1,wheelTravel:99999.9})
const queue=new Map([[car.key,car]])
const plan=trafficPlan(routes)
plan.arrange(queue,0)
const initial=car.wheelTravel
let distance=0,turned=false
for(let i=0;i<76;i++){
 const {x,z,dx,dz}=car.pose
 const previous=car.wheelTravel
 plan.advance(queue,i*.1)
 const travelled=Math.hypot(car.pose.x-x,car.pose.z-z)
 assert.ok(car.active)
 assert.ok(Math.abs(car.wheelTravel-previous-travelled)<1e-8)
 distance+=travelled
 turned||=Math.hypot(car.pose.dx-dx,car.pose.dz-dz)>.01
}
assert.ok(turned&&distance>30)
assert.ok(Math.abs(car.wheelTravel-initial-distance)<1e-8)
console.log(fleet.length,'traffic models with 4 attached rolling wheels, independent per-instance motion and parked wheels at rest')

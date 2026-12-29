import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {cars,drivingModel} from '../docs/garage.js'
import {Box3,Vector3,Raycaster} from '../docs/three.module.min.js'

test('Garage models have working wheels, correct dimensions and usable speed limits',()=>{
 assert.equal(new Set(cars.map(c=>c.key)).size,10)
 assert.ok(cars.some(c=>c.key==='Ikarus-280'))
 assert.ok(cars.some(c=>c.key==='GAZ-66'))
 for(const car of cars){
  const source=readFileSync(new URL('../docs/cars/'+(car.detail?.file??car.file+'.glb'),import.meta.url))
  const b=car.detail?gunzipSync(source):source
  const model=drivingModel(car,b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))
  model.body.updateMatrixWorld(true)
  const {x,y,z}=model.body.getObjectByName('Водитель').position
  const side=new Raycaster(new Vector3(x-3,y,z+.05),new Vector3(1,0,0))
  const hit=side.intersectObject(model.body).find(h=>!h.object.material.transparent)
  assert.equal(hit?.object.name,'Голова',car.key)
  const size=new Box3().setFromObject(model.body).getSize(new Vector3())
  assert.ok(Math.abs(size.z-car.length)<.25,car.label)
  assert.ok(car.eye>0&&car.eye<car.height)
  assert.equal(car.limit%20,0)
  model.animate(.1,.8,0,0,1.2)
  const attrs=model.body.children[0].geometry.attributes
  assert.equal(attrs.wheelTravel?.getX(0),Math.fround(1.2),car.key)
  assert.ok(attrs.steering.getX(0)>0,car.key)
  if(car.detail){
   assert.ok(attrs.normal.normalized,car.key)
   assert.equal(attrs.lampPart.count,attrs.position.count)
   assert.ok(attrs.uv||attrs.lampPart.array.includes(1)&&attrs.lampPart.array.includes(2),car.key)
  }
  if(car.key!=='Ikarus-280'){
   const {position,wheelPivot}=attrs,axles=new Set()
   for(let i=0;i<position.count;i++)if(wheelPivot.getZ(i)){
    axles.add(Math.sign(position.getX(i))+':'+Math.sign(position.getZ(i)))
   }
   assert.equal(axles.size,4,car.key)
   const indices=model.body.children[0].geometry.index.array
   for(let i=0;i<indices.length;i+=3){
    const pivot=wheelPivot.getZ(indices[i])
    assert.equal(wheelPivot.getZ(indices[i+1]),pivot,car.key)
    assert.equal(wheelPivot.getZ(indices[i+2]),pivot,car.key)
   }
  }
  if(car.key==='Ikarus-280')assert.ok(attrs.rearAngle.getX(0)<0)
 }
})

import {trafficRoutes} from '../docs/traffic.js'
import {roadStart,walk} from '../docs/walk.js'
import {twoWheelers,vehicleFootprint,vehicleContact} from '../docs/walkTraffic.js'
test('Each car has a separate local horn and the bike has a bell',()=>{
 const files=[...cars.map(c=>c.horn),'bell']
 assert.equal(new Set(files).size,10)
 for(const name of files)assert.ok(readFileSync(new URL('../docs/audio/'+name+'.mp3',import.meta.url)).length>2500)
})
test('Start on the closest clear lane, accounting for heading, length and camera room',()=>{
 const route=z=>({segments:[{x:0,z,dx:1,dz:0,start:0,end:90}]})
 const routes=[{...route(0),footOnly:true},route(6),route(25)]
 const blocked=Object.assign(()=>false,{camera:()=>false})
 const start=(yaw,car=cars[0])=>roadStart({X:40,Z:0,yaw},routes,car,blocked,()=>0)
 for(const car of cars){
  const pos=start(-Math.PI/2,car)
  assert.equal(pos.Z,7.5)
  assert.equal(pos.X,40)
  assert.equal(pos.yaw,-Math.PI/2)
 }
 assert.equal(start(Math.PI/2).Z,4.5)
 const oneWay={...route(0),one:true,road:{w:6.5,lanes:2}}
 assert.equal(roadStart({X:40,Z:0,yaw:0},[oneWay],cars.at(-1),blocked,()=>0).Z,1.625)
 for(const rider of Object.values(twoWheelers)){
  const occupied=vehicleFootprint(40,7.5,-Math.PI/2,cars[0])
  const start=roadStart({X:40,Z:7.5,yaw:-Math.PI/2},routes,rider,blocked,()=>0,
   (x,z,length,yaw)=>vehicleContact(occupied,vehicleFootprint(x,z,yaw,rider),()=>0))
  assert.ok(start&&!vehicleContact(occupied,vehicleFootprint(start.X,start.Z,start.yaw,rider),()=>0))
 }
 blocked.camera=(x,z)=>z<10
 assert.ok(start(0).Z>20)
 blocked.camera=()=>true
 assert.equal(start(0),null)
})

test('Start and drive through the short bends on Mira Avenue in both directions',()=>{
 const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
 const city=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
 const routes=trafficRoutes(map,city,new Map())
 const blocked=Object.assign(()=>false,{camera:()=>false,turnBlocked:()=>false})
 for(const car of cars){
  for(const sign of [1,-1]){
   let view={X:-402,Z:304,yaw:-3.603+(sign<0?Math.PI:0)}
   const start=roadStart(view,routes,car,blocked,()=>0)
   assert.ok(Math.hypot(start.X-view.X,start.Z-view.Z)<8,car.label)
   const driver=walk({
    camera:{read:()=>view,write:v=>{view=v}},ride:()=>car,blocked,startCar:()=>start,pilot:{kph:18}
   })
   assert.ok(driver.enter())
   const move=turn=>driver.move({dt:.1,forward:.1,right:0,tilt:0,turn,roadSpeed:5})
   for(let i=0;i<80;i++)move(0)
   assert.ok(sign*(view.Z-start.Z)>30,car.label)
   if(sign>0)assert.ok(Math.abs(view.X+421)<3,car.label)
   const heading=view.yaw
   move(.1)
   assert.ok(view.yaw>heading)
  }
 }
})

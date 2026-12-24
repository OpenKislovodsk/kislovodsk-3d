import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cars,drivingModel} from '../docs/garage.js'
import {Box3,Vector3} from '../docs/three.module.min.js'

test('Garage models have working wheels, correct dimensions and usable speed limits',()=>{
 assert.equal(new Set(cars.map(c=>c.key)).size,9)
 assert.ok(cars.some(c=>c.key==='Ikarus-280'))
 for(const car of cars){
  const file=car.key==='Ikarus-280'?'yard/Ikarus-280':car.key==='minibus'?'GAZelle-Next':car.key
  const b=car.key==='niva'?null:readFileSync(new URL('../docs/cars/'+file+'.glb',import.meta.url))
  const model=drivingModel(car,b?.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))
  const size=new Box3().setFromObject(model.body).getSize(new Vector3())
  assert.ok(Math.abs(size.z-car.length)<.25,car.label)
  assert.ok(car.eye>0&&car.eye<car.height)
  assert.equal(car.limit%20,0)
  model.animate(.1,.8,0,0,1.2)
  if(b){
   const attrs=model.body.children[0].geometry.attributes
   assert.equal(attrs.wheelTravel?.getX(0),Math.fround(1.2),car.key)
   if(car.key==='Ikarus-280')assert.ok(attrs.rearAngle.getX(0)<0)
  }
 }
})

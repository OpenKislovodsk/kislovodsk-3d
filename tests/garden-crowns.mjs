import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {gardenCrown,gardenMaterial,parkShrub} from '../docs/garden-crowns.js'

test('Twigs keep the clump centred and do not exceed the previous triangle budget',()=>{
 for(const [detail,budget] of [[1,80],[2,180]]){
  const {position,normal,color,uv}=gardenCrown(detail).attributes
  assert.ok(position.count/3<=budget)
  for(const attr of [normal,color,uv]){
   assert.equal(attr.count,position.count)
   assert.ok(attr.array.every(Number.isFinite))
  }
  const point=new T.Vector3()
  let internal=0,external=0
  for(let i=0;i<position.count;i++){
   point.fromBufferAttribute(position,i)
   assert.ok(point.length()<.68)
   if(uv.getX(i)<.005){
    // Only tapered branches can use the solid texel, never a closed shell.
    assert.ok(point.length()<.4)
    continue
   }
   if(point.length()<.38)internal++
   if(point.length()>.5)external++
  }
  assert.ok(internal>0&&external>0)
 }
})

test('The interior consists of narrow supports with open space between them',()=>{
 for(const detail of [1,2]){
  const {position,uv}=gardenCrown(detail).attributes
  const triangle=new T.Triangle()
  let wood=0
  for(let i=0;i<position.count;i+=3){
   if(uv.getX(i)>=.005)continue
   triangle.a.fromBufferAttribute(position,i)
   triangle.b.fromBufferAttribute(position,i+1)
   triangle.c.fromBufferAttribute(position,i+2)
   wood+=triangle.getArea()
  }
  assert.ok(wood>0&&wood<.5)
 }
})

test('The shared atlas has an opaque support texel, vein shading and transparent gaps',()=>{
 const material=gardenMaterial(),{data}=material.map.image
 assert.equal(gardenMaterial().map,material.map)
 assert.ok(material.alphaTest>0)
 assert.deepEqual(Array.from(data.slice(0,4)),[255,255,255,255])
 const alpha=data.filter((v,i)=>i%4===3&&v)
 assert.ok(alpha.length>data.length*.05&&alpha.length<data.length*.15)
 assert.ok(data.some((v,i)=>i%4===0&&v>100&&v<200))
})

test('Park shrubs retain rooted forks in winter and add individual leaves at close range',()=>{
 const material=gardenMaterial(true)
 const {data,width,height}=material.map.image
 assert.equal(gardenMaterial(true).map,material.map)
 assert.notEqual(material.customProgramCacheKey(),gardenMaterial().customProgramCacheKey())
 let previous=0
 for(const [detail,budget] of [[1,80],[3,220],[4,390]]){
  const geometry=parkShrub(detail)
  const {position,uv,normal}=geometry.attributes
  const {woodCount}=geometry.userData
  assert.ok(position.count/3<=budget&&position.count>previous)
  previous=position.count
  assert.ok(woodCount>0&&woodCount<position.count&&woodCount%3===0)
  let roots=0,leaves=0
  for(let i=0;i<position.count;i++){
   const u=uv.getX(i),v=uv.getY(i)
   assert.ok(u>0&&u<1&&v>0&&v<1)
   assert.ok(Math.abs(new T.Vector3().fromBufferAttribute(normal,i).length()-1)<.001)
   assert.equal(i<woodCount,u<.005)
   if(i<woodCount){
    if(position.getY(i)<-.4)roots++
    assert.equal(data[(Math.floor(v*height)*width+Math.floor(u*width))*4+3],255)
   }else if(v>2/3)leaves++
  }
  assert.ok(roots>0)
  assert.equal(leaves>0,detail>=3)
  geometry.computeBoundingBox()
  assert.ok(geometry.boundingBox.min.y<-.4&&geometry.boundingBox.max.y>.55)
  geometry.setDrawRange(0,woodCount)
  assert.ok(geometry.drawRange.count<position.count)
 }
 for(const x of [64,192]){
  const center=(320*width+x)*4
  assert.equal(data[center+3],255)
  assert.equal(data[(257*width+x)*4+3],0)
  assert.ok(data[center+1]>data[center+2])
 }
})

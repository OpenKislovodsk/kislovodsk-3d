import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {roadMesh} from '../docs/jilyTerrain.js'
import {water,updateWater,flowing,fallMist,fallMaterial,lakeMaterial} from '../docs/water-surface.js'

test('the shared wave map tiles without a seam',()=>{
 const {image}=water.waveMap.value,{data,width:n}=image
 assert.equal(water.waveMap,water.waveMap)
 let inner=0,seam=0
 for(let j=0;j<n;j++){
  for(let i=1;i<n;i++)inner=Math.max(inner,Math.abs(data[(j*n+i)*4+2]-data[(j*n+i-1)*4+2]))
  seam=Math.max(seam,Math.abs(data[j*n*4+2]-data[(j*n+n-1)*4+2]))
 }
 assert.ok(seam<=inner+1,seam+' '+inner)
})
test('every river shares one material and carries width and distance',()=>{
 const line=Array.from({length:30},(_,i)=>[i*10,3*Math.sin(i),900-i*.2])
 const make=w=>{const o=[[-w-1,-.3],[-w,0],[0,.1],[w,0],[w+1,-.3]];return flowing(roadMesh(line,o,Array(5).fill('#fff')),o)}
 const a=make(4),b=make(.4),f=a.geometry.attributes.flow
 assert.equal(a.material,b.material)
 for(let i=0;i<f.count;i++){
  const half=Math.floor(f.getX(i)/32+.5),across=f.getX(i)-half*32
  assert.equal(half,16);assert.equal(Math.abs(across),[1.25,1,0,1,1.25][i%5])
  if(i>4)assert.ok(f.getY(i)>f.getY(i-5))
 }
 assert.ok(b.geometry.attributes.flow.getX(0)>16)
})
test('falls and spray move without uploads and follow the light',()=>{
 const mist=fallMist([[1,2,3,4,5],[6,7,8,2,3]],40,2),before=mist.geometry.attributes.position.version
 const sun={position:new T.Vector3(0,5,0),target:{position:new T.Vector3()},color:new T.Color('#fff'),intensity:2}
 updateWater(7201,sun,new T.Color('#123456'))
 assert.equal(water.waterClock.value,1)
 assert.equal(mist.geometry.attributes.position.version,before)
 assert.equal(mist.geometry.attributes.position.count,80)
 assert.equal(mist.material.uniforms.waterClock,fallMaterial(2,9).uniforms.waterClock)
 assert.equal(lakeMaterial(),lakeMaterial())
})

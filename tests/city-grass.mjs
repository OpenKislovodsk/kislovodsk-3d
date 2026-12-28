import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Vector3,Vector2,ShaderLib} from '../docs/three.module.min.js'
import {cityGrass} from '../docs/city-grass.js'
import {groundWalls} from '../docs/ground-walls.js'

function setup(mobile,d,blocked=()=>false){
 const root=new Group(),near={visible:true,position:new Vector3(16,0,24),material:{map:{}}}
 const levels=(mobile?[3200,384,112]:[384,112]).map(span=>({span,center:{value:new Vector2()},map:{value:{}}}))
 const height=(x,z)=>.12*x-.07*z
 const update=cityGrass(root,height,mobile,near,d,blocked,levels)
 const cam={position:new Vector3(0,2,0)}
 const mesh=root.children[0]
 return {mesh,near,levels,height,update,cam}
}
const empty={r:[],p:[],w:[]}

test('The lawns use the same moving road maps on desktop and on mobile',()=>{
 for(const mobile of [true,false]){
  const {mesh,near,levels,update,cam}=setup(mobile,empty)
  update(cam,'summer',true,2)
  const shader={...ShaderLib.lambert,uniforms:{}}
  mesh.material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.lawnMap.value,near.material.map)
  near.material.map={}
  assert.equal(shader.uniforms.lawnMap.value,near.material.map)
  assert.equal(shader.uniforms.lawnOrigin.value,near.position)
  assert.equal(shader.uniforms.meadowTime.value,2)
  assert.match(shader.vertexShader,mobile?/vec2\(\.5,\.4375\)\+foot/:/foot-lawnOrigin.xz/)
  assert.match(shader.vertexShader,/lawn.g-max\(lawn.r,lawn.b\)/)
  assert.match(shader.vertexShader,/fade=\(1.-edge\)\*mix\(1\.,nearFactor,innerGrass\)\*growing/)
  assert.match(shader.vertexShader,/distance\(root.xz,lawnFocus\)/)
  assert.match(shader.vertexShader,/vColor.rgb=mix\(vColor.rgb,lawn,edge/)
  assert.match(shader.vertexShader,/vec2 foot=\(instanceMatrix\*vec4\(grassRoot/)
  assert.ok(mesh.geometry.attributes.innerGrass.array.some(Boolean))
  assert.ok(mesh.geometry.attributes.grassRoot.count===mesh.geometry.attributes.position.count)
  levels.forEach((level,i)=>{
   assert.equal(shader.uniforms['lawnMap'+i],level.map)
   assert.equal(shader.uniforms['lawnOrigin'+i],level.center)
  })
 }
})

test('Grass follows the ground and clears roads, footpaths, rivers and walls',()=>{
 const d={r:[[6,'road',[-40,2,40,2]]],p:[[3,'path',[12,-40,12,40]]],w:[['river',[-40,-14,40,-14]]]}
 const walls=groundWalls([],[[0,6,10,6,10,18,0,18,0,6]])
 for(const mobile of [true,false]){
  const {mesh,update,cam,height,near}=setup(mobile,d,walls.footprint)
  update(cam,'summer',true)
  assert.ok(mesh.visible&&mesh.count>100&&mesh.count<=mesh.instanceMatrix.count)
  assert.ok(mesh.count*mesh.geometry.index.count/3<=(mobile?110000:310000))
  const plants=()=>{
   const roots=new Map()
   for(let i=0;i<mesh.count;i++){
    const mat=mesh.instanceMatrix.array.subarray(16*i,16*i+16)
    const [x,y,z]=mat.subarray(12,15)
    assert.ok(Math.abs(y-height(x,z))<.001)
    assert.ok(Math.abs(mat[1]-(.12*mat[0]-.07*mat[2]))<.001)
    assert.ok(Math.abs(z-2)>4&&Math.abs(x-12)>2.5&&Math.abs(z+14)>6)
    assert.ok(!walls.footprint(x,z))
    roots.set(mat.join(','),mesh.instanceColor.array.slice(i*3,i*3+3))
   }
   return roots
  }
  const first=plants()
  cam.position.x+=1.5
  update(cam,'summer',true)
  const next=plants()
  let shared=0
  for(const [key,colour] of first)if(next.has(key)){
   assert.deepEqual(next.get(key),colour)
   shared++
  }
  assert.ok(shared>first.size*.8)
  update(cam,'winter',true)
  assert.ok(!mesh.visible)
  update(cam,'fall',true)
  assert.ok(mesh.visible)
  assert.notDeepEqual(plants().get(next.keys().next().value),next.values().next().value)
  update(cam,'summer',false)
  assert.ok(!mesh.visible)
  cam.position.y=100
  update(cam,'summer',true)
  assert.ok(!mesh.visible)
  cam.position.y=2
  near.visible=false
  update(cam,'summer',true)
  assert.ok(!mesh.visible)
 }
})

test('The city survey has lawn patches at the starting view and inside the park',()=>{
 const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
 const city=read('city'),d=read('map')
 const walls=groundWalls(city.b)
 const {mesh,cam,update,height}=setup(false,d,walls.footprint)
 for(const [x,z] of [[1024,-50],[245,671]]){
  cam.position.set(x,height(x,z)+2,z)
  update(cam,'summer',true)
  assert.ok(mesh.visible&&mesh.count>150)
 }
})

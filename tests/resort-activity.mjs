import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Vector3,ShaderLib} from '../docs/three.module.min.js'
import {slopeLife} from '../docs/slope-life.js'
import {bladeGeometry,bladeMaterial} from '../docs/grass-blades.js'
import {roadAt} from '../docs/jily.js?v=37'
import {resortPlantBlocked} from '../docs/resort-life.js'
import {resortPlaces} from '../docs/dombay-places.js'
import {studio} from '../docs/studio.js'
import {resortTerrain} from '../docs/resort-terrain.js'
import {elbrusTerrain} from '../docs/elbrus.js'
import {runs} from '../docs/elbrus-life.js'
import {arkhyzActivity} from '../docs/arkhyz-activity.js'
import {dombayActivity} from '../docs/dombay-activity.js'
import {elbrusActivity} from '../docs/elbrus-activity.js'
import {resortActivity} from '../docs/resort-activity.js'

const bytes=name=>Uint8Array.from(readFileSync(new URL('../docs/'+name,import.meta.url))).buffer
const resorts=resortTerrain(bytes('resort-relief.bin'))
const ground=(x,z)=>resorts.surface(x,z,true)
const elbrus=elbrusTerrain(bytes('elbrus-height.bin')).surface

for(const [name,height,sites] of [
 ['Arkhyz',ground,arkhyzActivity(ground)],
 ['Dombay',ground,dombayActivity(ground)],
 ['Elbrus',elbrus,elbrusActivity(elbrus,runs)]
]){
 test(name+' activities follow the terrain, season and visibility settings',()=>{
  const root=new Group()
  const update=resortActivity(root,height,sites)
  const visible=()=>root.children[0].children.filter(o=>o.visible&&o.userData.activity)
  for(const site of sites){
   const [x,z]=site.points[Math.floor(site.points.length/2)]
   const eye=new Vector3(x,height(x,z)+15,z)
   if(site.kind==='ski'||site.kind==='board'){
    assert.ok(height(...site.points[0])>height(...site.points.at(-1)),site.name)
   }
   for(const season of ['winter','spring','summer','fall']){
    update(10,eye,true,1,season)
    const actors=visible().filter(o=>o.userData.activity===site.name)
    assert.equal(actors.length>0,site.seasons.includes(season),site.name+' '+season)
    for(const actor of actors){
     const p=actor.position
     const above=p.y-height(p.x,p.z)
     assert.ok(above>0&&above<.6,site.name)
    }
    if(actors.length&&site.kind!=='photo'){
     const before=actors[0].position.clone()
     update(10.1,eye,true,1,season)
     assert.ok(before.distanceTo(actors[0].position)>0,site.name)
    }
   }
   for(const [enabled,day] of [[false,1],[true,0]]){
    assert.equal(update(11,eye,enabled,day,site.seasons[0]),false)
    assert.equal(visible().length,0)
   }
  }
  assert.equal(update(12,new Vector3(),true,1,'winter'),false)
  assert.equal(visible().length,0)
 })
}

test('The shared planting clearance excludes rotated houses and river banks in Dombay',()=>{
 assert.equal(resortPlantBlocked(-87797.2,67764.8),true)
 assert.equal(resortPlantBlocked(-87635.5,67604.3),true)
 assert.equal(resortPlantBlocked(-87502,68002),true)
 assert.equal(resortPlantBlocked(-87961,67480),true)
 assert.equal(resortPlantBlocked(-87961,67440),false)
})

test('Slope trees keep one rooted instance per site and snow clears in spring',()=>{
 const root=new Group(),update=slopeLife(root,ground,false)
 const cam={position:new Vector3(-87961,757,67480)}
 update(cam,'summer',true)
 const trees=root.children[0],{position,normal,color}=trees.geometry.attributes
 assert.ok(trees.count>0&&trees.count<=19**2)
 assert.ok(trees.geometry.index.count>100*3)
 const summer=color.array.slice()
 const matrices=trees.instanceMatrix.array.slice(0,16*trees.count)
 for(let i=0;i<matrices.length;i+=16){
  const [x,y,z]=matrices.slice(i+12,i+15)
  assert.ok(Math.abs(ground(x,z)-y)<.05)
  assert.equal(resortPlantBlocked(x,z),false)
 }
 update(cam,'winter',true)
 assert.deepEqual(trees.instanceMatrix.array.slice(0,matrices.length),matrices)
 let dusted=0
 for(let i=0;i<color.count;i++){
  if(normal.getY(i)>.3&&position.getY(i)>=.28){
   assert.ok(color.getX(i)>summer[3*i])
   dusted++
  }else assert.equal(color.getX(i),summer[3*i])
 }
 assert.ok(dusted>0)
 update(cam,'spring',true)
 assert.deepEqual(color.array,summer)
 update(cam,'spring',false)
 assert.ok(root.children.every(mesh=>!mesh.visible))
})

test('Mountain undergrowth follows the terrain, clears roads and returns after winter',()=>{
 const root=new Group(),update=slopeLife(root,ground,false)
 const cam={position:new Vector3(-87961,757,67480)}
 update(cam,'summer',true,5)
 const [,shrubs,flowers,grass]=root.children
 assert.ok(shrubs.geometry.attributes.uv&&shrubs.material.map)
 const petals=flowers.geometry.attributes.position
 assert.ok(petals.getY(1)<0&&petals.getY(3)>.8)
 assert.equal(flowers.geometry.index.count,42)
 assert.ok(flowers.geometry.attributes.color.getY(1)>flowers.geometry.attributes.color.getX(1))
 assert.ok(grass.count>100&&grass.count<=grass.instanceMatrix.count)
 const mask=grass.material.map.image
 for(let i=0;i<mask.width;i++)assert.equal(mask.data[i*4+3],0)
 assert.ok(mask.data.some((v,i)=>i%4===3&&v>225))
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <normal_fragment_begin>'}
 grass.material.onBeforeCompile(shader)
 assert.match(shader.fragmentShader,/normal\*faceDirection/)
 assert.equal(shader.uniforms.meadowTime.value,5)
 for(const mesh of [shrubs,flowers,grass]){
  assert.ok(mesh.visible)
  const data=mesh.instanceMatrix.array
  for(let i=0;i<mesh.count;i++){
   const [x,y,z]=data.subarray(16*i+12,16*i+15)
   assert.ok(Math.abs(y-ground(x,z))<.05)
   assert.equal(resortPlantBlocked(x,z),false)
   assert.equal(roadAt(x,z,7.9,true),undefined)
  }
 }
 const patches=grass.instanceMatrix.array.slice(0,grass.count*16)
 const summer=grass.instanceColor.array.slice(0,grass.count*3)
 update(cam,'winter',true)
 assert.ok(!grass.visible&&!flowers.visible&&shrubs.visible)
 update(cam,'fall',true)
 assert.ok(grass.visible&&!flowers.visible)
 assert.notDeepEqual(grass.instanceColor.array.slice(0,grass.count*3),summer)
 update(cam,'spring',true)
 assert.ok(grass.visible&&flowers.visible)
 update(cam,'summer',true,8)
 assert.deepEqual(grass.instanceMatrix.array.slice(0,grass.count*16),patches)
 assert.deepEqual(grass.instanceColor.array.slice(0,grass.count*3),summer)
 assert.equal(shader.uniforms.meadowTime.value,8)
 cam.position.y+=200
 update(cam,'summer',true)
 assert.ok(!grass.visible&&shrubs.visible)
 cam.position.y-=200
 update(cam,'summer',true)
 assert.ok(grass.visible)
 update(cam,'summer',false)
 assert.ok(root.children.every(mesh=>!mesh.visible))
})

test('Meadow and shrub cutouts keep translucent margins and light both sides',()=>{
 const root=new Group()
 slopeLife(root,ground,false)
 const [,shrubs,,grass]=root.children
 for(const mesh of [shrubs,grass]){
  const {data,width,height}=mesh.material.map.image
  assert.equal(width,256)
  assert.equal(height,256)
  let edges=0,greens=0
  for(let i=0;i<data.length;i+=4){
   if(data[i+3]>0&&data[i+3]<255)edges++
   if(data[i+3]===255&&data[i+1]>data[i+2])greens++
  }
  assert.ok(edges>100&&greens>100)
  const shader={...ShaderLib.lambert,uniforms:{}}
  mesh.material.onBeforeCompile(shader)
  assert.match(shader.fragmentShader,/skyward/)
  assert.match(shader.fragmentShader,/reflectedLight.indirectDiffuse/)
 }
 const {position,uv}=grass.geometry.attributes
 assert.ok(uv.array.some(v=>v>.4&&v<.5))
 assert.ok(position.getY(0)<0)
 assert.ok(position.getY(2)>0&&position.getY(4)>position.getY(2))
 assert.equal(grass.geometry.index.count,36)
})

test('Each grass blade has a buried root, a folded centre and a separate tip',()=>{
 const shape=bladeGeometry(12)
 const {position,normal,color}=shape.attributes
 assert.equal(shape.index.count,12*10*3)
 assert.equal(color.count,position.count)
 for(let i=0;i<position.count;i+=10){
  assert.ok(position.getY(i)<0&&position.getY(i+9)>.2)
  const middle=new Vector3().fromBufferAttribute(position,i+4)
  const edge=new Vector3().fromBufferAttribute(position,i+3).lerp(new Vector3().fromBufferAttribute(position,i+5),.5)
  assert.ok(middle.distanceTo(edge)>.001)
  assert.ok(normal.getX(i+3)!==normal.getX(i+5))
  assert.ok(color.getY(i+9)>color.getY(i))
 }
 const shader={...ShaderLib.lambert,uniforms:{}}
 const material=bladeMaterial({value:0},46)
 material.onBeforeCompile(shader)
 assert.equal(material.vertexColors,true)
 assert.equal(shader.uniforms.bladeReach.value,46)
 assert.match(shader.vertexShader,/distance\(root,cameraPosition\)/)
 assert.match(shader.vertexShader,/transformed.y\*=fade/)
})

test('Near blades match the meadow on both sides of a camera cell and clear in winter',()=>{
 const x=-87802,z=67529
 for(const mobile of [true,false]){
  const root=new Group(),update=slopeLife(root,ground,mobile)
  const cam={position:new Vector3(x,ground(x,z)+2,z)}
  update(cam,'summer',true,7)
  const [,,,grass,blades]=root.children
  const shaders=[grass,blades].map(mesh=>{
   const shader={...ShaderLib.lambert,uniforms:{}}
   mesh.material.onBeforeCompile(shader)
   return shader
  })
  const range=shaders[0].uniforms.bladeReach
  assert.equal(range,shaders[1].uniforms.bladeReach)
  assert.equal(shaders[0].uniforms.meadowTime,shaders[1].uniforms.meadowTime)
  for(const shader of shaders)assert.match(shader.vertexShader,/smoothstep\(\.52\*bladeReach,bladeReach,range\)/)
  for(const offset of [0,3,6,9]){
   cam.position.x=x+offset
   update(cam,'summer',true,7)
   assert.ok(blades.visible&&blades.count>0&&blades.count<=(mobile?110:240))
   assert.ok(range.value>0&&range.value<=(mobile?11:17))
   const detailed=new Set()
   for(let i=0;i<blades.count;i++){
    const m=blades.instanceMatrix.array.subarray(16*i,16*i+16)
    detailed.add(m.join(','))
   }
   for(let i=0;i<grass.count;i++){
    const m=grass.instanceMatrix.array.subarray(16*i,16*i+16)
    if(cam.position.distanceTo(new Vector3().fromArray(m,12))<range.value)assert.ok(detailed.has(m.join(',')))
   }
  }
  update(cam,'winter',true)
  assert.ok(!blades.visible)
  update(cam,'summer',true)
  assert.ok(blades.visible)
  cam.position.y+=50
  update(cam,'summer',true)
  assert.ok(!blades.visible)
 }
})

test('Low grass stays rooted and keeps its colour when the camera crosses a cell',()=>{
 for(const mobile of [true,false]){
  const root=new Group(),update=slopeLife(root,ground,mobile)
  const x=-87802,z=67529,cam={position:new Vector3(x,ground(x,z)+2,z)}
  update(cam,'summer',true)
  const lawn=root.getObjectByName('Низкая трава')
  assert.ok(lawn.visible&&lawn.count>100)
  assert.ok(lawn.count*lawn.geometry.index.count/3<=(mobile?32760:147000))
  assert.ok(lawn.geometry.attributes.position.count/5>=(mobile?42:70))
  const colours=lawn.instanceColor.array
  let leafy=0
  for(let i=0;i<lawn.count;i++)if(colours[3*i+1]>1.5*colours[3*i])leafy++
  assert.ok(leafy>lawn.count*.75)
  const plants=()=>{
   const entries=new Map()
   for(let i=0;i<lawn.count;i++){
    const m=lawn.instanceMatrix.array.subarray(i*16,i*16+16)
    const [u,h,v]=m.subarray(12,15)
    assert.ok(Math.abs(h-ground(u,v))<.05)
    assert.ok(!roadAt(u,v,8,true)&&!resortPlantBlocked(u,v))
    entries.set(m.join(','),lawn.instanceColor.array.slice(3*i,3*i+3))
   }
   return entries
  }
  const first=plants()
  cam.position.x+=1
  update(cam,'summer',true)
  const second=plants()
  let shared=0
  for(const [key,color] of first)if(second.has(key)){
   assert.deepEqual(second.get(key),color)
   shared++
  }
  assert.ok(shared>first.size*.75)
  update(cam,'winter',true)
  assert.ok(!lawn.visible)
  update(cam,'fall',true)
  assert.ok(lawn.visible)
  cam.position.y+=20
  update(cam,'fall',true)
  assert.ok(!lawn.visible)
 }
})

test('Meadow clumps fill the foreground, follow the slope and stay within both budgets',()=>{
 const x=-87802,z=67529
 for(const mobile of [true,false]){
  const root=new Group(),update=slopeLife(root,ground,mobile)
  const cam={position:new Vector3(x,ground(x,z)+2,z)}
  update(cam,'summer',true)
  const [,shrubs,,grass]=root.children
  const {tuftReach}=grass.geometry.attributes
  assert.equal(grass.instanceMatrix.count,mobile?1150:3400)
  assert.ok(grass.count<=grass.instanceMatrix.count)
  assert.ok(shrubs.count<=shrubs.instanceMatrix.count)
  const matrix=grass.instanceMatrix.array
  const bands=new Set()
  let foreground=0,tilted=0
  for(let i=0;i<grass.count;i++){
   const j=i*16
   const [u,v,w]=matrix.subarray(j+12,j+15)
   const distance=Math.hypot(u-x,w-z)
   if(distance<12)foreground++
   if(Math.abs(matrix[j+1])+Math.abs(matrix[j+9])>.01)tilted++
   bands.add(tuftReach.getX(i))
   assert.ok(Math.abs(v-ground(u,w))<.05)
   assert.ok(!resortPlantBlocked(u,w)&&!roadAt(u,w,7.9,true))
  }
  assert.equal(bands.size,3)
  assert.ok(foreground>55&&tilted>0)
  const near=matrix.slice(0,grass.count*16)
  cam.position.x+=24
  update(cam,'summer',true)
  cam.position.x=x
  update(cam,'summer',true)
  assert.deepEqual(matrix.slice(0,grass.count*16),near)
 }
})

test('Lodge gables cover the roof pitch and face outwards on both ends',()=>{
 const root=new Group()
 const gables=[]
 const art=studio(root,{sign(){},part(name,geometry,matrix){
  if(name==='lodgeGables')gables.push({geometry,matrix:matrix.slice()})
 }})
 resortPlaces(art,ground,[])
 assert.ok(gables.length>0)
 const {geometry}=gables[0]
 const {position,normal}=geometry.attributes
 assert.equal(geometry.index.count,6)
 for(let i=0;i<position.count;i++){
  assert.equal(normal.getX(i),Math.sign(position.getX(i)))
  assert.equal(position.getY(i),1-2*Math.abs(position.getZ(i)))
 }
 for(const {matrix} of gables){
  const depth=Math.hypot(matrix[8],matrix[10])
  assert.ok(Math.abs(matrix[5]-Math.min(2.8,depth*.23))<.001)
 }
})

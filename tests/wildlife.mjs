import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {traveller} from '../docs/travellers.js'
import {animals} from '../docs/wildlife.js'
import {goldenEagle} from '../docs/eagle.js'
import {pawGround} from '../docs/paw-ground.js'

const flat={ground:()=>0,swept:()=>8,floorAt:()=>8}
test('Distinct mobile animal rigs have moving joints and finite transforms',()=>{
 for(const id of [...Object.keys(animals),'woodpecker']){
  const model=traveller(id)
  const pose=()=>{
   model.body.updateMatrixWorld()
   const values=[]
   model.body.traverse(o=>{if(o.isMesh)values.push(...o.matrixWorld.elements)})
   assert.ok(values.length>=48&&values.every(Number.isFinite))
   return values
  }
  const before=pose()
  model.animate(.05,1,.6,.35,.15,0)
  assert.notDeepEqual(pose(),before)
 }
})

test('Park paving supports small animals, including after leaving the local grid',()=>{
 const scene=new T.Scene()
 const step=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
 step.userData.staticCity=true
 step.setMatrixAt(0,new T.Matrix4().makeScale(3,.4,3).setPosition(0,.2,0))
 step.computeBoundingSphere()
 scene.add(step)
 const floor=pawGround(scene,()=>0)
 assert.ok(Math.abs(floor(0,0)-.412)<.001)
 assert.equal(floor(12,0),.012)
 step.visible=false
 assert.equal(floor(0,0),.012)
 step.visible=true
 assert.ok(floor(0,0)>.4)
})

test('Both metal eagles wait for a fresh command, wake on the perch and circle only in flight',ctx=>{
 const brush=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>brush})}
 ctx.after(()=>delete globalThis.document)
 const flights=[]
 for(const id of ['eagle','redEagle']){
  const camera=new T.PerspectiveCamera(),scene=new T.Scene()
  camera.position.set(80,140,600)
  const bird=goldenEagle(scene,[714,8,275],id),c=bird.enter(camera)
  let t=10
  const tick=(circle=false)=>bird.update(t+=50,c,{kph:100},flat,true,false,null,circle)
  tick()
  bird.view(camera,{yaw:0,pitch:0},flat,true)
  assert.ok(camera.position.distanceTo(new T.Vector3(80,140,600))<.001)
  assert.ok(bird.statue)
  if(id==='redEagle')bird.launch('KeyW')
  for(let i=0;i<59;i++)tick()
  assert.ok(bird.arriving&&bird.statue&&!bird.airborne)
  tick()
  assert.equal(bird.arriving,false)
  const still={...c}
  const metal=scene.children[0].children[0]
  let feather
  metal.traverse(o=>{if(o.material?.isMeshStandardMaterial)feather=o.material})
  assert.equal(feather.metalness,.54)
  for(let i=0;i<320;i++)tick(true)
  assert.deepEqual(c,still)
  assert.ok(bird.statue&&!bird.airborne)
  assert.equal(bird.launch('KeyT'),false)
  assert.ok(bird.launch(id==='eagle'?'KeyA':'KeyF'))
  for(let i=0;i<12;i++)tick()
  assert.deepEqual(c,still)
  assert.ok(!bird.airborne&&feather.metalness<.54&&feather.metalness>0)
  for(let i=0;i<12;i++)tick()
  assert.deepEqual(c,still)
  assert.ok(!bird.airborne)
  for(let i=0;i<40;i++)tick()
  assert.ok(bird.airborne&&c.y>still.y)
  for(let i=0;i<130;i++)tick(true)
  const start={...c}
  const {phase}=bird.snapshot()
  let gliding=0
  for(let i=0;i<525;i++){
   tick(true)
   if(bird.snapshot().beat<.1)gliding++
  }
  flights.push({gliding,stroke:bird.snapshot().phase-phase})
  assert.ok(Math.hypot(start.x-c.x,start.z-c.z)<15)
  for(let i=0;i<50;i++)tick()
  const yaw=tick()
  for(let i=0;i<20;i++)tick()
  assert.ok(Math.abs(tick()-yaw)<.01)
  bird.exit()
  assert.equal(scene.children[0].visible,false)
 }
 assert.ok(flights[1].gliding>flights[0].gliding)
 assert.ok(flights[1].stroke<flights[0].stroke)
})

test('Small animal meshes have finite vertex data, grounded paws and bounded draw counts',()=>{
 for(const id of ['dog','cat','squirrel','woodpecker']){
  const {body}=traveller(id)
  let meshes=0,triangles=0
  body.traverse(o=>{
   if(!o.isMesh)return
   meshes++
   const {position,normal,color}=o.geometry.attributes
   triangles+=position.count/3
   for(const attr of [position,normal,color]){
    assert.equal(attr.count,position.count,id)
    assert.ok(attr.array.every(Number.isFinite),id)
   }
  })
  assert.ok(meshes<=20&&triangles<=25000,id)
  if(id!=='woodpecker'){
   const bounds=new T.Box3().setFromObject(body,true)
   assert.ok(Math.abs(bounds.min.y)<.005,id)
  }
 }
})

test('Woodpecker wing tips flex symmetrically and steer independently of the tail',()=>{
 const {body,animate}=traveller('woodpecker')
 const wings=body.children.filter(o=>o.children.some(c=>c.isGroup))
 assert.equal(wings.length,2)
 const tips=wings.map(o=>o.children.find(c=>c.isGroup))
 animate(.23,3,0,1,0,0)
 assert.ok(Math.abs(tips[0].rotation.z)>.01)
 assert.equal(tips[0].rotation.z,-tips[1].rotation.z)
 const flex=tips[0].rotation.z
 animate(.31,3,.4,1,0,.2)
 assert.notEqual(tips[0].rotation.z,flex)
 assert.ok(Math.abs(body.rotation.x-.2)<=.13)
})

test('Paws and horseshoes plant on the ground without sliding during steady strides',()=>{
 for(const [id,kph] of [['dog',10],['cat',8],['squirrel',6],['horse',6],['horse',18],['horse',30]]){
  const {body,animate}=traveller(id),feet=[],horse=id==='horse'
  body.traverse(o=>{if(o.name==='hoof'||o.name.endsWith('paw'))feet.push(o)})
  assert.equal(feet.length,4)
  const dt=1/120,travel=kph/3.6*dt
  const last=new Map(),planted=new Set()
  for(let i=0;i<360;i++){
   animate(dt,0,0,0,travel,kph)
   body.position.z-=travel
   if(i<120)continue
   body.updateMatrixWorld()
   for(const foot of feet){
    const v=new T.Vector3(0,horse?-.106:-.037,0).applyMatrix4(foot.matrixWorld)
    assert.ok(v.y>=-.00001,id)
    if(v.y>1e-10){last.delete(foot);continue}
    if(last.has(foot)){
     assert.ok(Math.abs(last.get(foot)-v.z)<.0001,[id,kph,i,v.y,last.get(foot)-v.z].join(' '))
     planted.add(foot)
    }
    last.set(foot,v.z)
   }
  }
  assert.equal(planted.size,4,id)
 }
})

test('Woodpecker folds its wings between bursts then rises into the next arc',()=>{
 const {body,animate}=traveller('woodpecker')
 const span=t=>{
  animate(t,4,0,.5,0,0)
  return new T.Box3().setFromObject(body,true).getSize(new T.Vector3()).x
 }
 assert.ok(span(.7)<span(.215)*.55)
 assert.ok(span(.215+.86)>.36)
})

test('Every squirrel tail lock follows the extended pose in a bound',()=>{
 const {body,animate}=traveller('squirrel')
 let tail
 body.traverse(o=>{if(o.morphTargetInfluences)tail=o})
 for(const attr of ['position','normal']){
  const target=tail.geometry.morphAttributes[attr][0]
  assert.equal(target.count,tail.geometry.attributes[attr].count)
  assert.ok(target.array.every(Number.isFinite))
 }
 for(let i=0;i<60;i++)animate(1/60,0,0,0,1.66/60)
 assert.ok(tail.morphTargetInfluences[0]>.65)
 for(let i=0;i<60;i++)animate(1/60,0,0,0,0)
 assert.ok(tail.morphTargetInfluences[0]<.001)
})

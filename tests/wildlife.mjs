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

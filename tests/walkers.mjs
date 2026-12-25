import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {crowd,decodeWalks} from '../docs/walkers.js'
import {pedestrians} from '../docs/pedestrians.js'
import {centreWalks} from '../docs/lowerWalk.js'

const bytes=Uint8Array.from(readFileSync(new URL('../docs/walk.bin',import.meta.url))).buffer
const models=decodeWalks(bytes)
assert.equal(models.length,10)
assert.throws(()=>decodeWalks(bytes.slice(0,100)))
const scene=new T.Scene(),group=crowd(scene,false,models)
const {geometry}=scene.children[0]
for(const [type,model] of models.entries()){
 assert.equal(model.poses.length,20)
 const w={x:0,y:0,z:0,yaw:0,seed:3}
 for(const phase of [0,.015,.41,.99,1]){
  assert.ok(group.draw(w,type,0x528373,0x404050,0xeebc93,0x512d14,0x211e22,1,phase,0,0))
  assert.ok(group.finish())
  const xyz=geometry.attributes.position.array.slice(0,model.n*3)
  assert.ok(xyz.every(Number.isFinite))
  const ys=xyz.filter((v,i)=>i%3===1)
  assert.ok(Math.max(...ys)>1.55&&Math.max(...ys)<1.95)
  assert.ok(Math.min(...ys)>=0&&Math.min(...ys)<.035)
  assert.equal(geometry.drawRange.count,model.indices.length)
  if(phase===0)w.start=xyz
  else if(phase===1)assert.deepEqual(xyz,w.start)
  else assert.notDeepEqual(xyz,w.start)
 }
}
assert.equal(group.finish(),false)
const ground={ground:(x,z)=>z*.08,blocked:()=>false}
const camera=new T.PerspectiveCamera(68,1.5,.18,1200)
camera.position.set(0,5,12)
camera.lookAt(0,1,0)
const routes={p:[],r:[]}
const way=[new T.Vector3(0,0,-30),new T.Vector3(0,0,6)]
globalThis.window={}
globalThis.fetch=async url=>({ok:url.pathname.endsWith('/walk.bin'),arrayBuffer:async()=>bytes})
for(const mobile of [true,false]){
 const world=new T.Scene()
 const walkers=pedestrians(world,routes,ground,mobile,way)
 await walkers.ready
 const modelsMesh=world.getObjectByName('Пешеходы · Quaternius')
 for(const cold of [false,true]){
  walkers.update(1,camera,13,cold)
  assert.ok(walkers.active)
  assert.equal(modelsMesh.visible,!cold)
  if(cold)assert.ok(world.getObjectByName('Пешеходы').count>=5*20)
  else assert.ok(modelsMesh.geometry.drawRange.count>=5*5000)
  walkers.enabled=false
  walkers.update(2,camera)
  assert.ok(!modelsMesh.visible&&!walkers.active)
  walkers.enabled=true
 }
}
console.log('Ten animated models, feet, loop continuity, mobile/desktop loading, seasons and visibility passed')

delete globalThis.window
delete globalThis.fetch
const promenade = new T.Scene()
const plazaWalkers = pedestrians(promenade, {
 p: [],
 r: [[3, 'Курортный бульвар', [-251,-325,-251,-200]]],
}, {
 ground: () => 0,
 // Conservative footprint of the bowl, including its clearance margin.
 blocked: (x,z) => Math.abs(x+190)<12 && Math.abs(z+278)<12,
})
const shadows=promenade.getObjectByName('Тени пешеходов')
const transform=new T.Matrix4()
camera.position.set(-220,80,-245)
camera.lookAt(-220,0,-245)
for (let t=0;t<160;t+=.5) {
 plazaWalkers.update(t,camera)
 let boulevard=0,fountain=0
 for (let i=0;i<shadows.count;i++) {
  shadows.getMatrixAt(i,transform)
  const x=transform.elements[12],z=transform.elements[14]
  assert.ok(Number.isFinite(x+z))
  assert.ok(Math.abs(x+190)>=12 || Math.abs(z+278)>=12)
  if (x< -245) boulevard++
  if (Math.hypot(x+190,z+278)<24) fountain++
 }
 assert.ok(boulevard>=3 && fountain>=6, 'Both sites should retain pedestrians throughout the loop')
}

// The square is a pedestrian plaza, so a single road centreline must
// not be the only route. Verify moving people on both sides of the entry.
const cityMap=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const walks=centreWalks(cityMap)
assert.equal(walks.r[159][0],0)
assert.equal(cityMap.r[159][0],5)
const squareScene=new T.Scene()
const squareCrowd=pedestrians(squareScene,walks,{ground:()=>0,blocked:()=>false},false,null,{signals:[]})
camera.position.set(-239,43,-87)
camera.lookAt(-239,0,-88)
const poses=new T.Matrix4()
const squareShadows=squareScene.getObjectByName('Тени пешеходов')
for(const t of [1,12,33,69]){
 squareCrowd.update(t,camera,13)
 let west=0,east=0
 for(let i=0;i<squareShadows.count;i++){
  squareShadows.getMatrixAt(i,poses)
  const x=poses.elements[12],z=poses.elements[14]
  if(z< -74&&z> -104&&x> -268&&x< -218){
   if(x< -240)west++
   else east++
  }
 }
 assert.ok(west>=2&&east>=2,'Pedestrians on both sides of Pyatachok')
}

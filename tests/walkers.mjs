import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {gunzipSync} from 'node:zlib'
import {decodePerson,doctor,female,gardener,isWoman,male,personAsset} from '../docs/people-models.js'
import {peopleCrowd} from '../docs/people.js'
import {pedestrians} from '../docs/pedestrians.js'
import {centreWalks} from '../docs/lowerWalk.js'

const packed=n=>readFileSync(new URL('../docs/people-assets/'+String(n).padStart(2,'0')+'.bin.gz',import.meta.url))
const person=n=>{const b=gunzipSync(packed(n));return personAsset(decodePerson(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)),isWoman(n))}
{
 // Near and far meshes, capacity and an empty frame.
 const scene=new T.Scene(),crowd=peopleCrowd(scene,false,{capacity:2,load:async n=>n===5?null:person(n)})
 await crowd.ready
 assert.equal(crowd.count,20)
 assert.equal(crowd.pick(false,.5,true),10)
 for(let k=0;k<1;k+=.07){assert.ok(female.includes(crowd.pick(true,k)));assert.ok(male.includes(crowd.pick(false,k)));assert.ok(![5,10,gardener,doctor].includes(crowd.pick(k<.5,k)))}
 const at={x:3,y:2,z:-4,yaw:1}
 assert.equal(crowd.draw(at,5,'walk',0),null)
 for(let i=0;i<4;i++)assert.ok(crowd.draw(at,7,'walk',i/4,{range:2}))
 assert.equal(crowd.draw(at,7,'walk',0,{range:2}),null)
 assert.ok(crowd.finish(true))
 const {asset,levels}=crowd.models.get(7)
 assert.ok('value' in asset.winter)
 assert.deepEqual(levels.map(m=>m.mesh.count),[2,2])
 assert.ok(levels[1].mesh.geometry.index.count<levels[0].mesh.geometry.index.count/4)
 assert.equal(crowd.finish(),false)
 assert.ok(levels.every(m=>!m.mesh.visible))
}
const ground={ground:(x,z)=>z*.08,blocked:()=>false}
const camera=new T.PerspectiveCamera(68,1.5,.18,1200)
camera.position.set(0,5,12)
camera.lookAt(0,1,0)
const routes={p:[],r:[]}
const way=[new T.Vector3(0,0,-30),new T.Vector3(0,0,6)]
globalThis.window={}
globalThis.fetch=async url=>new Response(packed(+url.pathname.match(/(\d\d)\.bin\.gz$/)[1]))
T.TextureLoader.prototype.loadAsync=async()=>new T.Texture()
for(const mobile of [true,false]){
 const world=new T.Scene()
 const walkers=pedestrians(world,routes,ground,mobile,way)
 await walkers.ready
 const shown=()=>world.children.filter(m=>m.name==='Пешеходы · VALID').reduce((n,m)=>n+(m.visible?m.count:0),0)
 for(const cold of [false,true]){
  walkers.update(1,camera,13,cold)
  assert.ok(walkers.active)
  assert.ok(shown()>=5)
  walkers.enabled=false
  walkers.update(2,camera)
  assert.ok(!shown()&&!walkers.active)
  walkers.enabled=true
 }
}
console.log('Near and far people, mobile/desktop loading, seasons and visibility passed')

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

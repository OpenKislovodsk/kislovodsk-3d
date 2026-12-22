import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {plaza} from '../docs/plaza.js'
import {clearance} from '../docs/clearance.js'

// Only the geometry is needed here. Signs and lamp textures are painted in Chrome.
const paint={fillText(){},fillRect(){},createRadialGradient:()=>({addColorStop(){}})}
globalThis.document={createElement:()=>({getContext:()=>paint})}
const scene=new T.Scene()
const resort=plaza(scene)
const ring=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3)))
const terrain=clearance(scene,[],resort,ring,()=>12)
function at(u,w){
 const {x,z}=resort.site.localToWorld(new T.Vector3(u,0,w))
 return terrain.orbitFloor(x,z)
}
for(const wing of [10,94]){
 for(const side of [-1,1]){
  for(let z=0;z<=67;z+=.5){
   for(const offset of [0,9.95,10.5]){
    const y=at(wing+side*offset,z)
    assert.ok(y>=12+24.5+2.49,'camera entered the wing')
   }
  }
 }
}
assert.equal(at(52,-35),20)
assert.ok(at(52,23)<29,'camera lifted above a clear courtyard')
let prev=at(-36,30)
for(let u=-36;u<=32;u+=.1){
 const y=at(u,30)
 assert.ok(Math.abs(y-prev)<.7,'roof clearance must ramp smoothly')
 prev=y
}
console.log('Both wings, exterior, courtyard and continuous approach passed')

import {pedestrians} from '../docs/pedestrians.js'
import {readFileSync} from 'node:fs'
const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const camera=new T.PerspectiveCamera(60,1.5,.18,1200)
function checkWalks(routes,eye,focus,entrance){
 const world=new T.Scene()
 const walkers=pedestrians(world,routes,terrain,false,entrance)
 camera.position.set(...eye)
 camera.lookAt(...focus)
 const bodies=world.getObjectByName('Пешеходы')
 walkers.update(1,camera)
 assert.ok(walkers.active)
 const first=bodies.instanceMatrix.array.slice(0,16)
 for(let t=2;t<=12;t++){
  walkers.update(t,camera)
  assert.ok(bodies.count>0&&bodies.count<=bodies.instanceMatrix.count)
  assert.ok(bodies.instanceMatrix.array.subarray(0,bodies.count*16).every(Number.isFinite))
 }
 assert.notDeepEqual(first,bodies.instanceMatrix.array.slice(0,16))
 walkers.enabled=false
 walkers.update(13,camera)
 assert.equal(bodies.count,0)
 walkers.enabled=true
 camera.position.y=700
 walkers.update(14,camera)
 assert.equal(walkers.active,false)
}
checkWalks({p:[],r:[]},[1047,28,-105],[1052,13,-54],resort.entrance)
checkWalks({p:map.p.filter(a=>a[1].includes('Верхняя "Двушка"')),r:[]},[1635,28,334],[1680,14,349])
checkWalks({p:[],r:map.r.filter(a=>a[1]==='проспект Дзержинского')},[550,85,51],[586,12,-131])
console.log('Entrance, park trail and city walkers, motion, visibility and altitude passed')

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {darFront} from '../docs/darFront.js'
import {gagSouth} from '../docs/gagSouth.js'
import {yarSouth} from '../docs/yarSouth.js'
import {darStreet,darBays,paintDar} from '../docs/darStreet.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
const {r,p}=map
const original=structuredClone(map),bays=darBays(r)
assert.ok(bays.length>=16)
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
for(const [x,z] of bays){
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
const c={save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintDar(c,r,true,true)
let parts=0
for(const f of [darFront,gagSouth,yarSouth,darStreet]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  for(const [x,z,a] of bays){
   const dx=m[12]-x,dz=m[14]-z
   if(m[13]-lotHeight(x,z)>2.7)continue
   const u=dx*Math.sin(a)+dz*Math.cos(a),v=dx*Math.cos(a)-dz*Math.sin(a)
   assert.ok(Math.abs(u)>2.78||Math.abs(v)>1.23,JSON.stringify([f.name,x,z,m[12],m[14]]))
  }
  parts++
 },sign(){}})
 f(art,lotHeight,r,p,city.b)
}
assert.ok(parts>5000)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})
const {buildBridges}=await import('../docs/bridges.js')
const {Scene}=await import('../docs/three.module.min.js')
const scene=new Scene()
const decks=buildBridges(scene,studio(scene),map,lotHeight)
const nearby=decks.spans.filter(s=>Math.hypot(s.x+118,s.z-1203)<9)
assert.equal(nearby.length,1)
const [bridge]=nearby
assert.ok(bridge.prud&&bridge.road)
for(const d of [-6.6,6.6]){
 const x=bridge.x-bridge.dz*d,z=bridge.z+bridge.dx*d
 assert.ok(Math.abs(decks.deck(x,z)-decks.deck(x,z,true)-.12)<.001)
}

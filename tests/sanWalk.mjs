import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {sanEdge} from '../docs/sanEdge.js'
import {leninTerrace} from '../docs/leninTerrace.js'
import {leninGrove} from '../docs/leninGrove.js'
import {addSan,sanStreet,sanBays,paintSan,sanWalks} from '../docs/sanWalk.js'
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
const count=p.length
addSan((a,c,w)=>assert.ok(w>0&&a.every(Number.isFinite)),r)
const original=structuredClone(map)
const walks=sanWalks(map),bays=sanBays(r)
assert.equal(walks.r[81][1],'')
assert.equal(walks.r[764][1],'')
assert.ok(walks.p.length>count)
const tags=JSON.parse(read('scene.js').toString().match(/const roadTags=(.*)/)[1])
assert.equal(tags[81][3],1)
for(const row of walks.p.slice(count))assert.ok(row[2].every(Number.isFinite))
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
for(const [x,z] of bays){
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
const c={save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintSan(c,r,true,true)
let parts=0
for(const f of [sanEdge,leninTerrace,leninGrove,sanStreet]){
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
assert.ok(parts>4000)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

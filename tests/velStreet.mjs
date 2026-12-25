import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {velStreet,paintVel,velBays,velWalks} from '../docs/velStreet.js'
import {terrEdge} from '../docs/terrEdge.js'
import {lazEdge} from '../docs/lazEdge.js'
import {velEdge} from '../docs/velEdge.js'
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
const original=structuredClone(map),bays=velBays(r)
assert.equal(bays.length,62)
for(const [id,levels,h] of [[154,5,15.9],[228,5,15.9],[1650,2,6.8],[1651,2,6.8],[1658,2,6.8]]){
 city.b[id][1]=h
 city.b[id][2]=levels
}
const paths=velWalks(map)
for(const id of [53,54,55])assert.equal(paths.r[id][1],'')
assert.equal(paths.p.length,p.length+24)
for(const [,n,a] of paths.p.slice(p.length))assert.ok(!n&&a.every(Number.isFinite))
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
assert.ok(zebras.some(([x,z,,,yellow])=>x===635&&z===-902.67&&yellow))
assert.ok(zebras.some(([x,z])=>x===1282&&z===-737.17))
for(const [x,z] of bays){
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
const c={arc(x,z){assert.ok(Number.isFinite(x+z))},fill(){},save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintVel(c,r,true,true)
let parts=0
for(const f of [terrEdge,lazEdge,velEdge,velStreet]){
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
assert.ok(parts>1400)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

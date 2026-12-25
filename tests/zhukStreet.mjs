import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {prepareZhuk,zhukStreet,paintZhuk,zhukBays,zhukWalks} from '../docs/zhukStreet.js'
import {zhukWest} from '../docs/zhukWest.js'
import {zhukEast} from '../docs/zhukEast.js'
import {zhukMid} from '../docs/zhukMid.js'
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
const original=structuredClone(map),bays=zhukBays(r)
assert.ok(bays.length>=20)
const working=structuredClone(map)
prepareZhuk(working)
const paths=zhukWalks(working)
assert.equal(paths.r[1784][1],'')
for(const i of [1119,1120]){
 const a=paths.p[i][2],b=p[i][2]
 assert.deepEqual(a.slice(0,2),b.slice(0,2))
 assert.deepEqual(a.slice(-2),b.slice(-2))
 assert.ok(a.every(Number.isFinite))
}
assert.equal(paths.zhPaths.length,3)
assert.equal(paths.r[57][1],'')
assert.equal(paths.p.length,p.length+1)
for(const [,,a] of paths.p.slice(p.length))assert.ok(a.every(Number.isFinite))
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
for(const [x,z] of bays){
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
const c={arc(x,z){assert.ok(Number.isFinite(x+z))},fill(){},save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintZhuk(c,r,paths.zhPaths,true,true)
let parts=0
for(const f of [zhukWest,zhukEast,zhukMid,zhukStreet]){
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
assert.ok(parts>2500)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

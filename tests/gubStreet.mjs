import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {paintGub,gubBays,gubWalks} from '../docs/gubStreet.js'
import {gubNorth} from '../docs/gubNorth.js'
import {gubSouth} from '../docs/gubSouth.js'
import {gubMiddle} from '../docs/gubMiddle.js'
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
const original=structuredClone(map),bays=gubBays(r)
assert.equal(bays.length,31)
const paths=gubWalks(map)
assert.equal(paths.r[33][1],'')
assert.equal(paths.p[867][2].length,map.p[867][2].length+8)
assert.deepEqual(paths.r[33][2],r[33][2])
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
for(const [x,z] of bays){
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
// Both transverse parking rows leave the sidewalks clear.
for(const [x,z,a,type] of bays)if(type===2){
 const line=paths.p[z< -1900?866:867][2]
 for(let i=2;i<line.length;i+=2){
  const dx=line[i]-line[i-2],dz=line[i+1]-line[i-1]
  for(const end of [-2.42,2.42]){
   const u=x+end*Math.sin(a)-line[i-2],v=z+end*Math.cos(a)-line[i-1]
   const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz)))
   assert.ok(Math.hypot(u-t*dx,v-t*dz)>1.22)
  }
 }
}
const c={arc(x,z){assert.ok(Number.isFinite(x+z))},fill(){},save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintGub(c,r,true,true)
let parts=0
for(const f of [gubNorth,gubSouth,gubMiddle]){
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

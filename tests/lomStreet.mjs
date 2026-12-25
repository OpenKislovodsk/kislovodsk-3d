import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {prepareLom,lomStreet,paintLom,lomBays,lomWalks} from '../docs/lomStreet.js'
import {lomEast} from '../docs/lomEast.js'
import {lomWest} from '../docs/lomWest.js'
import {lomMid} from '../docs/lomMid.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
prepareLom(map,city)
const {r,p}=map
assert.equal(city.b[1321][1],3.7)
const original=structuredClone(map),bays=lomBays(r)
assert.equal(bays.length,1)
const paths=lomWalks(map)
assert.equal(paths.r[362][1],'')
assert.equal(paths.p.length,p.length+3)
for(const [,,a] of paths.p.slice(p.length))assert.ok(a.every(Number.isFinite))
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
const crossing=zebras.find(([x,z])=>x===-1556&&z===1103.27)
assert.equal(crossing[4],1)
const [x1,z1,x2,z2]=paths.p.at(-1)[2]
assert.ok(Math.hypot((x1+x2)/2-crossing[0],(z1+z2)/2-crossing[1])<.01)
assert.ok(Math.abs((x2-x1)*Math.cos(crossing[3])+(z2-z1)*Math.sin(crossing[3]))<.001)
for(const [x,z,yaw] of bays){
 const dx=Math.sin(yaw),dz=Math.cos(yaw)
 const grade=(lotHeight(x+2*dx,z+2*dz)-lotHeight(x-2*dx,z-2*dz))*.25
 const cross=(lotHeight(x+dz,z-dx)-lotHeight(x-dz,z+dx))*.5
 assert.ok(Math.hypot(grade,cross)<=.22)
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
const c={arc(x,z){assert.ok(Number.isFinite(x+z))},fill(){},save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintLom(c,r,true,true)
let parts=0
for(const f of [lomEast,lomWest,lomMid,lomStreet]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  // Low walls and trunks must remain outside the carriageway.
  if(m[13]-lotHeight(m[12],m[14])<2.3){
   const [w,,line]=r[362]
   for(let j=2;j<line.length;j+=2){
    const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=m[12]-line[j-2],z=m[14]-line[j-1]
    const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
    assert.ok(Math.hypot(x-t*dx,z-t*dz)>w/2,JSON.stringify([f.name,m[12],m[14]]))
   }
  }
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

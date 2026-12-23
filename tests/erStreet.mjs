import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {prepareEr,erStreet,paintEr,erBays,erWalks} from '../docs/erStreet.js'
import {erNorth} from '../docs/erNorth.js'
import {erSouth} from '../docs/erSouth.js'
import {erMid} from '../docs/erMid.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
prepareEr(map,city)
const {r,p}=map
assert.equal(city.b[6186][1],6.8)
const original=structuredClone(map),bays=erBays(r)
assert.equal(bays.length,4)
const paths=erWalks(map)
assert.equal(paths.r[166][1],'')
assert.equal(paths.p.length,p.length+2)
for(const [,,a] of paths.p.slice(p.length))assert.ok(a.every(Number.isFinite))
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
for(const [x,z,yaw] of bays){
 const dx=Math.sin(yaw),dz=Math.cos(yaw)
 const grade=(lotHeight(x+2*dx,z+2*dz)-lotHeight(x-2*dx,z-2*dz))*.25
 const cross=(lotHeight(x+dz,z-dx)-lotHeight(x-dz,z+dx))*.5
 assert.ok(Math.hypot(grade,cross)<=.22)
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
const c={arc(x,z){assert.ok(Number.isFinite(x+z))},fill(){},save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintEr(c,r,true,true)
let parts=0,inserts=0
for(const f of [erNorth,erSouth,erMid,erStreet]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  // The raised strip is the only intentional low geometry on the road.
  const y=m[13]-lotHeight(m[12],m[14])
  if(y<2.3){
   for(const [w,,line] of [r[166],r[3138]]){
    for(let j=2;j<line.length;j+=2){
     const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=m[12]-line[j-2],z=m[14]-line[j-1]
     const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
     if(Math.hypot(x-t*dx,z-t*dz)>w/2)continue
     assert.ok(f===erStreet&&y>=0&&y<.07&&Math.hypot(m[12]+1204.575,m[14]-1457)<2.6,JSON.stringify([f.name,m[12],m[14]]))
     inserts++
    }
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
assert.equal(inserts,20)
assert.ok(parts>2500)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

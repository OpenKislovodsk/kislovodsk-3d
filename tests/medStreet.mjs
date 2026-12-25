import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {prepareMed,medStreet,paintMed,medBays,medWalks} from '../docs/medStreet.js'
import {medNorth} from '../docs/medNorth.js'
import {prepareMedSouth,medSouth} from '../docs/medSouth.js'
import {medMid} from '../docs/medMid.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
prepareMedSouth(map)
assert.equal(map.p[858][2][0],-815.12)
prepareMed(city)
assert.deepEqual(city.b[118].slice(1,3),[12.9,4])
const {r,p}=map
const original=structuredClone(map),bays=medBays(r)
assert.ok(bays.length>=70)
const paths=medWalks(map)
assert.equal(paths.r[2000][1],'')
assert.equal(paths.p.length,p.length+1)
assert.deepEqual(paths.p.at(-1)[2].slice(0,2),p[855][2].slice(-2))
assert.deepEqual(paths.p.at(-1)[2].slice(-2),p[859][2].slice(0,2))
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
paintMed(c,r,true,true,p)
let parts=0
for(const f of [medNorth,medSouth,medMid,medStreet]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  const y=m[13]-lotHeight(m[12],m[14])
  if(y<2.3){
   for(const [w,,line] of [r[2000],r[623],r[1966],r[1730]]){
    for(let j=2;j<line.length;j+=2){
     const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=m[12]-line[j-2],z=m[14]-line[j-1]
     const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
     if(Math.hypot(x-t*dx,z-t*dz)>w/2)continue
     assert.fail(JSON.stringify([f.name,m[12],m[14]]))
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
assert.ok(parts>2500)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

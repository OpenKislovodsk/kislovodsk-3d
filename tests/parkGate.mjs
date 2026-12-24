import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {lowerAlley,paintLowerAlley} from '../docs/lowerAlley.js'
import {lowerParkClearing} from '../docs/lower-park.js'
import {fortYard,paintFortYard,fortYardBays} from '../docs/fortYard.js'
import {parkCafe,paintParkCafe} from '../docs/parkCafe.js'
import {parkGate,paintParkGate,prepareParkGate} from '../docs/parkGate.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}

prepareParkGate(city)
const {r,p}=map
const original=structuredClone(map),bays=fortYardBays(r)
assert.equal(bays.length,7)
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
for(const [x,z,yaw] of bays){
 const dx=Math.sin(yaw),dz=Math.cos(yaw)
 const grade=(lotHeight(x+2*dx,z+2*dz)-lotHeight(x-2*dx,z-2*dz))*.25
 const cross=(lotHeight(x+dz,z-dx)-lotHeight(x-dz,z+dx))*.5
 assert.ok(Math.hypot(grade,cross)<=.22)
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const draw of [paintParkGate,paintLowerAlley,paintParkCafe,paintFortYard]){
 for(const real of [true,false])draw(c,r,real,real)
 assert.equal(depth,0)
}
let parts=0
for(const f of [parkGate,lowerAlley,parkCafe,fortYard]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  const y=m[13]-lotHeight(m[12],m[14])
  if(y<2.35){
   for(const [w,,line] of [r[388],r[389],r[1073],r[1074],r[391],r[924],r[392],r[395],r[2524],r[2525],r[2526],r[2725]]){
    for(let j=2;j<line.length;j+=2){
     const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=m[12]-line[j-2],z=m[14]-line[j-1]
     if(!dx&&!dz)continue
     const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
     if(Math.hypot(x-t*dx,z-t*dz)>w/2)continue
     assert.fail(JSON.stringify([f.name,m[12],m[14],line.slice(0,2),y]))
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
 f(art,lotHeight,r,p,city.b,lowerParkClearing)
}
assert.ok(parts>2000)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

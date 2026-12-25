import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {healingCourt,paintHealing} from '../docs/healingCourt.js'
import {villaFour} from '../docs/villaFour.js'
import {villaTower} from '../docs/villaTower.js'
import {villaWest} from '../docs/villaWest.js'
import {uritsky,paintVilla,prepareVilla} from '../docs/uritsky.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}

prepareVilla(city)
const {r,p}=map
const original=structuredClone(map),bays=JSON.parse(read('parking.json')).filter(([x,z])=>x>15&&x<250&&z< -480&&z> -795)
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const draw of [paintVilla,paintHealing]){
 for(const real of [true,false])draw(c,r,real,real)
 assert.equal(depth,0)
}
let parts=0
for(const f of [villaFour,villaWest,villaTower,uritsky,healingCourt]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  const y=m[13]-lotHeight(m[12],m[14])
  if(y<2.35){
   for(const [w,,line] of [r[881],r[930],r[931],r[1081],r[2581],r[1054],r[1055],r[3071],r[3072],r[3073],r[3074],r[3075],r[3076],r[3077],r[3078]]){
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
 f(art,lotHeight,r,p,city.b)
}
assert.ok(parts>2000)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {prepareForest,forestRoad,forestLamp,paintForestRoad} from '../docs/forestRoad.js'
import {forestSlope} from '../docs/forestSlope.js'
import {forestWall} from '../docs/forestWall.js'
import {forestLot,paintForestLot,forestBays} from '../docs/forestLot.js'
import {crossings} from '../docs/bridges.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}

const original=structuredClone(map)
for(const build of [forestRoad,forestSlope,forestLot,forestWall]){
 let count=0
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  assert.ok(m[12]>2100&&m[12]<2720&&m[14]>1810&&m[14]<2440,build.name)
  for(const u of [-.5,.5])for(const v of [-.5,.5])for(const w of [-.5,.5]){
   const X=m[12]+u*m[0]+v*m[4]+w*m[8],Z=m[14]+u*m[2]+v*m[6]+w*m[10]
   if(m[13]+u*m[1]+v*m[5]+w*m[9]-lotHeight(X,Z)>2.3)continue
   for(const id of [417,1097,1250,1251,2573,-255,-344]){
    const [width,,line]=id<0?map.p[-id]:map.r[id]
    for(let j=2;j<line.length;j+=2){
     const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=X-line[j-2],z=Z-line[j-1]
     const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
     const d=Math.hypot(x-t*dx,z-t*dz)
     assert.ok(d>(id===2573?2.88:width/2),JSON.stringify([build.name,id,m[12],m[14],d]))
    }
   }
  }
  count++
 },sign(){}})
 build(art,lotHeight,map.r,map.p,city.b,city.trees)
 assert.ok(count>20,build.name)
}
for(const paint of [paintForestRoad,paintForestLot]){
 let depth=0
 const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...a)=>assert.ok(a.every(x=>typeof x!=='number'||Number.isFinite(x))))})
 for(const fine of [true,false]){
  paint(c,map.r,false,fine)
 }
 assert.equal(depth,0)
}
assert.deepEqual(map,original)
assert.ok(forestLamp([2248,1999],map.r))
assert.ok(!forestLamp([2190,1830],map.r))
assert.ok(forestBays().length>4)
const nearGate=s=>Math.hypot(s.x-2622,s.z-2334)<8
assert.ok(crossings(map).some(nearGate))
prepareForest(map)
assert.ok(!crossings(map).some(nearGate))
assert.deepEqual(map.r,original.r)
const after=structuredClone(map.w)
prepareForest(map)
assert.deepEqual(map.w,after)

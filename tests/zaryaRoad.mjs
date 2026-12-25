import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {zaryaRoad,paintZarya,zaryaLights} from '../docs/zaryaRoad.js'
import {zaryaEdge} from '../docs/zaryaEdge.js'
import {zaryaPines} from '../docs/zaryaPines.js'
import {prudPost,paintPrudPost} from '../docs/prudPost.js'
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
for(const build of [zaryaRoad,zaryaEdge,zaryaPines,prudPost]){
 let count=0
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  assert.ok(m[12]>1450&&m[12]<2300&&m[14]>1470&&m[14]<1990,build.name)
  for(const u of [-.5,.5])for(const v of [-.5,.5])for(const w of [-.5,.5]){
   const X=m[12]+u*m[0]+v*m[4]+w*m[8],Z=m[14]+u*m[2]+v*m[6]+w*m[10]
   if(m[13]+u*m[1]+v*m[5]+w*m[9]-lotHeight(X,Z)>2.3)continue
   for(const id of [69,417,2285,1093,1057,-213,-218,-226,-1476,-1478,-1479,-1006]){
    const [width,,line]=id<0?map.p[-id]:map.r[id]
    for(let j=2;j<line.length;j+=2){
     const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=X-line[j-2],z=Z-line[j-1]
     const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
     const d=Math.hypot(x-t*dx,z-t*dz)
     assert.ok(d>(width/2),JSON.stringify([build.name,id,m[12],m[14],d]))
    }
   }
  }
  count++
 },sign(){}})
 build(art,lotHeight,map.r,map.p,city.b,city.trees)
 assert.ok(count>20,build.name)
}
for(const paint of [paintZarya,paintPrudPost]){
 let depth=0
 const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...a)=>assert.ok(a.every(x=>typeof x!=='number'||Number.isFinite(x))))})
 for(const fine of [true,false]){
  if(paint===paintZarya)paint(c,map.r,map.p,false,fine)
  else paint(c,map.r,false,fine)
 }
 assert.equal(depth,0)
}
assert.deepEqual(map,original)
const sites=zaryaLights([[0,0],[1670,1624,1,0]],map.r)
assert.deepEqual(sites[0],[0,0])
assert.equal(sites.length,31)
assert.ok(sites.slice(1).every(([x,z,a,b,twin,hook])=>hook&&!twin&&Math.abs(Math.hypot(a,b)-1)<1e-8))

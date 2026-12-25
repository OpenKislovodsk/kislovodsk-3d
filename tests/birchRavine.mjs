import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {birchRavine,ravineWater,paintRavine,ravineBays} from '../docs/birchRavine.js'
import {birchSpan} from '../docs/birchSpan.js'
import {birchHomes} from '../docs/birchHomes.js'
import {birchGates} from '../docs/birchGates.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}

city.b[7896][1]=6.8
city.b[7896][2]=2
const original=structuredClone(map)
for(const build of [birchSpan,birchGates,birchHomes,birchRavine]){
 let count=0
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  assert.ok(m[12]>-1110&&m[12]<-738&&m[14]>785&&m[14]<1150,build.name)
  for(const u of [-.5,.5])for(const v of [-.5,.5])for(const w of [-.5,.5]){
   const X=m[12]+u*m[0]+v*m[4]+w*m[8],Z=m[14]+u*m[2]+v*m[6]+w*m[10]
   if(m[13]+u*m[1]+v*m[5]+w*m[9]-lotHeight(X,Z)>2.3)continue
   for(const id of [1487,1488,1653,1654,1657]){
    const [width,,line]=map.r[id]
    for(let j=2;j<line.length;j+=2){
     const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=X-line[j-2],z=Z-line[j-1]
     const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
     const d=Math.hypot(x-t*dx,z-t*dz)
     assert.ok(d>(id===1657?1.4:id===1653?2.2:width/2-.12),JSON.stringify([build.name,id,m[12],m[14],d]))
    }
   }
  }
  count++
 },sign(){}})
 build(art,lotHeight,map.r,map.p,city.b,city.trees)
 assert.ok(count>20,build.name)
}
for(const paint of [paintRavine,ravineWater]){
 let depth=0
 const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...a)=>assert.ok(a.every(x=>typeof x!=='number'||Number.isFinite(x))))})
 for(const fine of [true,false]){
  if(paint===ravineWater)paint(c,fine)
  else paint(c,map.r,false,fine)
 }
 assert.equal(depth,0)
}
assert.deepEqual(map,original)
assert.equal(ravineBays().length,4)
for(const [x,z] of ravineBays())assert.ok(x>-1042&&x<-1024&&z>1106&&z<1116)

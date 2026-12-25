import {studio} from '../docs/studio.js'
import {firstEast} from '../docs/firstEast.js'
import {firstNorth} from '../docs/firstNorth.js'
import {firstWest} from '../docs/firstWest.js'
import {firstAvenue,paintFirst,firstBays} from '../docs/firstAvenue.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
let count=0,depth=0
const labels=new Set()
const art=studio(null,{
 part(geo,g,m){assert.ok(g&&m.every(Number.isFinite));count++},
 sign(layer,far,x,y,z,a,w,h,text){labels.add(text);assert.ok([x,y,z,a,w,h].every(Number.isFinite))}
})
for(const build of [firstAvenue,firstEast,firstNorth,firstWest])build(art,(x,z)=>.01*x+.04*z)
assert.ok(count>4000&&labels.size>20)
for(const real of [true,false])paintFirst(new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))}),real)
assert.equal(depth,0)
const bays=firstBays()
for(const [i,[x,z,a]] of bays.entries()){
 assert.ok(bays.slice(i+1).every(([u,v])=>Math.hypot(x-u,z-v)>2.65))
 for(const [w,name,p] of map.r){
  if(w<4.8)continue
  for(let j=2;j<p.length;j+=2){
   const dx=p[j]-p[j-2],dz=p[j+1]-p[j-1],l=Math.hypot(dx,dz)
   if(!l)continue
   const t=Math.max(0,Math.min(1,((x-p[j-2])*dx+(z-p[j-1])*dz)/(l*l)))
   const dist=Math.hypot(x-p[j-2]-dx*t,z-p[j-1]-dz*t)
   assert.ok(dist>=w/2+1.08+1.35*Math.abs((dx*Math.cos(a)-dz*Math.sin(a))/l),'Bay '+i+' encroaches on '+name)
  }
 }
}
console.log(count,labels.size,bays.length)
const {crossings}=await import('../docs/bridges.js')
const spans=crossings(map).filter(b=>Math.hypot(b.x+409,b.z+402)<11)
assert.equal(spans.length,1)
assert.ok(spans[0].first&&spans[0].walk>5)

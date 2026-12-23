import assert from 'node:assert/strict'
import {studio} from '../docs/studio.js'
import {beshtau} from '../docs/beshtau.js'
import {resortFronts} from '../docs/resortFronts.js'
import {kurortBeds,paintKurortBeds} from '../docs/kurortBeds.js'
import {lowerWalk,paintLowerWalk,walkClear} from '../docs/lowerWalk.js'
const labels=new Set()
let count=0,depth=0
const art=studio(null,{
 part(geo,shape,m){
  assert.ok(m.every(Number.isFinite))
  if(fn===kurortBeds){
   const n=-m[14]
   assert.ok(n<324||n>349)
   assert.ok(Math.hypot(m[12]+247.4,n-260)>3)
  }
  count++
 },
 sign(layer,far,x,y,z,a,w,h,label){
  assert.ok(Number.isFinite(x+y+z+a+w+h))
  labels.add(label)
 }
})
let fn
for(fn of [beshtau,resortFronts,lowerWalk,kurortBeds]){
 const before=count
 fn(art,(x,z)=>x*.01-z*.04)
 assert.ok(count>before)
}
for(const label of ['СОСЕДИ','ЛЭТУАЛЬ','ЭКСКУРСИИ','ОКТЯБРЬСКИЕ ВАННЫ'])assert.ok(labels.has(label))
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const paint of [paintLowerWalk,paintKurortBeds]){
 paint(c)
 assert.equal(depth,0)
}
assert.ok(!walkClear(-250,-335))
assert.ok(walkClear(-276,-33))
assert.ok(walkClear(-283,-262))

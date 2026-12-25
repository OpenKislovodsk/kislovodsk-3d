import assert from 'node:assert/strict'
import {Box3,Matrix4} from '../docs/three.module.min.js'
import {mainBaths} from '../docs/mainBaths.js'
import {vysota,vysotaFootprints} from '../docs/vysota.js'
import {studio} from '../docs/studio.js'
import {beshtau} from '../docs/beshtau.js'
import {resortFronts} from '../docs/resortFronts.js'
import {kurortBeds,paintKurortBeds} from '../docs/kurortBeds.js'
import {lowerWalk,paintLowerWalk,walkClear} from '../docs/lowerWalk.js'
const labels=new Set()
const bounds=new Map(),box=new Box3(),matrix=new Matrix4()
let count=0,depth=0
const art=studio(null,{
 part(geo,shape,m){
  assert.ok(m.every(Number.isFinite))
  if(fn===kurortBeds){
   const n=-m[14]
   assert.ok(n<324||n>349)
   assert.ok(Math.hypot(m[12]+247.4,n-260)>3)
  }
  if(fn===mainBaths||fn===vysota){
   if(!shape.boundingBox)shape.computeBoundingBox()
   box.copy(shape.boundingBox).applyMatrix4(matrix.fromArray(m))
   if(!bounds.has(fn))bounds.set(fn,new Box3())
   bounds.get(fn).union(box)
  }
  count++
 },
 sign(layer,far,x,y,z,a,w,h,label){
  assert.ok(Number.isFinite(x+y+z+a+w+h))
  labels.add(label)
 }
})
let fn
for(fn of [beshtau,resortFronts,lowerWalk,kurortBeds,mainBaths,vysota]){
 const before=count
 fn(art,(x,z)=>x*.01-z*.04)
 assert.ok(count>before)
}
for(const label of ['СОСЕДИ','ЛЭТУАЛЬ','ЭКСКУРСИИ','ОКТЯБРЬСКИЕ ВАННЫ','ГЛАВНЫЕ НАРЗАННЫЕ ВАННЫ','5642 ВЫСОТА','БУРГЕРНАЯ','БУЛОЧНАЯ'])assert.ok(labels.has(label))
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const paint of [paintLowerWalk,paintKurortBeds]){
 paint(c)
 assert.equal(depth,0)
}
assert.ok(!walkClear(-250,-335))
assert.ok(walkClear(-276,-33))
assert.ok(walkClear(-283,-262))

// Both destinations must keep their intended footprint without filling the
// public space in front of the baths or taking up the fountain basin.
const baths=bounds.get(mainBaths),restaurant=bounds.get(vysota)
assert.ok(baths.min.z<=-318&&baths.max.z>=-190)
assert.ok(baths.min.x>=-321&&baths.max.x<=-262)
assert.ok(restaurant.min.z>=-316&&restaurant.max.z<=-239)
assert.ok(restaurant.min.x>=-179)
assert.deepEqual([...vysotaFootprints],[2366,17509])

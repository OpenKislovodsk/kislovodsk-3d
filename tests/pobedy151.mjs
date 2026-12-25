import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {pobedy151,liftPaths151,bays151,edge151,paint151} from '../docs/pobedy151.js'
import {over151,paintOver151} from '../docs/over151.js'
import {fuel151,paintFuel151} from '../docs/fuel151.js'
import {euro157,paintEuro157} from '../docs/euro157.js'
const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const {r}=map
const before=map.p.length
liftPaths151(map)
assert.equal(map.p.length,before-3)
const labels=[],trees=[]
for(const build of [pobedy151,over151,fuel151,euro157]){
 let count=0
 const decks=build(studio(null,{
  part(geo,shape,m,col,layer){
   assert.ok(m.every(Number.isFinite))
   count++
   if(layer!=='trees'||geo!=='cyl'||build!==pobedy151)return
   const n=-m[14],[x,,a]=edge151(r,n,0),w=(m[12]-x)*-Math.sin(a)
   assert.ok(Math.abs(w)>7.2)
   assert.ok([4243,4351,4411].every(v=>Math.abs(v-n)>7))
   assert.ok(w>0||n<4231||n>4351)
   trees.push([m[12],m[14]])
  },
  sign(layer,far,x,y,z,a,w,h,label){
   assert.ok(Number.isFinite(x+y+z+a+w+h))
   labels.push(label)
  }
 }),()=>0,r)
 if(build===over151){
  assert.equal(decks.length,3)
  for(const {points,y} of decks){
   assert.ok(y>5.9)
   assert.deepEqual(points[0],[614,-4080])
  }
 }
 assert.ok(count>80,build.name)
}
assert.ok(trees.length>30)
for(const l of ['40','ТОРТЫ','РОСНЕФТЬ','ТОРГОВЫЙ ЦЕНТР'])assert.ok(labels.includes(l),l)
const bays=bays151(r)
for(const [i,[x,z,yaw]] of bays.entries()){
 assert.ok(Number.isFinite(x+z+yaw))
 assert.ok(trees.every(([u,v])=>Math.hypot(x-u,z-v)>3))
 assert.ok(bays.slice(i+1).every(([u,v])=>Math.hypot(x-u,z-v)>2.6))
 const [u,,a]=edge151(r,-z,0)
 assert.ok(Math.abs((x-u)*Math.sin(a))>7.45)
}
let depth=0
const finite=(...a)=>assert.ok(a.every(Number.isFinite))
const c={save(){depth++},restore(){depth--},translate:finite,rotate:finite,fillRect:finite,moveTo:finite,lineTo:finite,beginPath(){},closePath(){},fill(){}}
for(const paint of [paint151,paintOver151,paintFuel151,paintEuro157]){
 paint(c,r)
 assert.equal(depth,0)
}
console.log(trees.length,'trees,',bays.length,'parking spaces,',labels.length,'labels')

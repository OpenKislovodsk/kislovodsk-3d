import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {pobedy94,bays94,edge94,paint94} from '../docs/pobedy94.js'
import {grand94,paintGrand94} from '../docs/grand94.js'
import {grill76,paintGrill76} from '../docs/grill76.js'
import {dom98,paintDom98} from '../docs/dom98.js'
const {r}=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const labels=[],trees=[]
for(const build of [pobedy94,grand94,grill76,dom98]){
 let count=0
 build(studio(null,{
  part(geo,shape,m,col,layer){
   assert.ok(m.every(Number.isFinite))
   count++
   if(layer!=='trees'||geo!=='cyl'||build!==pobedy94)return
   const n=-m[14],[x,,a]=edge94(r,n,0),w=(m[12]-x)*-Math.sin(a)
   assert.ok(Math.abs(w)>7.2)
   assert.ok([3367,3645,3786].every(v=>Math.abs(v-n)>7))
   assert.ok(w<0||n<3714||n>3781)
   trees.push([m[12],m[14]])
  },
  sign(layer,far,x,y,z,a,w,h,label){
   assert.ok(Number.isFinite(x+y+z+a+w+h))
   labels.push(label)
  }
 }),()=>0,r)
 assert.ok(count>80,build.name)
}
assert.ok(trees.length>60)
for(const l of ['40','ДОМИКС','ЗОЛОТОЙ ШАМПУР','Пятёрочка'])assert.ok(labels.includes(l),l)
const bays=bays94(r)
for(const [i,[x,z,yaw]] of bays.entries()){
 assert.ok(Number.isFinite(x+z+yaw))
 assert.ok(trees.every(([u,v])=>Math.hypot(x-u,z-v)>3))
 assert.ok(bays.slice(i+1).every(([u,v])=>Math.hypot(x-u,z-v)>2.6))
 const [u,,a]=edge94(r,-z,0)
 assert.ok(Math.abs((x-u)*Math.sin(a))>7.45)
}
let depth=0
const finite=(...a)=>assert.ok(a.every(Number.isFinite))
const c={save(){depth++},restore(){depth--},translate:finite,rotate:finite,fillRect:finite,moveTo:finite,lineTo:finite,beginPath(){},closePath(){},fill(){}}
for(const paint of [paint94,paintGrand94,paintGrill76,paintDom98]){
 paint(c,r)
 assert.equal(depth,0)
}
console.log(trees.length,'trees,',bays.length,'parking spaces,',labels.length,'labels')

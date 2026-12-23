import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {verge} from '../docs/pobedy45.js'
import {cafe77} from '../docs/cafe77.js'
import {kit85} from '../docs/kit85.js'
import {market68} from '../docs/market68.js'
import {pobedy77} from '../docs/pobedy77.js'
const {r}=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const signs=[]
let trees=0
for(const build of [pobedy77,cafe77,kit85,market68]){
 let count=0
 build(studio(null,{
  part(geo,shape,m,col,layer){
   assert.ok(m.every(Number.isFinite))
   count++
   if(build!==pobedy77||layer!=='trees'||geo!=='cyl')return
   const n=-m[14],[x,,a]=verge(r,n,0),w=(m[12]-x)*-Math.sin(a)
   assert.ok(Math.abs(w)>7.15)
   assert.ok([2685,2707,3075,3107].every(v=>Math.abs(v-n)>9))
   assert.ok(w>0||n<2644||n>2686)
   assert.ok(w<0||n<3110||n>3138)
   assert.ok(w>0||n<3038||n>3053)
   trees++
  },
  sign(layer,far,x,y,z,a,w,h,label){
   assert.ok(Number.isFinite(x+y+z+a+w+h))
   signs.push(label)
  }
 }),()=>0,r)
 assert.ok(count>30,build.name)
}
assert.ok(trees>100)
for(const s of ['ФИТНЕС','DAVAi COFFEE','100 м','40'])assert.ok(signs.includes(s),s)
console.log(trees,'trees,',signs.length,'signs')

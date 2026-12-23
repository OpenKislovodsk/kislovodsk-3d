import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {pobedy45,verge} from '../docs/pobedy45.js'
import {stops45} from '../docs/stops45.js'
import {sport14} from '../docs/sport14.js'
import {fence43,mchsGate} from '../docs/fence43.js'
import {fuel43} from '../docs/fuel43.js'

const {r}=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
let trunks=0,signs=[]
for(const build of [pobedy45,stops45,sport14,fence43,mchsGate,fuel43]){
 let count=0
 build(studio(null,{
  part(geo,shape,m,col,layer){
   assert.ok(m.every(Number.isFinite))
   count++
   if(layer!=='trees'||build!==pobedy45||m[13]>4||geo!=='cyl'||m[5]<1.9)return
   const n=-m[14], [x,,yaw]=verge(r,n,0),w=(m[12]-x)*-Math.sin(yaw)
   assert.ok(Math.abs(w)>7,'Tree in carriageway')
   assert.ok(n<2055||n>2089,'Tree on bridge')
   assert.ok(w<0||n<1984||n>2028,'Tree at fuel station')
   assert.ok(w<0||Math.abs(n-2555)>3,'Tree in gate')
   trunks++
  },
  sign(layer,far,x,y,z,a,w,h,label){
   assert.ok(Number.isFinite(x+y+z+a+w+h))
   signs.push(label)
  }
 }),()=>0,r)
 assert.ok(count>100,build.name)
}
assert.ok(trunks>90)
assert.ok(signs.includes('300 м')&&signs.includes('P'))
assert.equal(signs.filter(t=>t==='40').length,2)
console.log(trunks,'trees along Pobedy')

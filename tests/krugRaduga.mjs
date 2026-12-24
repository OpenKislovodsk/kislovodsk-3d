import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {krugozor} from '../docs/krugozor.js'
import {raduga} from '../docs/raduga.js'
import {decodeModel,restoreModel} from '../docs/model-library.js'

const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 return ((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
}
function record(run){
 const parts=[],signs=[]
 const art=studio(null,{
  part(geo,g,m){
   assert.ok(g&&m.every(Number.isFinite))
   parts.push({geo,x:m[12],z:m[14],y:m[13],h:m[5]})
  },
  sign(layer,far,x,y,z,a,w,h,title){signs.push(title)}
 })
 run(art)
 return {parts,signs}
}
const main=record(art=>krugozor(art,height))
const asset=decodeModel(Uint8Array.from(read('monuments/krugozor.glb')).buffer)
const restored=record(art=>restoreModel(art,asset,702,height(702,-730),-730))
assert.deepEqual(restored.signs,main.signs)
assert.equal(main.parts.length,restored.parts.length)
assert.ok(main.parts.some(p=>p.x<605&&p.z< -727&&p.y-height(p.x,p.z)>18))
assert.ok(main.parts.some(p=>p.x>687&&p.z< -719&&p.y-height(p.x,p.z)>21))
assert.ok(main.parts.some(p=>Math.hypot(p.x-621,p.z+755)<1&&p.geo==='cyl'))
const {parts,signs}=record(art=>raduga(art,height))
assert.ok(signs.includes('Радуга'))
assert.ok(parts.some(p=>p.x>305&&p.z< -699&&p.y-height(p.x,p.z)>7))
assert.ok(parts.some(p=>p.x<282&&p.z< -720&&p.y-height(p.x,p.z)>17))
assert.ok(parts.some(p=>Math.hypot(p.x-261,p.z+718)<1&&p.geo==='cyl'&&p.h>3))
const pillars=parts.filter(p=>p.geo==='cyl'&&p.h>4.2&&p.h<4.3)
assert.equal(pillars.length,12)
assert.ok(parts.some(p=>p.geo==='mansard'&&p.z> -691))
console.log('Krugozor GLB and fallback, terraces, Raduga entrance, courtyard, gallery and wings passed')

import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {dress} from '../docs/architecture.js'
import {studio} from '../docs/studio.js'
import {terrainSurface} from '../docs/clearance.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places),entry=atlas.facades.get(1775)
test('The villa and the boarding house retain separate entries and camera positions',()=>{
 assert.equal(entry.rec.code,'p4')
 assert.equal(entry.rec.i,4)
 assert.equal(places[4][0],'Дача Шаляпина')
 assert.deepEqual(places[4].slice(1,3),[236,-101])
 assert.equal(atlas.facades.get(1797).rec.code,'r33')
 assert.ok(entry.rec.r<65&&entry.rec.a<0)
})

test('Museum glass, spire, porch and garden follow the recorded site on the slope',()=>{
 const parts=[],signs=[]
 const art=studio(null,{
  part(geo,g,m,color,layer,far){
   assert.ok(g&&m.every(Number.isFinite))
   parts.push({geo,x:m[12],y:m[13],z:m[14],color,layer,far})
  },
  sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text})}
 })
 const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
 const sample=(x,z)=>grid[(450+z/20)*801+400+x/20]/10-880
 const ground=(x,z)=>terrainSurface(sample,x,z)
 const b=city.b[1775],a=b[5],ys=[]
 for(let j=0;j<a.length-2;j+=2)ys.push(ground(a[j],a[j+1]))
 const base=ys.reduce((s,y)=>s+y,0)/ys.length
 dress(art,entry,b,1775,base,base+b[1],ground)
 assert.ok(parts.length>500&&parts.length<2500)
 assert.ok(parts.every(o=>o.layer==='public'&&o.x>210&&o.x<257&&o.z>-130&&o.z< -80))
 assert.ok(parts.some(o=>o.geo==='spire'&&o.x<226&&o.y>base+11))
 assert.ok(parts.some(o=>o.color==='#8f3832'&&o.x<226))
 assert.ok(parts.some(o=>o.color==='#c9af91'&&o.z< -120))
 assert.equal(signs[0].text,'МУЗЕЙ')
 assert.ok(entry.rec.top>13)
})

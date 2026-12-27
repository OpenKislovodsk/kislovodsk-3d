import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {greenPark} from '../docs/shaumyan-clinic.js'

test('Green Park: every upper railing rests on its own terrace',()=>{
 const city=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
 const slabs=[],rails=[]
 const art=studio(null,{
  part(geo,shape,m){
   if(geo!=='box'||m[13]<29)return
   const width=Math.hypot(m[0],m[2])
   if(Math.abs(width-16.4)<.001&&m[5]===.31)slabs.push(m.slice())
   if(Math.abs(width-16)<.001&&m[5]===.93)rails.push(m.slice())
  },
  sign(){}
 })
 greenPark(art,city.b[3124],0,6.7,()=>0)
 assert.equal(slabs.length,10)
 assert.equal(rails.length,10)
 for(const rail of rails){
  const slab=slabs.find(m=>Math.abs(m[13]+.5-rail[13])<.001&&Math.hypot(m[12]-rail[12],m[14]-rail[14])<8)
  assert.ok(slab)
  const depth=Math.hypot(slab[8],slab[10])
  const front=((rail[12]-slab[12])*slab[8]+(rail[14]-slab[14])*slab[10])/depth
  assert.ok(Math.abs(front-(depth/2-.18))<.001)
 }
})

import assert from 'node:assert/strict'
import {studio} from '../docs/studio.js'
import {venice} from '../docs/venice.js'

const parts=[],labels=[]
const art=studio(null,{
 part(shape,geometry,m,color){
  assert.ok(m.every(Number.isFinite))
  parts.push({shape,color,x:m[12],y:m[13],z:m[14]})
 },
 sign(layer,far,x,y,z,a,w,h,text){labels.push(text)}
})
venice(art,()=>0)
assert.equal(labels.filter(text=>text==='PANinter').length,1)
assert.ok(!labels.includes('ВЕНЕЦИЯ'))
assert.ok(labels.includes('КОФЕЙНЫЙ ДОМ'))
const stone=parts.filter(p=>p.x< -290 && p.z> -478 && p.z< -411)
assert.equal(stone.filter(p=>p.color==='#9f3b31').length,3)
assert.equal(stone.filter(p=>p.shape==='cyl'&&p.color==='#394752').length,4)
assert.equal(stone.filter(p=>p.color==='#b5a58e').length,6)
assert.ok(stone.filter(p=>p.color==='#b5a58e').every(p=>p.x< -293 && p.z> -460 && p.z< -453))
const hotel=parts.filter(p=>p.x< -270 && p.z< -460)
const clocks=hotel.filter(p=>p.shape==='cyl'&&p.color==='#485055'&&p.y>10)
assert.equal(clocks.length,2)
assert.ok(clocks.some(p=>p.z< -500)&&clocks.some(p=>p.z> -490))

assert.equal(labels.filter(text=>text==='СОФИЯ').length,1)
assert.ok(parts.some(p=>p.shape==='mansard'&&p.x> -240&&p.x< -220&&p.z> -453&&p.z< -438))

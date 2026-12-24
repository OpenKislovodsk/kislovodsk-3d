import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {mayrveda,mayrvedaGrade,prepareMayrveda} from '../docs/mayrveda.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places)
const outline=city.b[2755][5]
prepareMayrveda(city,atlas,places)
const rec=atlas.keys.get('mayrveda')
assert.equal(city.b[2755][5],outline)
assert.equal(city.b[2755][0],'spa')
assert.equal(atlas.index.get(rec.i),rec)
assert.deepEqual(places[rec.i],[rec.n,rec.x,rec.z,'spa'])
assert.equal(places.filter(p=>p[0]===rec.n).length,1)
assert.equal(mayrvedaGrade(650,-610,12),12)

const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const raw=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return mayrvedaGrade(x,z,raw)
}
const signs=[],parts=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({geo,x:m[12],y:m[13],z:m[14],width:Math.hypot(m[0],m[2]),length:Math.hypot(m[8],m[10]),color,layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text,a})}
})
mayrveda(art,height)
assert.equal(signs.length,2)
assert.ok(signs.every(p=>p.text==='MAYRVEDA'&&p.x<690&&p.z< -550&&Math.sin(p.a)>.8))
assert.ok(signs.some(p=>p.y-height(p.x,p.z)>13))
assert.ok(signs.some(p=>p.y-height(p.x,p.z)<5))
const water=parts.filter(p=>p.layer==='water')
assert.equal(water.length,1)
const [pool]=water
assert.ok(pool.x>715&&pool.z< -570&&pool.y>height(pool.x,pool.z))
assert.ok(Math.abs(pool.width-4)<.01&&Math.abs(pool.length-9)<.01)
assert.ok(parts.some(p=>p.geo==='mansard'&&p.z< -570))
assert.ok(parts.some(p=>p.geo==='mansard'&&p.z> -520))
assert.ok(parts.some(p=>p.layer==='trees'&&p.x<690&&p.z< -550))
assert.ok(parts.filter(p=>p.geo==='cyl'&&p.color==='#f5f3ec'&&p.x<703&&p.y>height(p.x,p.z)+3).length>=24)
console.log('MAYRVEDA: вход, террасы, двор, бассейн, скатные крыши, рельеф и адресная карточка')

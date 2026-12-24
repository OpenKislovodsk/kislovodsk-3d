import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {leninSanatoria,prepareLeninSanatoria,leninSanatoriaGrade,leninSanatoriumBuildings} from '../docs/leninSanatoria.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places)
const original=new Map([...leninSanatoriumBuildings].map(id=>[id,city.b[id][5]]))
prepareLeninSanatoria(city,atlas,places)
for(const [id,outline] of original){
 assert.equal(city.b[id][5],outline)
 assert.equal(city.b[id][0],'spa')
}
for(const key of ['r11','r24','r25','r41']){
 const rec=atlas.keys.get(key)
 assert.deepEqual(places[rec.i],[rec.n,rec.x,rec.z,'spa'])
}
assert.equal(city.b[1532][2],12)
assert.equal(city.b[1630][2],9)
assert.equal(city.b[1700][2],7)
assert.equal(leninSanatoriaGrade(640,-380,-14),-14)
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const raw=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return leninSanatoriaGrade(x,z,raw)
}
const parts=[],signs=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({geo,x:m[12],y:m[13],z:m[14],h:m[5],color,layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text,a})}
})
leninSanatoria(art,height,city)
for(const [name,x,z] of [['КИРОВА',1214,-94],['Димитрова',1221,8],['ГОРЬКОГО',190,132],['СЕМАШКО',269,-161]]){
 assert.ok(signs.some(p=>p.text.includes(name)&&Math.hypot(x-p.x,z-p.z)<3),name)
}
assert.ok(parts.filter(p=>p.geo==='cyl'&&p.x>1200&&p.z< -90&&p.h>10).length>=13)
assert.ok(parts.some(p=>p.geo==='box'&&p.z<30&&p.z> -20&&p.x>1190&&p.x<1250&&p.h>40))
assert.ok(parts.some(p=>p.geo==='box'&&p.x<200&&p.x>160&&p.z>100&&p.z<150&&p.h>30))
assert.ok(parts.some(p=>p.geo==='box'&&p.x<280&&p.x>245&&p.z< -140&&p.z> -165&&p.h>20))
assert.ok(parts.some(p=>p.layer==='land'&&p.geo==='cup'&&p.x>1180&&p.z< -60))
console.log('Кирова, Димитрова, Горького и Семашко: корпуса, входы, дворы, рельеф и названия')

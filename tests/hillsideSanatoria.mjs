import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {studio} from '../docs/studio.js'
import {hillsideBuildings,hillsideSanatoria,hillsideSanatoriaGrade,prepareHillsideSanatoria} from '../docs/hillsideSanatoria.js'

const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places)
const sem=city.b[2488].slice()
prepareHillsideSanatoria(city,atlas,places)
assert.equal(hillsideBuildings.has(2488),false)
assert.deepEqual(city.b[2488],sem)
assert.equal(hillsideBuildings.has(1805),false)
assert.equal(city.b[2687][2],7)
assert.equal(city.b[2688][2],3)
const zarya=[...atlas.facades].filter(([,entry])=>entry.rec.code==='r46')
assert.equal(zarya.length,3)
assert.ok(zarya.every(([id])=>hillsideBuildings.has(id)))
for(const key of ['r46','r48','r61','r64']){
 const rec=atlas.keys.get(key)
 assert.deepEqual(places[rec.i],[rec.n,rec.x,rec.z,'spa'])
}
assert.equal(hillsideSanatoriaGrade(244,-3371,-101),-101)
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const raw=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return hillsideSanatoriaGrade(x,z,raw)
}
const parts=[],signs=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({geo,x:m[12],y:m[13],z:m[14],h:m[5],color,layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text,a})}
})
hillsideSanatoria(art,height,city)
for(const [label,x,z] of [['Заря',1621,1819],['ЭЛЬБРУС',599,948],['СОСНОВАЯ РОЩА',502,332]]){
 assert.ok(signs.some(p=>p.text.includes(label)&&Math.hypot(x-p.x,z-p.z)<4),label)
}
assert.ok(parts.filter(p=>p.geo==='cyl'&&p.h>7&&p.z>930&&p.z<1000).length>=30)
assert.ok(parts.some(p=>p.layer==='land'&&p.geo==='cyl'&&p.x===1612&&p.z===1872))
assert.ok(parts.some(p=>p.geo==='box'&&p.h>25&&p.x>1640&&p.z>1800))
assert.ok(parts.some(p=>p.geo==='mansard'&&p.x===632&&p.z===-60))
assert.ok(parts.some(p=>p.geo==='mansard'&&p.x>478&&p.z>300&&p.z<342))
console.log('Заря, Эльбрус, Сосновая роща и Октябрь: фасады, входы, адреса и корпуса')

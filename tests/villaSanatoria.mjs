import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {prepareVillaSanatoria,villaSanatoriumFacade,villaSanatoriumGrade,villaSanatoriumClear} from '../docs/villaSanatoria.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places),codes=['r1','r12','r66']
const oldIds=codes.map(key=>atlas.keys.get(key).i)
prepareVillaSanatoria(city,atlas,places)
for(const [i,key] of codes.entries()){
 const rec=atlas.keys.get(key)
 assert.equal(rec.i,oldIds[i])
 assert.deepEqual(places[rec.i].slice(1,3),[rec.x,rec.z])
}

const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const y=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return villaSanatoriumGrade(x,z,y)
}
const signs=[],parts=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({geo,x:m[12],y:m[13],z:m[14],h:Math.abs(m[5]),color,layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text})}
})
for(const [id,floors] of [[3128,4],[13740,2],[2716,2],[15,8],[1641,5],[1815,4],[2888,7]]){
 const b=city.b[id],entry=atlas.facades.get(id)
 assert.equal(b[2],floors)
 const a=b[5],heights=[]
 for(let i=0;i<a.length-2;i+=2)heights.push(height(a[i],a[i+1]))
 const base=heights.reduce((v,h)=>v+h,0)/heights.length
 const start=parts.length
 assert.ok(villaSanatoriumFacade(art,entry,b,id,base,base+b[1],height))
 assert.ok(parts.length>start+40)
 assert.ok(parts.slice(start).some(p=>p.layer==='spa'&&p.y>base+b[1]-1.5))
}
assert.ok(!villaSanatoriumFacade(art,{},city.b[2],2,0,10,height))
assert.equal(city.b[15][4],'улица Чкалова 75')
assert.match(atlas.keys.get('r12').alias,/Горького 1 улица Чкалова 75/)
assert.ok(signs.some(s=>s.text==='ВИЛЛА АРНЕСТ'))
assert.ok(signs.some(s=>s.text==='ВЕРНИСАЖ'))
assert.ok(signs.some(s=>s.text==='ЦЕНТРОСОЮЗ · КИСЛОВОДСК'))
assert.equal(parts.filter(p=>p.geo==='box'&&p.color==='#4ba6c3').length,2)
assert.ok(parts.some(p=>p.x>1930&&p.x<1985&&p.z>1893&&p.z<1950&&p.color==='#417063'&&p.geo==='orb'))
assert.ok(parts.some(p=>p.x> -435&&p.x< -400&&p.z> -765&&p.z< -730&&p.y> -20))
assert.equal(villaSanatoriumGrade(100,100,0),0)
assert.ok(villaSanatoriumClear(367,390))
assert.ok(villaSanatoriumClear(1978,1966))
assert.ok(!villaSanatoriumClear(1300,-320))
assert.equal(villaSanatoriumGrade(-430,-751,0),-52.8)
console.log('Вилла Арнест, Вернисаж и Центросоюз — проверены адреса, фасады, переходы и бассейны')

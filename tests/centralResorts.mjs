import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {prepareCentralResorts,centralResortFacade,centralResortGrade} from '../docs/centralResorts.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places),codes=['r13','r16']
const oldIds=codes.map(key=>atlas.keys.get(key).i)
prepareCentralResorts(city,atlas,places)
for(const [i,key] of codes.entries()){
 const rec=atlas.keys.get(key)
 assert.equal(rec.i,oldIds[i])
 assert.deepEqual(places[rec.i].slice(1,3),[rec.x,rec.z])
}

const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const y=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return centralResortGrade(x,z,y)
}
const signs=[],parts=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({geo,x:m[12],y:m[13],z:m[14],h:Math.abs(m[5]),color,layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text})}
})
for(const id of [1642,1524,1526,1824,176,3658]){
 const b=city.b[id],entry=atlas.facades.get(id)
 const a=b[5],heights=[]
 for(let i=0;i<a.length-2;i+=2)heights.push(height(a[i],a[i+1]))
 const base=heights.reduce((sum,h)=>sum+h,0)/heights.length
 const start=parts.length
 assert.ok(centralResortFacade(art,entry,b,id,base,base+b[1]))
 assert.ok(parts.slice(start).some(p=>p.y>base+b[1]-1))
}
assert.equal(centralResortGrade(141,401,6),-8)
assert.equal(centralResortGrade(1000,300,6),6)
assert.deepEqual(signs.map(s=>s.text),['ИСТОЧНИК','ВОЕННЫЙ САНАТОРИЙ'])
assert.ok(parts.some(p=>p.x<147&&p.z>389&&p.z<417&&p.color==='#5d794b'))
assert.ok(parts.some(p=>p.x>707&&p.x<714&&p.z> -205&&p.geo==='cyl'))
assert.ok(!centralResortFacade(art,{},city.b[2],2,0,10))
console.log('Источник и военный санаторий — фасады, подъезды и двор')

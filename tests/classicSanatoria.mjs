import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {prepareClassicSanatoria,classicSanatoriumFacade} from '../docs/classicSanatoria.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places),codes=['r37','r55','r58','r59','r51']
const oldIds=codes.map(key=>atlas.keys.get(key).i)
prepareClassicSanatoria(city,atlas,places)
for(const [i,key] of codes.entries()){
 const rec=atlas.keys.get(key)
 assert.equal(rec.i,oldIds[i])
 assert.deepEqual(places[rec.i].slice(1,3),[rec.x,rec.z])
}

const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const y=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return y
}
const signs=[],parts=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({geo,x:m[12],y:m[13],z:m[14],h:Math.abs(m[5]),color,layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text})}
})
for(const [id,floors] of [[1722,4],[1729,5],[1735,3],[1742,2],[2830,1],[2836,1],
 [12646,4],[3343,3],[2761,3],[1637,3],[1632,3],[3827,2],[1623,4],[3562,5],[3558,2],[3559,2],[3560,2],[3561,2]]){
 const b=city.b[id],entry=atlas.facades.get(id)
 assert.equal(b[2],floors)
 const a=b[5],heights=[]
 for(let i=0;i<a.length-2;i+=2)heights.push(height(a[i],a[i+1]))
 const base=heights.reduce((v,h)=>v+h,0)/heights.length
 const start=parts.length
 assert.ok(classicSanatoriumFacade(art,entry,b,id,base,base+b[1],height))
 assert.ok(parts.length>start+40)
 assert.ok(parts.slice(start).some(p=>p.layer==='spa'&&p.y>base+b[1]-1.5))
}
assert.ok(!classicSanatoriumFacade(art,{},city.b[2],2,0,10,height))
assert.deepEqual(signs.map(s=>s.text),['САНАТОРИЙ КАВКАЗ','РОДИНА · 1 КОРПУС','СМЕНА','КИСЛОВОДСК','САМАРА'])
assert.equal(parts.filter(p=>p.geo==='cyl'&&p.color==='#78b3be').length,2)
assert.ok(parts.some(p=>p.x>800&&p.x<890&&p.z> -290&&p.z< -275&&p.color==='#426693'))
assert.ok(parts.some(p=>p.x< -84&&p.x> -90&&p.z>1066&&p.z<1078&&p.geo==='cup'))
assert.ok(parts.some(p=>p.x>1000&&p.x<1040&&p.z> -226&&p.z< -205&&p.geo==='cyl'))
console.log('Кавказ, Родина, Смена, Кисловодск и Самара — проверены фасады, этажность и дворы')

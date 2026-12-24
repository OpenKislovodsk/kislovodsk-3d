import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {prepareParkSanatoria,parkSanatoriumFacade,parkSanatoriumGrade} from '../docs/parkSanatoria.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places),codes=['r3','r31','r39','r40']
const oldIds=codes.map(key=>atlas.keys.get(key).i)
prepareParkSanatoria(city,atlas,places)
for(const [i,key] of codes.entries()){
 const rec=atlas.keys.get(key)
 assert.equal(rec.i,oldIds[i])
 assert.deepEqual(places[rec.i].slice(1,3),[rec.x,rec.z])
}

const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const y=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return parkSanatoriumGrade(x,z,y)
}
const signs=[],parts=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({geo,x:m[12],y:m[13],z:m[14],h:Math.abs(m[5]),color,layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({x,y,z,text})}
})
for(const [id,floors] of [[148,9],[4527,2],[4528,2],[1723,3],[2282,9],[1726,5],[15085,2],[1633,11],[2684,3],[3230,3]]){
 const b=city.b[id],entry=atlas.facades.get(id)
 assert.equal(b[2],floors)
 const a=b[5],heights=[]
 for(let i=0;i<a.length-2;i+=2)heights.push(height(a[i],a[i+1]))
 const base=heights.reduce((v,h)=>v+h,0)/heights.length
 const start=parts.length
 assert.ok(parkSanatoriumFacade(art,entry,b,id,base,base+b[1],height))
 assert.ok(parts.length>start+40)
 assert.ok(parts.slice(start).some(p=>p.layer==='spa'&&p.y>base+b[1]-1.5))
}
assert.equal(parkSanatoriumGrade(640,982,7),7)
assert.equal(parkSanatoriumGrade(752,1252,5),13.8)
assert.ok(!parkSanatoriumFacade(art,{},city.b[2],2,0,10,height))
assert.deepEqual(signs.map(s=>s.text),['САНАТОРИЙ «РОССИЯ»','РОССИЯ','САНАТОРИЙ «РОДНИК»','УЗБЕКИСТАН','САНАТОРИЙ ЛУЧ','САНАТОРИЙ «ЛУЧ»'])
assert.equal(parts.filter(p=>p.geo==='cyl'&&p.color==='#70b1c3').length,3)
assert.ok(parts.some(p=>p.x>700&&p.x<830&&p.z>1230&&p.z<1270&&p.y>31))
assert.ok(parts.some(p=>p.x< -82&&p.x> -120&&p.z>600&&p.z<670&&p.color==='#548487'))
assert.ok(parts.some(p=>p.x>0&&p.x<70&&p.z>200&&p.z<280&&p.geo==='cyl'&&p.color==='#ac5043'))
console.log('Россия, Родник, Узбекистан и Луч — проверены фасады, этажность, надписи и дворы')

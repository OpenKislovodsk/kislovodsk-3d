import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {krugozor,krugozorGrade,krugozorClear,paintKrugozor} from '../docs/krugozor.js'
import {kavkazHotel,kavkazGrade,prepareKavkazHotel} from '../docs/kavkazHotel.js'
import {raduga} from '../docs/raduga.js'
import {decodeModel,restoreModel} from '../docs/model-library.js'

const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 return ((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
}
function record(run){
 const parts=[],signs=[]
 const art=studio(null,{
  part(geo,g,m,color){
   assert.ok(g&&m.every(Number.isFinite))
   parts.push({geo,color,x:m[12],z:m[14],y:m[13],h:m[5]})
  },
  sign(layer,far,x,y,z,a,w,h,title){signs.push(title)}
 })
 run(art)
 return {parts,signs}
}
const krugHeight=(x,z)=>krugozorGrade(x,z,height(x,z))
const main=record(art=>krugozor(art,krugHeight))
const asset=decodeModel(Uint8Array.from(read('monuments/krugozor.glb')).buffer)
const restored=record(art=>restoreModel(art,asset,702,krugHeight(702,-730),-730))
assert.deepEqual(restored.signs,main.signs)
assert.ok(main.signs.includes('БЮВЕТ'))
assert.ok(krugozorClear(641,-768))
assert.ok(krugozorClear(674,-694))
assert.ok(!krugozorClear(720,-788))
let strokes=0
paintKrugozor({save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},stroke(){strokes++}})
assert.ok(strokes>=24)
for(const [x,z] of [[664,-710.5],[645,-711],[649,-738],[565,-797],[612,-719],[675,-690]]){
 assert.ok(main.parts.some(p=>Math.hypot(p.x-x,p.z-z)<1&&p.geo==='box'&&p.h>3))
}
assert.equal(main.parts.filter(p=>p.geo==='box'&&p.color==='#59aec4'&&p.x>620&&p.x<655&&p.z< -754&&p.z> -777).length,2)
assert.equal(main.parts.length,restored.parts.length)
assert.ok(main.parts.some(p=>p.x<605&&p.z< -727&&p.y-height(p.x,p.z)>18))
assert.ok(main.parts.some(p=>p.x>687&&p.z< -719&&p.y-height(p.x,p.z)>21))
assert.ok(main.parts.some(p=>Math.hypot(p.x-621,p.z+755)<1&&p.geo==='cyl'))
const {parts,signs}=record(art=>raduga(art,height))
assert.ok(signs.includes('Радуга'))
assert.ok(parts.some(p=>p.x>305&&p.z< -699&&p.y-height(p.x,p.z)>7))
assert.ok(parts.some(p=>p.x<282&&p.z< -720&&p.y-height(p.x,p.z)>17))
assert.ok(parts.some(p=>Math.hypot(p.x-261,p.z+718)<1&&p.geo==='cyl'&&p.h>3))
const pillars=parts.filter(p=>p.geo==='cyl'&&p.h>4.2&&p.h<4.3)
assert.equal(pillars.length,12)
assert.ok(parts.some(p=>p.geo==='mansard'&&p.z> -691))
console.log('Krugozor GLB and fallback, terraces, Raduga entrance, courtyard, gallery and wings passed')

const hotel=record(art=>kavkazHotel(art,(x,z)=>kavkazGrade(x,z,height(x,z))))
assert.ok(hotel.signs.includes('ГОСТИНИЦА    КАВКАЗ'))
assert.ok(hotel.parts.some(p=>p.y>48&&p.x>750&&p.x<810&&p.z> -640&&p.z< -570))
const city=JSON.parse(read('city.json')),places=[['проспект Дзержинского 24',783,-600,'pin']]
const atlas={keys:new Map(),index:new Map(),records:[]}
prepareKavkazHotel(city,atlas,places)
assert.equal(places.length,1)
assert.equal(places[0][0],'Гостиница «Кавказ»')
assert.equal(atlas.keys.get('kavkazHotel').k,'hotel')
assert.equal(city.b[2819][2],15)
assert.equal(kavkazGrade(600,-600,1),1)
assert.equal(krugozorGrade(710,-653,2),2)

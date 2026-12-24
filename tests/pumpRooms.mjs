import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pumpRooms,pumpRoomGrade} from '../docs/pumpRooms.js'
import {studio} from '../docs/studio.js'

const grid=new Int16Array(Uint8Array.from(readFileSync(new URL('../docs/elevation.bin',import.meta.url))).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const dem=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return pumpRoomGrade(x,z,dem)
}
const parts=[],signs=[]
const art=studio(null,{
 part(shape,g,m,col,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({shape,x:m[12],y:m[13],z:m[14],width:Math.hypot(...m.slice(0,3)),layer})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({text,x,y,z,a})}
})
pumpRooms(art,height)
const domes=parts.filter(p=>p.layer==='public'&&p.shape==='orb'&&p.width>5)
assert.equal(domes.length,3)
assert.equal(domes.filter(p=>Math.hypot(p.x-921,p.z+133)<11).length,2)
assert.ok(domes.some(p=>Math.hypot(p.x+25,p.z+725)<1))
const canopy=parts.filter(p=>p.shape==='cyl'&&p.width>23&&Math.hypot(p.x+170,p.z+367)<2)
assert.ok(canopy.length>0&&canopy.every(p=>p.y-height(p.x,p.z)>5))
const sign=signs.find(s=>s.text==='БЮВЕТ № 23')
assert.ok(sign.x> -20&&sign.z< -721&&sign.z> -729&&Math.sin(sign.a)<-.9)
assert.ok(signs.some(s=>s.text.includes('№ 5')&&s.z> -361))
assert.deepEqual(new Set(signs.filter(s=>s.x>910).map(s=>s.text)),new Set(['СЛАВЯНОВСКАЯ','ЕССЕНТУКИ-4','НАРЗАН']))
assert.equal(pumpRoomGrade(0,0,45),45)
assert.ok(parts.every(p=>Math.hypot(p.x-1354,p.z+265)>40))
console.log('Три питьевых бювета, два купола над Ребровским, фасады и подписи проверены')

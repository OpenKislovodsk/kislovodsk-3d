import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {decodeModel} from '../docs/model-library.js'
import {prepareHillSanatoria,hillSanatoriumFacade,hillSanatoriumGrade,emergencyCenter} from '../docs/hillSanatoria.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const dem=((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
 return hillSanatoriumGrade(x,z,dem)
}
const rows=[[1738,1719,1736,1739,1741,3326],[1806],[1825],[]]
const keys=new Map(),facades=new Map(),places=rows.map(()=>['',0,0])
for(const [i,code] of ['r30','r34','r35','r6'].entries()){
 const rec={code,i,n:code}
 keys.set(code,rec)
 for(const id of rows[i])facades.set(id,{rec})
}
prepareHillSanatoria(city,{keys,facades},places)
const parts=[],signs=[]
const art=studio(null,{
 part(shape,g,m,col,layer){
  assert.ok(g&&m.every(Number.isFinite))
  parts.push({shape,x:m[12],y:m[13],z:m[14],layer,col})
 },
 sign(layer,far,x,y,z,a,w,h,text){signs.push({text,x,y,z,a})}
})
for(const [id,entry] of facades){
 const b=city.b[id],a=b[5]
 const samples=[]
 for(let i=0;i<a.length-2;i+=2)samples.push(height(a[i],a[i+1]))
 const base=samples.reduce((s,v)=>s+v,0)/samples.length
 const start=parts.length
 assert.ok(hillSanatoriumFacade(art,entry,b,id,base,base+b[1],height))
 assert.ok(parts.length>start)
 assert.equal(b[0],'spa')
 assert.equal(b[3],'model')
}
assert.ok(parts.some(p=>p.shape==='orb'&&p.col==='#864134'&&p.z>165))
assert.ok(parts.some(p=>p.shape==='ringRoof'&&p.z>1645&&p.z<1655))
assert.equal(parts.filter(p=>p.col==='#ab6554'&&p.layer==='land').length,3)
assert.equal(city.b[1825][2],9)
assert.ok(signs.some(s=>s.text==='АРНИКА'&&s.z< -215&&Math.cos(s.a)<-.9))
assert.ok(signs.some(s=>s.text==='ПИКЕТ'&&s.x>1100))
assert.ok(signs.some(s=>s.text==='ФАКЕЛ'&&s.z>165))
const previous=parts.length
emergencyCenter(art,height)
const model=decodeModel(Uint8Array.from(read('monuments/emergency.glb')).buffer)
assert.equal(model.groups.reduce((n,g)=>n+g.pos.length/3,0),parts.length-previous)
assert.equal(model.signs.filter(s=>s[8]==='МЧС РОССИИ').length,1)
assert.ok(parts.some(p=>p.shape==='orb'&&p.z< -2480&&p.z> -2530&&p.y-height(p.x,p.z)>16))
assert.equal(hillSanatoriumGrade(0,0,44),44)
console.log('Фасады «Пикета», «Факела», «Арники» и центра МЧС проверены')

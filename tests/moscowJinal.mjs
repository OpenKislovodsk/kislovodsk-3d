import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {register} from '../docs/catalog.js'
import {studio} from '../docs/studio.js'
import {terrainSurface} from '../docs/clearance.js'
import {prepareMoscowJinal,moscowJinalFacade,moscowJinalGround,moscowJinalGrade} from '../docs/moscowJinal.js'

const load=name=>read(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(load('city.json')),places=JSON.parse(load('places.json'))
const map=JSON.parse(load('map.json'))
const dem=new Int16Array(Uint8Array.from(load('elevation.bin')).buffer)
const height=(x,z)=>moscowJinalGrade(x,z,dem[400+Math.round(x/20)+801*(450+Math.round(z/20))]/10-880)
const atlas=register(city,places)
const ids=['r42','r44'].map(key=>atlas.keys.get(key).i)
const start=city.b.length
prepareMoscowJinal(city,atlas)
assert.deepEqual(['r42','r44'].map(key=>atlas.keys.get(key).i),ids)
for(const key of ['r42','r44']){
 const rec=atlas.keys.get(key)
 assert.deepEqual(places[rec.i].slice(1,3),[rec.x,rec.z])
}
assert.equal(city.b.length,start+6)
assert.equal(city.b[4601][2],4)
assert.equal(city.b[2625][2],6)
const captions=[],parts=[]
const art=studio(null,{
 part(geo,g,m,color,layer){
  assert.ok(g&&m.every(Number.isFinite))
  assert.ok(['spa','trees'].includes(layer))
  parts.push([m[12],m[13],m[14]])
 },
 sign(layer,far,x,y,z,a,w,h,text){
  assert.ok(Number.isFinite(x+y+z+a+w+h))
  captions.push(text)
 }
})
const covered=new Set()
for(const [id,entry] of atlas.facades){
 if(!['r42','r44'].includes(entry.rec.code))continue
 const b=city.b[id],poly=b[5]
 assert.deepEqual(poly.slice(0,2),poly.slice(-2))
 const {campus}=entry
 const base=campus?height(campus.x,campus.z):height(...poly)
 assert.ok(moscowJinalFacade(art,entry,b,id,base,base+b[1],height))
 covered.add(id)
}
assert.equal(covered.size,22)
assert.ok(captions.includes('МОСКВА')&&captions.includes('БЮРО РАЗМЕЩЕНИЯ'))
assert.equal(captions.filter(s=>s.length===1).join(''),'ДЖИНАЛ')
assert.ok(parts.length>4800)
const exterior=parts.length
moscowJinalGround(art,height)
assert.equal(art.seats.length,6)
const road=map.r[2256][2]
for(const [x,y,z] of parts.slice(exterior)){
 if(x>1350||y>height(x,z)+3.5)continue
 for(let i=2;i<road.length;i+=2){
  const px=road[i-2],pz=road[i-1],dx=road[i]-px,dz=road[i+1]-pz
  const t=Math.max(0,Math.min(1,((x-px)*dx+(z-pz)*dz)/(dx*dx+dz*dz)))
  assert.ok(Math.hypot(px+t*dx-x,pz+t*dz-z)>2.4,'Moscow terrace on access lane')
 }
}
for(const {x,z,top} of art.seats)assert.ok(Math.abs(terrainSurface(height,x,z)-top)<1.2)
// The front and rear wings leave a central courtyard free of roof slabs.
const point=[1428+26*Math.sin(.46),-918-26*Math.cos(.46)]
for(const b of city.b.slice(start)){
 const poly=b[5]
 let inside=false
 for(let i=2;i<poly.length;i+=2){
  const x=poly[i-2],z=poly[i-1],X=poly[i],Z=poly[i+1]
  if((z>point[1])!==(Z>point[1])&&point[0]<x+(X-x)*(point[1]-z)/(Z-z))inside=!inside
 }
 assert.ok(!inside)
}
for(const id of [264,1784]){
 const a=map.r[id][2]
 for(let j=0;j<a.length;j+=2)assert.ok(Number.isFinite(height(a[j],a[j+1])))
}
console.log(covered.size,'blocks, open Jinal courtyard, entrance signs and terrace seats checked')

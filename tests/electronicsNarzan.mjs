import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {studio} from '../docs/studio.js'
import {dress} from '../docs/architecture.js'
import * as T from '../docs/three.module.min.js'
import {electronicsNarzanBlocked,electronicsNarzanGrade,electronicsNarzanWater,prepareElectronicsNarzan} from '../docs/electronicsNarzan.js'

const load=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(load('city.json')),places=JSON.parse(load('places.json'))
const dem=new Int16Array(Uint8Array.from(load('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const raw=((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880
 return electronicsNarzanGrade(x,z,raw)
}
const atlas=register(city,places)
prepareElectronicsNarzan(city,atlas)
const captions=[]
for(const id of [1835,2802,2804,2807,15216,15217,15218]){
 const entry=atlas.facades.get(id),b=city.b[id]
 const {x,z}=entry.campus.datum,base=height(x,z)
 assert.deepEqual(places[entry.rec.i].slice(1,3),[entry.rec.x,entry.rec.z])
 let parts=0
 const art=studio(null,{
  part(geo,g,m,color,layer){
   assert.ok(g&&m.every(Number.isFinite),id)
   assert.equal(layer,'spa')
   parts++
  },
  sign(...args){captions.push(args[8])}
 })
 dress(art,entry,b,id,base,base+b[1],height)
 assert.ok(parts>80,id)
}
assert.ok(captions.includes('ЦЕЛЕБНЫЙ НАРЗАН'))
assert.ok(captions.includes('ЭЛЕКТРОНИКА'))
for(const point of [[171,-718],[151,-714],[198,-706]])assert.ok(electronicsNarzanBlocked(...point))
assert.ok(!electronicsNarzanBlocked(167,-699))
assert.equal(electronicsNarzanGrade(167,-687,-43),-43)
const scene=new T.Scene(),art=studio(scene),update=electronicsNarzanWater(scene,height,art)
art.finish()
const jets=scene.children.find(m=>m.isPoints)
update(200,false)
const drops=jets.geometry.getAttribute('position').array
assert.ok(drops.every(Number.isFinite))
const start=drops[1]
update(450,false)
assert.notEqual(drops[1],start)
update(900,true)
assert.ok(!jets.visible)
console.log('Электроника и Целебный Нарзан: 7 корпусов, 2 павильона, фонтан и зимний режим')

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {addAtlasBuildings,addGastello,atlasBuildings} from '../docs/atlasBuildings.js'

const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
const flat=read('map'),city=read('city'),pins=read('places'),flatPins=structuredClone(pins)
const first=city.b.length,firstFlat=flat.b.length,firstPin=pins.length
const keys=new Map([['cityhall',{alias:'Администрация'}]])
addAtlasBuildings(city.b,pins,{keys})
addAtlasBuildings(flat.b,flatPins)
assert.deepEqual(pins,flatPins.slice(0,pins.length))
assert.equal(pins.length-firstPin,18)
assert.equal(flatPins.length-firstPin,27)
assert.deepEqual(pins[293].slice(0,3),['Кафе «Малое седло»',3104,198])
assert.deepEqual(pins.find(([name])=>name==='Гора Малое Седло').slice(1,3),[3809,1683])
assert.equal(city.b[7090][4],'улица Гастелло 2')
assert.equal(city.b[15714][4],'улица Гастелло 34З/3')
assert.deepEqual(flatPins.find(([name])=>name==='проспект Победы 25').slice(1,3),[-211,-1376])
assert.equal(keys.get('cityhall').alias,'Администрация проспект Победы 25')
assert.equal(city.b.length-first,atlasBuildings.length)
assert.equal(flat.b.length-firstFlat,atlasBuildings.length)
assert.equal(new Set(atlasBuildings.map(row=>row[0])).size,atlasBuildings.length)
for(const [i,[id,kind,floors,name,ring]] of atlasBuildings.entries()){
 const building=city.b[first+i]
 assert.deepEqual(building.slice(2),[floors,'f',name,ring])
 assert.deepEqual(flat.b[firstFlat+i],[Math.round(building[1]),ring])
 assert.deepEqual(ring.slice(0,2),ring.slice(-2),id)
 assert.ok(ring.every(Number.isFinite))
 if(!name||kind==='public')continue
 const matches=pins.filter(pin=>pin[0]===name)
 assert.equal(matches.length,1,name)
 const [,x,z,,levels]=matches[0]
 assert.equal(levels,floors)
 let inside=false
 for(let j=2;j<ring.length;j+=2){
  const [a,b,c,d]=ring.slice(j-2,j+2)
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))inside=!inside
 }
 assert.ok(inside,name)
}
const roads=flat.r.length,paths=flat.p.length
addGastello(flat)
assert.deepEqual(flat.r[roads][2].slice(-2),flat.r[381][2].slice(0,2))
assert.deepEqual(flat.r[roads+1][2].slice(0,2),flat.r[roads][2].slice(2,4))
assert.deepEqual(flat.p[paths][2].slice(0,2),flat.r[roads][2].slice(0,2))

const withFood=read('places')
const food=withFood.push(['Малое седло',3104,200,'food'])-1
const atlas={keys:new Map(),aliasTo:new Map(),hidden:new Set()}
addAtlasBuildings([],withFood,atlas)
assert.equal(atlas.aliasTo.get(293),food)
assert.ok(atlas.hidden.has(293))
assert.equal(withFood[food][0],'Кафе «Малое седло»')

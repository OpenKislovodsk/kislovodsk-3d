import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {addAtlasBuildings,addGastello,atlasBuildings} from '../docs/atlasBuildings.js'

const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
const flat=read('map'),city=read('city'),pins=read('places'),flatPins=pins.slice()
const first=city.b.length,firstFlat=flat.b.length,firstPin=pins.length
const keys=new Map([['cityhall',{alias:'Администрация'}]])
addAtlasBuildings(city.b,pins,{keys})
addAtlasBuildings(flat.b,flatPins)
assert.deepEqual(pins,flatPins)
assert.equal(pins.length-firstPin,15)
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

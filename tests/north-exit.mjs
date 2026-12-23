import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {buildBridges} from '../docs/bridges.js'
import {carriageway} from '../docs/crosswalks.js'
import {median,northExit,paintExit} from '../docs/northExit.js'
import {kurortNorth,paintKurortNorth} from '../docs/kurortNorth.js'
import {fuel1b,paintFuel1b} from '../docs/fuel1b.js'
import {venice} from '../docs/venice.js'
const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const labels=[]
let count=0
const art=studio(null,{
 part(geo,shape,m){assert.ok(m.every(Number.isFinite));count++},
 sign(layer,far,x,y,z,a,w,h,label){
  assert.ok(Number.isFinite(x+y+z+a+w+h))
  labels.push(label)
 }
})
const flat=()=>0
const decks=buildBridges({add(){}},art,map,flat)
const bridge=decks.spans.find(b=>b.overpass)
assert.ok(bridge)
for(const [x,z] of [[766,-4799],[770,-4807],[766,-4810]]){
 assert.equal(decks.at(x,z),bridge)
 assert.ok(decks.deck(x,z,true)>4.75)
}
for(const side of [-1,1]){
 const s=bridge.half*side
 assert.ok(decks.deck(bridge.x+bridge.dx*s*.999,bridge.z+bridge.dz*s*.999,true)<.1)
}
const road=carriageway(map)
for(let n=4940;n<5033;n++){
 const [x,z]=median(map.r,n)
 assert.ok(!road(x,z),'road through median at '+n)
}
for(const fn of [northExit,kurortNorth,fuel1b,venice]){
 const before=count
 fn(art,flat,map.r)
 assert.ok(count>before)
}
for(const label of ['КИСЛОВОДСК','ЧЕРКЕССК →','РОСНЕФТЬ'])assert.ok(labels.includes(label))
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const paint of [paintExit,paintKurortNorth,paintFuel1b]){
 paint(c,map.r)
 assert.equal(depth,0)
}

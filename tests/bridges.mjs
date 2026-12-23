import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {buildBridges,postOfficeJunction} from '../docs/bridges.js'
import {clearance} from '../docs/clearance.js'

const load=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const map=JSON.parse(load('map.json')),city=JSON.parse(load('city.json'))
postOfficeJunction(map,city)
for(const id of [4,12,1399,1470,1473]){
 const line=map.r[id][2]
 assert.equal(city.lines.find(([,a])=>a.join()===line.join())[0],1)
 if(id===4||id===1470)for(let i=0;i<line.length&&line[i+1]<=-580;i+=2){
  assert.ok(Math.abs(line[i]+346+(line[i+1]+657)*30/77)<.001)
 }
}
const scene=new T.Scene(),art=studio(scene),dem=new Int16Array(load('elevation.bin').buffer)
const height=(x,z)=>dem[Math.round(x/20)+400+(450+Math.round(z/20))*801]/10-880
const decks=buildBridges(scene,art,map,height)
art.finish()
assert.ok(decks.spans.filter(b=>b.road).length>=50)
assert.equal(decks.spans.filter(b=>b.special).length,1)
assert.ok(decks.mesh.geometry.attributes.position.array.every(Number.isFinite))
// Both previously independent footways use the raised sidewalks on the road bridge.
const pobeda=decks.spans.filter(b=>Math.hypot(b.x-11.4,b.z+1868.1)<18)
assert.equal(pobeda.length,1)
assert.ok(pobeda[0].road)
for(const [x,z] of [[5.18,-1877.75],[16.63,-1859.99]]){
 assert.equal(decks.at(x,z),pobeda[0])
 assert.equal(decks.passage(x,z),true)
 assert.ok(Math.abs(decks.deck(x,z)-decks.deck(x,z,true)-.12)<1e-6)
}
const ground=clearance(scene,[],{site:new T.Group()},new T.Mesh(new T.BoxGeometry()),height,decks)
for(const b of decks.spans){
 assert.ok(Number.isFinite(decks.deck(b.x,b.z)))
 assert.equal(ground.blocked(b.x,b.z),false)
}
for(let i=0;i<=120;i++){
 const x=50+i*.1
 assert.ok(!ground.blocked(x,822))
 assert.ok(Math.abs(ground.ground(x,822)-ground.ground(x-.1,822))<.25,String(x))
}
assert.ok(ground.blocked(57,823))
assert.ok(ground.ground(57,822)>height(57,822)+1)
console.log('Straight through lane, one-way approaches,',decks.spans.length,'crossings, footbridge steps and handrails passed')

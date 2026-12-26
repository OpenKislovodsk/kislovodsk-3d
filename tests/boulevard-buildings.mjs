import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {prepareBoulevard,boulevardNames,boulevardBlocks} from '../docs/boulevard-buildings.js'
import {houseIndex} from '../docs/house-addresses.js'

const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
test('Boulevard and park buildings keep the same footprint and place in both views',()=>{
 const city=read('city'),flat=read('map')
 const pins=read('places'),plan=structuredClone(pins)
 const atlas=register(city,pins)
 const oldRebrov=atlas.keys.get('s65').i
 prepareBoulevard(city.b,pins,atlas)
 prepareBoulevard(flat.b,plan)
 const addresses=houseIndex(flat.b,plan,read('house-addresses'),true)
 assert.equal(atlas.keys.get('s65').i,oldRebrov)
 assert.equal(atlas.keys.get('parkPost').i,235)
 assert.equal(atlas.keys.get('kolos').k,'spa')
 for(const [code,name,x,z,,,,,alias,parts] of boulevardBlocks){
  const rec=atlas.keys.get(code)
  assert.deepEqual(pins[rec.i].slice(0,3),[name,x,z])
  assert.equal(plan.filter(p=>p[0]===name).length,1)
  assert.equal(plan.find(p=>p[0]===name)[5],alias)
  for(const [id,levels,height] of parts){
   assert.equal(atlas.facades.get(id).rec,rec)
   assert.equal(boulevardNames.get(id),name)
   assert.equal(addresses.names[id],name)
   assert.deepEqual(city.b[id][5],flat.b[id][1])
   assert.equal(flat.b[id][0],height)
   assert.equal(city.b[id][2],levels)
  }
 }
})

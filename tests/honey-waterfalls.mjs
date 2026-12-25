import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {honeyElevation,honeyDetail,westLimit} from '../docs/honeyTerrain.js'
import {honeyDecks,honeyComplex,honeyFalls,registerHoney} from '../docs/honeyWaterfalls.js'
import {fountainMix} from '../docs/fountainSound.js'
import {studio} from '../docs/studio.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const data=JSON.parse(read('honey-sites.json'))
const {buffer}=new Uint8Array(read('honey-elevation.bin'))
const heights=new Int16Array(buffer)
assert.equal(heights.length,211*261)
const source=honeyElevation(heights,new Uint8Array(read('ridges.bin')).buffer,data.rivers)
const height=(x,z)=>source(x,z,0)
const [large]=honeyFalls
assert.ok(large.x>westLimit && large.h===18)
assert.ok(height(large.x,large.z)>100)
const scene=new T.Scene()
const ground=honeyDetail(scene,height,()=>new T.Texture())
assert.ok(ground.geometry.attributes.position.array.every(Number.isFinite))
const decks=honeyDecks(data,height)
assert.equal(decks.spans.length,4)
for(const b of decks.spans){
 const site=decks.at(b.x+b.ux*b.length/2,b.z+b.uz*b.length/2)
 assert.ok(site?.walk&&Number.isFinite(site.y))
}
const art=studio(scene,{part(kind,geo,matrix){assert.ok(matrix.every(Number.isFinite))},sign(){}})
const waters=honeyComplex(scene,art,height,data,decks)
assert.equal(waters.rocks.length,5)
waters.update(1,0,{x:large.x,z:large.z})
assert.ok(waters.rocks.every(rock=>rock.visible))
waters.update(2,0,{x:0,z:0})
assert.ok(waters.rocks.every(rock=>!rock.visible))
const extra=honeyFalls.map(({x,z})=>[x,z,48,.42,3,false,'honey-water.mp3'])
assert.equal(fountainMix(large.x,large.z,0,false,extra)[0].asset,'honey-water.mp3')
assert.deepEqual(fountainMix(0,0,0,false,extra),[])
const existing=['Старый ориентир',1,2,'sight'],places=[existing]
const index={keys:new Map(),index:new Map(),records:[]}
const entry=registerHoney(index,places)
assert.equal(index.keys.get('honey-falls'),entry)
assert.equal(entry.i,1)
assert.equal(places[0],existing)
console.log('West terrain, five falls, four bridge decks, spatial sound and stable catalog IDs passed')

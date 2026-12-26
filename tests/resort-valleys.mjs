import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resortTerrain} from '../docs/resort-terrain.js'
import {resortLakes} from '../docs/resort-data.js'
import {elbrusTerrain,valleyRibbon} from '../docs/elbrus.js'
import {elbrusBounds,registerElbrus} from '../docs/elbrus-places.js'
import {valleyPaths} from '../docs/elbrus-sites.js'
import {registerJily} from '../docs/jily.js'
import {registerResortFeatures} from '../docs/resort-features.js'

const bytes=name=>Uint8Array.from(readFileSync(new URL('../docs/'+name,import.meta.url))).buffer
const resort=resortTerrain(bytes('resort-relief.bin'))
const elbrus=elbrusTerrain(bytes('elbrus-height.bin'))

test('Kara-Kyol shoreline stays below the water surface',()=>{
 for(const [name,level,outline] of resortLakes){
  for(const [x,z] of outline)assert.ok(resort.surface(x,z,true)+880<level,name)
 }
})

test('Baksan paths terminate at the survey boundary with finite geometry',()=>{
 let reachedEdge=false
 for(const [kind,line] of valleyPaths){
  const geometry=valleyRibbon(line,elbrus.surface,kind==='river'?8:4,kind==='river')
  if(!geometry)continue
  const pos=geometry.getAttribute('position')
  assert.ok(pos.array.every(Number.isFinite))
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getZ(i)
   assert.ok(Number.isFinite(elbrus.surface(x,z)))
   if(x===elbrusBounds.east)reachedEdge=true
  }
 }
 assert.ok(reachedEdge)
})

test('Valley landmarks are indexed in both views and have surveyed heights',()=>{
 const atlas={keys:new Map(),index:new Map(),records:[]},places=[]
 registerJily(places,atlas)
 registerElbrus(places,atlas)
 const start=places.length
 registerResortFeatures(places,atlas,true,true)
 const flat=[]
 registerResortFeatures(flat,null,true,true)
 assert.ok(flat.length>0)
 for(const [i,[name,x,z]] of flat.entries()){
  const rec=atlas.index.get(start+i)
  assert.equal(rec.n,name)
  assert.equal(atlas.keys.get(rec.code),rec)
  const terrain=rec.code.startsWith('elbrus-')?elbrus:resort
  assert.ok(Number.isFinite(terrain.surface(x,z,true)),name)
 }
 assert.match(atlas.keys.get('dombay-4275').description,/1,9 км/)
})

test('Dombay lifts share a continuous route with the boarding platforms',async()=>{
 const {liftNetwork,liftTrip,cablePoint}=await import('../docs/dombay-lifts.js')
 const network=liftNetwork(resort.surface)
 assert.deepEqual(network.lines.map(l=>l.capacity),[8,6,4])
 assert.deepEqual(network.ends.map(s=>s.level),[1590,2277,2277,3008,3008,3200])
 for(const station of network.ends){
  assert.ok(Math.abs(resort.surface(station.x,station.z,true)+880-station.level)<.2)
  const {x,z}=station.entry
  assert.equal(network.platform(x,z),station.y)
  assert.equal(network.near(x,z,16),station)
  if(station.next)assert.equal(station.next.next,station)
  const trip=liftTrip(station)
  const start=trip.position
  assert.ok(Math.abs(start.y-station.y-5.6)<.001)
  for(let step=0;step<10000&&!trip.done;step++){
   const before=trip.distance
   trip.advance(.085,10)
   assert.ok(trip.distance>before)
  }
  assert.ok(trip.done)
  assert.equal(trip.lineRemaining,0)
  assert.ok(Math.abs(trip.position.y-trip.arrival.y-5.6)<.001)
  const {line,direction}=station
  for(let s=0;s<line.length;s+=1){
   const {x,z,y}=cablePoint(line,s,direction)
   const floor=network.platform(x,z)??resort.surface(x,z,true)
   assert.ok(y-floor>4.5,line.id+' · '+s)
  }
 }
})

test('Every lift in Dombay and Arkhyz can board and arrive in both directions',async()=>{
 const {liftNetwork,liftTrip,allDombayLines,cablePoint}=await import('../docs/dombay-lifts.js')
 const {arkhyzLines}=await import('../docs/arkhyz-lifts.js')
 for(const lines of [allDombayLines(resort.surface),arkhyzLines(resort.surface)]){
  assert.equal(lines.length,6)
  const network=liftNetwork(resort.surface,lines)
  for(const station of network.ends){
   const {x,z}=station.entry
   assert.equal(network.platform(x,z),station.y)
   assert.equal(network.near(x,z,16),station)
   if(station.next)assert.equal(station.next.next,station)
   const trip=liftTrip(station)
   const {line,direction}=station
   for(let s=0;s<line.length;s+=2){
    const p=cablePoint(line,s,direction)
    const floor=network.platform(p.x,p.z)??resort.surface(p.x,p.z,true)
    assert.ok(p.y-floor>4.5,line.id+' · '+s)
   }
   for(let i=0;i<10000&&!trip.done;i++)trip.advance(.085,10)
   assert.ok(trip.done,line.id)
   assert.equal(trip.position.y,trip.arrival.y+5.6)
  }
 }
})

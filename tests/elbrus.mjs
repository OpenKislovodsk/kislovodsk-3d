import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {drone,flightStart,margin,MACH,cloudBand} from '../docs/drone.js'
import {mist} from '../docs/excursion.js'
import {Group} from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {elbrusLife} from '../docs/elbrus-life.js'
import {elbrusTerrain} from '../docs/elbrus.js'
import {inElbrus,summit,onSummit,registerElbrus} from '../docs/elbrus-places.js'
import {clampMap,inMap} from '../docs/jily.js'
import {registerPeaks,kmvBounds} from '../docs/kmv.js'
import {peakLimit} from '../docs/peak-orbit.js'

test('Elbrus survey includes both summits, the Pastukhov rocks and the Baksan valley',()=>{
 const bytes=readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url))
 const {surface}=elbrusTerrain(bytes.buffer)
 const places=[]
 registerElbrus(places)
 for(const [name,x,z] of places){
  assert.ok(inElbrus(x,z)&&inMap(x,z),name)
  assert.deepEqual(clampMap(x,z),[x,z])
  assert.deepEqual(flightStart(x,z),[x,z])
  assert.equal(mist(x,surface(x,z)+350,z),0)
  assert.equal(onSummit(x,z),name==='Эльбрус · Западная вершина')
 }
 assert.equal(surface(...summit)+880,5642)
 assert.equal(surface(-21340,61480)+880,5621)
 assert.ok(Math.abs(surface(-20958,63220)+880-4650)<30)
 assert.ok(!onSummit(summit[0]+33,summit[1]))
})

test('A selected peak keeps the orbit inside its survey after a rounded link is restored',()=>{
 const atlas={index:new Map(),keys:new Map(),records:[]},places=[]
 registerPeaks(places,atlas)
 registerElbrus(places,atlas)
 for(const record of atlas.records){
  const {x,z,code}=record
  const limit=peakLimit(record,Math.round(x),Math.round(z))
  assert.ok(limit>0&&limit<=10000,code)
  assert.equal(peakLimit(record,x+2,z),0)
  if(code.startsWith('elbrus-'))assert.ok(z-limit>=54000)
  else assert.ok(x-limit>=kmvBounds.x0&&x+limit<=kmvBounds.right&&z-limit>=kmvBounds.z0&&z+limit<=kmvBounds.bottom)
 }
 assert.equal(peakLimit(null,0,0),0)
 assert.equal(peakLimit({n:'Плаза',x:0,z:0},0,0),0)
})

test('Both aircraft cross the former Jily-Su boundary and fly past Elbrus without turning back',()=>{
 for(const cruising of [true,false]){
  const kph=cruising?MACH:300
  const cruise={x:-13700,z:50800,y:5400,lens:1}
  const view={cruise,dist:2500,pitch:.4,yaw:Math.PI-Math.atan2(8920,10040)}
  const camera={read:()=>view,write:next=>Object.assign(view,next)}
  const flight=drone({camera,pilot:{lean:1,kph},attitude:{nose:0,bank:0}})
  while(cruise.z<64000){
   const {x,z}=cruise
   flight.move({dt:.1,right:0,forward:.1,turn:0,velocity:[0,1],target:[0,1],cruising})
   assert.ok(!cruise.returning&&cruise.z>z)
   assert.ok(Math.abs(Math.hypot(cruise.x-x,cruise.z-z)-kph/36)<.001)
   assert.ok(margin(cruise.x,cruise.z)>cloudBand(cruising,kph)*3.3)
   assert.equal(mist(cruise.x,cruise.y,cruise.z,cloudBand(cruising,kph)),0)
   assert.ok(inMap(cruise.x,cruise.z))
  }
 }
})

test('The Azau shuttle stays hidden until its first local route update',()=>{
 const group=new Group()
 const update=elbrusLife(group,studio(null,{part(){},sign(){}}),()=>1450,()=>{})
 const bus=group.getObjectByName('Шаттл · Азау')
 const on={cars:true,lights:true}
 update(1,{x:-205,z:-78},on,false,'summer',1,0,false)
 assert.equal(bus.visible,false)
 assert.equal(bus.children[0].visible,false)
 update(2,{x:-19200,z:70600},on,false,'summer',1,0,true)
 assert.ok(bus.visible&&bus.children[0].visible)
 assert.ok(bus.position.x< -17000&&bus.position.z>69000)
 assert.equal(bus.position.y,1450.24)
 update(3,{x:-19200,z:70600},{cars:false},false,'summer',1,0,true)
 assert.equal(bus.visible,false)
})

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import * as T from '../docs/three.module.min.js'
import {roundRoad,roundRibbon} from '../docs/road-bends.js'
import {churches} from '../docs/churches.js'
import {guideData} from '../docs/guide-data.js'
import {sofiaFalls,sofiaPoint} from '../docs/sofia.js'
import {registerResortFeatures} from '../docs/resort-features.js'
import {register} from '../docs/catalog.js'
import {lakeside} from '../docs/lakeside.js'
import {studio} from '../docs/studio.js'

test('A bend stays inside the carriageway and an intersection stays fixed',()=>{
 const original=[0,0,24,0,24,24]
 const curve=roundRoad(original,6)
 assert.ok(curve.length>original.length)
 assert.deepEqual(curve.slice(0,2),[0,0])
 assert.deepEqual(curve.slice(-2),[24,24])
 for(let i=0;i<curve.length;i+=2)assert.ok(Math.min(24-curve[i],curve[i+1])<=6*.22+1e-9)
 // A side street ends at the node, so the through road may only drift a little.
 const junction=roundRoad(original,6,new Map([['24,0',{degree:3}]]))
 for(let i=0;i<junction.length;i+=2)assert.ok(Math.min(24-junction[i],junction[i+1])<=6*.12+1e-9)
 assert.deepEqual(roundRoad([0,0,0,0,5,0],6),[0,0,0,0,5,0])
 const ribbon=roundRibbon([[0,0,100],[24,0,104],[24,24,109]],6)
 assert.ok(ribbon.length>4)
 assert.ok(ribbon.every(([x,z,h])=>Math.min(24-x,z)<=3.01&&h>=100&&h<=109))
 const pinned=roundRibbon([[0,0,100],[24,0,104],[24,24,109]],6,{keep:()=>true})
 assert.deepEqual(pinned,[[0,0,100],[24,0,104],[24,24,109]])
})

test('Every registered church has a source and the new landmarks have map records',()=>{
 const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
 const places=read('places')
 const atlas=register(read('city'),places)
 registerResortFeatures(places,atlas,true,false)
 for(const [key] of churches)assert.ok(guideData[key]?.source,key)
 for(const key of ['lakeCafe','trout','baba','ridgeTowers','newLake','sofia-falls']){
  const record=atlas.keys.get(key)
  assert.ok(record&&places[record.i][0]===record.n,key)
  assert.ok(guideData[key]?.source,key)
 }
})

test('Sofia has nine cascades and switches to ice in winter',()=>{
 const road=new T.Group()
 const update=sofiaFalls(road,()=>1600)
 const [x,z]=sofiaPoint,cam={position:{x,z}}
 const group=road.children[0]
 update(1,cam,'summer',1)
 const falls=group.children.filter(m=>m.geometry?.attributes.position.count===102)
 assert.equal(falls.length,9)
 assert.ok(falls.every(m=>m.material.isShaderMaterial))
 update(1,cam,'winter',1)
 assert.ok(falls.every(m=>m.material.isMeshLambertMaterial))
 assert.equal(group.children.find(m=>m.isPoints).visible,false)
})

test('Lakeside landmarks and the trout tanks use the city water outlines',()=>{
 const scene=new T.Scene()
 const art=studio(scene,null,true)
 const {lake}=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
 const update=lakeside(art,()=>0,lake,scene)
 const fish=scene.getObjectByName('Форель · проточные бассейны')
 const cam={position:{x:-1740,z:-3090}}
 update(1,cam,'summer')
 assert.ok(fish.visible&&fish.count>0&&fish.count<=fish.instanceMatrix.count)
 assert.ok(fish.instanceMatrix.array.every(Number.isFinite))
 update(1,cam,'winter')
 assert.equal(fish.visible,false)
})

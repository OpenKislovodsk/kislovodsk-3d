import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {decodeModel,restoreModel} from '../docs/model-library.js'
import {studio} from '../docs/studio.js'
import {cityClocks,stationHands,moscowTime} from '../docs/moscow-clock.js'

test('Moscow midnight rolls the calendar over and the hands account for seconds',()=>{
 const before=moscowTime(Date.parse('2026-12-31T20:59:59Z'))
 assert.equal(before.month,'ДЕКАБРЬ')
 assert.equal(before.day,'31')
 assert.ok(before.minuteAngle>6.28&&before.hourAngle>6.28)
 const midnight=moscowTime(Date.parse('2026-12-31T21:00:00Z'))
 assert.deepEqual(midnight,{day:'1',month:'ЯНВАРЬ',year:'2027',hourAngle:0,minuteAngle:0})
})

test('All four faces of the actual station agree with the flower clock',()=>{
 const scene=new T.Scene(),art=studio(scene)
 const buf=readFileSync(new URL('../docs/monuments/station.glb',import.meta.url))
 const model=decodeModel(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length))
 art.identify('station')
 restoreModel({...art,place:()=>({sign(){}})},model,12,-45,-210)
 art.finish()
 const hands=stationHands(scene,'station')
 assert.equal(hands.length,8)
 assert.equal(hands.filter(h=>h.minute).length,4)
 let calendar
 const tick=cityClocks(hands,time=>calendar=time)
 for(const hour of [0,6,12,18,3]){
  tick(Date.UTC(2026,1,1,hour,30))
  assert.ok(Math.abs(calendar.minuteAngle-Math.PI)<1e-12)
  for(const hand of hands){
   const m=new T.Matrix4()
   hand.mesh.getMatrixAt(hand.i,m)
   // Look at each dial from outside the tower, independently of the rod axes.
   const pivot=new T.Vector3().setFromMatrixPosition(hand.face)
   const outward=new T.Vector3(pivot.x-87,0,pivot.z+146).normalize()
   const toRight=new T.Vector3(outward.z,0,-outward.x)
   const centre=new T.Vector3().setFromMatrixPosition(m).sub(pivot)
   const a=hand.minute?Math.PI:((hour+3)%12+.5)*Math.PI/6
   assert.ok(Math.abs(centre.dot(toRight)-hand.radius*Math.sin(a))<.00002)
   assert.ok(Math.abs(centre.y-hand.radius*Math.cos(a))<.00002)
  }
 }
})

import {beshtau} from '../docs/beshtau.js'
test('October Baths hands point right and up at 03:00 Moscow and share a pivot',()=>{
 const scene=new T.Scene(),art=studio(scene)
 const withoutSigns=p=>({...p,sign(){},frame:(...args)=>withoutSigns(p.frame(...args))})
 beshtau({...art,place:(...args)=>withoutSigns(art.place(...args))},()=>0)
 art.finish()
 const hands=stationHands(scene,'station','Октябрьские ванны')
 assert.equal(hands.length,2)
 const tick=cityClocks(hands,()=>{})
 tick(Date.UTC(2026,1,1,0))
 for(const h of hands){
  const m=new T.Matrix4()
  h.mesh.getMatrixAt(h.i,m)
  const p=new T.Vector3().setFromMatrixPosition(m)
  assert.ok(Math.abs(p.x+297-(h.minute?0:h.radius))<.001)
  assert.ok(Math.abs(p.y-13.57-(h.minute?h.radius:0))<.001)
 }
})

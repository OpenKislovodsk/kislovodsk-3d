import test from 'node:test'
import assert from 'node:assert/strict'
import {tripGaze} from '../docs/trip-gaze.js'

test('A released orbit stays relative to the rider until explicitly centred',()=>{
 const gaze=tripGaze()
 gaze.move(220,-60)
 const {yaw,pitch}=gaze
 assert.ok(Math.abs(yaw+1.32)<1e-10)
 assert.equal(pitch,.3)
 for(const now of [1,100,1000,90000]){
  assert.equal(gaze.step(now),false)
  assert.equal(gaze.yaw,yaw)
  assert.equal(gaze.pitch,pitch)
 }
 gaze.center(90000)
 assert.ok(gaze.step(90170))
 assert.equal(gaze.yaw,yaw/2)
 assert.equal(gaze.pitch,pitch/2)
 assert.ok(gaze.step(90340))
 assert.equal(gaze.yaw,0)
 assert.equal(gaze.pitch,0)
 assert.equal(gaze.step(90500),false)
})

test('The orbit can cross the rear view, and dragging interrupts recentering',()=>{
 const gaze=tripGaze()
 gaze.move(-600,500)
 assert.ok(Math.abs(gaze.yaw-(3.6-2*Math.PI))<1e-10)
 assert.equal(gaze.pitch,-Math.PI/2)
 gaze.center(10)
 gaze.step(100)
 const previous=gaze.yaw
 gaze.move(-20,-20)
 assert.equal(gaze.step(500),false)
 assert.ok(Math.abs(gaze.yaw-previous-.12)<1e-10)
 gaze.center(510)
 gaze.reset()
 assert.equal(gaze.step(520),false)
 assert.equal(gaze.yaw,0)
 assert.equal(gaze.pitch,0)
})

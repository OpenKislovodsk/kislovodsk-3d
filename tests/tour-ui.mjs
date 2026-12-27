import test from 'node:test'
import assert from 'node:assert/strict'
import {itinerary,presets} from '../docs/jeep-routes.js'
import {views,frameBounds} from '../docs/tour-ui.js'
test('Each illustrated tour fits above playback controls, including on portrait screens',()=>{
 assert.equal(views.length,presets.length)
 for(const id of presets){
  const {points}=itinerary(id)
  for(const [w,h,bar] of [[1280,720,160],[390,844,214]]){
   const [x,z,r]=frameBounds(points,w,h,bar)
   const scale=(r-2400)*2*Math.tan(Math.PI/8)/h
   for(const [u,v] of points){
    assert.ok(Math.abs((u-x)/scale)<w/2)
    const y=h/2+(v-z)/scale
    assert.ok(y>0&&y<h-bar)
   }
  }
 }
})

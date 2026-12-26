import test from 'node:test'
import assert from 'node:assert/strict'
import {itinerary,selection,position,presets,tourLink,readTour} from '../docs/jeep-routes.js'
import {registerJily,inMap} from '../docs/jily.js'
import {encodeTrack,decodeTrack} from '../docs/tour-track.js'

test('Every tour has searchable stops and a continuous road in the covered area',()=>{
 const atlas={index:new Map(),keys:new Map(),records:[]}
 registerJily([],atlas)
 for(const id of presets){
  const route=itinerary(id)
  assert.ok(route.stops.length>=2)
  for(const stop of route.stops)assert.ok(atlas.keys.has(stop.code),stop.code)
  assert.ok(route.points.every(([x,z])=>inMap(x,z)),id)
  assert.ok(route.lengths.every((n,i,a)=>!i||n-a[i-1]<60),id)
  const tour=selection(route,[0,2,route.stops.length-1])
  const copy=readTour(tourLink(tour))
  assert.equal(copy.end,tour.end)
  assert.deepEqual(copy.stops,tour.stops)
  for(const stop of copy.stops)assert.deepEqual(position(route,stop.distance),route.points[stop.index].slice(0,2))
 }
})
test('Track links retain the chosen segment and its geometry without an external file',()=>{
 const points=decodeTrack(encodeTrack(itinerary('jily').points))
 const route=itinerary('gpx',points)
 const tour=selection(route,[1,3,5])
 const value=tourLink(tour)
 assert.ok(value.length<3800)
 const copy=readTour(value)
 assert.deepEqual(copy.route.points,points)
 assert.deepEqual(copy.indices,tour.indices)
 assert.equal(copy.start,tour.start)
 assert.equal(copy.end,tour.end)
})
test('Malformed and untrusted links cannot start playback',()=>{
 for(const link of ['','unknown.0-1.','gum.0.','gum.0-0.','gum.2-1.','gum.0-99.','gpx.0-1.invalid!','gum.0-1.a','gum.0-1..x','gpx.0-1.'+'a'.repeat(4000)]){
  assert.equal(readTour(link),null,link)
 }
})

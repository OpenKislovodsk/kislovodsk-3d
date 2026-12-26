import test from 'node:test'
import assert from 'node:assert/strict'
import {parseTrack,encodeTrack,decodeTrack} from '../docs/tour-track.js'
import {itinerary,selection,tourLink,readTour} from '../docs/jeep-routes.js'

test('Signed metre coordinates survive a shared tour link and preserve the selected stops',()=>{
 const points=[[0,0],[-11000,2400],[-65047,14328],[-83002,65000],[-87867,67643]]
 const data=encodeTrack(points)
 assert.match(data,/^[A-Za-z0-9_-]+$/)
 assert.deepEqual(decodeTrack(data),points)
 const route=itinerary('gpx',points)
 const trip=selection(route,[1,route.stops.length-1])
 assert.deepEqual(readTour(tourLink(trip)),trip)
})

test('Long tracks are simplified only within the permitted deviation and length loss',()=>{
 const points=Array.from({length:3200},(_,i)=>[-5*(i+1),Math.round(200*Math.sin(i/51))])
 const data=encodeTrack(points)
 assert.ok(data.length<=3500)
 const result=decodeTrack(data)
 assert.deepEqual(result[0],points[0])
 assert.deepEqual(result.at(-1),points.at(-1))
 assert.equal(encodeTrack(result),data)
 const pathLength=path=>path.slice(1).reduce((d,[x,z],i)=>d+Math.hypot(x-path[i][0],z-path[i][1]),0)
 assert.ok(pathLength(result)>=pathLength(points)*.98)
 for(const [x,z] of points){
  const i=result.findIndex(p=>p[0]<=x)
  if(i===0)continue
  const [a,b]=result[i-1],[u,v]=result[i]
  const t=(x-a)/(u-a)
  assert.ok(Math.abs(z-b-t*(v-b))<13)
 }
 const zigzag=Array.from({length:2100},(_,i)=>[-i*4,i%2?300:0])
 assert.throws(()=>encodeTrack(zigzag),/tooComplex/)
})

test('Malformed, duplicate and out-of-bounds points do not create partial tours',()=>{
 for(const input of [[],[[0,0]],[[1,2],[1,2]],[[1,2],[NaN,2]],[[1,2],['23',2]]]){
  assert.throws(()=>encodeTrack(input),/invalid/)
 }
 assert.throws(()=>encodeTrack([[0,0],[200000,0]]),/outside/)
 assert.throws(()=>encodeTrack([[-45000,16500],[-26000,62000]]),/outside/)
 assert.throws(()=>encodeTrack(new Array(50001)),/tooLarge/)
 for(const data of ['',null,'AAA','AAAA','AAAg','AAAAAA','AA_','AAggggA','AA.gAA','A'.repeat(3501),'AA___PA']){
  assert.equal(decodeTrack(data),null)
 }
 assert.throws(()=>parseTrack('<!DOCTYPE gpx><gpx/>'),/invalid/)
 assert.throws(()=>parseTrack(' '.repeat(4*1024*1024+1)),/tooLarge/)
})

test('GPX import uses the native XML parser for tracks and routes',{skip:typeof DOMParser==='undefined'},()=>{
 const track='<gpx xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg><trkpt lat="43.9" lon="42.72"/><trkpt lat="43.89" lon="42.71"/></trkseg></trk></gpx>'
 const points=[[0,0],[-803,1111]]
 assert.deepEqual(parseTrack(track),points)
 assert.deepEqual(parseTrack(track.replaceAll('trkpt','rtept').replaceAll('trkseg','rte').replace('<trk>','').replace('</trk>','')),points)
 assert.throws(()=>parseTrack(track.replace('43.89','bad')),/invalid/)
 assert.throws(()=>parseTrack(track.replace('43.89','12.1')),/outside/)
 assert.throws(()=>parseTrack(track.replace('</trkseg>','</trkseg><trkseg/>')),/multiple/)
 assert.throws(()=>parseTrack('<gpx><trk><trkseg></gpx>'),/invalid/)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {guideData} from '../docs/guide-data.js'
import {position} from '../docs/jeep-routes.js'
import {walkRoutes} from '../docs/walk-routes.js'
import {viewStep,walkViews} from '../docs/walk-views.js'

const store=new Map()
globalThis.localStorage??={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)}
const {clearView,journeys,readWalk,readingTime,walkAim,walkIds,walkRoute}=await import('../docs/guided-walks.js')
const read=file=>JSON.parse(readFileSync(new URL('../docs/'+file,import.meta.url)))
const city=read('city.json'),atlas=register(city,read('places.json'))
const {hypot,abs,ceil}=Math

test('Every stop is a known place with a story in four languages',()=>{
 assert.deepEqual(walkIds,Object.keys(walkRoutes))
 for(const id of walkIds){
  const {stops,length,points}=walkRoute(id)
  assert.ok(length>800&&length<3000,id+' '+length)
  assert.equal(stops[0].distance,0)
  assert.equal(stops.at(-1).index,points.length-1)
  for(const [i,stop] of stops.entries()){
   assert.ok(atlas.keys.has(stop.code),stop.code)
   for(const text of guideData[stop.code].text.slice(0,4))assert.ok(text?.length>15,stop.code)
   assert.equal(guideData[stop.code].text.length,4,stop.code)
   if(i)assert.ok(stop.distance>stops[i-1].distance+20,stop.code)
   const [x,z]=points[stop.index]
   assert.ok(hypot(x-stop.x,z-stop.z)<75,stop.code)
  }
 }
})
test('The walks go round the buildings and take no leaps',()=>{
 const inside=(ring,x,z)=>{
  let hit=false
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
   if((ring[i+1]>z)!==(ring[j+1]>z)&&x<(ring[j]-ring[i])*(z-ring[i+1])/(ring[j+1]-ring[i+1])+ring[i])hit=!hit
  }
  return hit
 }
 const rings=city.b.map(b=>b.find(Array.isArray)).filter(Boolean)
 for(const id of walkIds){
  const {points}=walkRoute(id)
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,w]=points[i],length=hypot(u-x,w-z)
   assert.ok(length<200,id)
   for(let s=0;s<=length;s+=1){
    const a=x+(u-x)*s/length,b=z+(w-z)*s/length
    assert.ok(!rings.some(r=>abs(r[0]-a)<200&&abs(r[1]-b)<200&&inside(r,a,b)),`${id} ${a|0},${b|0}`)
   }
  }
 }
})
test('A prepared view exists for the whole way and for every stop',()=>{
 for(const id of walkIds){
  const route=walkRoute(id),{path,stops}=walkViews[id]
  assert.equal(stops.length,route.stops.length)
  assert.ok(path.length>=ceil(route.length/viewStep))
  for(const [turn,distance] of [...path,...stops])assert.ok(abs(turn)<=1.3&&distance>=2.4&&distance<=7.5)
  for(const s of [0,1,route.length/2,route.length])assert.ok(clearView(route,s).every(Number.isFinite))
  assert.ok(clearView(route,0,route.stops[1]).length===2)
 }
})
test('The camera looks ahead on the way and at the landmark on a stop',()=>{
 const route=walkRoute('stones'),s=route.length/2,yaw=walkAim(route,s)
 const [a,b]=position(route,s),[x,z]=position(route,s+3)
 assert.ok(-(x-a)*Math.sin(yaw)-(z-b)*Math.cos(yaw)>2)
 const stop=route.stops[1],[u,w]=position(route,stop.distance),aim=walkAim(route,stop.distance,stop)
 assert.ok(-(stop.x-u)*Math.sin(aim)-(stop.z-w)*Math.cos(aim)>hypot(stop.x-u,stop.z-w)*.9)
})
test('Links restore a walk and reject anything else',()=>{
 assert.equal(readWalk('walk.park').at,0)
 assert.equal(readWalk('walk.park.120').at,120)
 assert.equal(readWalk('walk.park.99999').at,walkRoute('park').length)
 for(const bad of [undefined,'','walk','walk.','walk.moon','walk.park.-5','walk.park.1.2','walk.toString','jily.0-1.'])assert.equal(readWalk(bad),null)
})
test('A long story stays on screen longer',()=>{
 assert.equal(readingTime('',"ru"),7)
 assert.ok(readingTime('а'.repeat(300),'ru')>20)
 assert.ok(readingTime('字'.repeat(100),'zh')>readingTime('a'.repeat(100),'en'))
})
test('The scene sees one journey at a time',()=>{
 const calls=[],trip=(name,active)=>({active,visible:false,following:active,playing:active,link:()=>name,snapshot:()=>active?{link:name}:null,
  reset:()=>calls.push(name),openLink:v=>name+v,resume:()=>name,frame(){},draw(){},view:()=>name,render(){},dismiss(){}})
 const both=journeys(trip('drive',false),trip('walk',true))
 assert.equal(both.view(),'walk');assert.equal(both.link(),'walk');assert.deepEqual(both.snapshot(),{link:'walk'})
 assert.equal(both.openLink('walk.park'),'walkwalk.park');assert.equal(both.openLink('jily.0-1.'),'drivejily.0-1.')
 assert.ok(both.active&&both.following)
 both.reset();assert.deepEqual(calls,['drive','walk'])
 const drive=journeys(trip('drive',true),trip('walk',false))
 assert.equal(drive.view(),'drive');assert.deepEqual(drive.snapshot(),{link:'drive'})
})

import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {samples,panorama,view} from '../docs/survey.js'
import {stationStreet} from '../docs/vokzalnaya.js'
import {studio} from '../docs/studio.js'
import {excludedBays} from '../docs/conflicts.js'
const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url)))
const roads=read('map.json').r,points=samples(roads)
assert.equal(new Set(points.map(p=>p.id)).size,points.length)
assert.equal(new Set(points.map(p=>p.id.split('-')[0])).size,roads.filter(a=>a[2].length>=4).length)
for(const p of points){
 assert.ok(Number.isFinite(p.x+p.z+p.az))
 assert.ok(view(p).startsWith('./#v3,'))
 const one=new URL(panorama(p)),two=new URL(panorama(p,180))
 const heading=u=>Number(u.searchParams.get('panorama[direction]').split(',')[0])
 assert.equal(Math.abs(heading(one)-heading(two)),180)
 assert.equal(one.searchParams.get('ll'),two.searchParams.get('ll'))
}
const bays=read('parking.json')
for(let i=bays.length-12;i<bays.length;i++)assert.ok(!excludedBays.has(i))
let parts=0
stationStreet(studio(null,{part(g,geo,m){
 assert.ok(m.every(Number.isFinite))
 parts++
},sign(){}}),()=>0)
assert.ok(parts>1000&&parts<3000)
console.log(points.length,'review points,',parts,'street details')
const {forecourtHeight}=await import('../docs/vokzalnaya.js')
for(const [x,z] of bays.slice(-12)){
 const h=forecourtHeight(x,z,0)
 assert.ok(Math.abs(forecourtHeight(x,z+2,0)-h)<.2)
 assert.ok(Math.abs(forecourtHeight(x+1,z,0)-h)<.099)
}
assert.equal(forecourtHeight(900,-90,31),31)
const {totals,queue}=await import('../docs/survey.js')
const records=read('survey-progress.json')
const known=new Set(points.map(p=>p.id))
for(const [id,status] of Object.entries(records)){
 assert.ok(known.has(id))
 assert.ok(['done','missing'].includes(status))
}
const demo=points.slice(0,3),state={[demo[0].id]:'done',[demo[2].id]:'missing'}
assert.deepEqual(totals(demo,state),{total:3,done:1,missing:1,left:1,remaining:2})
assert.deepEqual(queue(demo,state),[demo[1]])
assert.equal(queue(points,records).length,totals(points,records).left)
assert.deepEqual(queue([],{}),[])

import {pobedyStreet} from '../docs/pobedy.js'
const directions=[], trunks=[]
pobedyStreet(studio(null,{
 part(geo,shape,m){
  assert.ok(m.every(Number.isFinite))
  if(geo==='cyl'&&m[5]>8)trunks.push(m.slice(12,15))
 },
 sign(layer,far,x,y,z,angle,width,h,text){
  assert.ok(Math.cos(angle)<-.9 && z< -845)
  directions.push(text[0])
 }
}),()=>0,roads[10])
assert.equal(trunks.length,6)
assert.deepEqual(directions,['↑','←','←'])

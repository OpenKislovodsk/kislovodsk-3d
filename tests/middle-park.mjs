import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {clearance} from '../docs/clearance.js'
import {middlePark,prepareMiddlePark,pineWalks,middleParkClear,pineGrade} from '../docs/middle-park.js'

const data=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const dem=new Int16Array(Uint8Array.from(data('elevation.bin')).buffer)
const elevation=(x,z)=>dem[801*(450+z/20)+400+x/20]/10-880
const height=(x,z)=>pineGrade(x,z,elevation(x,z))
const map=JSON.parse(data('map.json'))
prepareMiddlePark(map)
const paths=JSON.stringify(map.p)
prepareMiddlePark(map)
assert.equal(JSON.stringify(map.p),paths)
const scene=new T.Scene(),art=studio(scene)
globalThis.document={createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})}
const keys=new Map(['p9','pineSteps','pineView','teaHouse'].map(n=>[n,{n}]))
middlePark(art,height,{keys})
art.finish()
const labels=new Set(scene.children.flatMap(o=>o.userData.labels||[]))
for(const key of keys.keys())assert.ok(labels.has(key))
const obstacles=clearance(scene,[],{site:new T.Group()},new T.Mesh(new T.BoxGeometry()),height)
pineWalks(obstacles)
// A canopy over the road must not stop the bus at the bridge exit.
const approach={ground:()=>0,blocked:(x,z,driving)=>!driving}
pineWalks(approach)
assert.ok(approach.blocked(-334.75,-332.64))
assert.ok(!approach.blocked(-334.75,-332.64,true))
let rise=0
for(const id of [13,14,39,86,1672,1673,1674,1675,1676,1677,199,507]){
 const line=map.p[id][2]
 let prev
 for(let i=2;i<line.length;i+=2){
  const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
  const n=Math.ceil(Math.hypot(dx,dz)/(id===13?.14:.75))
  for(let j=0;j<=n;j++){
   const u=x+dx*j/n,v=z+dz*j/n
   assert.ok(!obstacles.blocked(u,v),'Blocked park path '+id+' at '+u+','+v)
   const y=obstacles.ground(u,v)
   if(id!==13){
    if(prev!=null)assert.ok(Math.abs(y-prev)<.55,'Unexpected jump on park path '+id)
    prev=y
    continue
   }
   assert.ok(middleParkClear(u,v))
   if(prev!=null)rise=Math.max(rise,Math.abs(y-prev))
   prev=y
  }
 }
}
assert.ok(rise>.12&&rise<.2)
assert.ok(obstacles.blocked(399,665),'Tea house interior must remain solid')
assert.ok(!obstacles.blocked(408,674),'Footbridge must remain traversable')
assert.ok(!obstacles.blocked(291,857),'Viewing deck must remain accessible')
assert.ok(Math.abs(obstacles.ground(291,857)+880-930)<.01)
// The park pin is near the overlook, just outside its raised deck.
assert.ok(Math.round(obstacles.ground(300,848)+880)===930)
for(const [x,z] of [[67,840],[400,660],[500,780],[0,820],[300,1040],[720,280]]){
 assert.equal(height(x,z),elevation(x,z))
}
console.log('Middle park: access to the overlooks, tea garden, memorial and the entire staircase passed')

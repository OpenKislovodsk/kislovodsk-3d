import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {clearance} from '../docs/clearance.js'
import {middlePark,prepareMiddlePark,pineWalks,middleParkClear} from '../docs/middle-park.js'

const data=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const dem=new Int16Array(Uint8Array.from(data('elevation.bin')).buffer)
const height=(x,z)=>dem[801*(450+z/20)+400+x/20]/10-880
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
   if(id!==13)continue
   assert.ok(middleParkClear(u,v))
   const y=obstacles.ground(u,v)
   if(prev!=null)rise=Math.max(rise,Math.abs(y-prev))
   prev=y
  }
 }
}
assert.ok(rise>.12&&rise<.2)
assert.ok(obstacles.blocked(399,665),'Tea house interior must remain solid')
assert.ok(!obstacles.blocked(408,674),'Footbridge must remain traversable')
assert.ok(!obstacles.blocked(291,857),'Viewing deck must remain accessible')
console.log('Middle park: access to the overlooks, tea garden, memorial and the entire staircase passed')

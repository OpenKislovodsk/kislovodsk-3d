import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from '../docs/three.module.min.js'
import {traveller} from '../docs/travellers.js'
import {horseRide,gaits} from '../docs/horse.js'
import {registerNarsana,paddock,saddle,inLodge} from '../docs/narsana.js'

test('Narsana adds two stable landmarks and a single sponsored destination',()=>{
 const places=[['old']],atlas={keys:new Map(),index:new Map(),records:[]}
 registerNarsana(atlas,places)
 const tea=atlas.keys.get('tea-house'),club=atlas.keys.get('gunn')
 assert.equal(atlas.index.get(1),tea)
 assert.equal(places[2][0],club.n)
 assert.equal(tea.shopUrl,'https://shop.emegesha.ru/')
 assert.equal(club.shopUrl,undefined)
 assert.ok(Math.abs(Math.hypot(tea.x-club.x,tea.z-club.z)-69)<1)
 assert.equal(inLodge(tea.x,tea.z),true)
 assert.equal(inLodge(saddle.X,saddle.Z),false)
 assert.ok(Math.hypot(saddle.X-club.x,saddle.Z-club.z)<5)
})

test('All gaits start at the same rail, turn in place and stop before a wall',()=>{
 let v={X:0,Z:0,yaw:0}
 const camera={read:()=>({...v}),write:p=>{v=p}},pilot={}
 const distance=({X,Z})=>Math.hypot(X-saddle.X,Z-saddle.Z)
 const horse=horseRide({camera,pilot},(X,Z)=>distance({X,Z})>=10)
 assert.deepEqual(gaits.map(g=>g.kph),[6,18,30])
 for(const {kph} of gaits){
  pilot.kph=kph
  horse.enter()
  assert.equal(distance(v),0)
  horse.move({forward:1})
  assert.ok(Math.abs(distance(v)-kph/3.6)<1e-8)
  horse.move({forward:8})
  assert.ok(distance(v)<10&&distance(v)>9.78)
  const d=distance(v)
  horse.move({right:.2})
  assert.ok(v.yaw<saddle.yaw)
  assert.equal(distance(v),d)
 }
})

test('The stationary black horse gives way to the rider and returns after leaving',()=>{
 const scene=new Scene(),yard=paddock(scene,traveller,()=>81)
 const cam={x:saddle.X,z:saddle.Z,y:84}
 yard(1,{...cam,x:0},true,false)
 assert.equal(scene.children.length,0)
 yard(2,cam,true,false)
 const steeds=scene.children
 assert.equal(steeds.length,5)
 assert.deepEqual(steeds[0].position.toArray(),[saddle.X,81,saddle.Z])
 yard(3,cam,true,true)
 assert.deepEqual(steeds.map(m=>m.visible),[false,true,true,true,true])
 yard(4,cam,true,false)
 assert.equal(steeds[0].visible,true)
 yard(5,cam,false,false)
 assert.ok(steeds.every(m=>!m.visible))
})

test('Walk, diagonal trot and gallop articulate the legs differently',()=>{
 const poses=gaits.map(({kph})=>{
  const m=traveller('horse')
  for(let i=0;i<24;i++)m.animate(1/60,0,0,0,kph/216,kph)
  m.body.updateMatrixWorld()
  const pose=[]
  m.body.traverse(o=>{if(o.isMesh)pose.push(...o.matrixWorld.elements)})
  assert.ok(pose.every(Number.isFinite))
  return pose
 })
 assert.notDeepEqual(poses[0],poses[1])
 assert.notDeepEqual(poses[1],poses[2])
})

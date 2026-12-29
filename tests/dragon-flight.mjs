import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {clearance} from '../docs/clearance.js'
import {dragonPilot} from '../docs/dragon-flight.js'
import {dragonSites} from '../docs/dragon-sites.js'
import {breathBuffer} from '../docs/dragon-voice.js'

function town(){
 const scene=new T.Scene(),block=new T.Mesh(new T.BoxGeometry(20,12,16))
 block.position.y=6
 scene.add(block)
 const complex={site:new T.Group(),roofSurface:()=>null}
 const ring=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3)))
 const obstacles=clearance(scene,[block],complex,ring,()=>0)
 obstacles.crown(40,0,3,7)
 const {surface,site}=dragonSites(obstacles,[block],complex,x=>x>50,()=>true)
 return {site,pilot:dragonPilot(surface,surface,site)}
}

test('Roof support has to be present under both feet. Water and tree crowns are excluded',()=>{
 const {site}=town()
 assert.equal(site(0,0,0),12)
 assert.equal(site(9.7,0,0),null)
 assert.equal(site(40,0,0),null)
 assert.equal(site(60,0,0),null)
 assert.equal(site(24,0,0),.05)
})

test('Pitch markings do not block landing or break a stride, but goalposts still do',()=>{
 const ground=()=>.05,support=x=>x>6?2.73:Math.abs(x)<.5?.79:.565
 const {site}=dragonSites({ground,support},[],{roofSurface:()=>null},()=>false,()=>false,()=>true)
 const turf=site(-3,0,0)
 assert.ok(Math.abs(turf-.565)<1e-6)
 assert.equal(site(0,0,0),turf)
 assert.equal(site(3,0,0),turf)
 assert.equal(site(5,0,0),null)
})

test('Vertical takeoff, action, landing and wing fold work on a roof and on the ground',()=>{
 for(const x of [0,24]){
  const {pilot,site}=town()
  const p=pilot.start({x,z:0,yaw:0}),base=site(x,0,0)
  const dt=1/60
  function fly(lift,n){
   for(let i=0;i<n;i++){
    pilot.move(p,{dt,lift:lift*dt},80)
    pilot.tick(p,dt,!!lift)
   }
  }
  assert.ok(p.grounded)
  fly(1,100)
  assert.ok(!p.grounded&&p.air>.99&&p.y>base+10)
  const q=pilot.start({...p},true)
  assert.ok(!q.grounded&&q.y===p.y)
  pilot.signal()
  fly(0,30)
  assert.ok(p.action>.99&&p.show>.6)
  fly(-1,240)
  assert.equal(p.y,base)
  assert.ok(p.grounded&&p.air<.01&&p.action===0)
  fly(1,30)
  assert.ok(!p.grounded&&p.y>base+2)
 }
})

test('Scream and flame are distinct, bounded signals with a soft tail',()=>{
 const ctx={sampleRate:24000,createBuffer(_,n){const a=new Float32Array(n);return {getChannelData:()=>a}}}
 const [cry,fire]=[true,false].map(flag=>breathBuffer(ctx,flag).getChannelData(0))
 assert.notDeepEqual(cry,fire)
 for(const a of [cry,fire]){
  assert.ok(a.every(v=>Math.abs(v)<=1))
  assert.ok(a.some(v=>Math.abs(v)>.2))
  assert.ok(Math.abs(a[0])+Math.abs(a.at(-1))<.001)
 }
})

test('Walking after landing follows both directions, pivots, stops and only takes off on lift',()=>{
 for(const x of [0,24]){
  const {pilot,site}=town()
  const p=pilot.start({x,z:0,yaw:0,y:18},true)
  const dt=1/30
  function input(seconds,forward=0,turn=0,lift=0){
   for(let i=0;i<seconds*30;i++){
    pilot.move(p,{dt,forward:forward*dt,turn:turn*dt,lift:lift*dt},80)
    pilot.tick(p,dt,true)
   }
  }
  input(3,0,0,-1)
  assert.ok(p.grounded)
  const level=site(x,0,0)
  input(1,1)
  assert.ok(p.z< -3&&p.gait.weight>.95)
  const phase=p.gait.phase
  input(2,-1)
  assert.ok(p.z>0&&p.gait.phase<phase)
  assert.equal(p.y,level)
  assert.ok(p.grounded&&p.air<.001)
  const z=p.z
  input(1,0,1)
  assert.ok(p.yaw>1&&p.gait.turn>.95)
  assert.equal(p.z,z)
  assert.equal(p.x,x)
  input(.5,1)
  assert.ok(p.x<x)
  const stopped=[p.x,p.z,p.yaw,p.gait.phase]
  for(let i=0;i<30;i++)pilot.tick(p,dt,false)
  assert.deepEqual([p.x,p.z,p.yaw,p.gait.phase],stopped)
  assert.ok(p.gait.weight<.001)
  input(.5,0,0,1)
  assert.ok(!p.grounded&&p.y>level+2&&p.air>.9)
 }
})

test('Forward and reverse steps stop at the edge, including on slow frames',()=>{
 for(const direction of [1,-1]){
  const {pilot}=town()
  const p=pilot.start({x:0,z:0,yaw:0})
  function drive(sign){
   pilot.move(p,{dt:.15,forward:sign*.15},160)
   pilot.tick(p,.15,true)
  }
  for(let i=0;i<36;i++)drive(direction)
  assert.ok(p.grounded&&p.y===12&&p.velocity===0)
  assert.ok(-direction*p.z>5.9&&Math.abs(p.z)<=6.3)
  const phase=p.gait.phase
  drive(direction)
  assert.equal(p.gait.phase,phase)
  drive(-direction)
  assert.ok(Math.abs(p.z)<6)
 }
})

test('A step follows gentle relief but cannot jump onto a wall or enter water',()=>{
 const level=(x,z)=>z< -4?null:z>2?6:z*.12
 const pilot=dragonPilot(level,level,level)
 const p=pilot.start({x:0,z:0,yaw:0})
 for(const direction of [1,-1]){
  for(let i=0;i<50;i++){
   pilot.move(p,{dt:.1,forward:direction*.1},80)
   pilot.tick(p,.1,true)
   assert.ok(p.grounded&&p.z>=-4&&p.z<=2&&p.y===p.z*.12)
  }
  assert.ok(direction===1?p.z< -3.5:p.z>1.7)
 }
})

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

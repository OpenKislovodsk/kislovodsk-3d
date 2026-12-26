import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import test from 'node:test'
import {decodeCharacter} from '../docs/characters.js'
import {walk} from '../docs/walk.js'

test('Every shipped rig has the poses used in the scene',()=>{
 for(const [name,clips] of Object.entries({
  hiker:['idle','look','walk','run','jump','ride'],
  sheep:['idle','walk','graze'],cow:['idle','walk','graze'],
  horse:['idle','walk'],saddle:['idle','walk']
 })){
  const file=new URL('../docs/characters/'+name+'.bin.gz',import.meta.url)
  const data=gunzipSync(readFileSync(file))
  const rig=decodeCharacter(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength))
  for(const clip of clips){
   const {start,count}=rig.clips[clip]
   assert.ok(count>0&&start>=0&&start+count<=rig.poses.image.height)
  }
  const {joints}=rig.attributes
  assert.ok(joints.array.every(joint=>joint<rig.poses.image.width/4))
  assert.ok(rig.poses.image.data.every(Number.isFinite))
 }
})

test('Walking, running and landing are independent of the frame rate',()=>{
 for(const fps of [30,60,120]){
  let view={X:0,Z:0,yaw:0,pitch:0}
  const pedestrian=walk({
   camera:{read:()=>({...view}),write:v=>{view=v}},
   terrain:(x,z)=>-.1*z,blocked:()=>false,pilot:{kph:6}
  },null)
  assert.ok(pedestrian.enter())
  const dt=1/fps
  function step(sprint){
   pedestrian.move({forward:dt,right:0,turn:0,tilt:0,dt,sprint})
   pedestrian.tick(dt)
  }
  for(let i=0;i<fps;i++)step(false)
  assert.ok(Math.abs(view.Z+6/3.6)<.001)
  step(true)
  assert.ok(-view.Z<6/3.6+dt*15/3.6)
  for(let i=0;i<fps;i++)step(true)
  const before=view.Z
  for(let i=0;i<fps;i++)step(true)
  assert.ok(Math.abs(before-view.Z-15/3.6)<.002)
  pedestrian.jump()
  for(let i=0;i<fps/2;i++)step(false)
  assert.ok(pedestrian.lift>1)
  for(let i=0;i<fps;i++)step(false)
  assert.equal(pedestrian.lift,0)
 }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {traveller} from '../docs/travellers.js'
import {horseModel} from '../docs/horse-model.js'
import {excursion} from '../docs/excursion.js'
import {Scene,PerspectiveCamera} from '../docs/three.module.min.js'

function details(body){
 let triangles=0,meshes=0
 body.traverse(o=>{
  if(!o.isMesh)return
  meshes++
  const {position,normal}=o.geometry.attributes
  assert.ok(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite))
  triangles+=(o.geometry.index??position).count/3
 })
 return {triangles,meshes}
}
test('ATV has four driven wheels, steering knuckles and a DeLorean-sized triangle budget',()=>{
 const {body,animate}=traveller('atv')
 const {triangles,meshes}=details(body)
 assert.ok(triangles>=120000&&triangles<=150000&&meshes<=20)
 const {wheels}=body.userData
 assert.equal(wheels.length,4)
 animate(.05,.5,1,0,.35,25)
 for(const {fork,hub,front} of wheels){
  assert.equal(hub.rotation.x,-1)
  assert.equal(fork.rotation.y>0,front)
 }
 animate(.05,-.5,1,0,-.35,25)
 for(const {hub} of wheels)assert.equal(hub.rotation.x,0)
})
test('Mountain and free riding use the same articulated tack and detailed coat',()=>{
 for(const m of [traveller('horse'),horseModel(1)]){
  assert.ok(details(m.body).triangles>55000)
  const {sleeves}=m.body.userData
  assert.equal(sleeves.children.length,2)
  sleeves.visible=true
  m.animate(.05,.7,0,0,.1,6)
  const [left,right]=sleeves.children
  assert.ok(left.position.z<right.position.z)
  m.animate(.05,-.7,0,0,.1,6)
  assert.ok(left.position.z>right.position.z)
 }
})
test('Wheel selects the rider view and restores the external camera for each ride',t=>{
 const gradient={addColorStop(){}}
 globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>gradient,fillRect(){}})})}
 t.after(()=>delete globalThis.document)
 for(const id of ['atv','gunn','horse']){
  const scene=new Scene(),cam=new PerspectiveCamera(68,1.77,.65,12000),view=excursion(scene)
  const frame=time=>view.view(cam,id,{x:0,y:2,z:0},0,{yaw:0,pitch:0},()=>0,()=>false,{bank:0,nose:0},0,0,time,6,id==='horse'?{mount:1,coat:0}:null)
  frame(0)
  const rig=scene.children.find(o=>o.userData.rider).userData
  assert.ok(rig.rider.visible)
  view.wheel(-500);view.wheel(-500)
  for(let i=1;i<=8;i++)frame(i*100)
  assert.ok(view.driver&&!rig.rider.visible)
  if(id!=='atv')assert.ok(rig.sleeves.visible)
  view.wheel(50)
  for(let i=9;i<=16;i++)frame(i*100)
  assert.ok(!view.driver&&rig.rider.visible)
  if(id!=='atv')assert.ok(!rig.sleeves.visible)
  view.stop(cam)
 }
})

test('Enduro has a steering fork, spinning hubs, rider and dashboard',()=>{
 const {body,animate}=traveller('moto')
 const {wheels,rider,readout}=body.userData
 assert.equal(wheels.length,2)
 assert.ok(rider&&readout)
 const {triangles,meshes}=details(body)
 assert.ok(triangles>=110000&&triangles<150000&&meshes<=13)
 animate(.05,.4,1,0,.35,25)
 assert.ok(wheels[0].fork.rotation.y>.1)
 assert.equal(wheels[1].fork.rotation.y,0)
 for(const w of wheels)assert.equal(w.hub.rotation.x,-1)
})

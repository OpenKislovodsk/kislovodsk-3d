import test from 'node:test'
import assert from 'node:assert/strict'
import {atvLaunch} from '../docs/atv-launch.js'
import {excursion} from '../docs/excursion.js'
import {Scene,PerspectiveCamera,Vector3} from '../docs/three.module.min.js'

test('ATV needs a sharp forward launch from rest and settles after a single lift',()=>{
 for(const fps of [10,30,60,120]){
  const launch=atvLaunch()
  let max=0,load=0
  for(let i=0;i<3*fps;i++){
   const speed=8.33*(1-Math.exp(-(i+.5)/fps/.36))
   launch.step(1/fps,speed/fps,0,0)
   max=Math.max(max,launch.angle)
   load=Math.max(load,launch.compression)
  }
  assert.ok(max>.32&&max<.54)
  assert.ok(load>.005&&load<.06)
  assert.equal(launch.active,false)
  launch.step(.05,.7,0,0)
  assert.equal(launch.angle,0)
  for(let i=0;i<10;i++)launch.step(.05,0,0,0)
  launch.step(.05,.05,0,0)
  assert.ok(launch.angle>0)
 }
 for(const v of [i=>0,i=>-3,i=>i*.03]){
  const launch=atvLaunch()
  for(let i=0;i<90;i++){
   launch.step(1/30,v(i)/30,0,0)
   assert.equal(launch.angle,0)
  }
 }
})
for(const id of ['atv','moto'])test(id+' rear hubs stay on the ground through launch, landing and damping',t=>{
 globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})}
 t.after(()=>delete globalThis.document)
 const scene=new Scene(),cam=new PerspectiveCamera(68,1.77,.65,12000),view=excursion(scene)
 let z=0,highest=0
 for(let i=0;i<=150;i++){
  const speed=i<35?8.33*(1-Math.exp(-i/21.6)):0
  z-=speed/60
  view.view(cam,id,{x:0,y:1.64,z},0,{yaw:0,pitch:0},()=>0,()=>false,{bank:0,nose:0},speed*3.6,0,i*1000/60,30,null,0,null,i<35)
  const body=scene.children.find(o=>o.userData.wheels)
  for(const w of body.userData.wheels){
   const hub=w.fork.getWorldPosition(new Vector3())
   if(!w.front||i===150)assert.ok(Math.abs(hub.y-.35)<.001)
   else highest=Math.max(highest,hub.y)
  }
 }
 assert.ok(highest>.86)
 assert.equal(view.animating,false)
})

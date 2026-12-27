import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,PerspectiveCamera} from '../docs/three.module.min.js'
import {roadPose,tourCamera} from '../docs/tour-camera.js'
import {itinerary,position,presets} from '../docs/jeep-routes.js'

const flat=()=>0
test('All tours drive to the right of the route in both road directions',()=>{
 for(const id of presets){
  const route=itinerary(id)
  for(let s=0;s<route.length;s+=73){
   const [x,z]=position(route,s),[a,b]=position(route,s-3),[u,v]=position(route,s+3)
   const p=roadPose(route,s,flat)
   const right=((p.x-x)*(b-v)+(p.z-z)*(u-a))/Math.hypot(u-a,v-b)
   assert.ok(right>1.1&&right<1.8,id+' '+s)
  }
 }
})
test('External tour camera retains user bearing across switchbacks and cabin zoom',()=>{
 const route=itinerary('gum'),van=new Group(),cam=new PerspectiveCamera()
 const view=tourCamera(flat)
 let headings=new Set()
 for(let s=0;s<route.length;s+=222){
  const p=roadPose(route,s,flat)
  van.position.set(p.x,p.y,p.z)
  van.rotation.set(p.slope,p.yaw,0,'YXZ')
  headings.add(Math.round(p.yaw))
  for(const d of [14,3.5,160,650]){
   const inside=view.view(cam,van,route,s,.73,.45,d,0,true)
   assert.equal(inside,d===3.5)
   assert.equal(van.visible,!inside)
   if(inside)assert.ok(cam.quaternion.angleTo(van.quaternion)<1e-6)
   else assert.ok(Math.abs(cam.rotation.y-.73)<1e-8)
  }
 }
 assert.ok(headings.size>3)
})
test('Ridge raises the camera without changing azimuth',()=>{
 const view=tourCamera((x,z)=>z>12&&z<18?14:0)
 const route=itinerary('gpx',[[0,0],[0,-50]])
 const cam=new PerspectiveCamera(),van=new Group()
 view.view(cam,van,route,0,0,.2,30,0,true)
 assert.ok(cam.position.y>28)
 assert.equal(cam.rotation.y,0)
})

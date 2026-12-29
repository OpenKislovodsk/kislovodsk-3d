import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {plaza} from '../docs/plaza.js'
import {beds,parterreRadius} from '../docs/parterre.js'
import {dragonSites} from '../docs/dragon-sites.js'
import {clearance} from '../docs/clearance.js'
import {timeCar} from '../docs/dmc-flight.js'

// Only the geometry is needed here. Signs and lamp textures are painted in Chrome.
const gradient=()=>({addColorStop(){}})
const paint={fillText(){},fillRect(){},scale(){},arc(){},beginPath(){},fill(){},lineTo(){},moveTo(){},stroke(){},
 createRadialGradient:gradient,createLinearGradient:gradient}
globalThis.document={createElement:()=>({getContext:()=>paint})}
const scene=new T.Scene()
const resort=plaza(scene)
// The play tunnel must stay between the front lawn and the gallery.
const tunnels=[]
resort.site.traverse(mesh=>{
 if(mesh.geometry?.isTubeGeometry||mesh.geometry?.type==='TubeGeometry'){
  mesh.geometry.computeBoundingBox()
  const b=mesh.geometry.boundingBox
  if(b.min.x>50&&b.max.x<60.5&&b.min.z>39&&b.max.z<44)tunnels.push(b)
 }
})
assert.equal(tunnels.length,1,'playground tunnel by the entrance')
// Check the visible surface as well as the walking profile, in rotated site coordinates.
resort.site.updateMatrixWorld(true)
const point=(x,z)=>resort.site.localToWorld(new T.Vector3(x,0,z))
const floorAt=(x,z)=>{
 const p=point(x,z)
 return resort.courtGround(p.x,p.z)
}
const down=new T.Vector3(0,-1,0)
function pavingAt(x,z){
 const p=point(x,z)
 p.y+=1.2
 return new T.Raycaster(p,down).intersectObject(resort.site,true)
  .find(hit=>hit.object.material.blending!==T.AdditiveBlending).point.y
}
const topStep=floorAt(39.8,40.3),bottomStep=floorAt(47,40.3)
assert.ok(Math.abs(topStep-bottomStep-1.92)<1e-5)
assert.equal(floorAt(51,31),undefined,'the lawn must stay outside the cut')
assert.ok(Math.abs(pavingAt(52,42)-floorAt(52,42))<.001,'no slab over the playground')
assert.ok(Math.abs(pavingAt(48,42)-bottomStep)<.001,'clear lower passage')
let lastY=topStep
for(let i=0;i<70;i++){
 const x=39.9+i*.1,y=floorAt(x,40.3)
 assert.ok(y<=lastY+1e-6&&lastY-y<.05,'continuous descent')
 assert.ok(Math.abs(pavingAt(x,40.3)-y)<.17,'foot height within one riser')
 lastY=y
}
const trees=scene.children[0].children.find(group=>group.children.some(m=>m.geometry?.attributes.leafUV))
assert.ok(trees.children.some(m=>m.geometry?.userData.woodCount&&m.geometry.attributes.leafUV))
assert.ok(trees.children.some(m=>m.material?.userData.crown))
const turf=scene.getObjectByName('Газоны Плаза')
assert.ok(turf.count>1000)
const lawns=[[51,31,16,13],[78,27,8,23],[46,6.3,25,8],[77,5,11,5]]
const grassPoint=new T.Vector3(),triangles=beds(parterreRadius)
for(let i=0;i<turf.count;i++){
 grassPoint.fromArray(turf.instanceMatrix.array,i*16+12)
 assert.ok(lawns.some(([x,z,w,d])=>Math.abs(grassPoint.x-x)<w/2-.4&&Math.abs(grassPoint.z-z)<d/2-.4))
 assert.ok(triangles.every(tri=>tri.some(p=>
  ((grassPoint.x-51)*p.x+(grassPoint.z-31)*p.y)/parterreRadius+parterreRadius/2<=-.55)))
 assert.ok(Math.abs(grassPoint.y-.53)<.01)
 const world=resort.site.localToWorld(grassPoint)
 assert.ok(resort.courtyardAt(world.x,world.z))
}
assert.equal(resort.courtyardAt(245,671),false)
const ring=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3)))
const terrain=clearance(scene,[],resort,ring,()=>12)
function at(u,w){
 const {x,z}=resort.site.localToWorld(new T.Vector3(u,0,w))
 return terrain.orbitFloor(x,z)
}
for(const wing of [10,94]){
 for(const side of [-1,1]){
  for(let z=0;z<=67;z+=.5){
   for(const offset of [0,9.95,10.5]){
    const y=at(wing+side*offset,z)
    assert.ok(y>=12+24.5+2.49,'camera entered the wing')
   }
  }
 }
}
assert.equal(at(52,-35),20)
assert.ok(at(52,23)<29,'camera lifted above a clear courtyard')
const roofPad=resort.roofApproach
const perches=dragonSites(terrain,[],resort,()=>false,()=>false)
const pad=perches.site.approach(roofPad.x,roofPad.z,roofPad.yaw)
assert.ok(pad&&Math.abs(pad.y-roofPad.y)<.01)
assert.ok(Math.abs(resort.roofSurface(roofPad.x,roofPad.z,roofPad.yaw)-roofPad.y)<.01)
const car=timeCar(scene,{x:0,y:12,z:0,yaw:0},()=>12)
const flight=car.enter(new T.PerspectiveCamera(),roofPad,terrain.swept)
const approachPoints=[[65,-10],[80,7],[91,40]]
let checkpoint=0
for(let frame=0;frame<800&&car.routePhase!=='landed';frame++){
 car.step(.1,flight,20)
 const next=approachPoints[checkpoint]
 if(!next)continue
 const local=resort.site.worldToLocal(new T.Vector3(flight.x,flight.y,flight.z))
 if(Math.hypot(local.x-next[0],local.z-next[1])<2)checkpoint++
}
assert.equal(checkpoint,approachPoints.length,'approach visits avenue, sign and final alignment in order')
assert.equal(car.routePhase,'landed')
assert.equal(flight.yaw,resort.site.rotation.y+Math.PI,'headlights face the office windows')
const roofEdge=resort.site.localToWorld(new T.Vector3(103.5,24.64,41))
assert.equal(resort.roofSurface(roofEdge.x,roofEdge.z,-.262),null)
const rooftopEquipment=resort.site.localToWorld(new T.Vector3(97,24.64,28))
assert.equal(resort.roofSurface(rooftopEquipment.x,rooftopEquipment.z,-.262),null)
// The touchdown and each side of the car have an unobstructed roof deck below.
for(const offset of [[0,0],[-2.4,-1.6],[2.4,-1.6],[-2.4,1.6],[2.4,1.6]]){
 const p=resort.site.worldToLocal(resort.roofLanding.clone())
 p.x+=offset[0];p.z+=offset[1]
 const top=resort.site.localToWorld(p).add(new T.Vector3(0,30,0))
 const ray=new T.Raycaster(top,new T.Vector3(0,-1,0))
 const hit=ray.intersectObject(resort.house,true)[0]
 assert.ok(Math.abs(hit.point.y-resort.roofLanding.y)<1e-4,'landing area must be a clear, level deck')
}
let prev=at(-36,30)
for(let u=-36;u<=32;u+=.1){
 const y=at(u,30)
 assert.ok(Math.abs(y-prev)<.7,'roof clearance must ramp smoothly')
 prev=y
}
console.log('Both wings, exterior, courtyard and continuous approach passed')

import {pedestrians} from '../docs/pedestrians.js'
import {readFileSync} from 'node:fs'
const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const camera=new T.PerspectiveCamera(60,1.5,.18,1200)
function checkWalks(routes,eye,focus,entrance){
 const world=new T.Scene()
 const walkers=pedestrians(world,routes,terrain,false,entrance)
 camera.position.set(...eye)
 camera.lookAt(...focus)
 const bodies=world.getObjectByName('Пешеходы')
 walkers.update(1,camera)
 assert.ok(walkers.active)
 const first=bodies.instanceMatrix.array.slice(0,16)
 for(let t=2;t<=12;t++){
  walkers.update(t,camera)
  assert.ok(bodies.count>0&&bodies.count<=bodies.instanceMatrix.count)
  assert.ok(bodies.instanceMatrix.array.subarray(0,bodies.count*16).every(Number.isFinite))
 }
 assert.notDeepEqual(first,bodies.instanceMatrix.array.slice(0,16))
 walkers.enabled=false
 walkers.update(13,camera)
 assert.equal(bodies.count,0)
 walkers.enabled=true
 camera.position.y=700
 walkers.update(14,camera)
 assert.equal(walkers.active,false)
}
checkWalks({p:[],r:[]},[1047,28,-105],[1052,13,-54],resort.entrance)
checkWalks({p:map.p.filter(a=>a[1].includes('Верхняя "Двушка"')),r:[]},[1635,28,334],[1680,14,349])
checkWalks({p:[],r:map.r.filter(a=>a[1]==='проспект Дзержинского')},[550,85,51],[586,12,-131])
console.log('Entrance, park trail and city walkers, motion, visibility and altitude passed')

assert.equal(triangles.length,2)
const vertices=triangles.flat()
assert.equal(vertices.length,6)
for(const [i,v] of vertices.entries()){
 assert.ok(Math.abs(v.length()-5.12)<1e-6)
 assert.equal(vertices.filter(w=>w.distanceTo(v)<.001).length,1)
 assert.ok(vertices.some(w=>w.clone().add(v).length()<.001))
 const tri=triangles[Math.floor(i/3)]
 assert.ok(Math.abs(v.distanceTo(tri[(i+1)%3])-5.12*Math.sqrt(3))<.001)
}
const bed=resort.site.getObjectByName('Цветник · два треугольника')
const blossoms=bed.getObjectByName('Тюльпаны')
const eye={position:resort.site.localToWorld(bed.position.clone())}
const lights=[]
resort.site.traverse(m=>{
 if(m.isMesh&&m.material.isMeshBasicMaterial&&m.geometry.type==='BoxGeometry')lights.push(m)
})
assert.equal(lights.length,6)
for(const [night,snow] of [[0,0],[1,1],[1,0],[0,1]]){
 resort.update({houses:true,spa:true,lights:true,trees:true},night,night,0,snow)
 resort.detailView(eye,2)
 assert.equal(blossoms.visible,!snow)
 assert.equal(lights.every(m=>m.material.visible),!!night)
}
assert.ok(blossoms.children.every(m=>m.count>120))
console.log('Six tips, two equilateral triangles, seasonal flowers and lighting passed',blossoms.children.map(m=>m.count))

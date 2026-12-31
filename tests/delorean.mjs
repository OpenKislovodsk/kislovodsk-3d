import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {delorean} from '../docs/delorean.js'
import {timeDrive,contact,radius} from '../docs/dmc-motion.js'
import {garageId,garageFront,timeCar} from '../docs/dmc-flight.js'

const ground=()=>12
function location(scene){
 const outline=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url))).b[garageId][5]
 return garageFront(studio(scene),outline,ground,15.45)
}

test('Right bay on the linked frontage faces the access road',()=>{
 const home=location(new T.Scene())
 assert.ok(Math.abs(home.x+670.85)<.1&&Math.abs(home.z+849.61)<.25)
 assert.ok(-Math.sin(home.yaw)>.93&&-Math.cos(home.yaw)>.32)
})

test('DMC-12 batches the details and articulates the four wheels and gull-wing doors',()=>{
 const {body,pose}=delorean()
 let triangles=0,meshes=0
 body.traverse(o=>{
  if(!o.isMesh)return
  for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
  meshes++
  triangles+=o.geometry.index.count/3
 })
 assert.ok(triangles>=80000&&triangles<150000&&meshes<=25)
 const groups=body.children.filter(o=>o.isGroup)
 pose(1,0,0)
 assert.equal(groups.filter(o=>Math.abs(o.rotation.z)>1).length,2)
 pose(0,1,1,.1)
 assert.equal(groups.filter(o=>o.rotation.z===-.5).length,1)
 assert.equal(groups.filter(o=>Math.abs(o.rotation.z)===Math.PI/2).length,4)
 assert.equal(groups.filter(o=>o.rotation.z===0).length,2)
 const wheels=groups.filter(o=>Math.abs(o.rotation.z)===Math.PI/2)
 pose(0,.5,2)
 assert.ok(wheels.every(o=>Math.abs(o.rotation.z)===Math.PI/4))
 pose(0,0,3,-.2,1.3)
 assert.ok(wheels.every(o=>o.rotation.z===0&&o.position.y===radius&&o.children[0].rotation.x===1.3))
 assert.equal(wheels.filter(o=>o.rotation.y===.2&&o.position.z<0).length,2)
})

test('Approach, wait, launch, zoom, leave and return to one parked DeLorean',()=>{
 const scene=new T.Scene(),home=location(scene),car=timeCar(scene,home,ground)
 const cam=new T.PerspectiveCamera(54,1.6,.15,9000)
 cam.position.set(0,130,0)
 car.parked(cam,true)
 assert.equal(scene.children.length,0)
 car.preview(({body})=>assert.ok(body.visible))
 assert.equal(scene.children[0].visible,false)
 const p=car.enter(cam),start=cam.position.clone()
 const view=()=>car.view(cam,p,p.yaw,{yaw:0,pitch:0},{nose:0,bank:0},1200)
 const run=n=>{for(let i=0;i<n;i++){car.step(.05,p,28);view()}}
 view()
 assert.ok(cam.position.distanceTo(start)<1e-7)
 run(59)
 assert.equal(car.launch('KeyW'),false)
 run(80)
 assert.equal(p.y,home.y)
 assert.equal(car.launch('KeyC'),false)
 assert.ok(car.launch('ArrowUp'))
 assert.equal(car.launch('KeyW'),false)
 run(62)
 assert.ok(car.ready&&p.y>=28)
 for(let i=0;i<60;i++)car.wheel(-5)
 run(24)
 assert.ok(car.inside&&cam.position.distanceTo(p)<1.3)
 car.wheel(250)
 run(24)
 assert.ok(!car.inside&&cam.position.distanceTo(p)>3)
 car.wheel(-500);car.wheel(-500)
 run(24)
 assert.ok(car.inside)
 car.resetZoom()
 run(24)
 assert.ok(!car.inside&&cam.position.distanceTo(p)>6)
 car.exit(cam)
 assert.equal(cam.near,.15)
 car.parked(cam,true)
 assert.equal(scene.children.length,1)
 assert.equal(scene.children[0].position.distanceTo(home),0)
 car.parked(cam,false)
 assert.equal(scene.children[0].visible,false)
})

test('Plaza route clears the approach, lands on the roof and takes off again',()=>{
 const scene=new T.Scene(),home=location(scene),car=timeCar(scene,home,ground)
 const cam=new T.PerspectiveCamera(54,1.6,.15,9000)
 const roof={x:1078,y:36.64,z:-63}
 const p=car.enter(cam,roof,()=>145)
 let crossed=false
 for(let i=0;i<1500&&car.routePhase!=='landed';i++){
  car.step(.05,p,28)
  if(p.x>600&&p.x<800&&p.y>100){
   crossed=true
   assert.ok(p.y>=159)
  }
 }
 assert.ok(crossed)
 assert.equal(car.routePhase,'landed')
 assert.deepEqual([p.x,p.y,p.z],[roof.x,roof.y,roof.z])
 assert.equal(p.contact.y,roof.y)
 car.step(.5,p,28)
 assert.equal(p.y,roof.y)
 assert.equal(car.launch('KeyW'),false)
 assert.ok(car.launch('KeyR'))
 for(let i=0;i<100;i++)car.step(.05,p,28)
 assert.equal(car.routePhase,undefined)
 assert.equal(p.contact,null)
 assert.deepEqual([p.x,p.y,p.z],[roof.x,159,roof.z])
})

function journey(surface=ground,blocked=()=>false){
 const p={x:0,z:0,y:surface(0,0)+13,lens:1}
 const view={cruise:p,yaw:0,dist:70,pitch:.28}
 const camera={read:()=>view,write:v=>Object.assign(view,v)}
 const drive=timeDrive({camera,pilot:{kph:1235,lean:1},attitude:{nose:0,bank:0}},surface,blocked,()=>32)
 function move(forward,lift,turn=0,dt=.1){
  const velocity=[0,forward,lift,turn]
  drive.move({forward:forward*dt,right:0,lift:lift*dt,turn:turn*dt,dt,velocity,target:velocity})
 }
 function land(){for(let i=0;i<60;i++)move(0,-1)}
 return {move,land,p,view}
}
test('DeLorean covers 1000 km/h in flight, 200 on tyres, then takes off again',()=>{
 const {move,land,p}=journey()
 const travel=()=>{
  const start=p.z
  for(let i=0;i<10;i++)move(1,0)
  return (start-p.z)*3.6
 }
 assert.ok(Math.abs(travel()-1000)<1e-6)
 land()
 assert.ok(p.road&&p.y===12)
 assert.ok(Math.abs(travel()-200)<1e-6)
 assert.ok(Math.abs(p.spin*radius+200/3.6)<1e-6)
 for(let i=0;i<30;i++)move(0,1)
 assert.ok(!p.road&&!p.contact&&p.y>32)
 assert.ok(Math.abs(travel()-1000)<1e-6)
 land()
 assert.ok(p.road&&p.y===12)
})
test('Four tyres follow the local grade. Reverse steering flips without a stationary pivot',()=>{
 const surface=(x,z)=>12+.08*x-.12*z
 const {p,view,land,move}=journey(surface)
 land()
 assert.ok(Math.abs(p.contact.pitch-Math.atan(.12))<1e-8)
 assert.ok(Math.abs(p.contact.roll-Math.atan(.08))<1e-8)
 move(0,0,1)
 assert.equal(view.yaw,0)
 move(1,0,1)
 assert.ok(view.yaw>0&&p.x<0&&Math.abs(p.y-surface(p.x,p.z))<1e-8)
 move(-1,0,1)
 assert.ok(Math.abs(view.yaw)<1e-8&&Math.abs(p.z)<1e-8)
 assert.ok(Math.abs(contact(surface,0,0,Math.PI/2).pitch+Math.atan(.08))<1e-8)
})
test('Landing respects roofs and a 200 ms ground step cannot tunnel through a wall',()=>{
 const {p,land,move}=journey(ground,(_,z)=>z< -4&&z> -6)
 land()
 move(1,0,0,.2)
 assert.ok(p.road&&p.z>=-4&&p.z< -3)
 p.road=false;p.y=40;p.z=-5
 land()
 assert.ok(!p.road&&p.y>=32)
 move(1,0)
 land()
 assert.ok(p.road&&p.y===12)
})

test('Manual roof landing keeps contact, stops at the edge and takes off',()=>{
 const p={x:0,z:0,y:45,lens:1}
 const view={cruise:p,yaw:0,dist:70,pitch:.28}
 const camera={read:()=>view,write:v=>Object.assign(view,v)}
 const drive=timeDrive({camera,pilot:{kph:50,lean:1},attitude:{nose:0,bank:0}},ground,
  ()=>true,()=>42,(x,z)=>Math.abs(x)<4&&Math.abs(z)<4?36:null)
 const move=(forward,lift)=>{
  const dt=.1,velocity=[0,forward,lift,0]
  drive.move({forward:forward*dt,right:0,lift:lift*dt,turn:0,dt,velocity,target:velocity})
 }
 for(let i=0;i<100;i++)move(0,-1)
 assert.ok(p.roof)
 assert.equal(p.y,36)
 for(let i=0;i<30;i++)move(1,0)
 assert.ok(p.z>=-4)
 assert.equal(p.y,36)
 move(0,1)
 assert.equal(p.roof,false)
 assert.ok(p.y>36)
})

test('Street orbit comes down to eye level outside the garage and clears the roof',async()=>{
 const {clearance}=await import('../docs/clearance.js')
 const scene=new T.Scene(),home=location(scene)
 const garage=new T.Mesh(new T.BoxGeometry(20.25,3.45,7.3))
 garage.position.set(-680,13.725,-845.5)
 garage.rotation.y=Math.atan2(19,7)
 scene.add(garage)
 const empty=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3)))
 const terrain=clearance(scene,[garage],{site:new T.Group()},empty,ground)
 const x=home.x+3,z=home.z+1
 assert.equal(terrain.orbitFloor(x,z),20)
 assert.ok(terrain.orbitFloor(x,z,1)<14)
 assert.ok(terrain.orbitFloor(-680,-845.5,1)>15.45)
 assert.equal(terrain.floorAt(x,z,false),20)
})

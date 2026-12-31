import test from 'node:test'
import assert from 'node:assert/strict'
import {drone,margin,MACH} from '../docs/drone.js'
import {mist} from '../docs/excursion.js'
import {traveller} from '../docs/travellers.js'
import {cars} from '../docs/garage.js'

test('All seven animated bodies stay finite, with a bounded number of draw calls',()=>{
 for(const id of ['walk','bike','moto','niva','plane','quad','drone']){
  const {body,animate}=traveller(id)
  let calls=0
  for(let i=0;i<64;i++){
   animate(.05,Math.cos(i),i*.1,.17,.5)
   body.updateMatrixWorld()
   body.traverse(m=>{
    assert.ok(m.matrixWorld.elements.every(Number.isFinite))
    if(i===0&&m.isMesh){
     calls++
     assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
    }
   })
  }
  assert.ok(calls>1&&calls<=(id==='moto'?13:10),id)
 }
})
test('The Su-27 keeps its proportions and moves the paired control surfaces',()=>{
 const {body,animate}=traveller('plane')
 const dimensions=new Box3().setFromObject(body).getSize(new Vector3())
 for(const [actual,expected] of [[dimensions.x,14.7],[dimensions.y,5.92],[dimensions.z,21.9]]){
  assert.ok(Math.abs(actual-expected)<.1)
 }
 animate(.02,.5,0,0)
 const moving=body.children.filter(m=>m.isGroup&&m.rotation.x!==0)
 assert.equal(moving.length,4)
 assert.equal(moving.filter(m=>m.rotation.x>0).length,2)
})
test('Clear centre, wet cloud core and opaque outer boundary',()=>{
 assert.equal(mist(0,320,0),0)
 assert.ok(mist(-3680,312,-2650)>.8)
 assert.equal(mist(6819,3100,0),1)
})
test('Full speed and sustained opposing input cannot pin an aircraft to a corner',()=>{
 for(const cruising of [true,false])for(const x of [-11359,6819])for(const z of [-7299,6249]){
  const cruise={x,y:340,z,lens:1}
  const v={cruise,yaw:Math.atan2(-x,-z),pitch:.3,dist:80}
  const m=drone({camera:{read:()=>v,write:p=>Object.assign(v,p)},pilot:{kph:cruising?MACH:300,lean:1},attitude:{nose:0,bank:0}})
  let clear=false
  for(let i=0;i<240;i++){
   const dt=i%2?.2:.016
   m.move({dt,cruising,turn:dt,right:0,forward:dt,velocity:[0,1],target:[0,1]})
   const d=margin(cruise.x,cruise.z)
   assert.ok(d>=0)
   if(d>(cruising?1500:840)){clear=true;break}
  }
  assert.ok(clear)
 }
})

import {excursion} from '../docs/excursion.js'
import {Scene,PerspectiveCamera,Box3,Vector3} from '../docs/three.module.min.js'
test('Camera zoom preserves the pivot, clears previous models and restores map clipping',t=>{
 const gradient=()=>({addColorStop(){}})
 const context={createRadialGradient:gradient,createLinearGradient:gradient,fillRect(){},clearRect(){},beginPath(){},arc(){},fill(){},stroke(){},moveTo(){},lineTo(){}}
 globalThis.document={createElement:()=>({getContext:()=>context})}
 t.after(()=>delete globalThis.document)
 const scene=new Scene(),cam=new PerspectiveCamera(45,1.6,.65,120000),view=excursion(scene)
 const pilot={x:100,y:145,z:230}
 const position={x:0,y:100,z:0}
 for(const [index,bank] of [-.21,.06,0,.22,-.05,0].entries()){
  view.view(cam,'quad',position,0,{yaw:0,pitch:0},()=>0,()=>false,
   {bank,nose:.09},0,0,index*50,100)
  // The 2.6.1 FPV view follows the quad's roll and nose during braking.
  assert.ok(Math.abs(cam.rotation.z+bank)<1e-10)
  assert.ok(Math.abs(cam.rotation.x+.09)<1e-10)
 }
 view.stop(cam)
 for(const id of ['plane','quad','drone','walk','bike','moto','niva']){
  const frame=time=>view.view(cam,id,pilot,0,{yaw:0,pitch:0},()=>0,()=>false,{bank:0,nose:0},10,0,time,100)
  frame(0)
  const d=cam.position.z
  view.wheel(340);frame(150)
  assert.ok(cam.position.z>d)
  if(id==='drone'||id==='plane'){
   view.wheel(-500)
   frame(190)
   assert.ok(!view.inCabin)
   view.wheel(-500);view.wheel(-500);view.wheel(-500)
   for(let i=2;i<=10;i++)frame(i*100)
   assert.ok(view.first&&view.driver&&view.inCabin&&cam.position.z<pilot.z)
   view.wheel(400)
   for(let i=11;i<=20;i++)frame(i*100)
   assert.ok(!view.first&&!view.inCabin&&cam.position.z>pilot.z)
  }
  if(id==='plane'){
   // No discontinuity in the camera's up vector at either pole.
   for(const cockpit of [false,true]){
    if(cockpit){view.wheel(-500);view.wheel(-500);frame(4600);frame(4800)}
    let prior=cam.quaternion.clone()
    for(let i=1;i<=120;i++){
     pilot.pathPitch=i*Math.PI/60
     frame((cockpit?4900:2500)+i*16)
     assert.ok(prior.angleTo(cam.quaternion)<.07)
     prior.copy(cam.quaternion)
     if(i===60)assert.ok(new Vector3(0,1,0).applyQuaternion(prior).y<-.95)
    }
   }
   delete pilot.pathPitch
  }
  if(id!=='walk'){
   const {trip,reverse}=view.snapshot()
   view.resetZoom()
   assert.deepEqual(view.snapshot(),{driver:false,zoom:id==='quad'?0:1,fov:68,trip,reverse})
   for(let i=1;i<=12;i++)frame(7500+i*150)
   assert.ok(!view.inCabin)
  }
  assert.equal(view.position.z,pilot.z)
  assert.ok(cam.position.toArray().every(Number.isFinite))
  view.stop(cam)
  assert.equal(cam.near,.65)
  assert.ok(scene.children.every(o=>!o.visible))
 }
})

test('The bus stays on the road when zooming in and out of the cabin',t=>{
 const context={createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),fillRect(){},clearRect(){},beginPath(){},arc(){},fill(){},stroke(){},moveTo(){},lineTo(){}}
 globalThis.document={createElement:()=>({getContext:()=>context})}
 t.after(()=>delete globalThis.document)
 const car=cars.find(c=>c.key==='Ikarus-280')
 const model=traveller('niva')
 const view=excursion(new Scene(),{car,model}),cam=new PerspectiveCamera(68,1.6,.14,120000)
 const frame=time=>view.view(cam,'niva',{x:1,y:2,z:3},0,{yaw:0,pitch:0},()=>-61,()=>false,{bank:0,nose:0},0,0,time,20)
 frame(0)
 const y=cam.position.y,z=cam.position.z,pitch=cam.rotation.x
 assert.ok(Math.abs(model.body.position.y+61)<.02)
 view.wheel(-500)
 for(let i=1;i<=8;i++)frame(i*200)
 assert.ok(!view.first&&cam.position.z<z)
 assert.equal(model.body.position.y,-61+.015)
 view.wheel(-100)
 frame(1800)
 assert.ok(view.first&&cam.position.z<3)
 view.wheel(500)
 frame(1850)
 assert.ok(!view.driver)
 view.wheel(500);view.wheel(500)
 for(let i=10;i<=16;i++)frame(i*200)
 assert.ok(cam.position.z>z)
 assert.ok(!view.first&&cam.position.y>y)
 assert.equal(cam.rotation.x,pitch)
 assert.equal(model.body.position.z,3)
})

test('Chase and cabin cameras isolate axle bumps and follow the grade',t=>{
 const ctx={createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),fillRect(){},clearRect(){}}
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>delete globalThis.document)
 for(const car of cars){
  const view=excursion(new Scene(),{car,model:traveller('niva')})
  const cam=new PerspectiveCamera(68,1.6,.14,120000)
  const ground=(x,z)=>-.06*z+.1*Math.max(0,1-Math.abs(z+20))
  for(const cabin of [false,true]){
   let prior
   for(let i=0;i<=160;i++){
    const z=-i*.4
    view.view(cam,'niva',{x:0,y:0,z},0,{yaw:0,pitch:0},ground,()=>false,{bank:0,nose:0},86.4,0,i*1000/60,car.limit)
    if(i===0&&cabin)view.toggleDriver()
    if(i>2){
     assert.ok(Math.abs(cam.rotation.x-prior.pitch)<.012,car.key+' pitch at '+z)
     assert.ok(Math.abs(cam.position.y-prior.y)<.1,car.key+' lift at '+z)
    }
    prior={pitch:cam.rotation.x,y:cam.position.y}
   }
   assert.ok(Math.abs(cam.rotation.x-(Math.atan(.06)-(cabin?.085:.165)))<.001)
  }
 }
})

import {mapRadius} from '../docs/minimap.js'
import {addBlocks,blockDetails,blockStyle} from '../docs/city-corrections.js'
import {readFileSync} from 'node:fs'
import {carGeometry} from '../docs/vehicles.js'
import {yardAssets} from '../docs/yard-assets.js'

test('Both yard models keep their complete mesh, animate their wheels and carry a rider',()=>{
 for(const [id,name] of [['moto','enduro-motorcycle'],['bike','mountain-bicycle']]){
  const [,file,length]=yardAssets[name]
  const bytes=readFileSync(new URL('../docs/cars/yard/'+file+'.glb',import.meta.url))
  const geometry=carGeometry(bytes.buffer).scale(length,length,length).rotateY(Math.PI)
  const {body,animate}=traveller(id,geometry)
  const parts=[]
  body.traverse(o=>{if(o.isMesh&&o.geometry.attributes.position===geometry.attributes.position)parts.push(o)})
  assert.equal(parts.length,4)
  assert.equal(parts.reduce((n,o)=>n+o.geometry.index.count,0),geometry.index.count)
  const wheels=parts.filter(o=>o.parent.position.y<.5&&o.parent!==body)
  assert.equal(wheels.length,2)
  for(const w of wheels)assert.ok(w.geometry.index.count>300)
  animate(.1,.12,.5,0,1)
  for(const w of wheels)assert.ok(w.parent.rotation.x< -2)
  body.updateMatrixWorld()
  body.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
 }
})
test('Radar scales with actual speed and terrain-relative altitude',()=>{
 assert.equal(mapRadius(0,0),75)
 assert.ok(mapRadius(0,10)<mapRadius(200,10))
 assert.ok(mapRadius(200,10)<mapRadius(200,400))
 assert.equal(mapRadius(MACH,10000),8500)
})
import {addAtlasBuildings} from '../docs/atlasBuildings.js'

test('Landmarks preserve existing indices and reuse the atlas footprint on Pobedy',()=>{
 const city=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
 const places=[]
 addAtlasBuildings(city.b,places,{keys:new Map()})
 const n=city.b.length
 const pobedy=city.b.find(b=>b[4]==='проспект Победы 151')
 addBlocks(city,places)
 assert.equal(city.b.filter(b=>b[4]==='проспект Победы 151').length,1)
 assert.equal(pobedy[2],9)
 const fronts=[]
 const art={level(){},identify(){},place(x,y,z,a){
  fronts.push([x,z,a])
  return {box(){},sign(){}}
 }}
 blockDetails(art,pobedy,0,pobedy[1],blockStyle(pobedy[4]))
 // На длинном фасаде в сторону проспекта наружная нормаль направлена на восток.
 assert.ok(-Math.sin(fronts[10][2])>.9)
 assert.ok(-Math.sin(fronts[5][2])<-.9)
 assert.ok(places.some(p=>p[0].includes('Ленина 24')))
 assert.equal(city.b[12639][2],9)
 assert.equal(city.b.length,n+1)
 for(const [,,levels,,,points] of city.b.slice(n)){
  assert.equal(levels,9)
  assert.deepEqual(points.slice(-2),points.slice(0,2))
 }
})
test('Quad tilts forward during acceleration and raises nose on braking',()=>{
 const v={cruise:{x:0,y:300,z:0,lens:1},yaw:0,pitch:.3,dist:80}
 const attitude={nose:0,bank:0}
 const m=drone({camera:{read:()=>v,write:p=>Object.assign(v,p)},pilot:{kph:200,lean:1},attitude,quad:()=>true})
 for(const target of [1,0]){
  for(let i=0;i<30;i++)m.move({dt:.05,cruising:false,turn:0,right:0,forward:.025,velocity:[0,.5],target:[0,target]})
  assert.ok((target?1:-1)*attitude.nose>0)
  assert.ok(Math.abs(attitude.nose)<=Math.PI/12)
 }
})

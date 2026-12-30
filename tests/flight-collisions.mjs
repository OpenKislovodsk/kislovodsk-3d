import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,ShaderLib} from '../docs/three.module.min.js'
import {dragonPilot} from '../docs/dragon-flight.js'
import {customRoad} from '../docs/special-rides.js'
import {walk} from '../docs/walk.js'
import {vehicleFootprint} from '../docs/walkTraffic.js'
import {vehicleImpacts,crumpleShader} from '../docs/vehicle-impact.js'
import {trafficPlan} from '../docs/junctions.js'
import {createParking} from '../docs/parking.js'

const flat=()=>0,clear=()=>false
const dimensions=[2.2,.95,1.52]
const target={x:.25,y:0,z:-3,dx:1,dz:0,half:2.2,w:.95}
const pose=spec=>({...vehicleFootprint(0,0,0,spec),y:0})

test('the same wheel angle steers the nose forward and the tail in reverse',()=>{
 for(const wheel of [-1,1])for(const direction of [-1,1]){
  const vehicle={...customRoad.razor}
  const v={X:0,Z:0,yaw:0,pitch:0}
  const camera={read:()=>({...v}),write:p=>Object.assign(v,p)}
  const driver=walk({camera,ride:()=>vehicle,startCar:()=>v,blocked:clear,pilot:{kph:90}})
  assert.ok(driver.enter())
  driver.move({dt:.05,forward:direction*.05,right:0,turn:wheel*.05,tilt:0,roadSpeed:4})
  assert.equal(vehicle.steer,wheel)
  assert.equal(Math.sign(v.yaw),direction*wheel)
  const nose=v.X-Math.sin(v.yaw)*vehicle.length*.5
  const rear=v.X+Math.sin(v.yaw)*vehicle.length*.5
  assert.ok((direction>0?nose:rear)*wheel<0)
  assert.ok((direction>0?rear:nose)*wheel>0)
 }
})

function airborne(y=35){
 const pilot=dragonPilot(flat,flat,flat)
 const p=pilot.start({x:0,z:0,yaw:0,y},true)
 function hold(keys,frames){
  for(let i=0;i<frames;i++){
   pilot.move(p,{dt:.02,...keys},90)
   pilot.tick(p,.02,true)
  }
 }
 return {pilot,p,hold}
}

test('dragon strafes without yaw, brakes into a hover and backs away nose up',()=>{
 const {p,hold}=airborne()
 hold({right:.02},50)
 assert.ok(p.x>9)
 assert.equal(p.yaw,0)
 assert.equal(p.z,0)
 hold({forward:-.02},20)
 assert.equal(p.velocity,0)
 assert.ok(p.trim>.2)
 hold({forward:-.02},80)
 assert.ok(p.velocity< -3&&p.velocity>=-4.5&&p.z>4)
 assert.equal(p.y,35)
 hold({turn:.02},25)
 assert.ok(p.yaw>.4)
})

test('a same-side double tap rolls a flying dragon through 360° while descending',()=>{
 for(const side of [-1,1])for(const frames of [32,64,160]){
  const {p,pilot}=airborne()
  p.velocity=16
  assert.equal(pilot.doubleTap(p,side,0),false)
  assert.equal(pilot.doubleTap(p,-side,120),false)
  assert.equal(pilot.doubleTap(p,side,250),false)
  assert.equal(pilot.doubleTap(p,side,600),false)
  assert.equal(pilot.doubleTap(p,side,790),true)
  for(let i=1;i<=frames;i++){
   pilot.tick(p,1.28/frames,false)
   if(i===frames/2)assert.ok(Math.abs(p.spin+side*Math.PI)<1e-6)
  }
  assert.ok(Math.abs(p.y-30.8)<1e-6)
  assert.ok(Math.abs(p.z+20.48)<1e-6)
  assert.equal(p.spin,0)
  assert.equal(p.yaw,0)
 }
 for(const y of [0,10]){
  const {p,pilot}=airborne(y)
  pilot.doubleTap(p,1,1)
  assert.equal(pilot.doubleTap(p,1,190),false)
 }
})

test('Carmageddon throws traffic to the side of contact and dents just that car',()=>{
 const spec=customRoad.razor,driver=pose(spec)
 assert.equal(spec.mass,10)
 for(const side of [-1,1]){
  const sim=vehicleImpacts(flat,clear)
  const p={...target,x:side*.25}
  assert.equal(sim.contact(driver,20,spec,{...p,y:5},{},dimensions),false)
  // The traffic planner's safety envelope is not part of the actual body.
  assert.equal(sim.contact(driver,20,spec,{...p,z:-3.6,w:1.2},{},dimensions),false)
  assert.ok(sim.contact(driver,20,spec,p,{},dimensions))
  const b=sim.debris[0]
  for(let i=0;i<60;i++)sim.tick(1/60)
  assert.ok(b.x*side>8&&b.z<p.z&&b.dent>.85&&b.y>=0)
  assert.equal(b.crush,0)
  sim.tick(5,driver)
  for(let i=0;i<180;i++)sim.tick(1/60,driver)
  assert.ok(b.resting&&b.y<.03&&b.roll===0)
  assert.equal(p.x,side*.25)
 }
 const shader=crumpleShader(ShaderLib.standard.vertexShader)
 assert.match(shader,/attribute vec4 carDamage/)
 assert.ok(shader.indexOf('transformed.xz-=dent')<shader.indexOf('#include <project_vertex>'))
})

test('monster tyres crush a car on contact but clear it when jumping',()=>{
 const spec={...customRoad.monster,truck:true,lift:2},driver=pose(spec)
 const sim=vehicleImpacts(flat,clear)
 assert.equal(spec.mass,4.7)
 assert.equal(sim.contact(driver,18,spec,target,{},dimensions),false)
 spec.lift=0
 assert.equal(sim.contact(driver,6,spec,{...target,z:-3.6},{},dimensions),false)
 assert.ok(sim.contact(driver,6,spec,target,{},dimensions))
 sim.tick(.06)
 const h=sim.topAt(target.x,target.z,0)
 sim.tick(.8)
 assert.ok(sim.topAt(target.x,target.z,0)<.2&&h>.6)
 assert.equal(sim.obstructs(driver),false)
 assert.equal(sim.debris[0].x,target.x)
})

test('parking frees a hit bay, suppresses the intact duplicate and restores it off screen',async t=>{
 t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>[]}))
 const parking=createParking(new Group(),false,[],[],[[.25,-3,Math.PI/2,0]])
 await parking.ready
 const terrain={ground:flat,blocked:clear},spec=customRoad.razor,driver=pose(spec)
 const sim=vehicleImpacts(flat,clear),size=()=>dimensions
 const occupied=()=>parking.vehicleBlocked(driver,terrain,clear,size)
 assert.ok(occupied())
 const hit=(p,b,d)=>sim.contact(driver,15,spec,p,b,d)
 parking.takeHits(driver,terrain,clear,size,hit)
 parking.takeHits(driver,terrain,clear,size,hit)
 assert.equal(sim.debris.length,1)
 assert.equal(occupied(),false)
 sim.tick(15,driver)
 assert.equal(occupied(),false)
 sim.tick(.05,{x:100,z:100})
 assert.ok(occupied())
 assert.equal(sim.debris.length,0)
})

test('moving traffic relinquishes its occupied lane once, then restarts later',()=>{
 const route={segments:[{x:0,z:0,dx:1,dz:0,start:0,end:140}],one:false,road:{w:6},len:140}
 const plan=trafficPlan([route],[],flat)
 const car={rankModel:.3,seed:1,offset:48,speed:9,len:140,to:1,lane:1.5,length:4.5,reverse:false}
 const fleet=new Map([[1,car]])
 plan.arrange(fleet,0)
 plan.advance(fleet,.05)
 assert.ok(car.active)
 const spec=customRoad.razor,sim=vehicleImpacts(flat,clear)
 const driver=vehicleFootprint(car.pose.x-.2,car.pose.z+3,0,spec)
 assert.ok(plan.vehicleBlocked(driver))
 plan.takeHits(driver,(p,c)=>sim.contact(driver,20,spec,p,c,dimensions))
 assert.equal(sim.debris.length,1)
 assert.equal(car.active,false)
 assert.equal(car.queue.includes(car),false)
 assert.equal(plan.vehicleBlocked(driver),false)
 plan.advance(fleet,2)
 assert.equal(car.active,false)
 plan.advance(fleet,18)
 assert.ok(car.active)
})

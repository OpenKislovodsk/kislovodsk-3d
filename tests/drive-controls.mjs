import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {keyboardNavigation} from '../docs/movement.js'
import {walk} from '../docs/walk.js'
import {driveArc} from '../docs/drive-arc.js'
import {engineSpeed} from '../docs/accelerator.js'
import {groundWalls,buildingParts} from '../docs/ground-walls.js'
import {cars} from '../docs/garage-cars.js'
import {customRoad} from '../docs/special-rides.js'
import {twoWheelers} from '../docs/walkTraffic.js'
import {dmcSize} from '../docs/dmc-motion.js'
import * as T from '../docs/three.module.min.js'

const empty=()=>false
const car=customRoad.taxi406
test('Steering and Space remain independent with throttle held in either key order',t=>{
 const handlers={},noop=()=>{}
 globalThis.window={addEventListener(key,fn){handlers[key]=fn}}
 globalThis.document={addEventListener:noop}
 t.after(()=>{delete globalThis.window;delete globalThis.document})
 let now=0
 t.mock.method(performance,'now',()=>now)
 const pad={querySelectorAll:()=>[],contains:()=>false}
 const down=code=>{
  let consumed=false
  handlers.keydown({code,target:{closest:()=>false},preventDefault:()=>{consumed=true}})
  assert.ok(consumed,code)
 }
 const up=code=>handlers.keyup({code})
 for(const arrow of ['ArrowLeft','ArrowRight'])for(const first of [true,false]){
  const sign=arrow==='ArrowLeft'?1:-1
  let view={X:0,Z:0,yaw:0,pitch:0},input
  const rider={...car}
  const camera={read:()=>({...view}),write:v=>view=v}
  const drive=walk({camera,blocked:empty,ride:()=>rider,startCar:()=>view})
  drive.enter()
  const keyboard=keyboardNavigation({
   $:key=>key==='#flightGuide'?pad:null,attitude:{nose:0,bank:0},
   modes:{ground:true,move:i=>{input=i;return drive.move(i)},stop:drive.stop},
   motor:()=>car.limit,riding:()=>true,flying:empty,busy:empty,wake:noop,begin:noop,refresh:noop
  })
  const roll=n=>{for(let i=0;i<n;i++)keyboard.step(now+=20)}
  down('ArrowUp');roll(160)
  const speed=input.roadSpeed
  down(first?'Space':arrow);down(first?arrow:'Space')
  roll(25)
  assert.ok(keyboard.braking&&!keyboard.accelerating)
  assert.ok(input.roadSpeed<speed&&input.roadSpeed>10&&input.handbrake)
  assert.ok(view.yaw*sign>.45&&rider.steer*sign>.85)
  const before=view
  roll(1)
  const course=Math.atan2(before.X-view.X,before.Z-view.Z)
  assert.ok((view.yaw-course)*sign>.25,'tail must slide out under braking')
  up('Space');roll(5)
  assert.ok(!keyboard.braking&&keyboard.accelerating&&rider.steer*sign>.85)
  up(arrow);roll(65)
  const start=view
  roll(1)
  assert.ok(Math.abs(view.yaw-Math.atan2(start.X-view.X,start.Z-view.Z))<.005)
  down('Space');roll(180)
  assert.equal(input.roadSpeed,0)
  assert.equal(input.forward,0)
  handlers.blur()
  assert.ok(!keyboard.moving&&!keyboard.braking)
 }
})
test('Brake wins over both pedals, never changes gear and works in reverse',()=>{
 for(const speed of [-15,15,0]){
  let v=speed
  for(let i=0;i<80;i++){
   v=engineSpeed(v,.05,true,true,220,true)
   assert.ok(v*speed>=0)
  }
  assert.equal(v,0)
 }
})
test('Steering holds a useful arc at road speed with no stationary pivot or frame dependence',()=>{
 for(const speed of [0,4,16,30,50]){
  const run=n=>{
   let v={x:0,z:0,yaw:0,slip:0}
   for(let i=0;i<n;i++)v=driveArc(v.x,v.z,v.yaw,car,speed,1,1/n,false,v.slip,empty)
   return v
  }
  const a=run(5),b=run(100)
  assert.ok(Math.hypot(a.x-b.x,a.z-b.z,a.yaw-b.yaw)<.01)
  if(speed)assert.ok(a.yaw>.33&&a.yaw<1.1)
  else assert.equal(a.yaw,0)
 }
})
test('All ground vehicle footprints stop at a thin wall, including drifting and reversing',()=>{
 const walls=groundWalls([],[[ -100,0,100,0,100,-.05,-100,-.05,-100,0 ]])
 for(const vehicle of [...cars,...Object.values(customRoad),...Object.values(twoWheelers),dmcSize,{length:2.32,width:1.34}]){
  const block=(x,z,a)=>walls.vehicle(x,z,a,vehicle)
  for(const sign of [-1,1]){
   const result=driveArc(0,sign*10,0,vehicle,sign*83,1,.2,true,0,block)
   assert.ok(result.stopped)
   const {x,z,yaw}=result
   assert.equal(block(x,z,yaw),false)
   const extent=Math.abs(Math.cos(yaw))*vehicle.length/2+Math.abs(Math.sin(yaw))*vehicle.width/2
   assert.ok(sign*z>=extent)
   assert.ok(!driveArc(x,z,yaw,vehicle,-sign*3,0,.2,false,0,block).stopped)
  }
 }
})
test('A corner crossing a grid boundary and a wall wholly inside the body both collide',()=>{
 const wall=groundWalls([],[[32,4,32.1,4,32.1,4.35,32,4.35,32,4]])
 assert.equal(wall.vehicle(30,3,0,car),false)
 assert.ok(wall.vehicle(30,3,Math.PI/4,car))
 assert.ok(wall.vehicle(32.05,4.2,0,car))
})
test('Thin custom facades block vehicles while overhead passages stay open',()=>{
 const scene=new T.Scene(),house=new T.Group(),panels=[]
 const wall=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),2)
 wall.userData.buildingParts=true
 for(const [i,y] of [2,8].entries())wall.setMatrixAt(i,new T.Matrix4().makeScale(.12,4,12).setPosition(20*i,y,0))
 scene.add(wall)
 const walls=groundWalls([],buildingParts(scene,house,()=>0,panels),undefined,.28,undefined,panels)
 assert.ok(walls.vehicle(-.9,0,0,car))
 assert.ok(!walls.vehicle(20,0,0,car))
 assert.ok(!walls.footprint(0,0))
})
test('The surveyed road under Luch still fits the whole car',()=>{
 const data=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
 const walls=groundWalls(data('city').b)
 const [x,z,u,v]=data('map').r[1828][2],heading=Math.atan2(x-u,z-v)
 for(let i=0;i<=30;i++)assert.equal(walls.vehicle(x+(u-x)*i/30,z+(v-z)*i/30,heading,car),false)
})

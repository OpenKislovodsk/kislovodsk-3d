import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {shadeBreath,fireReflection} from '../docs/surface-detail.js'
import {ShaderLib,Scene,Mesh,PlaneGeometry,Raycaster,Vector3} from '../docs/three.module.min.js'
import {engineSpeed} from '../docs/accelerator.js'
import {gateStart,gateRoad} from '../docs/gate-road.js'
import {cars} from '../docs/garage-cars.js'
import {customRoad,loadSpecial,releaseOthers} from '../docs/special-rides.js'
import {suspension,truckPath} from '../docs/truck-chassis.js'
import {impacts,sweptDriver} from '../docs/impact.js'
import {vehicleFootprint,twoWheelers} from '../docs/walkTraffic.js'

const vehicles=[...cars,...Object.values(customRoad),{width:1.98,length:4.3,limit:200},{width:1.34,length:2.32,limit:90},{...twoWheelers.moto,limit:100}]

test('all road engines accelerate to their limit, coast and brake before reversing',()=>{
 for(const {limit} of vehicles)for(const hz of [30,120]){
  let v=0
  for(let i=0;i<20*hz;i++){
   const next=engineSpeed(v,1/hz,true,false,limit)
   assert.ok(next>=v&&next<=limit/3.6)
   v=next
  }
  assert.equal(v,limit/3.6)
  const coast=engineSpeed(v,1/hz,false,false,limit)
  assert.ok(coast>0&&coast<v&&engineSpeed(v,1/hz,false,true,limit)<coast)
  for(let i=0;i<20*hz;i++){
   const next=engineSpeed(v,1/hz,false,true,limit)
   if(v>0)assert.ok(next>=0)
   v=next
  }
  assert.equal(v,-limit/3.6/3)
  for(let i=0;i<20*hz;i++)v=engineSpeed(v,1/hz,false,false,limit)
  assert.ok(v===0)
 }
})

test('the default driving lane is outside the Plaza gate on Sanatornaya',()=>{
 const {r}=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
 for(const spec of [...vehicles,twoWheelers.bike,{width:4.5,length:14}]){
  const {X,Z,yaw}=gateStart(r,spec,()=>false)
  assert.ok(Math.hypot(X-966.7,Z+27.55)<18)
  assert.ok(Math.cos(yaw)>.96&&Math.sin(yaw)<0)
  const lane=(4*(X-959)+(Z+31))/Math.sqrt(17)
  assert.ok(lane>0&&lane+spec.width/2<4.05)
  const alternate=gateStart(r,spec,(_,z)=>z> -52)
  assert.ok(alternate.Z<=-52&&alternate.X<975)
  assert.equal(gateStart(r,spec,()=>true),null)
 }
})

test('the street mesh and tyres use the same height as the map window moves',()=>{
 const near=new Mesh(new PlaneGeometry(3200,3200,160,160).rotateX(-Math.PI/2))
 const original=near.geometry.index.array.slice()
 const lane=gateRoad(near,(x,z)=>6+.32*(x-961+(z+39)*.246))
 const {X,Z}=gateStart(JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url))).r,customRoad.taxi406,()=>false)
 assert.ok(Math.abs(lane.ground(X+1,Z+.246)-lane.ground(X-1,Z-.246))<.055)
 for(const [x,z] of [[1200,0],[800,-400],[3200,1200],[1200,0]]){
  near.position.set(x,0,z)
  lane.move(x,z)
  near.updateMatrixWorld()
  if(x===3200){
   assert.deepEqual(near.geometry.index.array,original)
   assert.ok(!near.children[0].visible)
   continue
  }
  const ray=new Raycaster(new Vector3(X,30,Z),new Vector3(0,-1,0))
  const hits=ray.intersectObject(near)
  assert.equal(hits.length,1)
  assert.ok(Math.abs(hits[0].point.y-lane.ground(X,Z))<1e-5)
  assert.ok(Math.abs(hits[0].uv.x*3200-1600+x-X)<.001)
  assert.ok(Math.abs(1600-hits[0].uv.y*3200+z-Z)<.001)
 }
})

test('live axles, squat on acceleration and nose dive under braking',()=>{
 const solve=suspension(),flat=[0,0,0,0]
 let pose
 for(let i=0;i<40;i++)pose=solve(1/60,i*.07,.7,flat,false)
 assert.ok(pose.pitch>.09&&pose.heave<0&&pose.roll<0)
 for(let i=0;i<20;i++)pose=solve(1/60,2.8-i*.13,0,flat,false)
 assert.ok(pose.pitch<-.08)
 pose=solve(1/60,0,0,[.4,0,0,0],false)
 assert.ok(pose.wheels[0]>pose.wheels[1]&&pose.wheels[0]>=.4)
})

test('a truck climbs over a stationary car at low speed and jumps it at speed',()=>{
 const ground=()=>5,carAt=(x,z)=>Math.abs(z+8)<1&&Math.abs(x)<2.2?{top:6.5}:null
 for(const speed of [2,15,-15]){
  const solve=suspension()
  let apex=0,airborne=false,pose
  for(let i=0;i<60*(16/Math.abs(speed)+2);i++){
   const p={x:0,z:(speed>0?0:-16)-i*speed/60}
   const {floor,approaching}=truckPath(p,0,speed,ground,carAt)
   pose=solve(1/60,speed,0,floor,approaching)
   if(approaching)airborne=true
   for(let j=0;j<4;j++)assert.ok(pose.y+pose.wheels[j]>=floor[j]-1e-6)
   apex=Math.max(apex,pose.y)
  }
  assert.equal(airborne,Math.abs(speed)>5.5)
  assert.ok(speed===2?apex>1&&apex<1.6:apex>2)
  assert.equal(pose.y,0)
 }
})

test('swept collisions work in both directions and ignore teleports, bridges and parked cars',()=>{
 const scene=new Scene(),hit=impacts(scene)
 const pose=z=>({...vehicleFootprint(0,z,0,customRoad.taxi406),y:8,id:1})
 const w={motionId:9,seed:123,x:0,y:8,z:0,available:true}
 assert.equal(sweptDriver(pose(0),pose(0),.1),null)
 assert.equal(sweptDriver(pose(0),pose(100),.1),null)
 assert.equal(sweptDriver(pose(0),{...pose(1),id:2},.1),null)
 for(const dir of [-1,1]){
  const sweep=sweptDriver(pose(dir*5),pose(-dir*5),.15)
  assert.ok(sweep.hits(w))
  for(const change of [{y:0},{x:2},{child:true},{seated:true}])assert.ok(!sweep.hits({...w,...change}))
 }
 let cries=0
 const tick=(t,z)=>{w.available=true;return hit(t,pose(z),[w],()=>{cries++},true)}
 tick(1,5)
 assert.ok(tick(1.15,-5)&&!w.available)
 assert.equal(scene.children[0].children.reduce((n,m)=>n+m.count,0),94)
 tick(1.3,5)
 assert.equal(cries,1)
 assert.ok(!tick(6,5)&&!w.available)
 assert.ok(!tick(26,5)&&w.available)
})

test('playable geometry exceeds ten times the previous triangle count for all six models',async()=>{
 for(const [id,before] of Object.entries({taxi406:276792,monster:266162,razor:251552,vespa:282544,fell:302742,ember:207118})){
  const model=await loadSpecial(id)
  let count=0
  model.body.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry
   count+=(g.index??g.attributes.position).count/3
   g.computeBoundingSphere()
   assert.ok(Number.isFinite(g.boundingSphere.radius),id)
  })
  assert.ok(count>=before*10,id+' '+count)
  if(id==='ember'){
   const {fire}=model,shader={uniforms:{},fragmentShader:ShaderLib.lambert.fragmentShader}
   fireReflection(shader)
   assert.match(shader.fragmentShader,/fireGlow\.xyz/)
   assert.ok(fire.visible)
   model.body.traverse(o=>assert.ok(!o.isLight))
   const batches=fire.children.map(o=>[o.geometry,o.material])
   assert.equal(batches.length,3)
   fire.getObjectByName('Smoke').onAfterRender()
   for(const action of [0,1,0,1,0]){
    model.update({action,time:.25})
    shadeBreath(fire)
    assert.equal(fire.visible,!!action)
    assert.equal(shader.uniforms.fireGlow.value.w>0,!!action)
    fire.children.forEach((o,i)=>{
     assert.equal(o.geometry,batches[i][0])
     assert.equal(o.material,batches[i][1])
    })
   }
  }
  if(id==='monster'){
   const part=name=>model.body.getObjectByName(name)
   const leaf=part('leaf springs').geometry.attributes.position
   const base=leaf.array.slice(),spring=part('coilover').scale.y
   model.update({time:.05,dt:.05,speed:2,road:{floor:[.42,0,0,0]}})
   assert.notDeepEqual(leaf.array,base)
   assert.ok(part('coilover').scale.y<spring)
   assert.ok(leaf.array.every(Number.isFinite))
  }
  if(id==='fell'){
   const wing=model.body.getObjectByName('Wing 1'),spine=model.body.getObjectByName('Spine')
   const point=new Vector3()
   function reach(air){
    model.update({time:.7,air,speed:20})
    model.body.updateMatrixWorld(true)
    let outer=0
    for(let i=0;i<wing.geometry.attributes.position.count;i+=20)outer=Math.max(outer,wing.getVertexPosition(i,point).x)
    for(let i=0;i<spine.geometry.attributes.position.count;i+=50)assert.ok(Number.isFinite(spine.getVertexPosition(i,point).lengthSq()))
    return outer
   }
   assert.ok(reach(0)<3&&reach(1)>9&&reach(0)<3)
  }
  console.log(id,Math.round(count))
  releaseOthers(null)
 }
})

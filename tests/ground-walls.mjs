import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {groundWalls,buildingParts} from '../docs/ground-walls.js'
import {walk} from '../docs/walk.js'

const data=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
const city=groundWalls(data('city').b)
test('Luch: the road and pavement pass under the wing, both sides remain solid',()=>{
 const car=groundWalls(data('city').b,[],undefined,1.35)
 const [x,z,u,v]=data('map').r[1828][2]
 const len=Math.hypot(u-x,v-z)
 for(let i=0;i<=100;i++){
  const t=i/100
  const point=d=>[x+(u-x)*t+(v-z)*d/len,z+(v-z)*t-(u-x)*d/len]
  assert.ok(!car(...point(0)))
  assert.ok(!city(...point(-2.48)))
  assert.ok(car(...point(-2.48)))
  if(i>10&&i<90)for(const side of [-1,1])assert.ok(city(...point(side*4)))
 }
})
test('Open passages on Koltsova and lane 1777, solid facades and the western survey',()=>{
 const [x,z,u,v]=data('map').r[1777][2]
 for(let i=0;i<=100;i++){
  const t=i/100
  assert.ok(!city(x+(u-x)*t,z+(v-z)*t))
  assert.ok(!city(-421-6*t,683+8*t))
 }
 assert.ok(city(-221,-120))
 assert.ok(!city(1038,-48))
 assert.ok(!city(-6051,-1500))
 assert.ok(city(-11361,-1500))
})
test('Ignore furniture, traffic, overhead parts and empty corners of rotated buildings',()=>{
 const scene=new T.Scene(),house=new T.Group()
 for(const [x,y,w,h,building] of [[0,2,12,4,true],[20,5,8,3,true],[30,.7,3,1.4,true],[40,2,5,4,false]]){
  const obj=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
  obj.userData.buildingParts=building
  obj.setMatrixAt(0,new T.Matrix4().makeRotationY(Math.PI/4).scale(new T.Vector3(w,h,3)).setPosition(x,y,0))
  scene.add(obj)
 }
 const blocked=groundWalls([],buildingParts(scene,house,()=>0))
 assert.ok(blocked(0,0)&&blocked(3,-3))
 assert.ok(!blocked(3,3))
 for(const x of [20,30,40])assert.ok(!blocked(x,0))
})
test('Walk, bike and motorcycle slide along a facade without crossing at full speed',()=>{
 const blocked=groundWalls([],[[0,-100,4,-100,4,100,0,100,0,-100]])
 for(const kph of [15,30,100]){
  const view={X:-2,Z:0,yaw:-Math.PI/4,pitch:0},ride=kph===15?null:{}
  const move=walk({camera:{read:()=>view,write:v=>Object.assign(view,v)},pilot:{kph},blocked,ride:()=>ride},null)
  for(let i=0;i<15;i++){
   move.move({dt:.2,forward:.2,right:0,turn:0,tilt:0})
   assert.ok(view.X<=-.28)
  }
  assert.ok(view.Z< -8)
  const before=view.X
  move.move({dt:.1,forward:0,right:-.1,turn:0,tilt:0})
  assert.equal(view.X===before,!!ride)
 }
})

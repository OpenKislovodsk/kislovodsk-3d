import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {mountainTerrain} from '../docs/jilyTerrain.js'
import {gumTerrain} from '../docs/gum.js'
import {inMap,roadAt} from '../docs/jily.js'
import {horseTrails,horseRide,drawTrail} from '../docs/horse.js'
import {horseModel} from '../docs/horse-model.js'

const asset=name=>readFileSync(new URL('../docs/'+name+'-relief.bin',import.meta.url)).buffer
const highlands=mountainTerrain(asset('jily'))
const routes=horseTrails({jily:highlands,bermamyt:highlands,gum:gumTerrain(asset('gum'))})

test('All paths and their steering margins stay on surveyed ground, away from vehicle lanes',()=>{
 assert.equal(routes.length,3)
 for(const route of routes){
  const scene=new T.Scene()
  const dispose=drawTrail(scene,route)
  for(let s=0;s<route.length;s+=2){
   for(const side of [-3,0,3]){
    const [x,z]=route.at(s,side)
    assert.ok(inMap(x,z)&&Number.isFinite(route.ground(x,z)),route.name)
    assert.ok(!roadAt(x,z,6),route.name)
   }
  }
  dispose()
  assert.equal(scene.children.length,0)
 }
})

test('Mounting gates movement, braking holds position, a U-turn reverses the path and dismount leaves the rider beside the horse',()=>{
 for(const route of routes){
  let view={}
  const ride=horseRide({camera:{read:()=>view,write:v=>{view=v}},pilot:{kph:15}})
  const move={dt:.1,forward:.1,turn:0,target:[0,1]}
  ride.prepare(route,0)
  ride.enter()
  ride.move(move)
  assert.equal(ride.along,0)
  ride.tick(.8)
  assert.ok(ride.mount>0&&ride.mount<1)
  ride.tick(1)
  ride.move({...move,turn:-.1})
  assert.ok(ride.along>0)
  const pos=ride.along
  ride.move({...move,target:[0,-1]})
  assert.equal(ride.along,pos)
  ride.toggleAuto()
  ride.tick(.1)
  assert.ok(ride.along>pos)
  ride.move({...move,target:[0,-1]})
  assert.equal(ride.auto,false)
  ride.move({...move,forward:1000})
  assert.equal(ride.remaining,0)
  ride.reverse()
  ride.tick(1.2)
  ride.move(move)
  assert.ok(ride.along<route.length)
  ride.dismount()
  ride.move(move)
  ride.tick(1.7)
  assert.equal(ride.mount,0)
  const {X,Z}=ride.landing
  assert.ok(ride.onFoot(X,Z))
  assert.ok(Math.abs(Math.hypot(view.X-X,view.Z-Z)-.84)<.001)
 }
})

test('All coats animate through mounting and three gaits without invalid transforms',()=>{
 for(const coat of [0,1,2]){
  const model=horseModel(coat)
  for(const speed of [0,5,10,15]){
   for(let i=0;i<=10;i++){
    model.animate(.04,.1,i*.18,.12,.04*speed/3.6,speed,speed?1:i/10)
    model.body.updateMatrixWorld()
    model.body.traverse(m=>assert.ok(m.matrixWorld.elements.every(Number.isFinite)))
   }
  }
  model.showRider(false)
  assert.ok(!model.rider.visible)
 }
})

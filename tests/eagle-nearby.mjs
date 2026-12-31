import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from '../docs/three.module.min.js'
import {goldenEagle} from '../docs/eagle.js'
import {nearby} from '../docs/nearby.js'
import {crownMesh} from '../docs/foliage.js'
import {species,canopyGeometry} from '../docs/canopy.js'
import {reliefNoise} from '../docs/relief-noise.js'

test('Eagle brakes into a hover, backs up, strafes without yaw and resumes flight',ctx=>{
 const brush=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>brush})}
 ctx.after(()=>delete globalThis.document)
 const bird=goldenEagle(new Scene(),[0,60,0]),p=bird.enter()
 const terrain={swept:()=>0,floorAt:()=>0}
 let t=1
 function fly(forward,frames){
  for(let i=0;i<frames;i++){
   bird.move({right:0,turn:0,forward:forward*.05,zoom:0,lift:0})
   bird.update(t+=50,p,{kph:72},terrain,true,false)
  }
 }
 bird.launch('KeyW')
 fly(1,140)
 assert.ok(p.y>78)
 const high=p.y
 bird.wheel(220)
 assert.ok(bird.snapshot().zoomTarget>1)
 const before=bird.snapshot()
 bird.resetZoom()
 assert.deepEqual(bird.snapshot(),{...before,zoomTarget:1})
 fly(0,20)
 assert.equal(p.y,high)
 const {x,z}=p
 fly(-1,40)
 assert.equal(p.y,high)
 const state=bird.snapshot()
 assert.ok(state.pace< -2.8&&state.climb>.3&&Math.hypot(p.x-x,p.z-z)<5)
 fly(0,20)
 assert.ok(Math.abs(bird.snapshot().pace)<.01)
 const at={...p}
 for(let i=0;i<30;i++){
  bird.move({right:.05})
  bird.update(t+=50,p,{kph:72},terrain,true,false)
 }
 assert.equal(bird.snapshot().heading,state.heading)
 assert.ok((p.x-at.x)*Math.cos(state.heading)-(p.z-at.z)*Math.sin(state.heading)>11)
 bird.move({turn:.05})
 bird.update(t+=50,p,{kph:72},terrain,true,false)
 assert.ok(bird.snapshot().heading>state.heading)
 fly(1,35)
 assert.ok(bird.snapshot().pace>19&&p.y>high)
})

test('Proximity respects visible categories, timed expiry, re-entry and off',()=>{
 const show=nearby([['A',-25,0,'sight'],['B',-25,0,'private'],['C',-15,0,'spa']],()=>true)
 const check=(t,x,r=150)=>[...show(t,{x,z:0},r,i=>i===2?null:{x:50,y:80}).keys()]
 assert.deepEqual(check(0,100,100),[])
 assert.deepEqual(check(100,100),[0])
 assert.deepEqual(check(3900,100),[0])
 assert.deepEqual(check(4200,100),[])
 assert.deepEqual(check(8100,110),[])
 check(8300,200)
 assert.deepEqual(check(8600,20),[0])
 assert.deepEqual(check(8650,20,0),[])
})
test('Tree silhouettes stay cheap, nearby lighting normals are finite and cloud texture shared',()=>{
 for(const kind of species){
  assert.equal(crownMesh(kind).index.count,18)
  for(const detail of [true,false])assert.ok(canopyGeometry(kind,detail).attributes.normal.array.every(Number.isFinite))
 }
 assert.equal(reliefNoise(),reliefNoise())
})

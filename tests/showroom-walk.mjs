import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {inspectionBays,insideFleetYard} from '../docs/bus-yard.js'
import {terrainSurface} from '../docs/clearance.js'
import {createParking} from '../docs/parking.js'
import {vehicles} from '../docs/vehicles.js'
import {walk} from '../docs/walk.js'

const docs=new URL('../docs/',import.meta.url)
const catalog=JSON.parse(readFileSync(new URL('cars/fleet.json',docs)))
const elevation=new Int16Array(Uint8Array.from(readFileSync(new URL('elevation.bin',docs))).buffer)
const height=(x,z)=>elevation[x/20+400+801*(z/20+450)]/10-880
const ground=(x,z)=>terrainSurface(height,x,z)+.05
globalThis.fetch=async url=>({
 ok:true,
 json:async()=>url.pathname.endsWith('parking.json')?[]:catalog
})
const group=new T.Group()
const parking=createParking(group,false,[],[])
const fleet=vehicles(group,false,()=>{})
await Promise.all([parking.ready,fleet.ready])
const bays=inspectionBays(fleet.inspectionModels())
assert.equal(bays.length,50)
assert.ok(!bays.some(b=>b.model[0]==='Ikarus-280'))
parking.fillInspection(bays)
const top=(x,z)=>parking.topAt(x,z,ground(x,z),{ground},()=>false,fleet.parkedFootprint)
const step=.4,gridWidth=163,gridDepth=289
const sin=Math.sin(.325),cos=Math.cos(.325)
const world=(u,v)=>[655+cos*u+sin*v,-5132-sin*u+cos*v]
const available=new Uint8Array(gridWidth*gridDepth)
const index=(u,v)=>u+v*gridWidth
for(let v=0;v<gridDepth;v++)for(let u=0;u<gridWidth;u++){
 const [x,z]=world((u-81)*step,(v-144)*step)
 available[index(u,v)]=insideFleetYard(x,z)&&top(x,z)==null?1:0
}
const reachable=[]
for(let u=0;u<gridWidth;u++)if(available[index(u,14)])reachable.push(index(u,14))
for(const i of reachable)available[i]=2
for(let i=0;i<reachable.length;i++){
 const at=reachable[i],u=at%gridWidth
 for(const next of [u>0&&at-1,u<gridWidth-1&&at+1,at-gridWidth,at+gridWidth]){
  if(next!==false&&available[next]===1){available[next]=2;reachable.push(next)}
 }
}
function reached(x,z){
 const dx=x-655,dz=z+5132
 const a=Math.round((dx*cos-dz*sin)/step)+81,b=Math.round((dx*sin+dz*cos)/step)+144
 return available[index(a,b)]===2
}

let approaches=0
for(const {x,z,yaw,model:[id,length,,width]} of bays){
 assert.ok(top(x,z)!=null,'Missing footprint for '+id)
 const xDir=Math.sin(yaw),zDir=Math.cos(yaw)
 for(const [dx,dz,edge] of [[xDir,zDir,length/2],[-xDir,-zDir,length/2],
  [zDir,-xDir,width/2],[-zDir,xDir,width/2]]){
  const X=x+dx*(edge+.95),Z=z+dz*(edge+.95)
  assert.ok(reached(X,Z),'Unreachable approach to '+id)
  assert.equal(top(X,Z),null,'Blocked aisle around '+id)
  let view={X,Z,yaw:Math.atan2(dx,dz),pitch:0}
  const player=walk({
   camera:{read:()=>({...view}),write:v=>{view=v}},pilot:{x:1,y:1},terrain:ground,
   vehicleTop:top,blockedOnFoot:(x,z,feet)=>{const roof=top(x,z);return roof!=null&&feet+.12<roof}
  })
  assert.ok(player.enter())
  assert.equal(view.X,X);assert.equal(view.Z,Z)
  player.move({forward:1.2,right:0,turn:0,tilt:0,sprint:true})
  const gap=(view.X-x)*dx+(view.Z-z)*dz-edge
  assert.ok(gap>=.25&&gap<.59,'Unexpected walk clearance on '+id+' ('+gap+')')
  approaches++
 }
}

const camera=new T.PerspectiveCamera(60,1.25,.1,2000)
camera.position.set(655,ground(655,-5150)+163,-5150)
camera.lookAt(655,ground(655,-5132),-5132)
camera.updateMatrixWorld()
parking.update(camera,{ground,blocked:()=>false},()=>false,bay=>bay.model)
const shadow=group.getObjectByName('Автоколонна · контактные тени')
assert.ok(shadow.visible)
const {position}=shadow.geometry.attributes
for(let i=0;i<position.count;i++){
 const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
 assert.ok(Math.abs(y-ground(x,z)-.083)<.001,'Shadow does not follow the asphalt')
}
camera.position.set(0,4,0)
camera.lookAt(0,4,-20)
camera.updateMatrixWorld()
parking.update(camera,{ground,blocked:()=>false},()=>false,()=>null)
assert.equal(shadow.visible,false)

console.log(`${approaches} unobstructed and collision-checked approaches to ${bays.length} showcase vehicles`)

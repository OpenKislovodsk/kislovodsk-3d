import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {roadGrade,roadAt,startMountainDrive} from '../docs/jily.js'
import {guidedBus} from '../docs/walk.js'
import {cars} from '../docs/garage.js'
import {maraLine,maraStreets} from '../docs/mara-data.js'
import {gumTerrain} from '../docs/gum.js'
import {maraTerrain} from '../docs/mara-terrain.js'
import {vehicleSurface} from '../docs/walkTraffic.js'

const bytes=readFileSync(new URL('../docs/mara-relief.bin',import.meta.url))
const {surface}=maraTerrain(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength))
const ground=(x,z)=>roadGrade(x,z,surface(x,z,true))
const roads=[maraLine.slice(4270,4500),...maraStreets.filter(([name])=>name==='А-155'||name==='A-155').map(([, ,line])=>line)]
for(const line of roads){
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i]
  const length=Math.hypot(u-x,v-z)
  const dx=(u-x)/length,dz=(v-z)/length
  for(const lane of [-1.55,1.55]){
   let prev
   for(let d=0;d<=length;d+=.18){
    const pose=vehicleSurface(ground,x+dx*d+dz*lane,z+dz*d-dx*lane,dx,dz,4,1.8)
    assert.ok(Number.isFinite(pose.y))
    if(prev){
     assert.ok(Math.abs(pose.y-prev.y)<.15,'Sudden lift at '+x+', '+z)
     assert.ok(Math.abs(pose.slope-prev.slope)<.05,'Sudden change of pitch at '+x+', '+z)
    }
    prev=pose
   }
  }
 }
}

// The Niva used to pitch up and down at every 7 m joint on this climb.
// Sample the actual lane at 120 km/h and the reported 74 frames per second.
const gumBytes=readFileSync(new URL('../docs/gum-relief.bin',import.meta.url))
const gum=gumTerrain(gumBytes.buffer.slice(gumBytes.byteOffset,gumBytes.byteOffset+gumBytes.byteLength))
const gumGround=(x,z)=>roadGrade(x,z,gum.surface(x,z,true))
const niva=cars.find(car=>car.key==='niva')
const {guide}=startMountainDrive({X:-18393.78,Z:-4431.94,yaw:1.949},niva,()=>false)
let previous
for(let distance=0;distance<140;distance+=120/3.6/74){
 const {X:x,Z:z,yaw}=guidedBus(guide,distance,niva.length)
 const pose=vehicleSurface(gumGround,x,z,-Math.sin(yaw),-Math.cos(yaw),niva.length,niva.width)
 assert.ok(Math.abs(pose.y-.015-roadAt(x,z).y)<.02,'Clearance at '+distance)
 if(previous){
  assert.ok(Math.abs(pose.slope-previous.slope)<.002,'Pitch jump at '+distance)
  assert.ok(Math.abs(pose.y-previous.y)<.04,'Vertical jump at '+distance)
 }
 previous=pose
}

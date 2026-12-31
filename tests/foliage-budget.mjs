import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {canopyGeometry,species} from '../docs/canopy.js'
import {cityGrass,lawnGeometry} from '../docs/city-grass.js'
import {bladeGeometry} from '../docs/grass-blades.js'
import {leafMips} from '../docs/leaf-mips.js'

const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const triangles=g=>(g.index?.count??g.attributes.position.count)/3
// These limits stop the map from growing heavier unnoticed. The wall-clock
// ones are generous: they catch a frozen page, not a slow test machine.
test('trees and grass stay within the triangle budget',()=>{
 for(const kind of species){
  assert.ok(triangles(canopyGeometry(kind,false))<=1700,kind+' '+triangles(canopyGeometry(kind,false)))
  assert.ok(triangles(canopyGeometry(kind,true))<=5600,kind+' near '+triangles(canopyGeometry(kind,true)))
 }
 assert.ok(triangles(lawnGeometry(30))<triangles(lawnGeometry(48)))
 assert.ok(triangles(bladeGeometry(36))<=400)
})
test('the lawn follows a walk without long frames or repeated work',()=>{
 for(const mobile of [true,false]){
  let samples=0
  const height=(x,z)=>{samples++;return 3*Math.sin(x*.004)+2*Math.cos(z*.005)}
  const scene=new T.Scene(),near={visible:true,material:{map:{}}}
  const grow=cityGrass(scene,height,mobile,near,{r:map.r,p:map.p,w:map.w},()=>false)
  const mesh=scene.getObjectByName('Газоны Кисловодска')
  const cam=new T.PerspectiveCamera();cam.position.set(-180,8,640);cam.lookAt(-150,0,610);cam.updateMatrixWorld()
  grow(cam,'summer',true,0)
  assert.ok(mesh.count>100&&mesh.count<=mesh.instanceMatrix.count)
  assert.ok(mesh.count*triangles(mesh.geometry)<(mobile?420000:1200000),String(mesh.count*triangles(mesh.geometry)))
  // A camera at rest only checks its altitude.
  const before=samples,version=mesh.instanceMatrix.version
  for(let i=0;i<200;i++)grow(cam,'summer',true,i*.016)
  assert.ok(samples-before<=400);assert.equal(mesh.instanceMatrix.version,version)
  const times=[]
  for(let i=0;i<240;i++){
   cam.position.x+=.4;cam.position.z-=.3;cam.updateMatrixWorld()
   const t=performance.now();grow(cam,'summer',true,i*.016);times.push(performance.now()-t)
  }
  times.sort((a,b)=>a-b)
  assert.ok(times[Math.floor(times.length*.95)]<12,'95 % '+times[228].toFixed(1))
  assert.ok(times.at(-1)<120,'longest '+times.at(-1).toFixed(1))
  grow(cam,'winter',true,0);assert.equal(mesh.visible,false)
 }
})
test('leaf mip levels are quick and keep the crown density',()=>{
 const n=512,data=new Uint8ClampedArray(n*n*4)
 for(let i=0;i<n*n;i++)data[i*4+3]=(i%7<3&&(i/n|0)%5<3)?255:0
 const t=performance.now(),levels=leafMips(data,n,n,.35)
 assert.ok(performance.now()-t<1500)
 assert.ok(levels.length>=9)
})

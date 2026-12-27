import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Matrix4,Scene} from '../docs/three.module.min.js'
import {terrainSurface} from '../docs/clearance.js'
import {bashkirGrade,bashkirLength,bashkirPath,bashkirPines,gymSite,runningPosition} from '../docs/bashkir-route.js'
import {bashkirRunners} from '../docs/bashkir-circle.js'

const dem=readFileSync(new URL('../docs/elevation.bin',import.meta.url))
const original=(x,z)=>dem.readInt16LE(2*((z/20+450)*801+x/20+400))/10-880
const profile=(x,z)=>terrainSurface((a,b)=>bashkirGrade(a,b,original(a,b)),x,z)

test('The surveyed loop closes, runs anticlockwise and preserves the rise to Kozlikha',()=>{
 assert.ok(bashkirLength>990&&bashkirLength<1080)
 const [width,,line]=bashkirPath
 assert.deepEqual(line.slice(0,2),line.slice(-2))
 assert.deepEqual(runningPosition(0),runningPosition(bashkirLength))
 let area=0,min=Infinity,max=-Infinity,previous
 for(let i=2;i<line.length;i+=2)area+=line[i-2]*line[i+1]-line[i]*line[i-1]
 assert.ok(area<0,'east/right and south/down coordinates are anticlockwise')
 for(let s=0;s<bashkirLength;s+=2){
  const [x,z]=runningPosition(s,width*.24),y=profile(x,z)
  min=Math.min(min,y);max=Math.max(max,y)
  if(previous!=null)assert.ok(Math.abs(y-previous)<.4,'no sharp rise across a 2 m stride')
  previous=y
 }
 assert.ok(max-min>10&&max-min<24)
 for(const [x,z] of [[1650,-1740],[2020,-1280],[2180,-1390]])assert.equal(bashkirGrade(x,z,88),88)
 assert.ok(bashkirPines.length>120)
 for(const [x,z] of bashkirPines){
  assert.ok(Math.hypot((x-gymSite[0])*.8,(z-gymSite[1])*1.15)>=12)
 }
})

test('Training packs move and pose within an enabled nearby scene',()=>{
 const scene=new Scene()
 const runners=bashkirRunners(scene,profile)
 const [x,z]=gymSite,cam={x,z,y:profile(x,z)+3}
 const [group]=scene.children,[ovals,limbs]=group.children
 const matrix=new Matrix4()
 runners.update(5,cam,true)
 assert.equal(group.visible,true)
 assert.equal(ovals.count/7,18)
 assert.equal(limbs.count/8,18)
 ovals.getMatrixAt(0,matrix)
 assert.ok(matrix.elements.every(Number.isFinite))
 const start=matrix.clone()
 runners.update(6,cam,true)
 ovals.getMatrixAt(0,matrix)
 assert.ok(Math.hypot(matrix.elements[12]-start.elements[12],matrix.elements[14]-start.elements[14])>3)
 runners.update(7,cam,false)
 assert.equal(group.visible,false)
 runners.update(8,{...cam,x:0},true)
 assert.equal(group.visible,false)
})

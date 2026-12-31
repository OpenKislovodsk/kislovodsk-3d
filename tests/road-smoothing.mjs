import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {roundRoad,roundRibbon,kerbReturns} from '../docs/road-bends.js'
import {roadPose} from '../docs/vehicles.js'
import {dombayLine,dombayBridges,arkhyzLine,arkhyzBridges} from '../docs/resort-data.js'
const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const turn=(a,b,c)=>{
 const x=b[0]-a[0],z=b[1]-a[1],u=c[0]-b[0],v=c[1]-b[1]
 return Math.abs(Math.atan2(x*v-z*u,x*u+z*v))*180/Math.PI
}
const pairs=a=>Array.from({length:a.length/2},(_,i)=>[a[2*i],a[2*i+1]])
const sharpest=points=>Math.max(0,...points.slice(1,-1).map((p,i)=>turn(points[i],p,points[i+2])))
const distance=([x,z],line)=>Math.min(...line.slice(1).map(([u,v],i)=>{
 const [a,b]=line[i],dx=u-a,dz=v-b,l=dx*dx+dz*dz
 const t=l?Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/l)):0
 return Math.hypot(x-a-t*dx,z-b-t*dz)
}))

test('a painted bend is a curve and stays within its carriageway',()=>{
 for(const degrees of [15,30,45,70,90,120]){
  const a=degrees*Math.PI/180,p=[-60,0,0,0,60*Math.cos(a),60*Math.sin(a)]
  const curve=pairs(roundRoad(p,7))
  assert.deepEqual(curve[0],[-60,0])
  assert.ok(sharpest(curve)<26,degrees+'° leaves '+sharpest(curve))
  assert.ok(Math.max(...curve.map(q=>distance(q,pairs(p))))<=7*.22+1e-6)
 }
})

test('cars follow the painted centreline through city bends',()=>{
 for(const degrees of [20,45,70,90]){
  const a=degrees*Math.PI/180,dx=Math.cos(a),dz=Math.sin(a)
  const segments=[{x:-60,z:0,dx:1,dz:0,start:0,end:60},{x:0,z:0,dx,dz,start:60,end:120}]
  const curve=pairs(roundRoad([-60,0,0,0,60*dx,60*dz],7))
  for(let s=40;s<=80;s++){
   const {x,z}=roadPose(segments,s,0,false,{})
   assert.ok(distance([x,z],curve)<.95,degrees+'° at '+s)
  }
 }
})

test('mountain highways have no kinks, except on their straight bridges',()=>{
 for(const [line,bridges] of [[dombayLine,dombayBridges],[arkhyzLine,arkhyzBridges]]){
  const keep=i=>bridges.some(([a,b])=>i>=a&&i<=b),apex=[]
  const smooth=roundRibbon(line,6.8,{keep,apex})
  assert.equal(apex.length,line.length)
  assert.deepEqual(smooth[0],line[0]);assert.deepEqual(smooth.at(-1),line.at(-1))
  const pinned=new Set(line.filter((_,i)=>keep(i)))
  for(const p of pinned)assert.ok(smooth.includes(p))
  for(let i=1;i<smooth.length-1;i++){
   if(pinned.has(smooth[i])||pinned.has(smooth[i-1])||pinned.has(smooth[i+1]))continue
   assert.ok(turn(smooth[i-1],smooth[i],smooth[i+1])<27,smooth[i].join())
  }
  for(const [i,p] of apex.entries())assert.ok(Math.hypot(p[0]-line[i][0],p[1]-line[i][1])<=3.41)
  assert.ok(smooth.length<line.length*7,'vertex budget '+smooth.length)
  assert.ok(smooth.flat().every(Number.isFinite))
 }
})

test('kerb returns are finite, local and tangent to both roads',()=>{
 const arm=(angle,w,length=40)=>({x:0,z:0,dx:Math.cos(angle),dz:Math.sin(angle),angle,w,length,plain:true})
 const corners=kerbReturns([arm(0,7),arm(Math.PI,7),arm(Math.PI/2,5)])
 assert.equal(corners.length,2)
 for(const [p,a,b] of corners){
  for(const q of [p,a,b])assert.ok(Math.hypot(...q)<14)
  const along=[a,b].map(q=>[q[0]-p[0],q[1]-p[1]])
  assert.ok(Math.abs(along[0][0]*along[1][0]+along[0][1]*along[1][1])<1e-9)
  assert.ok(along.every(v=>Math.abs(v[0])<1e-9||Math.abs(v[1])<1e-9))
 }
 // An unpaved arm keeps its own hand-made shoulder.
 const gravel=arm(Math.PI/2,5);gravel.plain=false
 assert.equal(kerbReturns([arm(0,7),arm(Math.PI,7),gravel]).length,0)
})

test('rounding the whole city network stays cheap',()=>{
 const start=performance.now()
 let before=0,after=0
 for(const [w,,a] of map.r){const c=roundRoad(a,w);before+=a.length;after+=c.length;assert.ok(c.every(Number.isFinite))}
 assert.ok(after<before*7,after/before+'')
 assert.ok(performance.now()-start<400)
})

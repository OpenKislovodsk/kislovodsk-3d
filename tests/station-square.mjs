import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Mesh,PlaneGeometry,Raycaster,Vector3} from '../docs/three.module.min.js'
import {gateRoad} from '../docs/gate-road.js'
import {stationBed,landing,forecourtHeight,stepsAngle,stepsRun,stepsRise,stepsCount} from '../docs/vokzalnaya.js'
import {squareFloor,stationPaving} from '../docs/station-square.js'
import {platformFloor,stationPlatformWalks} from '../docs/railway.js'

const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const {r:roads,t:tracks}=JSON.parse(read('map.json'))
const dem=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const a=dem[i]*(1-s)+dem[i+1]*s,b=dem[i+801]*(1-s)+dem[i+802]*s
 return forecourtHeight(x,z,(a*(1-t)+b*t)/10-880)
}
const near=new Mesh(new PlaneGeometry(3200,3200,160,160).rotateX(-Math.PI/2))
const lane=gateRoad(near,height,(x,z)=>stationPaving(x,z,height))
const railY=(x,z)=>stationBed(z)+.46,deck=platformFloor(tracks,railY)
const close=(a,b,tol=1e-5)=>assert.ok(Math.abs(a-b)<tol,`${a} vs ${b}`)

test('the approach tracks do not climb over the sampled rooftops',()=>{
 for(const id of [55,56,52,58,9,7,0,8,41,42]){
  const line=tracks[id]
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const steps=Math.ceil(Math.hypot(dx,dz))
   for(let j=0;j<=steps;j++){
    const u=x+dx*j/steps,v=z+dz*j/steps
    close(height(u,v),stationBed(v),.03)
    const grade=stationBed(v)-stationBed(v-1)
    assert.ok(grade>0&&grade<.023)
   }
  }
 }
 for(const [x,z] of [[-139,-288],[61,-750],[74,-48],[190,-163]])assert.equal(forecourtHeight(x,z,17),17)
})

test('the Vokzalnaya bend and the pedestrian approach have no abrupt grade change',()=>{
 for(const [id,n,limit] of [[457,9,.085],[2961,1,.065],[159,2,.12]]){
  const line=roads[id][2]
  for(let i=2;i<=n*2;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const len=Math.hypot(dx,dz),steps=Math.ceil(len)
   let prev=lane.ground(x,z)
   for(let j=1;j<=steps;j++){
    const y=lane.ground(x+dx*j/steps,z+dz*j/steps)
    assert.ok(Math.abs(y-prev)*steps/len<limit,`road ${id} segment ${i/2} step ${j}`)
    prev=y
   }
  }
 }
})
test('stairs meet the upper terrace and the cut exposes all the descending treads',()=>{
 const up=u=>squareFloor(56+u*Math.cos(stepsAngle),-137+u*Math.sin(stepsAngle))
 const low=up(-stepsRun/2-.1)
 for(let i=0;i<stepsCount;i++)close(up(stepsRun*((i+.5)/stepsCount-.5)),low+stepsRise*(i+1)/stepsCount)
 close(up(stepsRun/2+.1),landing(-137),.08)
 const at=u=>[34+u*Math.cos(-.62),-144+u*Math.sin(-.62)]
 const rim=squareFloor(...at(5))
 for(let i=0;i<17;i++){
  const p=at(4.4-(i+.5)*.36),y=squareFloor(...p)
  close(y,rim-(i+1)*.162)
  assert.ok(lane.ground(...p)<y)
 }
 close(squareFloor(...at(-3.1)),rim-17*.162)
 assert.equal(squareFloor(28,-155),undefined)
})

test('all passenger paths are on the deck and the historic platform reaches the stairs',()=>{
 const walks=stationPlatformWalks(tracks,railY)
 assert.equal(walks.length,3)
 for(const walk of walks)for(const [x,z] of walk.points)close(deck(x,z),walk.y(x,z))
 for(let u=48;u<=66;u+=.25){
  const x=12+u*Math.cos(1.269)+10.18*Math.sin(1.269),z=-210+u*Math.sin(1.269)-10.18*Math.cos(1.269)
  close(deck(x,z),landing(z))
 }
 let prev
 for(let t=0;t<=5.4;t+=.1){
  const x=58+(-16.65+.30*t)/Math.hypot(1,.30),z=-156.25+(t+16.65*.30)/Math.hypot(1,.30)
  const y=deck(x,z)??lane.ground(x,z)
  if(prev!=null)assert.ok(Math.abs(y-prev)<.18)
  prev=y
 }
})

test('the metre mesh matches walking heights and leaves no holes after changing map windows',()=>{
 const original=near.geometry.index.array.slice()
 for(const [cx,cz] of [[0,0],[1200,0],[-400,-800],[3200,0],[0,0]]){
  near.position.set(cx,0,cz)
  lane.move(cx,cz)
  near.updateMatrixWorld()
  if(cx===3200){
   assert.deepEqual(near.geometry.index.array,original)
   continue
  }
  for(const [x,z] of [[32.17,-125.42],[33.74,-143.61],[63.2,-138.51]]){
   const ray=new Raycaster(new Vector3(x,20,z),new Vector3(0,-1,0))
   const hits=ray.intersectObject(near)
   assert.equal(hits.length,1)
   close(hits[0].point.y,lane.ground(x,z))
   close(hits[0].uv.x*3200-1600+cx,x,.001)
   close(1600-hits[0].uv.y*3200+cz,z,.001)
  }
 }
})

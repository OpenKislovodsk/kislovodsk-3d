import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {carriageway,crosswalks,stepCrossing} from '../docs/crosswalks.js'
import {pedestrians} from '../docs/pedestrians.js'
import {trafficPlan,phase} from '../docs/junctions.js'
const road={w:7.5}
const line=(dx,dz)=>({
 road,len:100,one:false,segments:[{x:-50*dx,z:-50*dz,dx,dz,start:0,end:50},{x:0,z:0,dx,dz,start:50,end:100}]
})
const map={r:[[7.5,'',[-50,0,50,0]],[7.5,'',[0,-50,0,50]]],p:[]}
const ground={blocked:()=>false,ground:()=>0}
const roads=carriageway(map)
const plan=trafficPlan([line(1,0),line(0,1)]),stripes=[]
const walks=crosswalks(plan,stripes,roads,ground)
assert.equal(stripes.length,4)
assert.equal(walks.length,4)
assert.equal(crosswalks(plan,stripes,roads,ground).length,4)
assert.equal(stripes.length,4)
const w=walks[0],p=w.walkers[0],j=w.junction
const start=j.seconds*j.groups+3
stepCrossing(w,p,plan,0)
const waiting=[p.x,p.z]
assert.ok(!roads(...waiting))
for(let t=0;t<start;t++){
 stepCrossing(w,p,plan,t)
 assert.deepEqual([p.x,p.z],waiting)
 assert.ok(p.idle)
}
const clear=plan.clear
plan.clear=()=>false
stepCrossing(w,p,plan,start)
assert.ok(p.idle)
plan.clear=clear
for(let i=0;i<120;i++){
 const time=start+1+i*.1
 stepCrossing(w,p,plan,time)
 if(!p.idle)for(const a of j.entries)assert.equal(phase(a,time),0)
 if(i===38)assert.ok(roads(p.x,p.z))
}
assert.ok(p.idle&&!roads(p.x,p.z))
assert.ok(Math.hypot(p.x-waiting[0],p.z-waiting[1])>9)
const camera=new T.PerspectiveCamera(80,1.55,.1,200)
camera.position.set(2,17,18)
camera.lookAt(0,0,0)
const scene=new T.Scene()
const people=pedestrians(scene,map,ground,false,null,plan,stripes)
const bodies=scene.getObjectByName('Пешеходы')
people.update(0,camera)
assert.ok(bodies.count>0)
// Adding zero turns -0 into 0.
const pose=bodies.instanceMatrix.array.slice(0,bodies.count*16).map(v=>v+0)
people.update(9,camera)
assert.deepEqual(bodies.instanceMatrix.array.slice(0,bodies.count*16).map(v=>v+0),pose)
people.update(start,camera)
people.update(start+2,camera)
assert.notDeepEqual(bodies.instanceMatrix.array.slice(0,bodies.count*16),pose)
assert.equal(scene.getObjectByName('Сигналы перехода').count,96)
people.enabled=false
people.update(start+4,camera)
assert.ok(!scene.getObjectByName('Сигналы перехода').visible)
console.log('Crosswalks, stopped poses, occupied zebra, all-red clearance and pedestrian heads passed')

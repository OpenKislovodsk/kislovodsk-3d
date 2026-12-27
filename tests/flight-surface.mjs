import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {citySurface} from '../docs/city-surface.js'
import {terrainSurface} from '../docs/clearance.js'
import {roadStream} from '../docs/road-stream.js'

test('Park terrain keeps the same triangles as the 20 m near grid and meets the outer survey',()=>{
 const y=(x,z)=>15*Math.sin(.056*x)*Math.cos(.088*z)
 const g=citySurface(y),mesh=new T.Mesh(g)
 const p=g.attributes.position
 let area=0
 for(let i=0;i<g.index.count;i+=3){
  const [a,b,c]=g.index.array.subarray(i,i+3)
  const twice=(p.getZ(b)-p.getZ(a))*(p.getX(c)-p.getX(a))-(p.getX(b)-p.getX(a))*(p.getZ(c)-p.getZ(a))
  assert.ok(twice>0)
  area+=twice/2
 }
 assert.equal(area,16000**2)
 for(const [x,z,step] of [[711,278,20],[1832,693,20],[3901,2133,20],[-800,77,40],[5082,35,40],
  [1971,-1468,20],[2118,-1321,20],[1680,-1521,40],[2169,-1321,40],
  [-2351,-1526,20],[-2459,-1464,20],[-2170,-1490,20],[-1920,-1581,40],[-2542,-1381,40]]){
  const ray=new T.Raycaster(new T.Vector3(x,100,z),new T.Vector3(0,-1,0))
  const hit=ray.intersectObject(mesh)[0]
  assert.ok(Math.abs(hit.point.y-terrainSurface(y,x,z,step))<1e-5)
  assert.ok(Math.abs(hit.uv.x-(.5+x/16000))<1e-6)
  assert.ok(Math.abs(hit.uv.y-(.5-(z+1000)/16000))<1e-6)
 }
})

test('Background road paint cannot apply a stale patch after turning back',t=>{
 let worker,draws=0,closed=0
 globalThis.OffscreenCanvas=class {}
 globalThis.Worker=class {constructor(){worker=this}postMessage(data){this.request=data}}
 t.after(()=>{delete globalThis.Worker;delete globalThis.OffscreenCanvas})
 const stream=roadStream({city:{},d:{}})
 worker.onmessage({data:{ready:true}})
 const brush={save(){},restore(){},resetTransform(){},drawImage(){draws++}}
 const target={image:{getContext:()=>brush}}
 const complete=()=>worker.onmessage({data:{...worker.request,bitmap:{close(){closed++}}}})
 assert.equal(stream.surface(target,800,400,4096,true),null)
 complete()
 assert.equal(stream.surface(target,400,800,4096,true),null)
 assert.equal(draws,0)
 complete()
 assert.equal(stream.surface(target,400,800,4096,true),true)
 assert.equal(draws,1)
 assert.equal(closed,2)
})

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {canopyBatches,canopyGeometry,species,speciesAt} from '../docs/canopy.js'
import {applyBuildingCoverage} from '../docs/building-coverage.js'
import {roofscape,roofPalette} from '../docs/roofscape.js'

const json=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
const {b}=json('city'),samples=json('roofs'),flat=json('map').b
const coverage={outlines:json('building-coverage'),estimates:json('building-heights')}
const base=b.length,old=b.map(row=>row.slice(0,5))
applyBuildingCoverage(b,coverage,samples)
applyBuildingCoverage(flat,coverage)
assert.equal(b.length,base+coverage.outlines.length)
assert.equal(flat.length,b.length)
const selected=new Set(coverage.estimates.map(([id])=>id))
assert.equal(selected.size,coverage.estimates.length)
for(let i=0;i<base;i++){
 if(!selected.has(i))assert.deepEqual(b[i].slice(0,5),old[i])
 else{
  assert.equal(old[i][3],'?')
  assert.equal(b[i][3],'estimate')
  assert.equal(b[i][1],flat[i][0])
 }
}
for(let i=base;i<b.length;i++){
 const [kind,height,floors,source,title,ring]=b[i]
 assert.equal(source,'ms')
 assert.equal(title,'')
 assert.ok(floors===1||floors===2)
 assert.deepEqual(flat[i],[height,ring])
 assert.deepEqual(ring.slice(0,2),ring.slice(-2))
 assert.ok(ring.every(Number.isFinite))
}
const tint=roofPalette(b,samples)
const kinds=new Set()
for(const [id,[kind,,floors,,,a]] of b.entries()){
 const pts=[]
 for(let i=0;i<a.length-2;i+=2)pts.push(new T.Vector2(a[i],a[i+1]))
 let roof=[],area=0,deck=0,top=0
 const tris=T.ShapeUtils.triangulateShape(pts,[])
 for(const tri of tris)area+=Math.abs(T.ShapeUtils.area(tri.map(i=>pts[i])))
 const type=roofscape(pts,tris,id,kind,floors,(p,h)=>{
  assert.ok(Number.isFinite(p.x+p.y+h)&&h>=0)
  top=Math.max(h,top)
  roof.push(p)
  if(roof.length===3){
   deck+=Math.abs(T.ShapeUtils.area(roof))
   roof.length=0
  }
 })
 kinds.add(type)
 assert.ok(top>0&&roof.length===0)
 // Terrace stair enclosures add a second horizontal surface to the main roof.
 if(type!=='terrace')assert.ok(Math.abs(deck-area)<1e-4,'Roof footprint mismatch '+id)
 assert.match(tint(id,a),/^#[0-9a-f]{6}$/i)
 if(samples[id])assert.equal(tint(id,a),samples[id])
}
assert.equal(kinds.size,4)
assert.equal(speciesAt(1087,326,9),'pine')
assert.equal(speciesAt(2905,1610,1),'thuja')
for(const kind of species){
 const full=canopyGeometry(kind,true),mid=canopyGeometry(kind,false)
 assert.ok(full.attributes.position.count>mid.attributes.position.count)
 for(const g of [full,mid]){
  g.computeBoundingBox()
  assert.ok(g.boundingBox.min.y<0&&g.boundingBox.max.y>.95&&g.boundingBox.max.y<=1.13)
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  const p=g.attributes.position
  for(let i=0;i<p.count;i++)assert.ok(Math.hypot(p.getX(i),p.getZ(i))<=1.34)
 }
}
for(const mobile of [false,true]){
 const factory=(g,m,n)=>{const a=new T.InstancedMesh(g,m,n);a.count=0;return a}
 const {meshes,draw}=canopyBatches(factory,mobile,()=>new T.MeshLambertMaterial())
 let clearance=0
 const obstacles={crown:(x,z,r,h)=>{assert.ok(r>0&&h>0);clearance++}}
 const add=(mesh,x,y,z,w,h,d,tint)=>{
  assert.ok(mesh.count<mesh.instanceMatrix.count)
  if(tint)mesh.setColorAt(mesh.count,new T.Color(tint))
  mesh.count++
 }
 for(const [i,k] of species.entries()){
  for(const range of [5,80,580,1100])draw(add,obstacles,1,2,3,k,i,12,range**2,true)
 }
 assert.equal(clearance,species.length*4)
 assert.ok(meshes.every(m=>m.count>0))
}
console.log('Roofs checked on %d footprints, %d Sentinel colours, %d tree species and desktop/mobile LODs passed',b.length,Object.keys(samples).length,species.length)

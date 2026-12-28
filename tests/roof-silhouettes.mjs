import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {ShapeUtils,Vector2} from '../docs/three.module.min.js'
import {roofscape} from '../docs/roofscape.js'

function terrace(points,id=81,kind='apart',floors=6){
 const tris=ShapeUtils.triangulateShape(points,[])
 const vertices=[]
 const type=roofscape(points,tris,id,kind,floors,(p,y)=>vertices.push({p,y}))
 assert.equal(type,'terrace')
 assert.equal(vertices.length%3,0)
 return {vertices,tris}
}

test('A recessed parapet follows courtyard edges in both footprint windings',()=>{
 const contour=[[0,0],[20,0],[20,16],[14,16],[14,6],[6,6],[6,16],[0,16]]
 for(const reverse of [false,true]){
  const points=contour.map(([x,z])=>new Vector2(x,z))
  if(reverse)points.reverse()
  const {vertices,tris}=terrace(points)
  const cap=vertices.filter(v=>v.y===.38)
  const inner=vertices.filter(v=>Math.abs(v.y-.355)<.0001)
  assert.ok(points.every(p=>cap.some(v=>v.p.equals(p))))
  assert.ok(inner.some(({p})=>p.distanceTo(new Vector2(5.82,5.82))<.0001))
  let deck=0,band=0
  for(let i=0;i<vertices.length;i+=3){
   const face=vertices.slice(i,i+3)
   const area=ShapeUtils.area(face.map(v=>v.p))
   if(i<tris.length*3)deck+=area
   if(face.every(v=>v.y>.35&&v.y<=.38))band+=area
  }
  assert.ok(Math.abs(deck+Math.abs(ShapeUtils.area(points)))<.0001)
  const circumference=points.reduce((s,p,i)=>s+p.distanceTo(points[(i+1)%points.length]),0)
  assert.ok(Math.abs(band+.18*circumference-4*.18**2)<.0001)
 }
})

test('A wide roof has separate ventilation and stair caps, with no increase in height',()=>{
 const points=[[0,0],[30,0],[30,14],[0,14]].map(([x,z])=>new Vector2(x,z))
 const {vertices}=terrace(points)
 const stair=vertices.filter(v=>v.y===1.6),vents=vertices.filter(v=>v.y===.93)
 assert.equal(stair.length,18)
 assert.equal(vents.length,18)
 assert.ok(Math.min(...vents.map(v=>v.p.y))-Math.max(...stair.map(v=>v.p.y))>.6)
 assert.ok(vertices.every(({p,y})=>y>=0&&y<=1.6&&p.x>=0&&p.x<=30&&p.y>=0&&p.y<=14))
 const narrow=terrace([[0,0],[12,0],[12,.28],[0,.28]].map(p=>new Vector2(...p)))
 assert.equal(Math.max(...narrow.vertices.map(v=>v.y)),.38)
 assert.ok(narrow.vertices.every(v=>v.p.y>=0&&v.p.y<=.28))
})

test('Stair doors sit behind the jambs and each vent blade returns into its shaft',()=>{
 const contour=[[0,0],[30,0],[30,14],[0,14]]
 for(const reverse of [false,true]){
  const points=contour.map(p=>new Vector2(...p))
  if(reverse)points.reverse()
  const {vertices,tris}=terrace(points)
  const forward=points[1].clone().sub(points[0]).normalize()
  const depth=new Vector2(-forward.y,forward.x)
  const at=height=>vertices.filter(v=>Math.abs(v.y-height)<1e-6).map(v=>v.p.dot(depth))
  const doorway=at(1.32)
  assert.ok(Math.abs(Math.max(...doorway)-Math.min(...doorway)-.21)<1e-6)
  const front=Math.max(...at(.93))
  for(let i=1;i<=3;i++){
   const blade=at(i*.77/3).filter(z=>z>front-.3&&z<front-.01)
   assert.ok(Math.abs(Math.max(...blade)-Math.min(...blade)-.14)<1e-6)
  }
  // Limit extra geometry to one doorway and three blades per roof.
  assert.ok(vertices.length/3<=tris.length+6*points.length+2*26+28)
 }
})

test('Raised roof parts remain inside surveyed footprints and within the old height envelope',()=>{
 const {b}=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
 let count=0
 for(const [id,[kind,,floors,,,ring]] of b.entries()){
  if(!(id===4275||floors>=5||kind==='apart'&&floors>=4))continue
  const pts=[]
  for(let i=0;i<ring.length-2;i+=2)pts.push(new Vector2(ring[i],ring[i+1]))
  const {vertices}=terrace(pts,id,kind,floors)
  const inside=({x,y})=>{
   let contained=false
   for(let i=0,j=pts.length-1;i<pts.length;j=i++){
    const a=pts[i],b=pts[j]
    if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)contained=!contained
   }
   return contained
  }
  for(const {p,y} of vertices){
   assert.ok(Number.isFinite(p.x+p.y+y)&&y>=0&&y<=1.6,id)
   if(y>0&&y!==.38)assert.ok(inside(p),id)
  }
  count++
 }
 assert.ok(count>400)
})

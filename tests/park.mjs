import assert from 'node:assert/strict'
import {Group} from '../docs/three.module.min.js'
import {readFileSync} from 'node:fs'
import {addParkPaths,parkPaint,plantPark,parkShrubs} from '../docs/park.js'
import {studio} from '../docs/studio.js'
const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
const city=read('city'),d=read('map'),raw=read('places')
city.trees.push(...read('gardens'))
const initial=city.trees.length,paths=new Map()
const count=addParkPaths((a,color,w)=>{
 if(!paths.has(a))paths.set(a,[])
 paths.get(a).push([color,w])
},d.p,city.woods)
assert.ok(count>350)
for(const [,name,a] of d.p){
 const layers=paths.get(a)
 if(/Двушка|Тропа Косыгина|Ореховый путь/.test(name)){
  assert.equal(layers.length,3)
  assert.ok(layers[0][1]>layers[1][1]&&layers[1][1]>layers[2][1])
  assert.ok(['#c58c6a','#c98763'].includes(parkPaint(null,layers[2][0],1)))
 }
 if(/Каскадная лестница|Курортный бульвар|Дамский каприз/.test(name)){
  assert.equal(layers.length,1)
  assert.equal(layers[0][0],'#f4e3ba')
 }
}
const trees=plantPark(city,d,raw)
assert.ok(trees>6400)
assert.equal(plantPark(city,d,raw),0)
let near=0
// Verify clearance using a second, analytic point-to-segment test.
const pathsNear=[]
for(const [w,,a] of d.p){
 if(!a.some((x,i)=>i%2===0&&x> -300&&x<1000&&a[i+1]>0&&a[i+1]<900))continue
 for(let i=2;i<a.length;i+=2){
  const x=a[i-2],z=a[i-1],u=a[i]-x,v=a[i+1]-z
  pathsNear.push({x,z,u,v,w,length:u*u+v*v||1})
 }
}
for(let i=initial;i<city.trees.length;i+=2){
 const x=city.trees[i],z=city.trees[i+1]
 assert.ok(Math.hypot(x-1456,z-451)>174)
 assert.ok(Math.hypot(x+116,z-353)>34)
 assert.ok(Math.hypot(x-562,z-147)>91)
 if(x>990||z>890)continue
 near++
 for(const p of pathsNear){
  const dx=x-p.x,dz=z-p.z
  if(Math.abs(dx)>Math.abs(p.u)+7||Math.abs(dz)>Math.abs(p.v)+7)continue
  const t=Math.max(0,Math.min(1,(p.u*dx+p.v*dz)/p.length))
  assert.ok(Math.hypot(dx-t*p.u,dz-t*p.v)>p.w/2+3)
 }
}
assert.ok(near>300)
let grass=0
const art=studio(null,{part(geo,g,m,col,layer,far){
 assert.ok(g&&m.every(Number.isFinite))
 if(geo==='parkGrass'){
  grass++
  assert.equal(layer,'trees')
  assert.equal(far,46)
  assert.ok(g.attributes.color&&g.attributes.position.count>100)
  assert.equal(m[13],0)
 }
}})
const shrubs=parkShrubs(art,city,()=>0)
assert.ok(shrubs>5000)
assert.ok(grass>0)
const scene=new Group(),garden=studio(scene)
garden.level('trees',46)
garden.place(0,0,0).part('parkGrass',0,0,0,.36,.2,.36,'#6d843b')
garden.finish()
const blades=scene.children[0]
assert.equal(blades.material.vertexColors,true)
assert.equal(blades.castShadow,false)
garden.setWinter(true)
assert.equal(blades.geometry.drawRange.count,0)
garden.setWinter(false)
assert.ok(blades.geometry.drawRange.count>0)
const shrubScene=new Group(),shrubArt=studio(shrubScene)
shrubArt.level('trees',366)
shrubArt.place(0,0,0).part('parkShrub',0,.4,0,1,1,1,'#567437')
shrubArt.finish()
const shrub=shrubScene.children[0]
const select=d=>shrubArt.update(0,0,d,{trees:true},0,0,0)
select(8)
const close=shrub.geometry
select(64)
const medium=shrub.geometry
select(124)
const far=shrub.geometry
assert.ok(close.attributes.position.count>medium.attributes.position.count)
assert.ok(medium.attributes.position.count>far.attributes.position.count)
shrubArt.setWinter(true)
for(const geo of [close,medium,far])assert.equal(geo.drawRange.count,geo.userData.woodCount)
shrubArt.setWinter(false)
for(const geo of [close,medium,far])assert.equal(geo.drawRange.count,Infinity)
console.log({paths:count,trees,shrubs,near})

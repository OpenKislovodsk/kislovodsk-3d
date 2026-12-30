import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera,Matrix4,Vector3,ShaderLib,Texture,TextureLoader} from '../docs/three.module.min.js'
import {crags,outcrop,rockMaterial,cliffProjection} from '../docs/crags.js'
import {mountainTerrain} from '../docs/jilyTerrain.js'
import {resortTerrain} from '../docs/resort-terrain.js'
import {roadAt,indexRoad} from '../docs/jily.js?v=37'
import {bermamytLine} from '../docs/bermamyt-road.js'

test('The broken profiles are distinct, repeatable and closed along every seam',()=>{
 const first=outcrop()
 assert.deepEqual(first.attributes.position.array,outcrop().attributes.position.array)
 for(const seed of [0,1,2]){
  const {position,normal,color}=outcrop(seed).attributes
  if(seed)assert.notDeepEqual(position.array,first.attributes.position.array)
  assert.ok(position.count<=300)
  assert.ok(position.array.every(Number.isFinite)&&color.array.every(Number.isFinite))
  const edges=new Map()
  for(let i=0;i<position.count;i+=3){
   assert.ok(new Vector3().fromBufferAttribute(normal,i).length()>.99)
   const vertices=[0,1,2].map(j=>new Vector3().fromBufferAttribute(position,i+j).toArray().join(','))
   for(let j=0;j<3;j++){
    const a=vertices[j],b=vertices[(j+1)%3]
    const key=a<b?a+'|'+b:b+'|'+a
    edges.set(key,(edges.get(key)??0)+(a<b?1:-1))
   }
  }
  assert.ok([...edges.values()].every(v=>v===0))
 }
})

test('A cracked slab, a crest and a step have distinct cross sections and outward caps',()=>{
 const sections=[0,1,2].map(seed=>{
  const {position,normal}=outcrop(seed).attributes
  for(let i=0;i<48;i++)assert.ok(normal.getY(i)>0)
  // Read the five shared vertices of the middle row of the cap.
  return [4,1,7,13,19].map(i=>position.getY(i))
 })
 const [slab,crest,step]=sections
 assert.ok(slab[2]<Math.min(slab[1],slab[3])-.2)
 assert.ok(crest[2]>Math.max(crest[1],crest[3])+.15)
 assert.ok(step[2]>step[3]+.15&&Math.abs(step[1]-step[2])<.15)
})

test('The ledges face outwards and stay above the bed even in deep cracks',()=>{
 for(const seed of [0,1,2]){
  const {position,normal}=outcrop(seed).attributes
  // After the cap, each rim edge has three pairs of wall triangles
  // and one triangle closing the underside.
  for(let start=48;start<position.count;start+=21){
   const a=new Vector3().fromBufferAttribute(position,start+12)
   const b=new Vector3().fromBufferAttribute(position,start+17)
   const outward=new Vector3(b.z-a.z,0,a.x-b.x)
   for(let side=start;side<start+18;side+=6){
    assert.ok(position.getY(side+4)>position.getY(side))
    assert.ok(position.getY(side+1)>position.getY(side+2))
    for(const face of [side,side+3]){
     assert.ok(new Vector3().fromBufferAttribute(normal,face).dot(outward)>0)
    }
   }
  }
 }
})

test('Rock detail is bounded, anchored to the terrain and clear of the mountain road',()=>{
 const data=readFileSync(new URL('../docs/jily-relief.bin',import.meta.url))
 const {surface,geometry}=mountainTerrain(Uint8Array.from(data).buffer)
 const view=new PerspectiveCamera(),scene=new Scene()
 const update=crags(scene,surface)
 const before=geometry.attributes.position.array.slice()
 const [x,z]=bermamytLine.at(-1)
 view.position.set(x,surface(x,z)+80,z)
 update(view,'summer')
 const m=new Matrix4(),point=new Vector3()
 const meshes=scene.children
 const scree=scene.getObjectByName('Осыпь')
 const slabs=[]
 assert.ok(scree.count>0&&scree.geometry.attributes.position.count===60)
 assert.ok(meshes.every(mesh=>mesh.visible&&mesh.count>0))
 assert.ok(meshes.reduce((n,mesh)=>n+mesh.count,0)<=850)
 for(const mesh of meshes)for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,m)
  const [u,y,v]=m.elements.slice(12,15)
  assert.ok(m.elements.every(Number.isFinite))
  assert.ok(Math.abs(y+.18-surface(u,v))<.001)
  assert.ok(!roadAt(u,v,18,true))
  if(mesh!==scree){
   const width=new Vector3().setFromMatrixColumn(m,0)
   slabs.push({u,v,y,width:width.length(),axis:width.normalize()})
  }
  // The base must intersect the sampled slope, including across DEM seams.
  const p=mesh.geometry.attributes.position
  let below=false,above=false
  for(let j=0;j<p.count;j++){
   point.fromBufferAttribute(p,j).applyMatrix4(m)
   const gap=point.y-surface(point.x,point.z)
   below||=gap<0
   above||=gap>0
   assert.ok(Math.hypot(point.x-u,point.z-v)<12)
  }
  assert.ok(below&&above)
 }
 // Adjacent slabs should share a contour, with overlapping footprints,
 // rather than merely being close together on opposite sides of a ridge.
 const along=new Vector3()
 const linked=slabs.filter(a=>slabs.some(b=>{
  if(a===b||Math.abs(a.axis.dot(b.axis))<.9)return false
  along.set(b.u-a.u,b.y-a.y,b.v-a.v)
  const distance=along.length()
  return distance<.7*(a.width+b.width)&&Math.abs(a.axis.dot(along))>.88*distance
 })).length
 assert.ok(linked>slabs.length*.5)
 assert.deepEqual(geometry.attributes.position.array,before)
 view.position.y+=1100
 update(view,'summer')
 assert.ok(meshes.every(mesh=>!mesh.visible))
 view.position.set(0,0,0)
 update(view,'summer')
 assert.ok(meshes.every(mesh=>!mesh.visible))
})

test('Beds and scree share one desktop or mobile budget on long slopes',()=>{
 const view=new PerspectiveCamera()
 view.position.set(-42000,2100,35000)
 for(const compact of [true,false]){
  const scene=new Scene()
  const update=crags(scene,(x,z)=>2000+1.4*(x+42000),compact)
  update(view,'summer')
  const count=scene.children.reduce((n,mesh)=>n+mesh.count,0)
  assert.equal(count,compact?220:850)
  const scree=scene.getObjectByName('Осыпь')
  assert.ok(scree.count>0)
  const versions=scene.children.map(mesh=>mesh.instanceMatrix.version)
  update(view,'summer')
  assert.deepEqual(scene.children.map(mesh=>mesh.instanceMatrix.version),versions)
  update(view,'winter')
  assert.ok(scene.children.every((mesh,i)=>mesh.instanceMatrix.version>versions[i]))
 }
})

test('Scree forms downhill groups and avoids roads and footpaths across cell boundaries',()=>{
 const x=-42000,z=35000,ground=u=>2000+1.4*(u-x)
 const view=new PerspectiveCamera(),scene=new Scene()
 view.position.set(x,2100,z)
 indexRoad([[x,z-800],[x,z+800]])
 indexRoad([[x-800,z],[x+800,z]],true)
 const update=crags(scene,ground)
 update(view,'summer')
 const matrix=new Matrix4(),beds=[],fragments=[]
 for(const mesh of scene.children)for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,matrix)
  const [u,y,v]=matrix.elements.slice(12,15)
  assert.ok(Math.abs(u-x)>18&&Math.abs(v-z)>18)
  assert.ok(Math.abs(y+.18-ground(u))<.001)
  if(mesh.name==='Осыпь')fragments.push([u,v])
  else beds.push([u,v])
 }
 assert.ok(fragments.length>0&&beds.some(([u])=>u>x)&&beds.some(([u])=>u<x))
 const groups=new Map()
 for(const [u,v] of fragments){
  const parent=beds.findIndex(([a,b])=>a>u&&Math.hypot(a-u,b-v)<13)
  assert.notEqual(parent,-1)
  groups.set(parent,(groups.get(parent)??0)+1)
 }
 assert.ok([...groups.values()].some(count=>count>=3))
})

test('The camera-relative beds fade into the slope without rebuilding the static outcrops',()=>{
 const view=new PerspectiveCamera(),scene=new Scene()
 const update=crags(scene,x=>2000+1.4*(x+42000))
 const material=scene.children[0].material
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <opaque_fragment>'}
 material.onBeforeCompile(shader)
 const coverage=shader.uniforms.bedCoverage.value
 assert.notEqual(material.customProgramCacheKey(),rockMaterial().customProgramCacheKey())
 const radius=coverage.y
 view.position.set(-42000,2100,35000)
 update(view,'summer')
 const versions=scene.children.map(mesh=>mesh.instanceMatrix.version)
 assert.equal(coverage.x,1)
 view.position.y=2000+.82*radius
 update(view,'summer')
 assert.ok(Math.abs(coverage.x-.5)<.001)
 assert.deepEqual(scene.children.map(mesh=>mesh.instanceMatrix.version),versions)
 view.position.y=2000+radius
 update(view,'summer')
 assert.equal(coverage.x,0)
 assert.ok(scene.children.every(mesh=>!mesh.visible))
 view.position.y=2100
 update(view,'summer')
 assert.equal(coverage.x,1)
 assert.ok(scene.children.every(mesh=>mesh.visible))
})

test('Moving cliffs share mountain textures and keep the original fallback when unavailable',t=>{
 const scene=new Scene()
 const imagery=Object.fromEntries(['cliffColor','cliffNormal','stoneMap','landGrain'].map(key=>[key,{value:new Texture()}]))
 const pending={value:0}
 imagery.cliffReady=pending
 imagery.detailReady={value:1}
 t.mock.method(TextureLoader.prototype,'load',()=>assert.fail('Repeated texture loading'))
 crags(scene,()=>800,false,imagery)
 const material=scene.children[0].material
 const shader={...ShaderLib.lambert,uniforms:{}}
 material.onBeforeCompile(shader)
 assert.equal(shader.uniforms.rockNoise,imagery.landGrain)
 for(const name of ['cliffColor','cliffNormal','stoneMap','cliffReady','detailReady']){
  assert.equal(shader.uniforms[name],imagery[name])
 }
 assert.ok(shader.fragmentShader.includes(cliffProjection))
 // The distant wall should keep the original seven samples. Only the
 // close surface takes the extra chip sample, and narrow seams fade out.
 assert.equal(cliffProjection.match(/texture2D\(/g).length,8)
 assert.match(cliffProjection,/float footprint=fwidth\(phase\)/)
 assert.match(cliffProjection,/if\(close>\.01\)\{[\s\S]*texture2D\(stoneMap,chips\//)
 assert.match(shader.fragmentShader,/else\{\s*outgoingLight\*=1\.\+strength/)
 assert.match(shader.fragmentShader,/cliffReady>=1\.&&detailReady>=1\./)
 assert.match(shader.vertexShader,/bedNormal=normalize\(instanceMatrix\[1\].xyz\)/)
 pending.value=1
 assert.equal(shader.uniforms.cliffReady.value,1)
 const original={...ShaderLib.lambert,uniforms:{}}
 rockMaterial().onBeforeCompile(original)
 assert.equal(original.uniforms.cliffColor,undefined)
 assert.doesNotMatch(original.fragmentShader,/cliffSurface/)
 assert.notEqual(material.customProgramCacheKey(),rockMaterial().customProgramCacheKey())
})

test('Cliff strata stay shallow and loose rubble does not cling to a steep wall',()=>{
 const scene=new Scene(),view=new PerspectiveCamera()
 const height=x=>2000+2.8*(x+42000)
 view.position.set(-42000,2100,35000)
 crags(scene,height)(view,'summer')
 const matrix=new Matrix4(),point=new Vector3()
 let slabs=0
 for(const mesh of scene.children){
  if(mesh.name==='Осыпь'){
   assert.equal(mesh.count,0)
   continue
  }
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix)
   const thickness=point.setFromMatrixColumn(matrix,1).length()
   const depth=point.setFromMatrixColumn(matrix,2).length()
   assert.ok(thickness<.41*depth)
   const p=mesh.geometry.attributes.position
   let exposed=false,buried=false
   for(let j=0;j<p.count;j++){
    point.fromBufferAttribute(p,j).applyMatrix4(matrix)
    const gap=point.y-height(point.x)
    exposed||=gap>0
    buried||=gap<0
   }
   assert.ok(exposed&&buried)
   slabs++
  }
 }
 assert.ok(slabs>0)
})

test('Fractured beds in the Dombay gorge tuck their lower seams into the slope',()=>{
 const bytes=readFileSync(new URL('../docs/resort-relief.bin',import.meta.url))
 const {surface}=resortTerrain(Uint8Array.from(bytes).buffer)
 const scene=new Scene(),view=new PerspectiveCamera()
 const x=-87502,z=68002
 view.position.set(x,surface(x,z)+120,z)
 crags(scene,surface)(view,'summer')
 const matrix=new Matrix4(),point=new Vector3()
 let slabs=0,open=0,seated=0
 for(const mesh of scene.children){
  if(mesh.name==='Осыпь')continue
  const {bedInset}=mesh.geometry.attributes
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix)
   const [u,,v]=matrix.elements.slice(12,15)
   if(Math.hypot(u-x,v-z)>140)continue
   slabs++
   const inset=bedInset.getX(i)
   assert.ok(Number.isFinite(inset)&&inset>=0)
   let gap=-Infinity
   for(const p of mesh.geometry.userData.seam){
    // The entire lower ring lies below the shader's transition band.
    assert.ok(p[1]<=.03)
    point.fromArray(p).applyMatrix4(matrix)
    const y=surface(point.x,point.z)
    gap=Math.max(gap,point.y-y)
   }
   if(gap>0)open++
   if(gap-inset<=0)seated++
  }
 }
 assert.ok(slabs>50&&open>20)
 assert.equal(seated,slabs)
})

test('Steep faces form continuous bands of overlapping rock along the contour',()=>{
 const scene=new Scene(),view=new PerspectiveCamera()
 const height=x=>2000+1.4*(x+42000)
 view.position.set(-42000,2100,35000)
 crags(scene,height)(view,'summer')
 const m=new Matrix4(),beds=[]
 for(const mesh of scene.children){
  if(mesh.name==='Осыпь')continue
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,m)
   const pos=new Vector3().setFromMatrixPosition(m)
   const axis=new Vector3().setFromMatrixColumn(m,0)
   beds.push({pos,width:axis.length(),axis:axis.normalize()})
   assert.ok(Math.abs(height(pos.x)-pos.y-.18)<.001)
  }
 }
 // A band is a chain of neighbours with overlapping footprints, not
 // simply a row of nearby points on different sides of the slope.
 const remaining=new Set(beds),along=new Vector3()
 let linked=0
 while(remaining.size){
  const group=[remaining.values().next().value]
  remaining.delete(group[0])
  for(const a of group)for(const b of remaining){
   along.subVectors(b.pos,a.pos)
   const distance=along.length()
   if(distance>.64*(a.width+b.width)||Math.abs(a.axis.dot(b.axis))<.9||
      Math.abs(a.axis.dot(along))<.86*distance)continue
   group.push(b)
   remaining.delete(b)
  }
  if(group.length>=4)linked+=group.length
 }
 assert.ok(linked>beds.length*.5)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {cityParts,terrainTiles,joinRoads,ridgeMask} from '../docs/tiles.js'
import {wingNormals} from '../docs/eagle.js'

test('dynamic wing normals match Three.js including degenerate faces',()=>{
 const g=new T.SphereGeometry(1,28,18),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+Math.sin(i)*.08)
 g.setIndex([...g.index.array,0,0,0])
 g.computeVertexNormals()
 const expected=g.attributes.normal.array.slice()
 wingNormals(g)
 assert.deepEqual(g.attributes.normal.array,expected)
})

test('city cells retain all poses, colours, labels, collision and shadow flags',()=>{
 const g=new T.BoxGeometry(),m=new T.InstancedMesh(g,new T.MeshLambertMaterial(),1500)
 m.castShadow=m.receiveShadow=m.userData.buildingParts=true
 m.userData.labels=[]
 for(let i=0;i<m.count;i++){
  m.setMatrixAt(i,new T.Matrix4().makeTranslation(i,3,i%70))
  m.setColorAt(i,new T.Color(i))
  m.userData.labels.push(i)
 }
 m.computeBoundingSphere()
 const parts=cityParts(m),seen=new Set()
 assert.ok(parts.length>1)
 for(const part of parts){
  assert.ok(part.castShadow&&part.receiveShadow&&part.userData.buildingParts)
  part.userData.labels.forEach((id,j)=>{
   seen.add(id)
   assert.deepEqual(part.instanceMatrix.array.slice(j*16,j*16+16),m.instanceMatrix.array.slice(id*16,id*16+16))
   assert.equal(part.instanceColor.getZ(j),m.instanceColor.getZ(id))
  })
 }
 assert.equal(seen.size,m.count)
})

test('roads share draws without changing triangles, normals or UVs',()=>{
 const group=new T.Group()
 for(let i=0;i<3;i++){
  const g=new T.PlaneGeometry(10,8).translate(i*10,0,0)
  g.setAttribute('color',new T.BufferAttribute(new Float32Array(12),3))
  const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
  mesh.name=i===2?'river':'rail'
  group.add(mesh)
 }
 const vertices=()=>group.children.flatMap(m=>Array.from(m.geometry.index.array,i=>
  Object.values(m.geometry.attributes).flatMap(a=>Array.from(a.array.slice(i*a.itemSize,(i+1)*a.itemSize)))))
 const original=vertices()
 joinRoads(group)
 assert.equal(group.children.length,2)
 assert.deepEqual(vertices(),original)
})

test('land tiles share vertices, keep every face and respect visibility',()=>{
 const scene=new T.Scene(),g=new T.PlaneGeometry(16000,16000,40,40).rotateX(-Math.PI/2)
 const land=new T.Mesh(g),near=new T.Mesh()
 near.visible=false
 scene.add(land)
 const update=terrainTiles(scene,[land],near,[])
 const tiles=scene.children[0].children
 assert.ok(tiles.length>1)
 assert.equal(tiles.reduce((n,m)=>n+m.geometry.index.count,0),g.index.count)
 for(const m of tiles)assert.equal(m.geometry.attributes.position,g.attributes.position)
 const camera=new T.PerspectiveCamera(45,1,.65,124000)
 camera.position.set(0,100,0);camera.updateMatrixWorld()
 update(camera)
 assert.ok(tiles.some(m=>m.visible)&&tiles.some(m=>!m.visible))
 land.visible=false;update(camera)
 assert.ok(tiles.every(m=>!m.visible))
})

test('a skyline gap or high summit prevents ridge culling',()=>{
 const g=new T.PlaneGeometry(3200,3200,160,160).rotateX(-Math.PI/2)
 const near=new T.Mesh(g),mask=ridgeMask(near),camera=new T.PerspectiveCamera()
 camera.position.set(0,10,0)
 const box=new T.Box3(new T.Vector3(-80,0,-4100),new T.Vector3(80,40,-4000))
 mask.update(camera);assert.equal(mask.hidden(box),false)
 for(let i=0;i<=160;i++)g.attributes.position.setY(56*161+i,100)
 mask.update(camera);assert.equal(mask.hidden(box),true)
 box.max.y=1100;assert.equal(mask.hidden(box),false)
 box.max.y=40;g.attributes.position.setY(56*161+80,0)
 mask.update(camera);assert.equal(mask.hidden(box),false)
})

import * as T from './three.module.min.js'

// Road strips already contain world coordinates and baked normals. Join only
// identical opaque surfaces, keeping textured rails separate from ballast.
export function joinRoads(group){
 const bins=new Map()
 for(const mesh of group.children){
  const {geometry:g,material:m}=mesh
  if(!mesh.visible||!mesh.isMesh||mesh.isInstancedMesh||!g.index||!m.isMeshLambertMaterial||(!m.vertexColors&&!m.map)||m.transparent||
     !g.attributes.color||m.side!==T.DoubleSide||mesh.children.length||mesh.castShadow||mesh.receiveShadow||
     mesh.position.lengthSq()||mesh.quaternion.w!==1||!mesh.scale.equals(unit)||Object.keys(mesh.userData).length)continue
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const key=[mesh.name,m.vertexColors,m.map?.uuid,m.color.getHex(),Object.keys(g.attributes).join('.'),Math.floor((min.x+max.x)/6000),Math.floor((min.z+max.z)/6000)].join('/')
  if(!bins.has(key))bins.set(key,[])
  bins.get(key).push(mesh)
 }
 for(const list of bins.values()){
  if(list.length<2)continue
  const first=list[0],merged=new T.BufferGeometry()
  const size=list.reduce((n,m)=>n+m.geometry.attributes.position.count,0)
  for(const [key,a] of Object.entries(first.geometry.attributes)){
   const buffer=new a.array.constructor(size*a.itemSize)
   let offset=0
   for(const mesh of list){
    const src=mesh.geometry.attributes[key].array
    buffer.set(src,offset);offset+=src.length
   }
   merged.setAttribute(key,new T.BufferAttribute(buffer,a.itemSize,a.normalized))
  }
  const indices=new (size>=65535?Uint32Array:Uint16Array)(list.reduce((n,m)=>n+m.geometry.index.count,0))
  let vertex=0,at=0
  for(const {geometry:g} of list){
   const src=g.index.array
   for(let i=0;i<src.length;i++)indices[at++]=vertex+src[i]
   vertex+=g.attributes.position.count
  }
  merged.setIndex(new T.BufferAttribute(indices,1))
  first.geometry=merged
  for(let i=1;i<list.length;i++)group.remove(list[i])
 }
}
const unit=new T.Vector3(1,1,1)

// Keep the original survey intact for height queries and picking. Tile only
// the render index, sharing all vertex attributes (including seam normals).
export function terrainTiles(scene,lands,near,roads){
 const mask=ridgeMask(near)
 const tiles=[]
 for(const land of lands){
  if(!land||land.parent!==scene||!land.geometry.index||land.castShadow||land.position.lengthSq()||
     land.quaternion.w!==1||!land.scale.equals(unit))continue
  const g=land.geometry,src=g.index.array,p=g.attributes.position.array
  const step=land===lands[0]?1600:3800
  const bins=new Map(),cell=new Int32Array(src.length/3)
  for(let i=0;i<src.length;i+=3){
   const v=3*src[i],key=Math.floor(p[v]/step)*1024+Math.floor(p[v+2]/step)
   cell[i/3]=key
   let b=bins.get(key)
   if(!b){b={length:0,box:new T.Box3()};bins.set(key,b)}
   b.length+=3
  }
  for(const b of bins.values()){
   b.index=new src.constructor(b.length);b.offset=0
  }
  const point=new T.Vector3()
  for(let i=0;i<src.length;i+=3){
   const b=bins.get(cell[i/3])
   for(let j=i;j<i+3;j++){
    b.index[b.offset++]=src[j]
    b.box.expandByPoint(point.fromArray(p,3*src[j]))
   }
  }
  scene.remove(land)
  const group=new T.Group()
  group.matrixAutoUpdate=false
  scene.add(group)
  for(const {index,box} of bins.values()){
   const geo=new T.BufferGeometry()
   for(const [key,a] of Object.entries(g.attributes))geo.setAttribute(key,a)
   geo.setIndex(new T.BufferAttribute(index,1))
   geo.boundingBox=box
   geo.boundingSphere=box.getBoundingSphere(new T.Sphere())
   const mesh=new T.Mesh(geo,land.material)
   mesh.receiveShadow=land.receiveShadow
   mesh.userData.staticCity=true;mesh.matrixAutoUpdate=false
   group.add(mesh)
   tiles.push({mesh,land,box})
  }
 }
 for(const group of roads)for(const mesh of group.children){
  if(mesh.isInstancedMesh||!mesh.geometry?.index||!mesh.visible||mesh.castShadow||mesh.children.length||!mesh.material.isMeshLambertMaterial||!mesh.geometry.attributes.color||mesh.position.lengthSq()||mesh.rotation.x||mesh.rotation.y||mesh.rotation.z||!mesh.scale.equals(unit))continue
  mesh.geometry.computeBoundingBox()
  tiles.push({mesh,land:group,box:mesh.geometry.boundingBox})
 }
 const frustum=new T.Frustum(),matrix=new T.Matrix4()
 return camera=>{
  mask.update(camera)
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(const {mesh,land,box} of tiles)mesh.visible=land.visible&&frustum.intersectsBox(box)&&!mask.hidden(box)
 }
}

// Subdivide dense static batches without changing their distance thresholds.
// Each piece keeps its own sphere for the camera and the shadow frustum.
export function cityParts(mesh){
 const g=mesh.geometry
 if((g.index?.count??g.attributes.position.count)*mesh.count<42000)return [mesh]
 const a=mesh.instanceMatrix.array,color=mesh.instanceColor
 const bins=new Map(),step=mesh.boundingSphere.radius>480?235:120
 for(let i=0;i<mesh.count;i++){
  const k=Math.floor(a[16*i+12]/step)*4096+Math.floor(a[16*i+14]/step)
  if(!bins.has(k))bins.set(k,[])
  bins.get(k).push(i)
 }
 if(bins.size===1)return [mesh]
 const parts=[]
 for(const ids of bins.values()){
  const m=new T.InstancedMesh(g,mesh.material,ids.length)
  m.castShadow=mesh.castShadow;m.receiveShadow=mesh.receiveShadow
  m.userData={...mesh.userData}
  if(mesh.userData.labels)m.userData.labels=ids.map(i=>mesh.userData.labels[i])
  m.instanceColor=new T.InstancedBufferAttribute(new color.array.constructor(ids.length*3),3,color.normalized)
  const dst=m.instanceMatrix.array,rgb=m.instanceColor.array
  for(let i=0;i<ids.length;i++){
   const j=ids[i]
   for(let k=0;k<16;k++)dst[i*16+k]=a[j*16+k]
   for(let k=0;k<3;k++)rgb[i*3+k]=color.array[j*3+k]
  }
  m.computeBoundingSphere()
  parts.push(m)
 }
 return parts
}

// For distant meshes, test the top of the entire box against opaque ridges
// on the 20 m city grid. Work in four horizontal projections. Each bin uses
// the lowest vertex of every segment crossing it, never a point sample.
export function ridgeMask(near){
 const lines=Array.from({length:4},()=>new Float64Array(128))
 let eye,active=false
 function update(camera){
  eye=camera.position
  const x=(eye.x-near.position.x)/20+80,z=(eye.z-near.position.z)/20+80
  active=near.visible&&x>3&&x<157&&z>3&&z<157&&eye.y<650&&near.position.x> -4000
  if(!active)return
  const p=near.geometry.attributes.position.array
  for(let face=0;face<4;face++){
   const swap=face>=2,sign=face%2?-1:1,axis=swap?z:x,side=swap?x:z
   const line=lines[face]
   line.fill(-Infinity)
   for(const step of [6,12,24,40,56,74]){
    const i=Math.round(axis)+sign*step
    if(i<1||i>=160)break
    const d=Math.abs(i-axis),stride=swap?3:483,start=(swap?i*161:i)*3+1
    for(let b=0;b<128;b++){
     const lo=Math.floor(side+(b-64)*d/32),hi=Math.ceil(side+(b-63)*d/32)
     if(lo<0||hi>160)continue
     let y=Infinity
     for(let j=lo;j<=hi;j++)y=Math.min(y,p[start+j*stride])
     line[b]=Math.max(line[b],(y-eye.y-2)/(20*d))
    }
   }
  }
 }
 function hidden({min,max}){
  if(!active)return false
  const x0=min.x-eye.x,x1=max.x-eye.x,z0=min.z-eye.z,z1=max.z-eye.z
  const swap=Math.max(z0,-z1)>Math.max(x0,-x1)
  const a=swap?z0:x0,b=swap?z1:x1,l=swap?x0:z0,r=swap?x1:z1
  const d=Math.max(a,-b),far=Math.max(b,-a)
  if(d<1800)return false
  const lo=Math.floor(64+32*l/(l<0?d:far)),hi=Math.floor(64+32*r/(r>0?d:far))
  if(lo<0||hi>=128)return false
  const line=lines[(swap?2:0)+(a<0?1:0)]
  const h=max.y-eye.y,slope=h/(h>0?d:far)+.002
  for(let i=lo;i<=hi;i++)if(line[i]<=slope)return false
  return true
 }
 return {update,hidden}
}

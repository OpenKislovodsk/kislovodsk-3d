import * as T from './three.module.min.js'

// Keep the full set for collisions and shadow passes. Each batch is in
// world coordinates, so a transformed bounding sphere covers the whole tree.
export function visibleTrees(meshes,upload){
 const frustum=new T.Frustum(),matrix=new T.Matrix4(),sphere=new T.Sphere()
 let groups
 function capture(m){
  if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere()
  const bounds=new Float32Array(4*m.count)
  for(let i=0;i<m.count;i++){
   m.getMatrixAt(i,matrix)
   sphere.copy(m.geometry.boundingSphere).applyMatrix4(matrix)
   sphere.center.toArray(bounds,i*4)
   bounds[i*4+3]=sphere.radius+.1
  }
  return {m,bounds,count:m.count,ids:new Int32Array(m.count).fill(-1),
   transforms:m.instanceMatrix.array.slice(0,16*m.count),
   colours:m.instanceColor.array.slice(0,3*m.count)}
 }
 function draw(camera){
  if(!camera&&!groups)return
  if(!groups)groups=meshes.filter(m=>m.count).map(capture)
  if(camera)frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(const {m,count,ids,bounds,transforms,colours} of groups){
   let n=0,changed=false
   for(let i=0;i<count;i++){
    if(camera){
     sphere.center.fromArray(bounds,4*i)
     sphere.radius=bounds[4*i+3]
     if(!frustum.intersectsSphere(sphere))continue
    }
    if(ids[n]!==i){
     ids[n]=i
     for(let j=0;j<16;j++)m.instanceMatrix.array[n*16+j]=transforms[i*16+j]
     for(let j=0;j<3;j++)m.instanceColor.array[n*3+j]=colours[i*3+j]
     changed=true
    }
    n++
   }
   m.count=n
   if(changed)upload(m)
  }
  if(!camera)groups=null
 }
 draw.reset=()=>{groups=null}
 return draw
}

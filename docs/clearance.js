import * as T from './three.module.min.js'

// Sparse 2 m grid of conservative roof and canopy elevations. Tiles are
// allocated only where geometry exists, not for the entire landscape.
export function clearance(scene,blocks,plaza,ring,height){
 const roofs=new Map(),crowns=new Map()
 const key=(i,j)=>(i>>5)*65536+(j>>5)
 const offset=(i,j)=>(i&31)+32*(j&31)
 function stamp(map,x,z,r,b,y){
  if(!Number.isFinite(y)||r-x>1400||b-z>1400)return
  for(let i=Math.floor((x-1)/2);i<=(r+1)/2;i++)
   for(let j=Math.floor((z-1)/2);j<=(b+1)/2;j++){
    const k=key(i,j),o=offset(i,j)
    let grid=map.get(k)
    if(!grid){grid=new Float32Array(1024).fill(-Infinity);map.set(k,grid)}
    if(grid[o]<y)grid[o]=y
   }
 }
 scene.updateMatrixWorld(true)
 const box=new T.Box3(),m=new T.Matrix4(),v=new T.Vector3()
 function instances(obj){
  if(!obj.isInstancedMesh)return
  const g=obj.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  for(let i=0;i<obj.count;i++){
   obj.getMatrixAt(i,m);m.premultiply(obj.matrixWorld)
   box.copy(g.boundingBox).applyMatrix4(m)
   stamp(roofs,box.min.x,box.min.z,box.max.x,box.max.z,box.max.y)
  }
 }
 for(const mesh of [...blocks,ring]){
  const g=mesh.geometry,p=g.attributes.position
  for(let i=0;i<(g.index?.count??p.count);i+=3){
   box.makeEmpty()
   for(let j=i;j<i+3;j++)box.expandByPoint(v.fromBufferAttribute(p,g.index?g.index.getX(j):j).applyMatrix4(mesh.matrixWorld))
   stamp(roofs,box.min.x,box.min.z,box.max.x,box.max.z,box.max.y)
  }
 }
 // Architectural batches and individual meshes of the resort.
 for(const obj of scene.children)if(obj.isInstancedMesh&&obj.instanceColor)instances(obj)
 plaza.site.traverse(obj=>{
  if(obj.isInstancedMesh)instances(obj)
  else if(obj.isMesh){
   box.setFromObject(obj)
   stamp(roofs,box.min.x,box.min.z,box.max.x,box.max.z,box.max.y)
  }
 })
 // The drawn meshes use triangular faces. On a saddle their surface can
 // rise above the bilinear DEM sample, especially on the coarse outer grid.
 function surface(x,z,step){
  const u=Math.floor(x/step)*step,v=Math.floor(z/step)*step
  const a=(x-u)/step,b=(z-v)/step
  const p=height(u+step,v),q=height(u,v+step)
  return a+b<=1?height(u,v)*(1-a-b)+p*a+q*b:height(u+step,v+step)*(a+b-1)+p*(1-b)+q*(1-a)
 }
 function floorAt(x,z,trees){
  const i=Math.floor(x/2),j=Math.floor(z/2),k=key(i,j),o=offset(i,j)
  return Math.max(height(x,z)+8,surface(x,z,20)+2.6,surface(x,z,40)+2.6,(roofs.get(k)?.[o]??-Infinity)+2.5,trees?(crowns.get(k)?.[o]??-Infinity)+2.5:-Infinity)
 }
 return {
  reset:()=>crowns.clear(),
  crown(x,z,r,y){stamp(crowns,x-r,z-r,x+r,z+r,y)},
  ground:(x,z)=>surface(x,z,20)+.05,
  blocked(x,z){
   if(!(x>=-6050&&x<=6820&&z>=-7300&&z<=6250))return true
   const i=Math.floor(x/2),j=Math.floor(z/2)
   return (roofs.get(key(i,j))?.[offset(i,j)]??-Infinity)>surface(x,z,20)+.45
  },
  floorAt,
  swept(x,z,u,w,trees){
   let y=floorAt(u,w,trees)
   const d=Math.hypot(u-x,w-z)
   if(d<.001)return y
   const dx=(u-x)/d,dz=(w-z)/d
   for(let s=1;s<d;s++)y=Math.max(y,floorAt(x+s*dx,z+s*dz,trees))
   for(let s=2;s<=54;s+=2)y=Math.max(y,floorAt(u+s*dx,w+s*dz,trees)-s*.54)
   return y
  }
 }
}

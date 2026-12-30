import {inHoneyDetail,honeyDetailStep} from './honeyTerrain.js?v=21200'
import * as T from './three.module.min.js'
import {sparseGrid} from './sparse-grid.js?v=2125'

// The drawn meshes use triangular faces. On a saddle their surface can
// rise above the bilinear DEM sample, especially on the coarse outer grid.
export function terrainSurface(height,x,z,step=20){
 const u=Math.floor(x/step)*step,v=Math.floor(z/step)*step
 const a=(x-u)/step,b=(z-v)/step
 const p=height(u+step,v),q=height(u,v+step)
 return a+b<=1?height(u,v)*(1-a-b)+p*a+q*b:height(u+step,v+step)*(a+b-1)+p*(1-b)+q*(1-a)
}

// Sparse 2 m grid of conservative roof and canopy elevations. Tiles are
// allocated only where geometry exists, not for the entire landscape.
export function clearance(scene,blocks,plaza,ring,height,decks,viaducts=[],honey,river){
 const roofs=sparseGrid(),crowns=sparseGrid()
 const key=(i,j)=>(i>>5)*65536+(j>>5)
 const offset=(i,j)=>(i&31)+32*(j&31)
 function stamp(map,x,z,r,b,y,footprint){
  if(!Number.isFinite(y)||r-x>1400||b-z>1400)return
  for(let i=Math.floor((x-1)/2);i<=(r+1)/2;i++)
   for(let j=Math.floor((z-1)/2);j<=(b+1)/2;j++){
    if(footprint&&!footprint(i*2+1,j*2+1))continue
    map.raise(key(i,j),offset(i,j),y)
   }
 }
 scene.updateMatrixWorld(true)
 const box=new T.Box3(),m=new T.Matrix4(),v=new T.Vector3()
 let scratch=new Float32Array(16384)
 function instances(obj,resort=false){
  if(!obj.isInstancedMesh)return
  const g=obj.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const {peek}=obj.instanceMatrix
  if(peek&&scratch.length<obj.instanceMatrix.count*16)scratch=new Float32Array(obj.instanceMatrix.count*16)
  const matrices=peek?peek(scratch.subarray(0,obj.instanceMatrix.count*16)):obj.instanceMatrix.array
  for(let i=0;i<obj.count;i++){
   m.fromArray(matrices,i*16);m.premultiply(obj.matrixWorld)
   box.copy(g.boundingBox).applyMatrix4(m)
   // Long rotated wings used to block large empty triangles of courtyard.
   // Intersect each candidate cell (plus one metre) with the two local axes.
   let footprint
   // The long rotated roof of the congress centre otherwise stamps
   // its bounding rectangle across the crossing on Pobedy.
   const congress=Math.abs(m.elements[12]+70)<60&&Math.abs(m.elements[14]+1373)<110
   if((resort||congress)&&g.type==='BoxGeometry'&&(box.max.x-box.min.x>6||box.max.z-box.min.z>6)){
    const e=m.elements
    if(Math.abs(e[1])+Math.abs(e[9])<1e-5){
     const a=e[0],b=e[2],c=e[8],d=e[10],x=e[12],z=e[14]
     const w=(a*a+b*b)/2+2*(Math.abs(a)+Math.abs(b))
     const h=(c*c+d*d)/2+2*(Math.abs(c)+Math.abs(d))
     footprint=(u,v)=>Math.abs(a*(u-x)+b*(v-z))<=w&&Math.abs(c*(u-x)+d*(v-z))<=h
    }
   }
   stamp(roofs,box.min.x,box.min.z,box.max.x,box.max.z,box.max.y,footprint)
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
  if(obj.isInstancedMesh)instances(obj,true)
  // Additive lamp halos are wide ground decals, not obstacles.
  else if(obj.isMesh&&obj.material.blending!==T.AdditiveBlending){
   box.setFromObject(obj)
   stamp(roofs,box.min.x,box.min.z,box.max.x,box.max.z,box.max.y)
  }
 })
 // The city, the roads and the mountain valleys together touch about 80 000
 // tiles, most of them with a few occupied cells.
 roofs.pack()
 const surface=(x,z,step)=>terrainSurface(height,x,z,step)
 const ground=(x,z)=>honey?.at(x,z)?.y??decks?.deck(x,z)??surface(x,z,inHoneyDetail(x,z)?honeyDetailStep:20)+.05
 function floorAt(x,z,trees){
  const i=Math.floor(x/2),j=Math.floor(z/2),k=key(i,j),o=offset(i,j)
  return Math.max(height(x,z)+8,surface(x,z,20)+2.6,surface(x,z,40)+2.6,(roofs.get(k,o)??-Infinity)+2.5,trees?(crowns.get(k,o)??-Infinity)+2.5:-Infinity)
 }
 return {
  // Actual obstacle tops, without the safety margins used by aircraft.
  support(x,z,trees=false){
   const i=Math.floor(x/2),j=Math.floor(z/2),k=key(i,j),o=offset(i,j)
   return Math.max(roofs.get(k,o)??-Infinity,trees?crowns.get(k,o)??-Infinity:-Infinity)
  },
  reset:()=>crowns.clear(),
  crown(x,z,r,y){stamp(crowns,x-r,z-r,x+r,z+r,y)},
  ground,
  blocked(x,z,onRoad=false){
   if(!(x>=-6050&&x<=6820&&z>=-7300&&z<=6250||x>=-11360&&x< -6050&&z>=-400&&z<=3600))return true
   const honeyBridge=honey?.at(x,z,.7)
   if(honeyBridge)return !honeyBridge.walk
   const open=decks?.passage(x,z)
   if(open!==undefined)return !open
   if(river?.(x,z))return true
   // The overhead rail deck still blocks flight but not the street under it.
   for(const b of viaducts){
    if(b.lift||Math.abs(x-b.x)>40||Math.abs(z-b.z)>40)continue
    const u=x-b.x,v=z-b.z
    if(Math.abs(u*b.dx+v*b.dz)<b.half-2.5&&Math.abs(u*b.dz-v*b.dx)<(b.z===-4720?16:6))return false
   }
   // The vehicle already checks solid walls. A roof or awning above the
   // carriageway must not close the lane below it.
   if(onRoad)return false
   const i=Math.floor(x/2),j=Math.floor(z/2)
   return (roofs.get(key(i,j),offset(i,j))??-Infinity)>surface(x,z,20)+.45
  },
  // Map orbit, zoom and restored views can approach a facade from any
  // direction. Blend roof clearance in before the near plane reaches it.
  // No forward sweep here: orbit positions are independent of input speed.
  orbitFloor(x,z,close=0,buildings=true){
   const high=height(x,z)+8
   const base=close?T.MathUtils.lerp(high,ground(x,z)+1.4,close):high
   if(!buildings)return base
   const u=Math.floor(x/2),v=Math.floor(z/2),margin=2.5-1.6*close
   const ramp=9-6*close
   let y=base
   for(let i=u-5;i<=u+5;i++)for(let j=v-5;j<=v+5;j++){
    const roof=roofs.get(key(i,j),offset(i,j))
    if(!(roof+margin>y))continue
    const dx=Math.max(0,Math.abs(x-2*i-1)-1),dz=Math.max(0,Math.abs(z-2*j-1)-1)
    const blend=1-T.MathUtils.smoothstep(Math.hypot(dx,dz),1,ramp)
    y=Math.max(y,base+(roof+margin-base)*blend)
   }
   return y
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

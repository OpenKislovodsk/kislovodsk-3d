import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=2125'

// Use the original survey spacing for the national park and Bashkir loop
// even outside the moving street texture. Patch borders lie on the 40 m grid.
const patches=[[-800,4000,-800,2400],[1680,2160,-1680,-1240],[-2520,-1920,-1800,-1040]]
export const parkGrid=(x,z)=>patches.some(([l,r,t,b])=>x>=l&&x<=r&&z>=t&&z<=b)

export function citySurface(vertex){
 const coarse=new T.PlaneGeometry(16000,16000,400,400).rotateX(-Math.PI/2).translate(0,0,-1000)
 const details=patches.map(([l,r,t,b])=>new T.PlaneGeometry(r-l,b-t,(r-l)/20,(b-t)/20)
  .rotateX(-Math.PI/2).translate((l+r)/2,0,(t+b)/2))
 const count=details.reduce((n,g)=>n+g.attributes.position.count,coarse.attributes.position.count)
 const pos=new T.BufferAttribute(new Float32Array(3*count),3)
 const uv=new T.BufferAttribute(new Float32Array(2*pos.count),2)
 const indexCount=details.reduce((n,g)=>n+g.index.count*3/4,coarse.index.count)
 const indices=new Uint32Array(indexCount)
 let n=0,start=0
 for(const [j,grid] of [coarse,...details].entries()){
  const [left,right,top,bottom]=patches[j-1]??[]
  const p=grid.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i)
   const edge=x===left||x===right||z===top||z===bottom
   // Midpoints on a shared edge must lie on the adjacent coarse triangle.
   const y=start&&edge?terrainSurface(vertex,x,z,40):vertex(x,z)
   pos.setXYZ(start+i,x,y,z)
   uv.setXY(start+i,.5+x/16000,.5-(z+1000)/16000)
  }
  const src=grid.index.array
  for(let i=0;i<src.length;i+=6){
   const a=src[i]
   if(!start&&parkGrid(p.getX(a)+20,p.getZ(a)+20))continue
   for(let j=0;j<6;j++)indices[n++]=start+src[i+j]
  }
  start+=p.count
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',pos);geo.setAttribute('uv',uv)
 geo.setIndex(new T.BufferAttribute(indices,1))
 geo.computeVertexNormals()
 return geo
}

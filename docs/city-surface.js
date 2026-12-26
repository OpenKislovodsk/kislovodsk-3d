import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=521'

// Keep the park at its native survey spacing even outside the moving
// street texture. The rest of the city retains the original 40 m mesh.
const left=-800,right=4000,top=-800,bottom=2400
export const parkGrid=(x,z)=>x>=left&&x<=right&&z>=top&&z<=bottom

export function citySurface(vertex){
 const coarse=new T.PlaneGeometry(16000,16000,400,400).rotateX(-Math.PI/2).translate(0,0,-1000)
 const park=new T.PlaneGeometry(right-left,bottom-top,(right-left)/20,(bottom-top)/20)
 park.rotateX(-Math.PI/2).translate((left+right)/2,0,(top+bottom)/2)
 const offset=coarse.attributes.position.count
 const pos=new T.BufferAttribute(new Float32Array(3*(offset+park.attributes.position.count)),3)
 const uv=new T.BufferAttribute(new Float32Array(2*pos.count),2)
 const indices=new Uint32Array(coarse.index.count+park.index.count*3/4)
 let n=0
 for(const grid of [coarse,park]){
  const start=grid===park?offset:0,p=grid.attributes.position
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
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',pos);geo.setAttribute('uv',uv)
 geo.setIndex(new T.BufferAttribute(indices,1))
 geo.computeVertexNormals()
 return geo
}

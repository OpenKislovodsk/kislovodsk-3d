import * as T from './three.module.min.js'
import {carriageway} from './crosswalks.js?v=2125'

// A single repeating slab with a recessed joint and a lighter bevel.
function pavingTexture(){
 const size=64,rgba=new Uint8Array(size*size*4)
 for(let z=0;z<size;z++)for(let x=0;x<size;x++){
  const i=(z*size+x)*4
  const joint=x===0||z===0
  const tone=joint?155:x===1||z===1?250:221+(x*19+z*37+x*z*3)%19
  rgba.set([tone,tone,tone,255],i)
 }
 const map=new T.DataTexture(rgba,size,size)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}

// Only connect to existing paths and the paved strip along a surfaced
// street. The outer edge is 97 cm beyond the carriageway in road-paint.js.
export function entrancePaths(entrances,paths,streets,ground,blocked){
 const paving=paths.filter(([w,,a])=>w>=1&&a.length>=4)
 for(const {w,name,curve,walk} of streets.values()){
  if(!walk&&w>=4.5&&name)paving.push([w+1.94,name,curve])
 }
 const paved=carriageway({r:paving},0,1)
 const positions=[],indices=[],colors=[],uv=[]
 const stone=new T.Color('#bcb6a9'),edge=new T.Color('#9a968b')
 const step=.5,half=.78
 for(const {x,z,dx,dz} of entrances){
  // Start inside the outer tread. Try short forward routes first, then
  // a diagonal across the lawn. Do not add a dead end to an isolated door.
  let best
  for(const turn of [0,-.35,.35,-.72,.72,-1.05,1.05]){
   const sin=Math.sin(turn),cos=Math.cos(turn)
   const u=dx*cos-dz*sin,v=dz*cos+dx*sin
   const startX=x-1.29*dz,startZ=z+1.29*dx
   // A diagonal approach reaches the sidewalk at different distances
   // on the two sides. Measure both edges against the pavement mask.
   function contact(side){
    const a=startX+side*u*half,b=startZ+side*v*half
    for(let i=1;i<=200;i++){
     const reach=i*.1,px=a-v*reach,pz=b+u*reach
     if(paved(px,pz))return reach
    }
   }
   const left=contact(-1),right=contact(1)
   if(!left||!right||Math.min(left,right)<.8||Math.abs(left-right)>3)continue
   const count=Math.ceil(Math.max(left,right)/step)
   if(best&&count>=best.length-1)continue
   const rows=[]
   for(let i=0;i<=count;i++){
    const t=i/count
    const sx=i?u:dx,sz=i?v:dz
    const lx=startX-sx*half-v*left*t,lz=startZ-sz*half+u*left*t
    const rx=startX+sx*half-v*right*t,rz=startZ+sz*half+u*right*t
    if(blocked(lx,lz)||blocked(rx,rz)||blocked((lx+rx)/2,(lz+rz)/2))break
    const l=ground(lx,lz),r=ground(rx,rz)
    if(!Number.isFinite(l+r)||Math.abs(l-r)>.3)break
    const prev=rows.at(-1)
    if(prev&&Math.max(Math.abs(l+.045-prev[1]),Math.abs(r+.045-prev[4]))>.1)break
    rows.push([lx,l+.045,lz,rx,r+.045,rz])
   }
   if(rows.length!==count+1)continue
   const [lx,,lz,rx,,rz]=rows[count]
   if(paved((lx+rx)/2,(lz+rz)/2))best=rows
  }
  if(!best)continue
  // Two edge strips bound the slabs. Every row follows the local ground,
  // so the path stays attached across the triangles of the street mesh.
  for(let i=0;i<best.length;i++){
   const row=best[i],start=positions.length/3
   for(const t of [0,.065,.935,1]){
    for(let j=0;j<3;j++)positions.push(row[j]+t*(row[j+3]-row[j]))
    uv.push(3*t,i)
    const color=t===0||t===1?edge:stone
    colors.push(color.r,color.g,color.b)
   }
   if(i)for(let j=0;j<3;j++){
    const a=start+j
    indices.push(a-4,a,a-3,a-3,a,a+1)
   }
  }
 }
 if(!indices.length)return
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true,map:pavingTexture()}))
 mesh.name='Подходы к подъездам'
 mesh.receiveShadow=true
 return mesh
}

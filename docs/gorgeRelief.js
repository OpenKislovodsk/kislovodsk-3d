import * as T from './three.module.min.js'
import {rockFaces} from './gorge-lines.js?v=3'

const {sin,cos}=Math
// The centres, aspect and gradient come from the elevation grid. Keep the
// ends and the foot of each exposure inside the slope to avoid open edges.
export function gorgeCliffs(scene,height,material){
 const positions=[],colors=[],indices=[]
 const limestone=new T.Color('#c1b394'),ochre=new T.Color('#997c58')
 const shade=new T.Color('#665e4e'),moss=new T.Color('#74815c'),color=new T.Color()
 const rows=14,faces=new Map()
 const cell=(x,z)=>Math.floor(x/64)*4096+Math.floor(z/64)
 for(let i=0;i<rockFaces.length;i+=4){
  const [x,z,angle,slope]=rockFaces.slice(i,i+4)
  const dx=cos(angle),dz=sin(angle)
  const width=20+4*sin(x*.3+z*.47)
  // The contour stays inside the original rock footprint. Vary the
  // fracture lines and the depth of each exposed layer independently.
  const phase=x*.16+z*.09
  const start=indices.length
  for(let u=x-32;u<=x+32;u+=64)for(let v=z-32;v<=z+32;v+=64){
   const key=cell(u,v)
   if(!faces.has(key))faces.set(key,[])
   faces.get(key).push(start)
  }
  for(let j=0;j<=16;j++){
   const u=(j/8-1)*width
   const edge=sin(j*Math.PI/16)**.38
   const ridge=sin(u*.48+z)+.6*cos(u*.17+x)
   const cx=x-u*dz,cz=z+u*dx
   const top=height(cx+10*dx,cz+10*dz)+edge*(2+2.5*slope+ridge)
   const foot=height(cx-14*dx,cz-14*dz)-2
   for(let k=0;k<rows;k++){
    const t=k/(rows-1)
    const notch=sin(t*18+u*.25)+.4*cos(k*3+z)
    const ledge=k===3||k===8||k===11
    const seam=sin(u*.42+phase+t*3.8)
    const fracture=Math.max(0,sin(u*.31-phase+.64*sin(t*5)))**10
    const shelf=ledge?1.25+.38*seam+.22*cos(phase+u*.23):0
    const offset=k===0?-14:k===1?-9:k===rows-1?16:
     .7*ridge+.42*notch+6*t-6+shelf-.94*fracture
    const px=cx+offset*dx,pz=cz+offset*dz
    const ground=height(px,pz)
    const layer=T.MathUtils.lerp(foot,top,Math.min(1,(k-1)/(rows-3)))
    const relief=.46*seam+.32*notch-.78*fracture
    const y=k===rows-1||k===0?ground-3:T.MathUtils.lerp(ground-2,layer+relief,edge)
    const index=positions.length/3
    positions.push(px,y,pz)
    color.copy(limestone).lerp(ochre,.3+.24*sin(y*.7+z))
    color.lerp(shade,.31+.13*notch+.13*cos(u*1.13)+(ledge?.15:0)+.19*fracture)
    color.lerp(moss,k>=rows-2?.64:.38*(1-edge))
    colors.push(color.r,color.g,color.b)
    if(j&&k)indices.push(index-rows-1,index-rows,index-1,index-1,index-rows,index)
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,material)
 mesh.name='Скальные выходы Берёзовского и Аликоновского ущелий'
 mesh.castShadow=mesh.receiveShadow=true
 // A tree may sit on a ledge above the DEM. Sample the visible triangles
 // from the same mesh and exclude exposed, nearly vertical rock faces.
 const p=geometry.attributes.position.array
 const faceSize=16*(rows-1)*6
 mesh.userData.treeGround=(x,z,ground)=>{
  const nearby=faces.get(cell(x,z))
  if(!nearby)return ground
  let top=ground,steep=false
  for(const start of nearby)for(let i=start;i<start+faceSize;i+=3){
   const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3
   const ux=p[b]-p[a],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vz=p[c+2]-p[a+2]
   const det=ux*vz-uz*vx
   if(Math.abs(det)<.0001)continue
   const dx=x-p[a],dz=z-p[a+2]
   const u=(dx*vz-dz*vx)/det,v=(dz*ux-dx*uz)/det
   if(u<0||v<0||u+v>1)continue
   const uy=p[b+1]-p[a+1],vy=p[c+1]-p[a+1]
   const y=p[a+1]+u*uy+v*vy
   if(y<=top)continue
   top=y
   steep=Math.hypot(uy*vz-uz*vy,ux*vy-uy*vx)>Math.abs(det)*1.08
  }
  return steep?undefined:top
 }
 scene.add(mesh)
 return mesh
}

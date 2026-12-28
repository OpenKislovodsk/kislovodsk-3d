import * as T from './three.module.min.js'

// Dimensions in local metres. Both equilateral beds share a centre and a
// central planting. Alternating vertices belong to different triangles.
export const parterreRadius=5.12
export function beds(radius){
 const points=Array.from({length:6},(_,i)=>new T.Vector2(
  radius*Math.sin(i*Math.PI/3),-radius*Math.cos(i*Math.PI/3)))
 return [0,1].map(side=>[0,2,4].map(i=>points[i+side]))
}

export function parterre(garden,lamps){
 const plot=new T.Group(),flowers=new T.Group(),trim=new T.Group()
 plot.name='Цветник · два треугольника'
 plot.position.set(51,.53,31)
 flowers.name='Тюльпаны'
 garden.add(plot)
 plot.add(flowers,trim)
 const line=new T.MeshBasicMaterial({color:0xffda8d,toneMapped:false})
 const soil=new T.MeshLambertMaterial({color:0x50402a})
 const mats=new T.MeshLambertMaterial()
 const leaves=new T.IcosahedronGeometry(.5,0)
 const bud=new T.LatheGeometry([[0,0],[.31,.04],[.5,.42],[.44,.91],[.29,1],[.25,.69],[0,.54]].map(([x,y])=>new T.Vector2(x,y)),7)
 const groups=new Map()
 const dummy=new T.Object3D()
 let seed=173
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 function part(parent,geo,x,y,z,w,h,d,angle,lean,color){
  dummy.position.set(x,y,z)
  dummy.scale.set(w,h,d)
  dummy.rotation.set(0,angle,lean,'YXZ')
  dummy.updateMatrix()
  if(!groups.has(geo))groups.set(geo,{parent,parts:[]})
  groups.get(geo).parts.push([dummy.matrix.clone(),new T.Color(color)])
 }
 // Two overlapping planting beds, each with its own clipped evergreen edge.
 // The small vertical offset avoids coplanar surfaces in the central hexagon.
 const radius=parterreRadius
 const frame=new T.BoxGeometry(),foliage=leaves.clone()
 const stems=new T.CylinderGeometry(.5,.5,1,4)
 const paths=beds(radius)
 for(const [side,triangle] of paths.entries()){
  const shape=new T.Shape(triangle)
  const bed=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.11,bevelEnabled:false}),soil)
  bed.rotation.x=Math.PI/2
  bed.position.y=.12+.008*side
  bed.receiveShadow=true
  plot.add(bed)
  for(let i=0;i<3;i++){
   const a=triangle[i],b=triangle[(i+1)%3],len=a.distanceTo(b)
   const yaw=Math.atan2(a.y-b.y,b.x-a.x)
   const x=(a.x+b.x)*.5,z=(a.y+b.y)*.5
   part(plot,frame,x,.205+side*.014,z,len+.12,.21,.31,yaw,0,'#3b5e29')
   const strip=new T.Mesh(new T.BoxGeometry(len,.035,.052),line)
   strip.position.set(51+x,1.00+side*.015,31+z)
   strip.rotation.y=yaw
   lamps.add(strip)
   for(let j=0;j<44;j++){
    const v=a.clone().lerp(b,j/44)
    part(trim,foliage,v.x,.235+rnd()*.07,v.y,.5,.28+rnd()*.09,.4,yaw,rnd()*.4,
     ['#446e32','#557936','#739144'][j%3])
   }
  }
 }
 // A staggered lattice fills the union once, including the intersections.
 for(let j=-19;j<=19;j++)for(let i=-17;i<=17;i++){
  const x=(i+(j&1)*.5)*.277+.078*(rnd()-.5),z=j*.25+.082*(rnd()-.5)
  // Leave both perimeter bands clear, including the six inside segments.
  const margins=paths.map(tri=>Math.min(...tri.map(v=>(x*v.x+z*v.y)/radius+radius/2)))
  if(Math.max(...margins)<.22||margins.some(m=>Math.abs(m)<.22))continue
  const h=.36+rnd()*.21,angle=rnd()*Math.PI*2
  part(flowers,stems,x,h*.5+.12,z,.019,h,.019,0,0,'#507435')
  for(const sign of [-1,1]){
   part(flowers,leaves,x+.087*sign*Math.cos(angle),.24,z-.087*sign*Math.sin(angle),
    .105,.4,.145,angle,-sign*.56,rnd()<.5?'#5e853a':'#77964a')
  }
  part(flowers,bud,x,h+.095,z,.145,.163,.145,angle,(rnd()-.5)*.41,
   ['#df5149','#f3ca58','#fff4dc','#cb6574'][Math.floor(rnd()*4)])
 }
 for(const [geo,{parent,parts}] of groups){
  const m=new T.InstancedMesh(geo,mats,parts.length)
  parts.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)})
  m.receiveShadow=true
  parent.add(m)
 }
 return (distance2,night,snow)=>{
  trim.visible=distance2<220**2
  flowers.visible=distance2<245**2&&snow<.95
  flowers.scale.y=1-.8*snow
  line.visible=night>.05&&distance2<360**2
  line.color.set(0xffda8d).multiplyScalar(.4+.84*night)
 }
}

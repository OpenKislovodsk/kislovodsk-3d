import * as T from './three.module.min.js'

// Rings along a curved centre line. Each section specifies centre, half-width
// and depth. The side vector stays parallel to X for sagittal profiles.
export function sculpt({add}){
 const V=T.Vector3
 function loft(parent,color,sections,sides=24,steps=4){
  const path=new T.CatmullRomCurve3(sections.map(([x,y,z])=>new V(x,y,z)),false,'catmullrom')
  const radii=new T.CatmullRomCurve3(sections.map(([,,,w,h])=>new V(w,h,0)),false,'catmullrom')
  const points=[],indices=[],count=(sections.length-1)*steps
  for(let i=0;i<=count;i++){
   const t=i/count,p=path.getPoint(t),dir=path.getTangent(t),r=radii.getPoint(t)
   const depth=new V(1,0,0).cross(dir).normalize(),side=dir.clone().cross(depth)
   for(let j=0;j<sides;j++){
    const a=2*Math.PI*j/sides,k=points.length/3,next=j+1===sides?k+1-sides:k+1
    points.push(...p.clone().addScaledVector(side,Math.cos(a)*Math.max(.001,r.x)).addScaledVector(depth,Math.sin(a)*Math.max(.001,r.y)).toArray())
    if(i)indices.push(k-sides,k,next,next,next-sides,k-sides)
   }
  }
  for(let i=1,b=count*sides;i<sides-1;i++)indices.push(0,i,i+1,b,b+i+1,b+i)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(indices);g.computeVertexNormals();add(parent,g,color,0,0,0)
 }
 function tube(parent,color,path,r,steps=16,n=8){
  const curve=new T.CatmullRomCurve3(path.map(p=>new V(...p)))
  add(parent,new T.TubeGeometry(curve,steps,r,n),color,0,0,0)
 }
 function ring(parent,color,x,y,z,r,w,axis='x',steps=40,n=8){
  const g=new T.TorusGeometry(r,w,n,steps)
  if(axis==='x')g.rotateY(Math.PI/2)
  if(axis==='y')g.rotateX(Math.PI/2)
  add(parent,g,color,x,y,z)
 }
 return {loft,tube,ring}
}

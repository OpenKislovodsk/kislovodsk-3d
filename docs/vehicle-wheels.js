import * as T from './three.module.min.js'

// GLBs bake every part into one indexed mesh, but their wheels remain
// disconnected from the body. Bind each compact wheel assembly to the axle
// without changing the GLB or splitting the batch into additional draw calls.
export function bindVehicleWheels(geometry,[,length,,width]){
 const p=geometry.attributes.position,triangles=geometry.index.array
 const parent=Int32Array.from({length:p.count},(_,i)=>i)
 function root(i){
  while(parent[i]!==i){
   parent[i]=parent[parent[i]]
   i=parent[i]
  }
  return i
 }
 for(let i=0;i<triangles.length;i+=3){
  const a=root(triangles[i])
  parent[root(triangles[i+1])]=a
  parent[root(triangles[i+2])]=a
 }
 const groups=new Map()
 for(let i=0;i<p.count;i++){
  const id=root(i)
  parent[i]=id
  let g=groups.get(id)
  if(!g)groups.set(id,g={x0:Infinity,x1:-Infinity,y0:Infinity,y1:-Infinity,z0:Infinity,z1:-Infinity,count:0})
  const x=p.getX(i)*length,y=p.getY(i)*length,z=p.getZ(i)*length
  g.x0=Math.min(x,g.x0);g.x1=Math.max(x,g.x1)
  g.y0=Math.min(y,g.y0);g.y1=Math.max(y,g.y1)
  g.z0=Math.min(z,g.z0);g.z1=Math.max(z,g.z1)
  g.count++
 }
 const pivots=[]
 for(const side of [-1,1])for(const axle of [-1,1]){
  const parts=[...groups.values()].filter(g=>
   g.y1<.98&&(side<0?g.x1<-.20*width:g.x0>.20*width)&&
   (axle<0?g.z1<-.095*length:g.z0>.095*length))
  let tyre,best=0
  for(const g of parts){
   const dy=g.y1-g.y0,dz=g.z1-g.z0
   if(g.count<12||g.y0>.085||dy<.32||dz<.32||g.x1-g.x0>.46||Math.abs(dy-dz)>.105)continue
   const score=Math.min(dy,dz)-1.5*g.y0
   if(score>best){best=score;tyre=g}
  }
  if(!tyre){pivots.push(null);continue}
  const y=(tyre.y0+tyre.y1)*.5,z=(tyre.z0+tyre.z1)*.5
  const radius=Math.max(tyre.y1-tyre.y0,tyre.z1-tyre.z0)*.5
  const pivot=[y/length,z/length,1/radius]
  pivots.push(pivot)
  for(const g of parts){
   // Include segmented tread, hub and spokes. A wheel arch is taller or
   // farther inboard than the circular assembly and remains on the body.
   if(g.y0<y-radius-.07||g.y1>y+radius+.035||g.z0<z-radius-.055||g.z1>z+radius+.055||
      g.x0<tyre.x0-.31||g.x1>tyre.x1+.31||g.x1-g.x0>.5)continue
   g.pivot=pivot
   g.tyre=g===tyre
  }
 }
 if(pivots.some(Boolean)){
  const attribute=new T.Float32BufferAttribute(new Float32Array(p.count*3),3)
  // Reject trim and fender pieces that fit the rectangular bounds but
  // extend beyond the circular wheel when it starts turning.
  for(let i=0;i<p.count;i++){
   const g=groups.get(parent[i])
   if(!g.pivot||g.tyre)continue
   const [y,z,r]=g.pivot,reach=(1/r+.064)/length
   if((p.getY(i)-y)**2+(p.getZ(i)-z)**2>reach*reach)g.pivot=null
  }
  for(let i=0;i<p.count;i++){
   const pivot=groups.get(parent[i]).pivot
   if(pivot)attribute.setXYZ(i,...pivot)
  }
  geometry.setAttribute('wheelPivot',attribute)
 }
 return pivots
}

export function animateVehicleWheels(material){
 const compile=material.onBeforeCompile
 material.onBeforeCompile=shader=>{
  compile.call(material,shader)
  shader.vertexShader=`attribute vec3 wheelPivot;
attribute float wheelTravel;
`+shader.vertexShader
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
    float wheelPhase = wheelTravel * wheelPivot.z;
    float wheelCos = cos(wheelPhase), wheelSin = sin(wheelPhase);
    mat2 wheelTurn = mat2(wheelCos, wheelSin, -wheelSin, wheelCos);
    objectNormal.yz = wheelTurn * objectNormal.yz;
#ifdef USE_TANGENT
    objectTangent.yz = wheelTurn * objectTangent.yz;
#endif`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>
    transformed.yz = wheelPivot.xy + wheelTurn * (transformed.yz - wheelPivot.xy);`)
 }
 const program=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>program+'-wheel-v1'
}

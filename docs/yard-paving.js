import * as T from './three.module.min.js'

export function yardPaving(scene,height){
 const ground=(x,z)=>{
  const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
  const p=height(u+20,v),q=height(u,v+20)
  return .05+(a+b<=1?height(u,v)*(1-a-b)+p*a+q*b:height(u+20,v+20)*(a+b-1)+p*(1-b)+q*(1-a))
 }
 function paving(name,point,rectangles,color,lift=.075){
  const positions=[],indices=[]
  for(const [u0,u1,v0,v1] of rectangles){
   const start=positions.length/3,n=Math.ceil((u1-u0)/2),m=Math.ceil((v1-v0)/2)
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const [x,z]=point(u0+(u1-u0)*i/n,v0+(v1-v0)*j/m)
    positions.push(x,ground(x,z)+lift,z)
    if(i<n&&j<m){
     const k=start+j*(n+1)+i
     indices.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)
    }
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color,polygonOffset:true,polygonOffsetFactor:-1}))
  mesh.name=name;mesh.receiveShadow=true;scene.add(mesh)
 }
 return paving
}

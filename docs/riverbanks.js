// A metre grid would be expensive over the entire city. Index only the
// painted channel segments, then test the distance to the closest bank.
const {min,max,floor,ceil,hypot}=Math
const tile=32
const key=(i,j)=>i*2048+j

export function riverPalette(name){
 if(!name)return [['#827e62',2.2],['#769799',1.08],['#709696',.58]]
 if(name==='Аликоновка')return [['#827e62',7.4],['#769799',5.1],['#709696',2.5]]
 if(name==='Ольховка')return [['#7b7a68',7.15],['#5c746b',5.3],['#526d65',3.8]]
 return [['#8b8971',8.4],['#54aac8',6],['#517e82',3.6]]
}

export function riverBarrier(streams,honeyRivers=[]){
 const grid=new Map()
 function segment(x,z,X,Z,radius){
  const dx=X-x,dz=Z-z,length2=dx*dx+dz*dz
  if(!length2)return
  const edge={x,z,dx,dz,length2,radius2:radius*radius}
  for(let i=floor((min(x,X)-radius)/tile);i<=floor((max(x,X)+radius)/tile);i++){
   for(let j=floor((min(z,Z)-radius)/tile);j<=floor((max(z,Z)+radius)/tile);j++){
    const k=key(i,j)
    if(!grid.has(k))grid.set(k,[])
    grid.get(k).push(edge)
   }
  }
 }
 for(const [name,a,scale=1] of streams){
  // The middle stroke is the water, the outside stroke is the dry bank.
  const radius=riverPalette(name)[1][1]*scale/2+.22
  let x=a[0],z=a[1]
  for(let i=2;i<a.length-2;i+=2){
   // Match the quadratic bends used by the ground texture.
   const u=a[i],v=a[i+1],X=(u+a[i+2])/2,Z=(v+a[i+3])/2
   const n=max(1,ceil(Math.sqrt(hypot(x-2*u+X,z-2*v+Z))))
   let px=x,pz=z
   for(let j=1;j<=n;j++){
    const t=j/n,s=1-t,qx=s*s*x+2*s*t*u+t*t*X,qz=s*s*z+2*s*t*v+t*t*Z
    segment(px,pz,qx,qz,radius)
    px=qx;pz=qz
   }
   x=X;z=Z
  }
  segment(x,z,a.at(-2),a.at(-1),radius)
 }
 for(const [i,line] of honeyRivers.entries()){
  for(let j=1;j<line.length;j++)segment(...line[j-1],...line[j],i?1.12:2.3)
 }
 return (x,z)=>{
  const edges=grid.get(key(floor(x/tile),floor(z/tile)))
  if(!edges)return false
  for(const e of edges){
   const u=x-e.x,v=z-e.z,t=max(0,min(1,(u*e.dx+v*e.dz)/e.length2))
   if((u-t*e.dx)**2+(v-t*e.dz)**2<=e.radius2)return true
  }
  return false
 }
}

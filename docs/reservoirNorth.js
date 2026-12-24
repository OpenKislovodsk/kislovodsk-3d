// Deciduous verges and the timber frontage around the Donskaya fork.
// Positions approximate the landmarks visible in the 2025 street views.
export function reservoirNorth(art,height,roads,paths,buildings){
 const [width,name,road]=roads[530]
 if(name!=='Резервуарная улица'||road.at(-2)!==-147||road.at(-1)!==1654)return
 const nearby=([x,z])=>x>=-206&&x<=-109&&z>=1652&&z<=1767
 const segments=[]
 for(const [w,,line] of [...roads,...paths]){
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const len2=dx*dx+dz*dz
   if(len2&&(nearby([x,z])||nearby([x+dx,z+dz])))segments.push({x,z,dx,dz,len2,w})
  }
 }
 const clearRoad=(x,z,radius)=>segments.every(({x:a,z:b,dx,dz,len2,w})=>{
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/len2))
  return Math.hypot(x-a-dx*t,z-b-dz*t)>=w*.5+radius
 })
 const plots=buildings.map(b=>b[5]).filter(p=>{
  for(let i=0;i<p.length;i+=2)if(nearby([p[i],p[i+1]]))return true
  return false
 })
 const clearBuildings=(x,z)=>plots.every(p=>{
  let inside=false
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
   if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])
    inside=!inside
  }
  return !inside
 })
 art.level('trees',470)
 const broadleaf=[
  [-150,1661,8.2],[-130,1663,9.2],[-137,1683,10.5],[-177,1692,8.8],
  [-140,1692,8.7],[-173,1707,9.5],[-147,1720,9.3],[-164,1734,10.5],
  [-173,1750,9.0],[-129,1742,10.1],[-120,1751,8.8]
 ]
 for(const [x,z,h] of broadleaf){
  if(!clearRoad(x,z,4.0)||!clearBuildings(x,z))continue
  const tree=art.place(x,height(x,z),z,x*.13)
  tree.cyl(0,h*.33,0,.36,h*.69,'#66574b')
  for(const [u,y,v,w,d,color] of [[0,.79,0,5.8,5.3,'#547446'],[-1.56,.73,.6,4.5,4.3,'#48683d'],[1.3,.87,-.62,4.3,4.4,'#617f4e']]){
   tree.rod(0,h*.38,0,u,h*(y-.12),v,.14,'#66574b')
   tree.part('orb',u,h*y,v,w,h*.42,d,color)
  }
 }
 for(const [x,z,s] of [
  [-141,1672,1.7],[-145,1680,1.85],[-143,1689,1.6],[-171,1699,1.8],
  [-145,1700,2.3],[-171,1714,1.7],[-147,1720,1.9],[-157,1734,1.9],
  [-164,1740,2.0],[-169,1749,1.8],[-128,1748,1.55],[-133,1746,1.9]
 ]){
  if(!clearRoad(x,z,2.15)||!clearBuildings(x,z))continue
  const shrub=art.place(x,height(x,z),z,z*.07)
  shrub.part('hedge',0,s*.31,0,s*1.5,s*.73,s,'#4c6d40',.18*Math.sin(x))
 }
 art.level('land',460)
 // Fence toward house 15, interrupted between the two yard frontages.
 for(const [x,z,X,Z] of [[-148,1702,-149,1710],[-148,1713,-143.9,1725],[-142.6,1729,-140.8,1735]]){
  const dx=X-x,dz=Z-z,length=Math.hypot(dx,dz),steps=Math.ceil(length/2.6)
  const angle=Math.atan2(dz,dx)
  for(let i=0;i<steps;i++){
   const t=i/steps,T=(i+1)/steps,a=x+dx*t,b=z+dz*t,A=x+dx*T,B=z+dz*T
   if(![0,.5,1].every(k=>clearRoad(a+(A-a)*k,b+(B-b)*k,1.25)&&clearBuildings(a+(A-a)*k,b+(B-b)*k)))continue
   const y=height(a,b),dy=height(A,B)-y,w=length/steps
   const fence=art.place(a,y,b,angle)
   fence.box(0,.55,0,.125,1.12,.12,'#776c5c')
   for(const h of [.33,.71])fence.rod(0,h,0,w,h+dy,0,.055,'#766b5b')
   const n=Math.ceil(w/.19)
   for(let j=0;j<n;j++){
    const q=(j+.47)/n,h=.91+Math.sin(a*2+j*7.1)*.16
    if((j+i*3)%13===4)continue
    fence.box(w*q,dy*q+h/2,0,.092,h,.042,j%3?'#a09a86':'#898171',0,.055*Math.sin(j+i))
   }
  }
 }
 art.level('land')
}

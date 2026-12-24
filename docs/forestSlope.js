// Лесная дорога выше поста на Прудной. По панорамам подобраны ярусы
// растительности у дороги. Положение стволов и глубина рощ приблизительны.
export function forestSlope(art,height,r,p,b,trees){
 const {floor,hypot,max,min}=Math
 let seed=417108
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 const axis=r[417][2],segments=[]
 // Clip to the surveyed slope before checking individual trees.
 for(const paths of [r,p])for(const [w,,a] of paths){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
   if(max(x,u)<2130||min(x,u)>2550||max(z,v)<1890||min(z,v)>2380)continue
   const dx=u-x,dz=v-z
   segments.push([x,z,dx,dz,dx*dx+dz*dz||1,w*.5])
  }
 }
 const cells=new Map()
 function bucket(x,z){
  const key=floor(x/6)*1024+floor(z/6)
  if(!cells.has(key))cells.set(key,[])
  return cells.get(key)
 }
 function reserve(x,z,size){
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)
   bucket(x+6*i,z+6*j).push([x,z,size])
 }
 for(let i=0;i<trees.length;i+=2){
  const x=trees[i],z=trees[i+1]
  if(x>2130&&x<2550&&z>1880&&z<2380)reserve(x,z,2.42)
 }
 function clear(x,z,size){
  if(x>=2520||z<1900)return false
  // Leave a sight line through the woods opposite trail 255.
  if(x>2370&&Math.abs(x+z-4694)<9&&x<2450)return false
  for(const [a,c,u,v,l,d] of segments){
   const t=min(1,max(0,((x-a)*u+(z-c)*v)/l))
   if((x-a-t*u)**2+(z-c-t*v)**2<(d+size+.54)**2)return false
  }
  for(const [a,c,radius] of bucket(x,z))if((x-a)**2+(z-c)**2<(radius+size)**2)return false
  reserve(x,z,size)
  return true
 }
 const leaves=['#49692d','#537836','#4a783d','#63833d','#557430']
 function plant(x,z,kind){
  const bush=kind===0
  if(!clear(x,z,bush?1.37:2.21))return
  const q=art.place(x,height(x,z),z,random()*6.28)
  const green=leaves[floor(random()*leaves.length)]
  if(bush){
   const w=2.34+random()*.53,h=1.31+random()*1.13
   q.part('hedge',0,.32*h,0,w,h,w*.83,green)
   q.part('hedge',.34,h*.57,-.18,w*.59,h*.81,w*.68,'#68863e')
   return
  }
  const low=kind===1,h=low?8.4+2.5*random():11+5.8*random()
  const width=low?4.4+random():5.3+1.45*random()
  const bark=random()<.4?'#796951':'#594936'
  q.cyl(0,h*.31-.36,0,low?.31:.39+random()*.21,h*.62+.84,bark)
  for(const s of [-1,1]){
   q.rod(0,h*.31,0,s*1.31,h*.6,s*.5,.18,bark)
   q.part('hedge',s*1.24,h*.64,s*.45,width*.78,h*.49,width*.83,s<0?green:'#456533')
  }
  q.part('stone',0,h*.85,0,width*.85,h*.45,width*.88,green)
 }
 art.level('trees',840)
 // Signed offsets follow the direction of travel towards the pond.
 for(const side of [-1,1])for(const d of [7.8,14,21,29,37,6.1,10.2]){
  const bushes=d<7||d===10.2
  let s=random()*5
  for(let j=2;j<axis.length;j+=2){
   if(axis[j+1]<1900)continue
   const x=axis[j-2],z=axis[j-1],dx=axis[j]-x,dz=axis[j+1]-z,l=hypot(dx,dz)
   for(;s<l;s+=(bushes?3.35:5.8)*(.84+random()*.46)){
    const along=x+dx*s/l,south=z+dz*s/l
    if(south<1900)continue
    const gap=side*(d+(random()-.5)*min(5.7,d*.26))
    const X=along-dz*gap/l,Z=south+dx*gap/l
    const low=side<0&&south<2040
    if(side>0&&along>2370&&(along>2400||random()<.44))continue
    if(low&&d===7.8)continue
    if(bushes&&!low&&(d===10.2||random()<(south>2040?.64:.24)))continue
    plant(X,Z,bushes?0:low?1:2)
   }
   s-=l
  }
 }
 // Groups of shrubs in the open verge, with grass between the clumps.
 for(const [x,z] of [[2432,2315],[2465,2337],[2502,2350]])
  for(const [a,c] of [[0,0],[3.1,-.9],[-1.1,3.4],[-3.3,-1.2]])plant(x+a,z+c,0)
 art.level('land')
}

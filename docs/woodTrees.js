// Лесная дорога над Пикетным переулком. Породы и расстояния между деревьями приблизительные.
export function woodTrees(art,height,r,p,b){
 const {hypot,min,max,abs}=Math
 const road=r[483][2],edges=[],sites=[]
 function trace(a,margin){
  for(let i=2;i<a.length;i+=2){
   const u=a[i-2],v=a[i-1],x=a[i],z=a[i+1]
   if(max(u,x)<-175||min(u,x)>1310||max(v,z)<1160||min(v,z)>1680)continue
   edges.push([u,v,x-u,z-v,margin])
  }
 }
 for(const [w,,a] of [...r,...p])trace(a,a===road?7.2:w/2+2.25)
 const homes=b.map(h=>h[5]).filter(a=>a[0]>=-250&&a[0]<=1420&&a[1]>=1040&&a[1]<=1800)
 for(const a of homes)trace(a,4)
 function clear(x,z,space){
  for(const [u,v,dx,dz,m] of edges){
   const t=max(0,min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   if(hypot(x-u-t*dx,z-v-t*dz)<m)return false
  }
  for(const a of homes){
   let inside=false
   for(let j=2;j<a.length;j+=2)
    if((a[j-1]>z)!=(a[j+1]>z)&&x<a[j]+(a[j-2]-a[j])*(z-a[j+1])/(a[j-1]-a[j+1]))inside=!inside
   if(inside)return false
  }
  for(const [u,v,radius] of sites)if(hypot(x-u,z-v)<radius+space)return false
  sites.push([x,z,space])
  return true
 }
 let seed=483
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const leaves=['#56823e','#648641','#467136','#466334','#345b2c','#698940']
 art.level('trees',670)
 function plant(x,z,kind){
  if(!clear(x,z,kind==='topiary'?1.02:kind==='scrub'?1.18:2.15))return
  const f=art.place(x,height(x,z),z,rand()*6.28)
  const leaf=leaves[Math.floor(rand()*leaves.length)]
  if(kind==='topiary'){
   f.cyl(0,.08,0,.13,.47,'#72543b')
   f.part('orb',0,.58,0,1.76,1.28,1.76,'#59813b')
  }else if(kind==='scrub'){
   f.part('hedge',0,.64,0,2.68,2.1+rand(),2.6,leaf)
  }else if(kind==='pine'){
   const h=15+rand()*5
   f.cyl(0,h*.38-.3,0,.43,h*.76+.6,'#845732')
   f.rod(0,h*.55,0,1.64,h*.7,0,.19,'#64452e')
   f.part('stone',1.48,h*.73,0,4.36,3.38,5.16,'#2d5231')
   f.part('stone',-.9,h*.81,0,5,4.3,5.4,'#395d38')
   f.part('hedge',0,h*.93,0,4.1,3.6,4.8,'#486e43')
  }else{
   const h=11+rand()*5,w=7+rand()*2.65
   f.cyl(0,h*.34-.35,0,.44+rand()*.14,h*.68+.7,'#64523f')
   f.part('stone',0,h*.76,0,w,h*.58,w*.97,leaf)
   f.part('hedge',-w*.26,h*.62,.5,w*.72,h*.48,w*.69,'#41672e')
   f.part('stone',w*.29,h*.69,-.53,w*.68,h*.48,w*.67,leaf)
  }
 }
 function row(d,step,kind){
  let remaining=0
  for(let j=2;j<road.length;j+=2){
   const dx=road[j]-road[j-2],dz=road[j+1]-road[j-1],len=hypot(dx,dz)
   for(;remaining<len;remaining+=step*(kind==='topiary'?1:.74+.52*rand())){
    const n=road[j-2]+remaining*dx/len
    if(n< -108||n> -12&&n<267||n>1250)continue
    if(kind==='topiary'&&(n<1170||n>1240))continue
    if(d<0&&n>1162&&n<1246&&kind!=='topiary')continue
    const offset=d+(kind==='topiary'?0:(rand()-.5)*2.34)
    const x=n-offset*dz/len,z=road[j-1]+(remaining*dz+offset*dx)/len
    if(d>0&&min(n,x)<760&&max(n,x)>687&&offset<30)continue
    if(min(n,x)<1042&&max(n,x)>1003&&abs(offset)<19)continue
    const pine=kind==='tree'&&n>815&&n<1030&&rand()<.29
    plant(x,z,pine?'pine':kind)
   }
   remaining-=len
  }
 }
 row(-7.72,2.92,'topiary')
 for(const side of [-1,1]){
  row(side*8.65,6.27,'tree')
  row(side*15.3,7.05,'tree')
  row(side*22.6,8.17,'tree')
  row(side*10.92,3.8,'scrub')
 }
}

// Sofyi Perovskoy. Heights follow the local DEM; offsets and trim are approximate.
export function perWest(art,height,r,p,b){
 const {atan2,hypot,ceil}=Math
 const axis=[...r[3096][2].slice(0,-2),...r[763][2]]
 const stone='#b59a75',cap='#e0cfac',milk='#f8f1da',iron='#38403c',green='#1b5142'
 function pt(x,d){
  let i=0
  while(axis[i+2]<x)i+=2
  const k=(axis[i+3]-axis[i+1])/(axis[i+2]-axis[i])
  const z=axis[i+1]+(x-axis[i])*k+d*hypot(1,k)
  return [x,height(x,z),z]
 }
 function panels(lo,hi,d,span,build){
  const n=ceil((hi-lo)/span)
  let a=pt(lo,d)
  for(let j=1;j<=n;j++){
   const c=pt(lo+(hi-lo)*j/n,d)
   const dx=c[0]-a[0],dz=c[2]-a[2],dy=c[1]-a[1],w=hypot(dx,dz)
   const f=art.place(...a,atan2(dz,dx))
   const band=(y,h,depth,color)=>f.box(w/2,y+dy/2,0,hypot(w,dy)+.03,h,depth,color,0,atan2(dy,w))
   build(f,w,dy,band,j===n)
   a=c
  }
 }
 art.level('land',485)
 // White balustrade, interrupted by the path into the gardens.
 panels(652,687,7.7,3.45,(f,w,dy,band,last)=>{
  band(-.16,.76,.39,'#d9d1bc')
  band(.24,.12,.45,milk)
  band(1.07,.14,.38,milk)
  for(const t of last?[0,1]:[0]){
   f.box(t*w,.43+t*dy,0,.45,1.59,.45,milk)
   f.box(t*w,1.25+t*dy,0,.54,.12,.54,cap)
  }
  for(let i=1;i<=7;i++){
   const u=i*w/8,y=dy*i/8
   f.cyl(u,.65+y,0,.105,.78,milk)
   f.part('cup',u,.55+y,0,.22,.37,.22,milk)
   f.cyl(u,.87+y,0,.188,.112,milk)
  }
 })
 for(const [lo,hi,d] of [[669,684,-10.5],[701,722,-11.6],[738,757,-10.8],[693,748,8.3],[752,794,8.3]]){
  panels(lo,hi,d,3.65,(f,w,dy,band,last)=>{
   band(-.02,1.08,.39,stone)
   band(.54,.12,.48,cap)
   for(const h of [.71,1.73,1.89])band(h,.052,.051,iron)
   for(const t of last?[0,1]:[0]){
    f.box(t*w,.77+t*dy,0,.42,2.58,.45,stone)
    f.box(t*w,2.11+t*dy,0,.53,.14,.55,cap)
   }
   for(let i=1;i<14;i++){
    const u=i*w/14,y=dy*i/14
    f.box(u,1.28+y,0,.032,1.45,.033,iron)
    if(i%2)f.part('spire',u,2.03+y,0,.097,.182,.097,iron)
   }
  })
 }
 // Ribbed temporary fence with openings at the two short drives.
 for(const [a,z] of [[752,758],[765,771],[779,789]])panels(a,z,-9.03,2.1,(f,w,dy,band)=>{
  band(.73,2.54,.09,'#246456')
  for(let i=0;i<11;i++)f.box(w*i/11,.73+dy*i/11,.061,.058,2.52,.078,'#38776a')
 })
 // Follow the sidewalk between driveways. The level treads meet a sloping handrail.
 for(const [lo,hi] of [[775,792],[800,810]]){
  const z=x=>x<796?-271+(x-772)*7/24:-264+(x-796)/4
  const k=atan2(z(hi)-z(lo),hi-lo),n=ceil((hi-lo)/.86)
  const rise=x=>height(x,z(x))
  for(let i=0;i<n;i++){
   const x=lo+(hi-lo)*i/n,u=lo+(hi-lo)*(i+1)/n,l=hypot(u-x,z(u)-z(x))
   const y=rise(x),h=rise(u)-y
   const f=art.place(x,y,z(x),k)
   f.box(l/2,h-.165,0,l+.022,.65,2.72,'#b38b6d')
   f.box(l/2,h+.16,0,l+.015,.066,2.76,'#d0a389')
   f.box(.057,h+.197,0,.11,.02,2.74,'#eddbc1')
   for(const s of [-1,1]){
    f.rod(0,1.13,1.29*s,l,1.13+h,1.29*s,.054,iron)
    f.rod(0,.57,1.29*s,l,.57+h,1.29*s,.034,iron)
    if(i%2===0)f.cyl(.02,.64,1.29*s,.06,1.01,iron)
    if(i===n-1)f.cyl(l,.64+h,1.29*s,.06,1.01,iron)
   }
  }
 }
 art.level('lamps',580)
 for(const [x,d] of [[654,5.69],[701,-7.97],[744,-4.1],[781,-3.54],[804,-3.67]]){
  const f=art.place(...pt(x,d),.26)
  f.cyl(0,1.69,0,.125,3.84,green)
  f.cyl(0,.33,0,.29,1.04,green)
  for(const y of [.16,.78,2.98])f.cyl(0,y,0,.34,.11,green)
  for(let j=-1;j<=1;j++){
   const y=j?3.54:3.99,u=j*.74
   if(j)f.rod(0,2.87,0,u,y,0,.079,green)
   f.cyl(u,y,0,.32,.13,green)
   f.part('orb',u,y+.24,0,.48,.48,.48,'#fff3cb',0,0,2)
   f.part('spire',u,y+.49,0,.55,.22,.55,green)
  }
 }
 art.level('land')
}

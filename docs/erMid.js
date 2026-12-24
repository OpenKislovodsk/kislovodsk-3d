// Yermolova. The retaining walls, fences and planting heights are approximate.
// Follow the curve southwest, positive offsets toward the wooded bank.
export function erMid(art,height,r,p,b){
 const {sin,cos,atan2,hypot,PI,ceil}=Math
 const steel='#989994',bark='#66523e',ash='#797976',wine='#813e39',iron='#4b4c49',cream='#e9decd'
 function pos(n,d){
  const a=r[n<0?166:3138][2]
  let i=2
  while(i<a.length-2&&(n<0?a[i]>n:a[i+1]<n))i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
  const u=n<0?(n-a[i])/dx:(n-a[i+1])/dz
  const x=a[i]+dx*u-d*sin(t),z=a[i+1]+dz*u+d*cos(t)
  return [x,height(x,z),z,t]
 }
 function at(n,d){
  const [x,y,z,t]=pos(n,d)
  return art.place(x,y,z,t+(d>0?PI:0))
 }
 art.level('land',405)
 // Continuous steel rail with posts, pressed ribs and reflector plates.
 let prev
 for(let x=-989;x>=-1073;x-=3){
  const [u,y,v]=pos(x,3.55),f=at(x,3.55)
  f.box(0,.17,0,.12,1.26,.125,ash)
  if(prev){
   const [px,h,pz]=prev,l=hypot(px-u,pz-v)
   const span=art.place(u,y,v,atan2(pz-v,px-u))
   for(const [k,w] of [[.68,.172],[.51,.089],[.82,.089]])span.rod(0,k,0,l,k+h-y,0,w,steel)
  }
  if(x%9===-8)f.box(0,.733,.109,.13,.105,.04,'#cf5933')
  prev=[u,y,v]
 }
 function tree(n,d,h,birch=false){
  const f=at(n,d)
  f.cyl(0,h*.25,0,.275,h*.5+.37,birch?'#ddd7c9':bark)
  if(birch)for(let j=1;j<10;j++)f.box(0,.37*j,.117,.19,.05,.071,'#574f47',0,sin(j)*.19)
  for(const j of [-1,0,1]){
   f.rod(0,h*.29,0,j*1.42,h*.61,j*.63,.116,bark)
   f.part('stone',j*1.36,h*(.82-j*j*.183),j*.69,4.82,h*.59,4.16,
    ['#43612e','#65813e','#547332'][j+1],sin(j+n))
  }
 }
 for(const s of [-1,1]){
  for(let x=-989;x>-1072;x-=5.9)tree(x,s*(7.4+sin(x)),7.68+1.88*sin(x*5))
  for(let x=-989;x>-1073;x-=1.48){
   const f=at(x,s*((s<0?6.8:5.22)+.34*cos(x)))
   f.part('hedge',0,.83,0,3.14,2.85+sin(x),2.07,sin(x*14)>0?'#587638':'#44642e',x)
  }
 }
 // Street-facing surfaces of the houses above the garage row.
 for(const [id,i,j,n,col] of [[6168,0,10,3,'#b6aa95'],[16618,0,6,3,'#a69c90'],
  [16617,2,0,4,'#9c968b'],[6141,0,6,2,'#afa89a'],[6138,0,6,4,'#9f9b90']]){
  const [,h,f,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])/(a.length/2-1)
  const face=art.place(a[i]+dx/2,base,a[i+1]+dz/2,atan2(dz,dx))
  face.box(0,h/2-.38,.047,w,h+.76,.09,col)
  face.box(0,.13,.11,w,1.12,.117,ash)
  face.box(0,h-.11,.12,w+.1,.21,.29,iron)
  for(let k=0;k<n;k++)for(let j=0;j<f;j++){
   const u=w*((k+.5)/n-.5),v=(j+.54)*h/f
   face.box(u,v,.127,1.47,1.68,.101,cream)
   face.box(u,v,.179,1.29,1.51,.038,'#45545a')
   face.box(u,v,.224,.063,1.53,.062,cream)
   face.box(u,v+.32,.226,1.33,.059,.047,cream)
   face.box(u,v-.86,.19,1.52,.106,.32,steel)
  }
 }
 for(const [z,col] of [[1332,ash],[1335.3,'#7e8283'],[1338.6,wine],[1341.9,'#904840']]){
  const f=at(z,-9.21)
  f.box(0,.81,-2.37,4.59,3.65,4.7,col)
  f.box(0,2.71,-2.24,4.66,.19,5.28,iron)
  for(const j of [-1,1]){
   f.box(j*.97,1.13,.036,1.909,2.59,.106,col)
   for(let k=0;k<7;k++)f.box(j*(.11+k*.28),1.16,.111,.041,2.54,.048,iron)
   f.box(.144*j,1.14,.178,.058,.264,.102,iron)
  }
 }
 for(const [lo,hi,d,kind] of [[1319,1330,-7,'rock'],[1344,1350,-6.7,'rock'],[1350,1370,-5.23,'rock'],
  [1341,1392,5.9,'wire'],[1394,1417,5.94,'brick'],[1417,1421,5.94,'gate'],
  [1421,1438,5.94,'wire'],[1438,1508,5.46,'green'],[1434,1465,-5.36,'gray']]){
  const count=ceil((hi-lo)/1.85)
  for(let j=0;j<count;j++){
   const n=lo+(hi-lo)*j/count
   const [x,y,z]=pos(n,d),[X,Y,Z]=pos(n+(hi-lo)/count,d)
   const w=hypot(X-x,Z-z),f=art.place((x+X)/2,(y+Y)/2,(z+Z)/2,atan2(Z-z,X-x)+(d>0?PI:0))
   if(kind==='wire'){
    f.cyl(-w/2,.68,0,.087,1.98,'#725440')
    for(const s of [-1,1]){
     f.box(0,.82+.64*s,0,w,.038,.035,iron)
     f.rod(-w/2,.82+.64*s,0,w/2,.82-.64*s,0,.025,iron)
    }
    continue
   }
   const col={rock:'#897764',green:'#255043',gray:'#9c988c',brick:'#cdc5af',gate:'#873b32'}[kind]
   f.box(0,.65,0,w+.04,2.73,.189,col)
   if(kind==='rock'||kind==='brick'){
    for(let k=0;k<6;k++)for(let l=0;l<3;l++){
     const u=(l-1)*w/3
     f.box(u,.161+k*.338,.123,w/3-.018,.312,.087,
      kind==='brick'?'#ded5be':['#a58768','#9f8f77','#92816f'][(l+k)%3])
    }
   }else{
    for(let k=0;k<8;k++)f.box(w*((k+.5)/8-.5),.86,.102,.065,2.22,.047,col)
    f.box(-w/2,.75,.073,.101,2.76,.2,iron)
   }
   f.box(0,2.05,0,w+.05,.077,.26,ash)
  }
 }
 // Brick shell behind the tall green fence.
 const shell=at(1469,13)
 shell.box(0,1.43,0,13.68,7.96,8.94,'#a9593d')
 shell.box(0,5.51,0,14.59,.22,9.85,iron)
 for(const x of [-4.7,0,4.7]){
  shell.box(x,4.01,4.49,3.81,2.49,.08,'#493938')
  shell.box(x,4.01,4.57,.13,2.56,.14,bark)
  shell.box(x,5.26,4.57,4.18,.16,.16,bark)
 }
 for(const n of [1359,1365,1372,1377,1382,1387,1391,1399,1404,1413,1417,1431,1437,1466,1474])
  tree(n,-7.4,7.69+cos(n),n>=1413)
 for(const n of [1339,1353,1370,1384,1429,1441])tree(n,8.8,6.7+sin(n))
 for(let n=1362;n<1412;n+=1.47)at(n,-5.16).part('hedge',0,.87,0,3.21,2.94+cos(n),2.72,sin(n)>0?'#537633':'#46682d',n)
}

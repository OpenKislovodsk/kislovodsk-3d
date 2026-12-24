// Upper Yermolova. Fence lengths and planting intervals are approximate.
// Follow the road uphill by increasing z. Positive d is the western verge.
export function erSouth(art,height,r,p,b){
 const {sin,cos,hypot,atan2,ceil}=Math
 const road=r[3138][2],iron='#67685e',beige='#c0bcb1',wood='#67523d'
 function point(z,d){
  let j=2
  while(road[j+1]<z)j+=2
  const dx=road[j]-road[j-2],dz=road[j+1]-road[j-1],t=atan2(dz,dx)
  return [road[j]+(z-road[j+1])*dx/dz-d/sin(t),z,t]
 }
 function at(z,d){
  const [x,,t]=point(z,d)
  return art.place(x,height(x,z),z,t)
 }
 art.level('land',420)
 // Fit each wall to the corresponding edge of its original footprint.
 for(const [id,j,k,n,colour] of [[6135,0,6,3,'#76716e'],[6135,6,4,4,'#76716e'],
  [6099,0,6,2,'#a95640'],[14954,2,0,3,'#b96348']]){
  const [,h,count,,,a]=b[id],dx=a[k]-a[j],dz=a[k+1]-a[j+1],w=hypot(dx,dz)
  let y=0
  for(let i=0;i<a.length-2;i+=2)y+=height(a[i],a[i+1])
  const f=art.place(a[j]+dx*.5,y/(a.length*.5-1),a[j+1]+dz*.5,atan2(dz,dx))
  f.box(0,h/2-.38,.043,w,h+.76,.08,colour)
  f.box(0,-.44,.09,w,1.94,.16,'#675f58')
  if(id!==6135)for(let v=.56;v<h-.2;v+=.18)f.box(0,v,.092,w,.016,.017,'#ca8a6d')
  f.box(0,h-.06,.155,w+.15,.14,.37,'#d2c6b5')
  f.box(0,h-.17,.295,w+.13,.14,.12,iron)
  f.cyl(w/2-.18,h*.5-.24,.266,.126,h+.3,iron)
  for(let u=0;u<n;u++)for(let i=0;i<count;i++){
   const v=h*(i+.54)/count,x=w*((u+.5)/n-.5),chalk='#f4f0df'
   f.box(x,v,.143,1.52,1.71,.14,chalk)
   f.box(x,v,.223,1.34,1.55,.048,'#455869')
   f.box(x,v,.262,.075,1.56,.051,chalk)
   f.box(x,v+.38,.262,1.37,.068,.051,chalk)
   f.box(x,v-.89,.22,1.68,.082,.34,beige)
  }
 }
 // Set each bay on its own footing on the sloping ground.
 function spans(start,end,d,step,build){
  // Intersect the two offset lines at turns rather than leaving gaps.
  const corners=[point(start,d)]
  for(let j=2;j<road.length-2;j+=2){
   const x=road[j],z=road[j+1]
   if(z<=start||z>=end)continue
   const t=atan2(z-road[j-1],x-road[j-2]),u=atan2(road[j+3]-z,road[j+2]-x)
   const v=(t+u)/2,q=d/cos((t-u)/2)
   corners.push([x-sin(v)*q,z+cos(v)*q])
  }
  corners.push(point(end,d))
  for(let j=1;j<corners.length;j++){
   const [x,z]=corners[j-1],dx=corners[j][0]-x,dz=corners[j][1]-z
   const l=hypot(dx,dz),t=atan2(dz,dx),n=ceil(l/step)
   for(let k=0;k<n;k++){
    const u=x+dx*(k+.5)/n,v=z+dz*(k+.5)/n
    build(art.place(u,height(u,v),v,t),l/n,v,u,t)
   }
  }
 }
 spans(1512,1567,5.28,2.7,(f,w)=>{
  f.box(0,-.035,0,w+.02,.72,.23,'#a49c8b')
  f.cyl(-w/2,.87,0,.072,2.43,'#764739')
  for(let j=0;j<4;j++)f.box(0,.47+j*.45,0,w,.023,.023,iron)
  for(let k=0;k<4;k++)f.box(w*((k+.5)/4-.5),1.08,0,.018,1.54,.019,iron)
 })
 for(const [a,c,d,style] of [[1651,1672,5.82,'slab'],[1679,1696,5.82,'slab'],
  [1776,1784,-4.03,'white'],[1784,1788,-4.03,'blue'],[1788,1808,-4.03,'white'],
  [1826,1832,-5.05,'wine'],[1832,1846,-5.05,'brick']]){
  spans(a,c,d,2.72,(f,w)=>{
   const gate=style==='blue'||style==='wine',slab=style==='slab',brick=style==='brick'
   const col=gate?(style==='blue'?'#2b5795':'#7f3730'):slab?'#a1a09a':brick?'#a75943':'#e1ddd0'
   f.box(0,.79,0,w+.025,2.65,gate?.112:.218,col)
   f.box(-w/2,.81,0,.204,2.87,.286,gate?iron:slab?'#878781':beige)
   f.box(0,2.135,0,w+.035,.105,.304,gate?iron:beige)
   if(gate){
    for(let k=-4;k<=4;k++)f.box(k*w/10,.9,.07,.041,2.34,.036,col)
    f.box(w*.32,1.08,.11,.058,.19,.074,'#292624')
   }else if(slab){
    for(let j=0;j<4;j++)f.box(0,.28+j*.47,-.115,w,.033,.03,'#84847c')
   }else if(brick)for(let j=0;j<10;j++)f.box(0,.23+j*.19,.114,w,.019,.016,'#c48a6d')
   else f.box(0,.05,.107,w,.65,.106,'#a8a292')
  })
 }
 // Elevated pipes on painted steel posts.
 for(const [a,c,d,col] of [[1563,1686,-6.1,'#aa7334'],[1775,1800,4.23,'#d9ac39'],[1816,1847,4.92,'#d9ac39']]){
  for(const z of [a,c]){
   const f=at(z,d)
   f.cyl(0,.61,0,.134,1.84,col)
   f.part('orb',0,1.53,0,.19,.19,.19,col)
  }
  spans(a,c,d,4.6,(f,w,z,x,t)=>{
   const u=cos(t)*w*.5,v=sin(t)*w*.5,h=height(x,z)
   const low=height(x-u,z-v)-h+1.53,high=height(x+u,z+v)-h+1.53
   f.rod(-w/2,low,0,w/2,high,0,.134,col)
   if(z-v>a+.01)f.cyl(-w/2,low-.92,0,.081,1.88,'#7a624a')
   f.box(-w/2,low-.05,0,.148,.15,.157,'#7a624a')
  })
 }
 const leaves=['#406333','#65843d','#557836','#38592c','#738d45']
 function sapling(z,d,i){
  const f=at(z,d),h=6.8+1.97*cos(i*2.34),birch=i%5===0
  f.cyl(0,h*.29-.29,0,.29,h*.58+1,birch?'#d9d9c7':wood)
  if(birch)for(let k=0;k<6;k++)f.cyl(0,.49*k+.34,0,.31,.081,'#56534b')
  for(let j=0;j<3;j++){
   const x=1.32*cos(i+j*2.1),u=1.36*sin(i+j*2.1),y=h*(.67+.089*j)
   f.rod(0,h*.31,0,x,y,u,.132,wood)
   f.part('stone',x,y+.45,u,4.08,4.94,4.28,leaves[(i+j)%5],i+j)
  }
  f.part('stone',0,h+.5,0,3.83,4.1,3.85,leaves[(i+3)%5],z)
 }
 for(const [a,c,d] of [[1515,1648,8.4],[1546,1699,-9.28],[1704,1750,7.62],
   [1717,1742,-6.5],[1771,1789,7.42],[1815,1847,8.11]]){
  for(let i=0;a+i*6.75<c;i++)sapling(a+i*6.75,d+sin(i*3.42),i)
 }
 for(const [a,c,d] of [[1518,1541,-5.21],[1543,1700,-5.4],[1567,1648,5.08],
  [1699,1737,5.34],[1719,1744,-5.39],[1774,1801,6.12],[1816,1846,6.12]]){
  for(let i=0;a+i*1.75<c;i++){
   const f=at(a+i*1.75,d+.37*cos(i*2.48)),h=1.29+.68*sin(i)
   f.part('hedge',0,h*.37,0,2.56,h+.6,1.86,leaves[(i+1)%5],i)
   f.part('hedge',.65,h*.42,.18,1.58,h+.17,1.69,leaves[(i+3)%5],i+1)
  }
 }
}

// Western Kurgannaya. Gate spans and facade details estimated from street views.
export function kurgWest(art,height,r,p,b){
 const {PI,atan2,hypot,ceil,cos,sin}=Math
 const chalk='#ece6d9',iron='#433f39',ruby='#853e36',stone='#a09583',glass='#4e6673'
 const at=(x,z,a)=>art.place(x,height(x,z),z,a)
 const axis=r[744][2]
 function side(x,d){
  let i=0
  while(axis[i+2]<x)i+=2
  const dx=axis[i+2]-axis[i],dz=axis[i+3]-axis[i+1],a=atan2(dz,dx)
  return at(x,axis[i+1]+(x-axis[i])*dz/dx+d/cos(a),a)
 }
 art.level('land',500)
 // The path along Kutuzova runs between the crossing and the kiosk.
 const shop=at(-1733,-278,-1.69)
 shop.box(0,1.49,0,11.8,3.83,4.8,chalk)
 shop.box(0,.09,0,12,.62,5,'#918c7d')
 shop.box(0,3.51,.47,12.53,.32,6.3,chalk)
 shop.box(0,3.44,3.64,12.52,.29,.12,'#b6422c')
 for(const x of [-5.64,-1.01,1.01,5.64])shop.cyl(x,1.57,3.37,.11,3.64,chalk)
 for(let i=-4;i<=4;i++){
  const x=i*1.24
  shop.box(x,1.53,2.45,1.22,2.63,.15,iron)
  shop.box(x,1.53,2.55,1.13,2.51,.1,glass)
  shop.box(x,2.25,2.64,1.21,.055,.09,chalk)
  if(i)for(const y of [.61,1,1.39])shop.box(x,y,2.61,1.08,.09,.055,'#93a6ac')
  else shop.box(.39,1.32,2.68,.05,.47,.13,chalk)
 }
 function house(id,i,j,tone,arch){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const f=at(a[i]+dx/2,a[i+1]+dz/2,atan2(dz,dx)),H=b[id][1]
  f.box(0,H*.44,0,w,H*1.12,.38,tone)
  f.box(0,.16,.2,w,1.53,.23,stone)
  f.box(0,H-.11,.22,w+.1,.22,.58,chalk)
  if(!arch)for(let j=0;j<28;j++)f.box(0,.99+j*.2,.195,w,.014,.015,'#b97c5c')
  for(const x of [-.32*w,0,.32*w])for(const y of [1.92,4.98]){
   f.box(x,y,.26,1.87,1.75,.16,chalk)
   f.box(x,y,.38,1.67,1.59,.1,glass)
   f.box(x,y,.47,.07,1.62,.08,chalk)
   f.box(x,y+.34,.47,1.65,.065,.08,chalk)
   f.box(x,y-.9,.37,2.02,.12,.47,chalk)
   if(arch&&y>3){
    for(let j=0;j<12;j++){
     const t=j*PI/12,u=t+PI/12
     f.rod(x,y+.85,.29,x+.81*cos(t),y+.85+.69*sin(t),.29,.19,glass)
     f.rod(x+.89*cos(t),y+.85+.74*sin(t),.45,x+.89*cos(u),y+.85+.74*sin(u),.45,.13,chalk)
    }
   }
  }
 }
 house(3618,2,0,'#995840',false)
 house(7342,4,2,'#a49e94',true)
 const roof=at(-1639,-313,-.2)
 for(const sign of [-1,1])roof.box(0,4.57,sign*2.24,11,.16,4.94,'#e1ded2',0,0,0,sign*.38)
 const barrier=side(-1617,7.78)
 barrier.box(0,.48,0,.59,1.42,.55,'#b7532d')
 barrier.box(2.35,.98,0,4.57,.12,.12,chalk)
 for(let i=0;i<6;i++)barrier.box(.56+.69*i,.98,0,.36,.13,.14,'#bd3829')
 function wall(start,end,d,h,col,type){
  const n=ceil((end-start)/2.61),w=(end-start)/n*1.021
  for(let j=0;j<n;j++){
   const f=side(start+(j+.5)*(end-start)/n,d)
   f.box(0,h/2-.31,0,w,h+.62,.28,col)
   f.box(0,h+.04,0,w,.09,.4,type==='steel'?iron:stone)
   if(type==='steel'){
    for(let i=-6;i<=6;i++)f.box(i*w/13,h/2,.15,.058,h,.056,'#693631')
   }else if(type==='brick'||type==='rock'){
    const face=d<0?.15:-.15
    for(let k=1;k<h/.23;k++){
     f.box(0,k*.23,face,w,.019,.029,'#9e896f')
     for(let i=-1;i<=1;i++)f.box((i+(k%2?.23:-.23))*w/3,k*.23-.11,face,.015,.22,.029,'#9e896f')
    }
   }
   if(type!=='low'){
    f.box(-w/2,h/2,0,.42,h+.43,.44,col)
    f.box(-w/2,h+.23,0,.51,.085,.52,stone)
   }
  }
 }
 wall(-1654,-1627,-6.6,.75,'#999389','low')
 wall(-1623,-1604,-6.6,.83,'#aca499','low')
 wall(-1597,-1577,-6.6,2.1,ruby,'steel')
 wall(-1577,-1565,-6.6,2.16,'#914339','steel')
 for(const x of [-1562,-1557.7]){
  const g=side(x,-6.74)
  g.box(0,1.11,-2.48,4.35,3.12,4.96,'#ada28c')
  g.box(0,2.71,-2.43,4.42,.14,5.32,iron)
  for(const s of [-1,1]){
   g.box(s*.96,1.11,.09,1.87,2.53,.17,ruby)
   g.box(s*.16,1.15,.23,.1,.27,.14,iron)
   for(const y of [.19,2.13])g.box(s*.96,y,.2,1.85,.07,.06,iron)
  }
 }
 for(const x of [-1511,-1498,-1486]){
  wall(x,x+8,6.72,.53,'#b2a998','low')
  for(const s of [0,8])side(x+s,8.62).box(0,-.08,0,.29,1.31,4,'#aaa395')
 }
 wall(-1465,-1447,-6.68,2.17,'#d6b27a','brick')
 wall(-1447,-1442,-6.68,2.12,'#79503b','steel')
 wall(-1442,-1412,-6.68,2.17,'#d6b27a','brick')
 wall(-1469,-1451,6.62,1.83,'#b3a186','rock')
 wall(-1445,-1437,6.62,1.73,'#b3a186','rock')
 art.level('land')
}

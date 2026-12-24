// 40 let Oktyabrya. Approximate setbacks, balcony spacing and planting.
export function octSouth(art,height,r,p,b){
 const {atan2,hypot,cos,sin}=Math,a=r[31][2],iron='#313432',cap='#cec5b5'
 function at(x,d){
  let i=2
  while(a[i]<x)i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
  const u=x-d*sin(t),v=a[i+1]+(x-a[i])*dz/dx+d*cos(t)
  return art.place(u,height(u,v),v,t)
 }
 art.level('land',390)
 for(const [id,i,j,count] of [[115,0,6,5],[2392,10,6,3],[2392,6,4,3],[2391,6,4,6]]){
  const [,h,f,,,g]=b[id],dx=g[j]-g[i],dz=g[j+1]-g[i+1],w=hypot(dx,dz)
  let y=0
  for(let k=0;k<g.length-2;k+=2)y+=height(g[k],g[k+1])
  const o=art.place(g[i]+dx/2,y/(g.length/2-1),g[i+1]+dz/2,atan2(dz,dx))
  for(let k=0;k<count;k++)for(let l=1;l<f;l++){
   const x=w*((k+.5)/count-.5),v=l*(h-.6)/f
   o.box(x,v,.66,3.42,.18,1.34,cap)
   o.box(x,v+.56,1.28,3.3,.91,.08,(l+k)%3?'#eadfc9':'#acafa6')
   o.box(x,v+1.09,1.28,3.4,.065,.09,iron)
   for(const s of [-1,1])o.box(x+1.61*s,v+.57,.66,.076,.99,1.22,'#c6bba3')
   if((l+k)%3===0){
    o.box(x,v+1.96,1.24,3.23,1.65,.08,'#637e8b')
    for(let q=-2;q<=2;q++)o.box(x+.798*q,v+1.96,1.3,.061,1.72,.083,'#ece9dc')
   }
  }
 }
 for(let j=0;j<13;j++){
  const o=at(-988-j*1.67,15.8)
  o.box(0,-.08,0,2.01,.99,.43,'#948678')
  o.box(0,.7,0,2.01,.62,.32,'#b57554')
  o.box(-.91,.7,0,.36,.85,.46,'#9b573c')
  o.box(0,1.04,0,2.01,.089,.43,cap)
 }
 // Ramp descends towards the bend.
 const pitch=.94*hypot(16,31)/16
 for(let j=0;j<16;j++){
  const o=at(-1145-j*.94,5.93)
  function edge(s){
   const [x,y,z]=o.world(s*pitch/2,0,0)
   return height(x,z)-y+Math.min(.89,.06+.105*(j-s/2))
  }
  const a=edge(-1),b=edge(1),h=(a+b)/2
  o.box(0,h/2-.29,0,pitch,h+.49,1.86,'#9b9082')
  o.part('box',0,h,0,hypot(pitch,b-a),.11,1.93,cap,0,atan2(b-a,pitch))
  o.cyl(0,h+.48,-.86,.078,1.06,iron)
  for(const y of [.38,.98])o.rod(-pitch/2,a+y,-.86,pitch/2,b+y,-.86,.061,iron)
 }
 const leaves=['#4c6738','#5c783f','#708948','#415d38']
 for(const [lo,hi,d] of [[-982,-974,-6],[-1039,-991,-6],[-1079,-1049,-6],[-1126,-1087,-6],[-1040,-1029,7],[-1124,-1094,8]]){
  for(let x=lo;x<hi;x+=1.25)at(x,d).part('stone',0,.51,0,2.08,1.48+.23*sin(x),1.14,leaves[Math.abs(Math.floor(x))%4])
 }
 for(const [lo,hi,d] of [[-1034,-990,-16],[-1074,-1058,-17.55],[-1125,-1093,-16],[-1022,-991,18],[-1041,-1025,5.74],[-1126,-1086,10.7],[-1175,-1166,-12]]){
  for(let x=lo;x<=hi;x+=lo===-1175?4:7){
   const o=at(x,d),h=8+sin(x)*1.4,pine=x<-1160
   o.cyl(0,h*.4,0,.39,h*.84,'#715943')
   for(let j=0;j<4;j++){
    if(pine)o.part('spire',0,h*.58+1.45*j,0,4.7-j*.78,4.5,4.7-j*.78,j%2?'#365948':'#2c5145')
    else{
     const t=x+j*1.57,u=1.31*cos(t),v=1.25*sin(t)
     o.rod(0,h*.43,0,u,h-.4,v,.17,'#66523f')
     o.part('stone',u,h+.89*cos(t),v,4.32,5.92,4.24,leaves[j],t)
    }
   }
  }
 }
}

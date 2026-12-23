// Internatsionalnaya. Approximate street elevations, gates and garages.
export function interEdge(art,height,r,p,b){
 const {atan2,hypot,round}=Math
 const chalk='#e6dcc4',iron='#433d39',brick='#a0533d',glass='#52636b',cap='#77695c'
 art.level('land',495)
 function facade(id,i,j,col,floors,depth){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let y=0
  for(let l=0;l<a.length-2;l+=2)y+=height(a[l],a[l+1])
  const f=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,atan2(dz,dx))
  const h=floors*3.05+.65,count=round(w/3.34)
  if(h>b[id][1]+.5){
   f.box(0,(b[id][1]+h)/2-.23,-depth/2,w,h-b[id][1]+.46,depth,col)
   f.box(0,h,-depth/2,w+.4,.25,depth+.34,cap)
  }
  f.box(0,h*.47,.055,w,h*1.04,.21,col)
  f.box(0,0,.17,w,1.55,.27,cap)
  f.box(0,h-.23,.18,w+.12,.27,.48,chalk)
  if(id===14553)f.box(0,4.73,.14,w,3.15,.17,'#96be8a')
  for(let k=0;k<count;k++)for(let t=0;t<floors;t++){
   const u=w*((k+.5)/count-.5),v=2.02+3.05*t
   if(id===189&&k%4===1&&t>0){
    f.box(u,v-.14,.68,3.04,2.88,1.24,'#d4c6ac')
    f.box(u,v+.22,1.33,2.87,1.68,.12,glass)
    f.box(u,v-1.05,1.34,2.94,.76,.14,k%3?chalk:'#a3b4b3')
    for(const x of [-.73,0,.73])f.box(u+x,v+.22,1.42,.06,1.7,.06,chalk)
    f.box(u,v+1.25,.82,3.16,.14,1.6,cap)
   }else{
    f.box(u,v,.25,1.83,1.84,.12,chalk)
    f.box(u,v,.33,1.61,1.63,.07,glass)
    f.box(u,v,.39,.075,1.65,.05,chalk)
    f.box(u,v-.92,.33,1.97,.13,.35,cap)
   }
  }
 }
 facade(189,6,4,'#dbceb3',5,12.6)
 facade(14553,6,4,'#ede5d7',2,8)
 facade(7269,4,2,'#e2d9bf',2,13)
 facade(4002,0,6,brick,2,11)
 facade(15641,6,4,brick,2,24)
 function fence(x,z,X,Z,c,gate){
  const dx=X-x,dz=Z-z,n=round(hypot(dx,dz)/3.6),w=hypot(dx,dz)/n
  for(let i=0;i<n;i++){
   const a=x+(i+.5)*dx/n,d=z+(i+.5)*dz/n
   const f=art.place(a,height(a,d),d,atan2(dz,dx))
   f.box(-w/2,1,0,.39,2.94,.41,c)
   f.box(-w/2,2.45,0,.48,.11,.5,cap)
   if(i===Math.floor(n/2)){
    f.box(0,.99,0,w-.18,2.53,.14,gate)
    for(let j=-4;j<=4;j++)f.box(w*j/11,1.12,0,.056,2.18,.19,iron)
    for(const y of [.19,2.12])f.box(0,y,0,w-.26,.08,.21,iron)
   }else{
    f.box(0,.78,0,w,2.86,.29,c)
    f.box(0,2.22,0,w,.11,.39,cap)
   }
  }
 }
 fence(-778,-575,-757,-583.6,'#e4decd','#7b4736')
 fence(-757,-571,-739,-578,chalk,'#878988')
 fence(-726,-583,-705,-591.5,chalk,'#704235')
 fence(-603,-636,-585,-632,brick,iron)
 fence(-585,-632,-560,-625,brick,iron)
 fence(-560,-625,-545,-614,brick,iron)
 fence(-545,-614,-540,-597,brick,iron)
 fence(-540,-597,-545,-567,brick,iron)
 fence(-553,-606,-550,-596,'#b6aca0','#878584')
 const a=r[424][2],s=(a[5]-a[3])/(a[4]-a[2])
 for(let j=0;j<11;j++){
  const x=-680+j*3.52,z=a[3]+(x-a[2])*s+7.45
  const f=art.place(x,height(x,z),z,atan2(s,1)),c=['#964b39','#814637','#7a3c2f','#669689'][j%4]
  f.box(0,.94,0,3.61,2.98,5.12,c)
  for(const side of [-1,1]){
   f.box(side*.9,1.2,-2.59,1.72,2.35,.09,c)
   f.box(side*.9,2.63,0,1.94,.13,5.42,cap,0,-side*.26)
   f.box(side*1.75,1.25,-2.67,.07,2.4,.08,iron)
   f.box(side*.13,1.23,-2.67,.07,.25,.09,iron)
  }
  f.box(0,1.21,-2.66,.05,2.39,.08,iron)
  for(let k=0;k<5;k++)f.box(0,2.44+k*.092,-2.52,3.55-.69*k,.107,.15,c)
 }
 for(let i=0;i<3;i++){
  const x=-553+i*1.14,z=-617.9+i*.84,c=i===1?'#c16b32':'#40674d'
  const f=art.place(x,height(x,z),z,.63)
  f.box(0,.62,0,1.19,1.08,.89,c)
  f.box(0,1.18,0,1.26,.13,.98,iron)
  for(const u of [-.45,.45])f.box(u,.11,0,.13,.21,.66,iron)
 }
 art.level('land')
}

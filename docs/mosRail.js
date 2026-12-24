// Московская. The existing suburban wire and its east posts belong to railway.js.
// Portal origins are railRoute poses at 48 m intervals on track 36.
export function mosRail(art,height,r,p,b){
 const steel='#495760',cement='#adaea6',blue='#3977a7',white='#eee8db'
 art.level('land',465)
 for(const [x,z,a,w] of [
  [118.84,-1458.45,.179,9.17],[127.27,-1505.70,.173,9.2],
  [135.58,-1552.98,.172,9.1],[144.63,-1600.11,.205,8.92],
  [154.46,-1647.09,.205,8.6],[165.82,-1693.72,.257,8.3],
  [178.04,-1740.14,.257,8.2],[190.25,-1786.55,.257,8.08],
  [202.47,-1832.97,.271,7.98]
 ]){
  const y=height(x,z)+.46,q=art.place(x,y,z,a)
  const [u,,v]=q.world(-w,0,0),h=height(u,v)-y
  q.cyl(-w,(8.14+h)/2,0,.29,8.56-h,cement)
  q.cyl(-w,h+.38,0,.55,1.2,cement)
  for(let j=0;j<4;j++)q.cyl(-w,h+.86+j*.29,0,.318,.29,j%2?white:'#b54638')
  for(const t of [7.31,8.06])q.box((4.1-w)/2,t,0,w+4.42,.13,.22,steel)
  for(let i=0;i<12;i++){
   const d=(4.1+w)/12,l=i*d-w
   q.rod(l,i%2?8.06:7.31,0,l+d,i%2?7.31:8.06,0,.081,steel)
  }
  q.rod(-w,5.58,0,2.3-w,7.31,0,.106,steel)
  q.rod(4.1,5.58,0,1.8,7.31,0,.106,steel)
  for(const l of [3.55-w,0]){
   q.cyl(l,7.1,0,.097,.49,steel)
   for(let i=0;i<3;i++)q.cyl(l,6.95+i*.113,0,.24,.066,'#674e40')
  }
 }

 // Short precast panels follow the siding. Leave the loading apron open.
 function wall(x,z,u,v){
  const len=Math.hypot(u-x,v-z),n=Math.ceil(len/3.1),d=len/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,X=x+t*(u-x),Z=z+t*(v-z)
   const q=art.place(X,height(X,Z),Z,Math.atan2(v-z,u-x))
   q.box(0,.97,0,d+.02,2.68,.17,i%3?cement:'#bbb9ae')
   q.box(d/2,1,0,.24,2.89,.33,'#95958c')
   for(const y of [.42,2.25])q.box(0,y,0,d,.1,.26,'#cac7bb')
  }
 }
 wall(129,-1450,141,-1514)
 wall(141,-1514,147,-1547)
 wall(147,-1547,155,-1598)
 wall(155,-1598,160,-1621)
 wall(184,-1722,194,-1760)

 // Traverse each western edge south to north. Negative local Z faces the rails.
 function face(id,i,j,cream=false){
  const [,H,,,,a]=b[id],ys=[]
  for(let k=0;k<a.length-2;k+=2)ys.push(height(a[k],a[k+1]))
  const top=Math.max(ys.reduce((s,v)=>s+v,0)/ys.length+H,Math.max(...ys)+1)
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1],len=Math.hypot(dx,dz)
  const q=art.place(a[i],top,a[i+1],Math.atan2(dz,dx))
  const n=Math.round(len/6),d=len/n
  // The south corner of 14291 pinches the through track. Leave the first bay bare.
  for(let k=cream?1:0;k<n;k++){
   const f=q.frame((k+.5)*d,0,0),[x,,z]=f.world(0,0,0)
   const h=top-height(x,z)+.48,grey=z<-1620&&z>-1700
   const col=cream?'#e3d2af':grey?'#9ca4a9':'#90bdd4'
   const edge=cream?'#b09b7d':grey?'#717c84':blue
   f.box(0,-h/2,-.055,d+.02,h,.134,col)
   f.box(0,-.16,-.155,d,.32,.21,edge)
   f.box(d/2,-h/2,-.147,.14,h,.13,edge)
   if(grey||cream){
    for(let l=-5;l<=5;l++)f.box(l*d/12,-h/2,-.13,.094,h,.064,grey?'#bfc5c7':'#f0e3c9')
   }
   if(cream&&k%3===1){
    f.box(0,2.1-h,-.19,4.73,5.25,.09,steel)
    for(const s of [-1,1])f.box(s*1.095,2.05-h,-.25,2.14,5,.06,'#857d6f')
   }
   if(!cream&&!grey){
    f.box(0,-1.94,-.15,d-.52,1.3,.12,'#405869')
    for(const s of [-1,0,1])f.box(s*d/4,-1.94,-.23,.09,1.31,.08,white)
    const depth=z>-1620?2.52:1.08
    f.box(0,-3.43,-depth/2,d+.03,.18,depth,blue,0,0,0,-.09)
    f.box(0,-3.48-depth*.045,-depth,d,.27,.12,blue)
    f.rod(d/2,-4.7,-.15,d/2,-3.6,-depth,.103,steel)
    f.rod(d/2,-3.54,0,d/2,-3.6,-depth,.11,steel)
   }
  }
 }
 face(3175,8,0)
 face(3176,2,4)
 face(3176,6,8)
 face(3176,12,14)
 face(14291,10,0,true)
}

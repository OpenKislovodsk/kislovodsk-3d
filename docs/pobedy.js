function position(a,z,offset){
  let i=2
  while(a[i+1]>z)i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],angle=Math.atan2(dz,dx)
  const x=a[i]+(z-a[i+1])*dx/dz-offset*Math.sin(angle)
  z+=offset*Math.cos(angle)
 return [x,z,angle]
}
// Southern stretch of Pobedy. Chainage follows the existing road, with
// negative offsets towards the retaining wall and positive towards the river.
export function pobedyStreet(art,height,road){
 const [,name,a]=road
 if(name!=='проспект Победы'||a[0]!==-327||a[1]!==-770)return
 function roadside(z,offset){
  const [x,Z,angle]=position(a,z,offset)
  return art.place(x,height(x,Z),Z,angle)
 }

 victoryWalk(art,roadside)
 art.level('public',520)
 const blocks=['#a6927a','#978672','#b4a48e','#968472','#ab9d88']
 for(let i=0;i<20;i++){
  const p=roadside(-785-2*i,-13.6),rows=Math.min(9,5+i,23-i)
  p.box(0,rows*.21-.45,0,2.12,rows*.42+.9,.7,'#766e62')
  for(let j=0;j<rows;j++){
   const widths=j%2?[.52,1.04,.52]:[1.04,1.04]
   let u=-1.04
   for(const w of widths){
    p.box(u+w/2,j*.42+.21,.36,w-.028,.396,.09,blocks[(3*i+j*7+Math.round(u*2)+5)%5])
    u+=w
   }
  }
  p.box(0,rows*.42+.08,0,2.1,.16,.93,'#c1b59e')
  if(i%4!==1) p.part('hedge',0,rows*.42,.45,2.45,.7+i%4*.5,.74,i%2?'#486631':'#587744')
 }
 art.level('trees',740)
 for(const [z,h,offset] of [[-799,14],[-809,17],[-819,15],[-831,16],[-840,12],[-791,15],[-1020,14],[-1033,17],[-1044,16],[-1054,18],[-1070,16],[-1084,13],[-1130,17,8.35],[-1140,15,8.3],[-1147,18,10.2],[-1171,16,9],[-1194,17,8.62],[-1205,18,8.55],[-1215,16,8.5],[-1212,17,-19],
  [-1226,17,8.65],[-1236,18,8.48],[-1246,16,8.53],[-1282,18,8.43],[-1294,17,8.58],
  [-1269,18,-8.07],[-1279,16,-8.02],[-1289,19,-8.12],[-1299,16,-8.2],[-1308,17,-8.14],[-1416,16,-32],[-1423,19,-35],
  [-1507,17,-8.6],[-1518,18,-8.6],[-1529,15,-8.6],[-1541,18,-8.6],[-1552,17,-8.6],[-1558,17,-8.6],[-1577,16,-8.6],[-1584,19,-8.6],[-1592,16,-8.6],[-1603,17,-8.6],
  [-1610,16,-8.6],[-1620,16,8.45],[-1648,19,-8.43],[-1656,17,-8.48],[-1664,18,-8.57],
  [-1669,18,8.4],[-1677,16,8.48],[-1685,18,8.39],[-1693,19,8.46],[-1701,17,8.46],[-1709,19,8.41],[-1717,16,8.45],[-1725,18,8.44],[-1733,18,8.51],
  [-1748,18,8.6],[-1756,17,8.4],[-1764,19,8.5],[-1772,18,8.5],[-1781,17,8.6],[-1788,19,8.6],[-1784,17,-8.4],[-1791,17,-8.4],
  [-1799,19,-10.7],[-1807,18,-10.62],[-1821,17,-10.55],[-1828,19,-10.4],[-1835,17,-10.49],
  [-1799,18,10.45],[-1811,19,10.44],[-1829,17,10.5]]){
  const p=roadside(z,offset??(z< -1000?-7.65:-8.9))
  p.cyl(0,h*.46-.3,0,.42,h*.92+.6,'#655041')
  if(z< -1000){
   // Mature spruces have visible branch whorls and a high clear trunk.
   for(let j=0;j<11;j++){
    const bottom=z< -1120?5.3:3.7,y=bottom+(h-bottom-.3)*j/11,r=(1-j/12)*2.55
    p.part('spire',0,y+.42,0,r*1.48,2.85,r*1.48,'#264b3c')
    for(let k=0;k<7;k++){
     const b=k*2*Math.PI/7+j*1.74,len=r*(.86+.12*Math.sin(3*j+k*2))
     const arm=p.frame(0,y,0,b)
     arm.part('hedge',len*.58,-len*.14,0,len*1.45,.83,len*.53,
      (k+j)%3?'#325945':'#446653',0,-.31)
    }
   }
   continue
  }
  for(let i=0;i<7;i++){
   const y=3.4+(h-3.4)*i/7,r=2.65-.29*i
   p.part('spire',0,y+Math.min(1,(h-y)/2),0,r*2,Math.min(4,h-y),r*2,i%2?'#315842':'#254d3b')
   for(let k=0;k<6;k++){
    const b=k*Math.PI/3+i*1.7
    p.part('hedge',r*.64*Math.cos(b),y,-r*.64*Math.sin(b),r,.85,r*.53,
     k%2?'#38624a':'#2d523e',-b,-.31)
   }
  }
 }
 art.level('trees',740)
 for(const z of [-828,-840,-853,-886,-898,-931,-941,-951,-971,-980,-1107,-1118]){
  const p=roadside(z,15.6)
  p.rod(0,-.5,0,.65,4,.5,.62,'#645746')
  for(let i=0;i<9;i++){
   const b=i*2.4,u=3*Math.cos(b),w=3*Math.sin(b),v=6+i%3
   p.rod(.65,3,.5,u,v,w,.25,'#675846')
   p.part('hedge',u,v,w,5,4.5,5,i%2?'#78934a':'#698943')
   for(let k=-1;k<=1;k++){
    const len=3+(i+k+2)%4*.62
    p.part('hedge',4.4*Math.cos(b+k*.23),v-len*.36,4.4*Math.sin(b+k*.23),
     1.5,len,1.45,k?'#84a351':'#739445')
   }
  }
 }
 art.level('public',520)
 const sign=roadside(-848,-8.4).frame(0,0,0,-Math.PI/2)
 for(const x of [-.8,.8])sign.cyl(x,1.65,-.1,.09,3.9,'#909595')
 sign.box(0,2.9,0,2.76,1.59,.1,'#333838')
 const labels=['↑  Жемчужина Кавказа','←  Целебный Нарзан','←  им. Г. К. Орджоникидзе']
 labels.forEach((text,i)=>sign.sign(0,3.42-i*.52,.055,2.7,.49,text,'#181a1d','#fafaf6'))
}

// Use the same road normals for the promenade, the parking strip and cars.
export function paintPobedy(c,a){
 c.save()
 function strip(from,to,inner,outer,tint){
  const section=[from,...a.filter((z,i)=>i%2&&z<from&&z>to),to]
  c.beginPath()
  for(const z of section)c.lineTo(...position(a,z,inner).slice(0,2))
  for(const z of section.reverse())c.lineTo(...position(a,z,outer).slice(0,2))
  c.closePath();c.fillStyle=tint;c.fill()
 }
 strip(-1217,-1324,-9.35,-16.95,'#d5b598')
 strip(-1330,-1375,-6.61,-33.8,'#d2c4a9')
 strip(-1217,-1254,9.45,15.7,'#cfbda5')
 strip(-1262,-1309,9.4,18.9,'#cfbda5')
 strip(-1309,-1374,6.59,19.5,'#d0c5af')
 strip(-899,-980,-6.4,-17.9,'#cfc0aa')
 strip(-1217,-1324,-9.35,-16.95,'#d5b598')
 strip(-1330,-1375,-6.61,-33.8,'#d2c4a9')
 strip(-1217,-1254,9.45,15.7,'#cfbda5')
 strip(-1262,-1309,9.4,18.9,'#cfbda5')
 strip(-1309,-1374,6.59,19.5,'#d0c5af')
 strip(-899,-980,-6.4,-9.8,'#92908c')
 strip(-899,-980,6.4,19.7,'#cbbda6')
 strip(-899,-980,6.4,9.8,'#969490')
 strip(-899,-980,9.8,10.05,'#eee4d0')
 c.restore()
}
export function hotelBays(a){
 const bays=[]
 for(const side of [-1,1]){
  for(const z of side<0?[-908,-917,-924,-932,-940,-953,-960,-968,-975]:[-908,-931,-938,-945,-953,-960,-968,-975]){
   const [x,v,angle]=position(a,z,8.05*side)
   bays.push([x,v,Math.PI/2-angle+(side<0?Math.PI:0),0])
  }
 }
 return bays
}

// The coarse elevation grid includes the hillside behind the hotels.
// Give the road and paved forecourts a common grade, blending at the edges.
export function hotelGrade(x,z,y){
 if(z< -1050||z> -830||x< -380||x> -180)return y
 const across=(x+278)*.93+(z+940)*.37
 const along=(x+278)*.37-(z+940)*.93
 const edge=Math.max(Math.abs(along)-55,Math.abs(across+3)-30,0)
 const t=Math.min(1,edge/30)
 return y+(-75.25-.013*along-.008*across-y)*(1-t*t*(3-2*t))
}

// The paved walk runs behind a row of spruces. The western rail
// continues past Rechnoy, the eastern one stops before the turn.
function victoryWalk(art,roadside){
 art.level('public',540)
 const steel='#a6a89f'
 function rail(start,end,offset){
  const n=Math.ceil((start-end)/2.5)
  let last
  for(let i=0;i<=n;i++){
   const p=roadside(start+(end-start)*i/n,offset)
   p.cyl(0,.42,0,.084,1.27,steel)
   if(last){
    const [x,y,z]=p.world(0,0,0),[a,b,c]=last.world(0,0,0)
    const len=Math.hypot(x-a,z-c),dy=y-b
    const q=art.place(a,b,c,Math.atan2(z-c,x-a))
    for(const h of [.18,.95,1.045])q.rod(0,h,0,len,h+dy,0,.05,steel)
    for(const h of [.18,.95])q.rod(0,h,0,len,1.13-h+dy,0,.035,steel)
    q.box(len/2,.565+dy/2,0,.115,.115,.068,steel,0,Math.PI/4)
   }
   last=p
  }
 }
 rail(-1216,-1263,-6.94)
 rail(-1212,-1253,7.38)
 for(const z of [-1229,-1242,-1255,-1274,-1288,-1302,-1315]){
  const p=roadside(z,-15.45)
  p.box(0,.19,0,1.64,.58,1.23,'#a6987d')
  p.box(0,.48,0,1.7,.11,1.29,'#cbbda3')
  p.box(0,.54,0,1.55,.05,1.17,'#544032')
  for(let j=0;j<15;j++){
   const x=j%5*.31-.62,w=Math.floor(j/5)*.35-.35
   p.part('hedge',x,.63,w,.44,.33,.44,'#598031')
   p.part('orb',x,.77,w,.21,.16,.21,j%3?'#f1c43b':'#e49535')
  }
  if(z<-1300)continue
  const bush=roadside(z-3,-18.5)
  for(let j=0;j<8;j++){
   const t=j*2.4
   bush.part('hedge',.52*Math.cos(t),1.2,.52*Math.sin(t),1.31,2.58,1.31,j%2?'#65792e':'#84923c')
  }
  bush.part('hedge',0,1.68,0,1.6,3.45,1.6,'#748932')
 }
 for(const z of [-1249,-1295,-1314]){
  const p=roadside(z,-20.4)
  for(const x of [-.87,.87]){
   p.box(x,.22,0,.095,.62,.54,'#363a38')
   p.rod(x,.33,-.22,x,1,-.37,.07,'#363a38')
  }
  for(let j=0;j<4;j++){
   p.box(0,.51,j*.14-.21,2.26,.066,.125,'#865a39')
   p.box(0,.64+j*.11,-.24-j*.024,2.26,.09,.067,'#976746')
  }
 }
 // Low beds and three-globe lamps on the approach to the administration.
 for(const z of [-1336,-1367]){
  for(let j=0;j<8;j++){
   const p=roadside(z,-15-j*2.3)
   p.box(0,.01,0,2,.27,2.33,'#664934')
   for(let k=0;k<6;k++)p.part('hedge',k%2-.5,.21,Math.floor(k/2)*.76-.76,1.11,.37,.92,k%2?'#af323f':'#cb4a45')
  }
  const p=roadside(z+(z===-1336?2:-2),-18.6)
  p.cyl(0,2,0,.14,4.5,'#333837')
  p.cyl(0,.3,0,.33,.98,'#333837')
  for(const x of [-.64,0,.64]){
   const h=x?4.38:4.73
   p.rod(0,3.76,0,x,h,0,.072,'#343b3a')
   p.part('orb',x,h+.16,0,.41,.41,.41,'#faf1d6',0,0,1)
  }
 }
 for(const [z,side] of [[-1252,-1],[-1274,1],[-1302,-1]]){
  const p=roadside(z,side*7.69).frame(0,0,0,side*Math.PI/2)
  p.cyl(0,1.42,0,.068,3.45,steel)
  for(const [diameter,tint,depth] of [[.84,'#a5a6a1',0],[.82,'#b52524',.042],[.68,'#f8f7ec',.074]]){
   p.part('cyl',0,2.86,depth,diameter,.05,diameter,tint,0,0,0,Math.PI/2)
  }
  p.sign(0,2.86,.104,.51,.39,'40','#20201d','#f8f7ec',true)
 }
 const lane=roadside(-1252,-7.69).frame(0,0,0,-Math.PI/2)
 lane.box(0,3.74,0,1.51,1.01,.09,'#faf9eb')
 lane.box(0,3.74,.05,1.44,.94,.04,'#19468e')
 for(const x of [-.39,.29]){
  lane.box(x,3.61,.082,.074,.65,.02,'#faf9eb')
  const q=lane.frame(x,3.94,.084)
  if(x>0)q.box(.105,0,0,.28,.074,.02,'#faf9eb')
  for(const dir of [-1,1]){
   if(x<0)q.rod(0,.14,0,dir*.15,-.06,0,.069,'#faf9eb')
   else q.rod(.31,0,0,.14,dir*.14,0,.069,'#faf9eb')
  }
 }
}

// Deciduous canopy flanking the bridge, with a gap over the channel.
export function bridgeGrove(art,height){
 art.level('trees',720)
 for(const side of [-1,1])for(let i=0;i<10;i++){
  const u=3+i*6.5,w=side*(15+(i*7%5))
  if(u>24&&u<40)continue
  const x=3+.2605*u+.9655*w,z=-1837-.9655*u+.2605*w
  const p=art.place(x,height(x,z),z),h=7+(i*3+side)%6
  p.rod(0,-.5,0,0,h-1,0,.52,'#625744')
  for(let j=0;j<6;j++){
   const t=j*2.4+i,dx=2.6*Math.cos(t),dz=2.6*Math.sin(t),y=h+j%3
   p.rod(0,h*.53,0,dx,y,dz,.21,'#66513c')
   p.part('hedge',dx,y,dz,6,6.7,6,['#547536','#618644','#759045'][(j+i)%3])
  }
 }
}

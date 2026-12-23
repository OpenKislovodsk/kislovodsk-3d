// Olkhovka embankment. Estimated planting, railings and kerbside details.
export function olRiver(art,height,r,p,b,lamps=[]){
 const {atan2,sin,cos,hypot,PI,ceil}=Math
 const axis=[...r[163][2].slice(-6),...r[1387][2]]
 // Intersect adjacent offset lines at each bend to avoid gaps in the coping.
 function bank(z,d){
  let i=0
  while(i+4<axis.length&&axis[i+3]>=z)i+=2
  function angle(k){return atan2(axis[k+3]-axis[k+1],axis[k+2]-axis[k])}
  const t=angle(i),u=(z-axis[i+1])/(axis[i+3]-axis[i+1])
  const m=-(i?(1-u)*Math.tan((angle(i-2)-t)/2):0)-(i+4<axis.length?u*Math.tan((angle(i+2)-t)/2):0)
  return [axis[i]+u*(axis[i+2]-axis[i])+d*(m*cos(t)-sin(t)),z+d*(m*sin(t)+cos(t)),t]
 }
 function at(z,d,ground=d){
  const [x,y,t]=bank(z,d),[u,v]=bank(z,ground)
  return art.place(x,height(u,v),y,t)
 }
 art.level('land',355)
 // Stop at the existing Kabardinka bridge and the footbridge approach.
 const steel='#697274',stone='#9b907d'
 for(const [a,end] of [[1479,1476.8],[1475.1,1473],[1473,1462.8],[1449.4,1440],[1440,1429],[1429,1390],[1390,1362],[1362,1345],[1345,1321]]){
  const [x,z]=bank(a,4.85),[u,v]=bank(end,4.85)
  const count=ceil(hypot(x-u,z-v)/2.38),step=(end-a)/count
  for(let j=0;j<count;j++){
   const n=a+step*j,m=n+step,[X,Z]=bank(n,4.85),[U,V]=bank(m,4.85)
   const f=at(n,4.85,3.8),g=at(m,4.85,3.8),w=hypot(U-X,V-Z),rise=g.world(0,0,0)[1]-f.world(0,0,0)[1]
   const rail=a===1440,h=rail?.11:n<1360?.21:.42
   f.box(w/2,h-.74+rise/2,0,w+.04,1.47,.36,j%4?stone:'#938978')
   f.rod(0,h,0,w,h+rise,0,.14,'#c3b8a3')
   if(rail){
    f.cyl(0,.63,0,.068,1.11,steel)
    f.rod(0,1.17,0,w,1.17+rise,0,.081,steel)
    if(j===count-1)g.cyl(0,.63,0,.068,1.11,steel)
   }
  }
 }
 for(let n=1323;n<1479;n+=2.13){
  if(n>1446&&n<1464||n>1472)continue
  const f=at(n,6.03+.27*sin(n))
  f.part('hedge',0,.64,0,3.55,2.71+sin(n),2.18,n<1370?'#5c793a':'#456931',n)
  if(n<1366||n>1405&&n<1425){
   f.part('stone',.43,1.68,.51,3.73,2.93+cos(n),2.49,'#557437',n)
  }
 }
 for(const n of [1328,1336,1344,1352,1364,1373,1404,1412,1421,1436,1443,1466]){
  const f=at(n,n>1441?5.72:6.63)
  f.cyl(0,2.11,0,.36,5.78,'#67543d')
  for(const j of [-1,0,1]){
   const h=7.35+sin(n)-j*j,v=1.45*sin(n+j)
   f.rod(0,2.31,0,j*1.75,h,v,.16,'#645138')
   f.part('stone',j*1.75,h,v,5.02,5.94,5.37,j?'#496a32':'#66823e',n+j)
  }
 }
 // Willow with arched limbs and long hanging sprays beside the walk.
 const willow=at(1390,7.03)
 willow.cyl(0,2,0,.78,5.14,'#635643')
 willow.part('stone',0,8.27,0,8.42,7.85,8.13,'#617d36',.7)
 for(let i=0;i<15;i++){
  const t=i*2*PI/15,f=willow.frame(0,0,0,t)
  const h=8.3+.82*sin(i*4),u=3.52+.68*cos(i*7)
  f.rod(0,2.46,0,u*.58,h-.85,0,.28,'#624d38')
  f.rod(u*.58,h-.85,0,u,h,0,.19,'#6a5338')
  f.part('stone',u,h,0,3.85,4.64,3.62,i%2?'#758f43':'#627d35',t)
  for(let j=-1;j<=1;j++){
   const bottom=sin(t)<-.38?3.35+.33*cos(i+j):1.06+.49*sin(i*5+j)
   f.part('cup',u+1.12+.17*j,(h+bottom)/2,j*.76,1.05,h-bottom,1.28,j?'#6d853b':'#809743',t)
  }
 }
 for(const n of [1338,1370,1416,1469]){
  const [x,z]=bank(n,5.25)
  if(lamps.some(([u,v])=>hypot(u-x,v-z)<3.5))continue
  const pole=at(n,5.25,3.7)
  pole.cyl(0,3.38,0,.21,7.43,'#9e9789')
  pole.box(0,.58,0,.29,1.16,.29,'#dedbc7')
  pole.rod(0,6.58,0,0,7.24,-1.36,.081,steel)
  pole.box(0,7.2,-1.51,.31,.14,.76,'#626666')
  pole.box(0,7.12,-1.51,.26,.07,.62,'#f8e6b4')
 }
 const bin=at(1475.95,5.04,3.84)
 bin.box(0,-.21,0,1.61,.48,1.34,stone)
 bin.box(0,.64,0,1.25,.98,.89,'#286041')
 bin.box(0,1.14,0,1.34,.104,.98,'#34734c')
 for(const s of [-1,1]){
  bin.box(s*.66,.93,0,.13,.11,.38,steel)
  for(const k of [-1,1])bin.part('orb',s*.48,.13,k*.32,.18,.22,.2,'#393b36')
 }
 art.level('land')
}

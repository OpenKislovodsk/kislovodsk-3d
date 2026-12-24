// Estimated facade and planting details between Leningradskaya and Ostrovskogo.
export function gubMiddle(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,PI,hypot}=Math
 const road=r[33][2],iron='#434543',cream='#fff4df',glass='#5c737a',stone='#ae9f8d'
 function edge(z,d){
  let i=0
  while(i+4<road.length&&road[i+3]<z)i+=2
  const t=atan2(road[i+3]-road[i+1],road[i+2]-road[i])
  const x=road[i]+(z-road[i+1])/Math.tan(t)+d*sin(t),v=z-d*cos(t)
  return art.place(x,height(x,v),v,t+(d<0?PI:0))
 }
 function front(id,i,j){
  const a=b[id][5],x=(a[i]+a[j])/2,z=(a[i+1]+a[j+1])/2
  return art.place(x,height(x,z),z,atan2(a[j+1]-a[i+1],a[j]-a[i]))
 }
 art.level('land',455)
 // An open steel shelter with slatted bench.
 const bus=edge(-1848,-5.49)
 for(const x of [-2.62,2.62]){
  for(const s of [-1,1])bus.cyl(x,1.14,s*.8,.085,2.98,iron)
  bus.rod(x,2.54,-1.12,x,2.82,0,.11,iron)
  bus.rod(x,2.54,1.12,x,2.82,0,.11,iron)
 }
 for(const s of [-1,1]){
  bus.box(0,2.68,s*.57,5.61,.09,1.19,'#c3b999',0,0,0,s*.24)
  bus.box(1.56*s,.21,-.39,.11,.77,.49,iron)
 }
 for(let i=0;i<4;i++)bus.box(0,.54,-.6+i*.145,3.75,.093,.13,'#96683a')
 bus.box(0,.85,-.73,5.32,.07,.06,iron)
 const kiosk=edge(-1784,-11.35)
 kiosk.box(0,1.16,0,3.87,2.99,2.21,'#e9e4d9')
 kiosk.box(0,2.69,.13,4.22,.21,2.87,'#66645c')
 kiosk.box(0,1.57,1.13,3.15,1.24,.12,glass)
 kiosk.box(0,.96,1.31,3.42,.09,.51,cream)
 for(const s of [-1,1])kiosk.box(s*.56,1.57,1.21,.076,1.25,.1,cream)
 // Perforated concrete screen with a continuous plinth.
 for(let z=-1806;z<-1756;z+=2.53){
  const f=edge(z,12.62)
  f.box(0,.22,0,2.68,1.05,.31,stone)
  f.box(0,1.69,0,2.68,.19,.34,'#ccbea8')
  f.box(-1.25,.84,0,.24,2.08,.47,stone)
  for(let n=-3;n<=3;n++)f.box(n*.32,1.16,0,.155,.91,.16,'#d4c8b5')
 }
 for(const [lo,hi,d,step] of [
  [-1868,-1863,5,7],[-1820,-1752,5.13,6.4],[-1777,-1725,15.7,7],
  [-1713,-1651,5.66,6],[-1710,-1657,13.4,7],[-1635,-1622,4.03,7],
  [-1866,-1856,-5.2,7],[-1842,-1779,-5.2,6.6],[-1762,-1732,-5,6.7],
  [-1698,-1680,-5.31,7],[-1649,-1572,-5.47,6.2],[-1644,-1583,-14.4,7.6]
 ])for(let z=lo;z<hi;z+=step){
  const f=edge(z,d+.32*cos(z)),[x,,v]=f.world(0,0,0)
  if(lamps.some(([u,w])=>hypot(x-u,v-w)<1.78))continue
  const h=8.4+sin(z)*1.38
  f.cyl(0,h*.25,0,.34,h*.59,'#63513d')
  for(let i=0;i<3;i++){
   const u=1.6*sin(z+2.09*i),w=1.6*cos(z+2.09*i)
   f.rod(0,2.2,0,u,h*.64,w,.17,'#594232')
   f.part('stone',u,h*(.62+i*.08),w,6.64,6.58,6.3,['#456333','#536f36','#648237'][i],z+i)
  }
 }
 const thuja=edge(-1708,-5.54)
 thuja.cyl(0,.39,0,.13,1.34,'#654530')
 thuja.part('hedge',0,1.52,0,1.23,2.9,1.28,'#406130')
 art.level('public',355)
 function shop(f,n,paint){
  f.box(0,1.44,-.15,n*2.44,3.8,.69,paint)
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*2.44
   f.box(x,1.37,.26,2.14,2.55,.16,iron)
   f.box(x,1.37,.36,1.97,2.36,.072,glass)
   f.box(x,1.37,.42,.073,2.37,.073,cream)
   f.box(x,2.15,.42,1.95,.073,.073,cream)
  }
  f.box(0,2.99,.41,n*2.44,.57,.47,paint)
  f.box(0,3.31,.6,n*2.44+.22,.115,1.18,iron)
 }
 const ochre=front(4264,0,6)
 shop(ochre,8,'#ac7545')
 ochre.box(0,5.35,-.15,20.39,4.18,.63,'#cf9859')
 for(const x of [-7.4,-2.44,2.44,7.4]){
  const g=ochre.frame(x,5.15,.21)
  for(const y of [-1.69,.97])g.box(0,y,.56,3.94,.2,1.37,cream)
  g.box(0,-1.14,.58,3.59,1.1,1.15,'#c38b4a')
  for(const side of [-1,0,1]){
   const q=g.frame(side*1.29,0,side?.8:1.16,-side*.51)
   q.box(0,.17,0,1.45,1.63,.14,cream)
   q.box(0,.17,.09,1.3,1.48,.06,glass)
   q.box(0,.17,.15,.067,1.5,.06,cream)
  }
 }
 const yellow=front(3137,4,6)
 yellow.box(0,3,-.14,30.13,7.04,.55,'#e7c884')
 yellow.box(0,6.49,.13,30.28,.24,.43,cream)
 for(let x=-13;x<14;x+=3.25){
  yellow.box(x,4.72,.18,1.68,1.94,.19,cream)
  yellow.box(x,4.72,.31,1.46,1.71,.09,glass)
  yellow.box(x,4.72,.38,.07,1.8,.06,cream)
 }
 shop(yellow.frame(8,0,.24),5,'#d7b46c')
 const blade=yellow.frame(12,4.63,.93,-PI/2)
 blade.box(0,0,0,1.06,3.48,.19,'#812b32')
 for(let j=0;j<5;j++)blade.sign(0,1.26-j*.63,.105,.83,.62,'ДВЕРИ'[j],cream,'#812b32',true)
 shop(yellow.frame(-8,0,.24),5,'#503830')
 const red=front(4262,0,6)
 red.box(0,3.36,-.13,16.25,7.38,.51,'#ad5540')
 for(let x=-6;x<=6;x+=3){
  red.box(x,4.84,.19,1.51,1.93,.21,cream)
  red.box(x,4.84,.31,1.33,1.76,.1,glass)
  red.box(x,4.84,.39,.063,1.81,.06,cream)
 }
 shop(red,6,'#af5740')
 shop(front(4263,0,6),4,'#c79166')
 shop(front(17354,0,2),4,'#a26043')
 art.level('land')
}

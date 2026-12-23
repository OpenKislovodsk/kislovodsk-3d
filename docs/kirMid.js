// Kirova, near the bus stop. The entrance wing, railings and gates
// are approximate, aligned to the forecourt and the mapped drives.
export function kirMid(art,height,r,p,b){
 const {atan2,PI,sin,hypot,ceil}=Math
 const iron='#373737',cream='#efe9db',glass='#54636b',ochre='#bf9e63',stone='#a79880'
 const place=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 function at(z,d,angle=0){
  const a=r[z<-1367?1110:1109][2]
  let i=z<-1367?2:a.length-4
  if(z<-1367){while(i<a.length-2&&a[i+1]>z)i+=2}
  else{while(i>2&&a[i-1]>z)i-=2}
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],k=dx/dz
  return place(a[i]+(z-a[i+1])*k+d*hypot(1,k),z,atan2(-1,-k)+angle)
 }
 art.level('land',490)
 const t=atan2(-24,7),f=place(229,-1328.5,t)
 // Main curtain wall, recessed doors and two-storey glazed bays.
 f.box(0,4.6,-3.4,17.8,12,6.8,ochre)
 f.box(0,10.63,-3.4,18.56,.25,7.51,'#868884')
 f.box(0,10.38,-3.4,18.33,.28,7.24,cream)
 f.box(0,.1,0,17.85,1.43,.23,stone)
 f.box(0,5,.19,9.84,9.48,.35,glass)
 for(const s of [-1,1]){
  f.box(5.04*s,5,.31,.36,10.07,.64,cream)
  f.box(6.05*s,5,.12,.93,9.28,.26,glass)
  for(const k of [-1,1])f.box(6.05*s+.46*k,5,.28,.07,9.38,.065,cream)
  for(let i=0;i<=9;i++)f.box(6.05*s,.47+i,.28,1,.067,.06,cream)
  f.box(s*8.12,5,.14,.69,10.31,.34,'#d1b27b')
 }
 for(let i=-6;i<=6;i++)f.box(i*.79,6.56,.42,.084,6.49,.085,cream)
 for(let i=0;i<=6;i++)f.box(0,3.28+1.07*i,.43,9.8,i%3?.079:.24,.11,cream)
 for(let i=-4;i<=4;i++)f.box(i*1.15,1.99,.43,.1,2.58,.12,cream)
 f.box(0,2.71,.45,9.52,.11,.13,cream)
 f.box(0,3.48,1,10.8,.25,2.3,cream)
 for(const s of [-1,1])f.cyl(s*4.58,1.93,1.85,.25,2.95,cream)
 for(let i=0;i<5;i++)f.box(0,.24-.035*i,1.1+i*.39,10.43-i*.15,1.34-.12*i,2.1+i*.39,'#c2b6a0')
 // A short apron joins the steps to the gate across sloping ground.
 for(let i=0;i<6;i++){
  const [x,,z]=f.world(0,0,4.84+i*.88)
  place(x,z,t).box(0,-.14,0,4.34,.43,.9,'#bcb1a1')
 }
 for(const x of [-4.48,4.48]){
  f.cyl(x,1.06,4.29,.068,1.2,iron)
  f.rod(x,1.91,1.85,x,1.65,4.29,.074,iron)
 }
 // Two external stair flights on the north return.
 const end=f.frame(8.94,0,-3.5,-PI/2)
 for(let i=0;i<2;i++){
  const s=i?1:-1,y=.77+i*3.24
  for(let j=0;j<18;j++)end.box((j-8.5)*.26*s,y+j*.18,.87,.29,.21,1.55,cream)
  end.rod(-2.34*s,y-.19,.87,2.34*s,y+3.05,.87,.21,cream)
  end.rod(-2.34*s,y+1,1.6,2.34*s,y+4.24,1.6,.075,cream)
  for(let j=0;j<18;j+=2)end.box((j-8.5)*.26*s,y+j*.18+.52,1.6,.04,1,.04,cream)
  end.box(2.84*s,y+3.17,.86,1.17,.19,1.67,cream)
 }
 function span(start,stop,d,style){
  const n=ceil((start-stop)/2.35)
  for(let i=0;i<n;i++){
   const z=start+(stop-start)*(i+.5)/n,g=at(z,d)
   const [x,,v]=g.world(0,0,0),[u,,q]=at(z+(start-stop)/n,d).world(0,0,0)
   const w=hypot(u-x,q-v)
   if(style==='iron'){
    g.box(0,.01,0,w+.04,1.07,.36,stone)
    g.box(0,.55,0,w+.06,.1,.45,'#d6c7ae')
    g.box(-w/2,1.35,0,.105,2.14,.105,iron)
    for(let j=1;j<10;j++)g.box(w*(j/10-.5),1.46,0,.047,1.89,.047,iron)
    for(const y of [.79,2.17])g.box(0,y,0,w+.05,.067,.065,iron)
   }else{
    const col=style==='gate'?'#70635c':style==='sand'?'#bc995d':'#e0d2b0'
    g.box(0,.92,0,w+.04,2.82,.21,col)
    g.box(0,2.36,0,w+.04,.13,.35,style==='gate'?iron:cream)
    g.box(-w/2,1.03,0,.24,2.77,.31,col)
   }
  }
 }
 for(const [z,u] of [[-1306,-1321],[-1329,-1355],[-1370,-1400],[-1408,-1411],[-1421,-1435]])span(z,u,-10.75,'iron')
 span(-1311,-1329,12.32,'wall')
 span(-1330,-1334,12.32,'gate')
 span(-1343,-1353,11.8,'wall')
 span(-1376,-1396,12.35,'sand')
 span(-1404,-1409,12.45,'gate')
 span(-1409,-1422,12.45,'sand')
 for(const z of [-1319,-1331,-1347,-1399,-1409]){
  const lamp=at(z,-11.12)
  lamp.cyl(0,1.35,0,.105,3.52,iron)
  lamp.part('orb',0,3.25,0,.59,.59,.59,'#f5da95',0,0,1)
 }
 // Passenger shelter facing the street.
 const stop=at(-1411,6.31)
 stop.box(0,-.23,0,5.52,.65,2.12,'#aca395')
 for(const x of [-2.44,-.81,.81,2.44])stop.box(x,1.22,.84,.095,2.76,.1,'#673b32')
 for(const x of [-1.62,0,1.62]){
  stop.box(x,1.36,.84,1.54,2.27,.079,'#9a624e')
  stop.box(x,1.76,.78,1.47,1.07,.054,'#677e82')
  stop.box(x,.4,.33,.09,.57,.42,iron)
 }
 for(let j=0;j<4;j++)stop.box(0,.66,.13+j*.118,4.22,.075,.109,'#be8858')
 stop.box(0,2.68,0,5.32,.18,2.16,'#833e34')
 stop.box(0,2.57,-1.02,5.4,.21,.1,'#b15c40')
 const sign=at(-1405.6,4.15,PI/2)
 sign.cyl(0,1.21,0,.078,3,'#8b8d85')
 sign.box(0,2.44,0,.77,1.07,.08,'#215390')
 sign.box(0,2.51,.054,.63,.68,.031,cream)
 sign.box(0,2.51,.081,.51,.24,.031,iron)
 for(let j=-2;j<=2;j++)sign.box(j*.09,2.55,.1,.074,.089,.023,cream)
 for(const s of [-1,1])sign.part('orb',s*.14,2.39,.103,.092,.092,.046,iron)
 art.level('trees',485)
 for(let z=-1306;z>=-1352;z-=1.73){
  if(z<-1320&&z>-1330)continue
  const g=at(z,-12.19)
  g.part('stone',0,.52,0,2.53,1.58,1.22,'#486632',z)
 }
 for(const z of [-1319,-1333,-1340,-1348]){
  const tree=at(z,-14.83),h=7+.82*sin(z)
  tree.cyl(0,1.37,0,.33,3.6,'#675340')
  for(let j=0;j<6;j++){
   const w=h*(.59-j*.071)
   tree.part('spire',0,2.17+j*h*.142,0,w,.45*h,w,j%2?'#476a68':'#3d5e60',j)
  }
 }
}

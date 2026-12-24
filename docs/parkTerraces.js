// Small park restaurants. The Chess House shell and entrance are in parkDetails.js.
// The decks step up the hill rather than using a single elevation for a whole frontage.
export function parkTerraces(art,height,r){
 const {PI,sin,cos,hypot,atan2,ceil}=Math
 const iron='#30302d',wood='#985533',cream='#efe2c6',stone='#c49865',wine='#99392c'
 const site=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 function along(id,from,to,offset,step,draw){
  const path=r[id][2]
  for(let j=2;j<path.length;j+=2){
   const x=path[j-2],z=path[j-1],dx=path[j]-x,dz=path[j+1]-z
   const lo=Math.max(from,x),hi=Math.min(to,x+dx)
   if(hi<=lo)continue
   const angle=atan2(dz,dx),length=hypot(dx,dz)*(hi-lo)/dx,n=ceil(length/step)
   for(let i=0;i<n;i++){
    const mid=lo+(i+.5)*(hi-lo)/n
    draw(site(mid-sin(angle)*offset,z+(mid-x)*dz/dx+cos(angle)*offset,angle),length/n,i)
   }
  }
 }
 function table(p,x,z,umbrella){
  p.cyl(x,.43,z,.09,.84,iron)
  p.cyl(x,.85,z,.9,.08,cream)
  for(const s of [-1,1]){
   p.box(x+s*.73,.29,z,.45,.58,.49,wood)
   p.box(x+s*.93,.78,z,.07,.45,.49,wood)
  }
  if(!umbrella)return
  p.cyl(x,1.72,z,.056,1.72,iron)
  p.part('spire',x,2.53,z,2.75,.54,2.75,'#f3dbac')
  p.cyl(x,2.23,z,2.75,.09,'#cda97b')
  p.cyl(x,2.8,z,.095,.15,wood)
 }
 art.level('hotel',700)
 along(2811,47,59,3.55,1.45,(p,w,i)=>{
  p.box(0,.02,0,w,.99,.48,'#98734e')
  p.box(0,.55,0,w,.12,.58,'#dbc09a')
  for(let k=0;k<3;k++)p.box((k-1)*w/3,.29,-.25,w/3-.024,.3,.06,(i+k)%2?stone:'#b18b60')
 })

 art.level('public',650)
 // The narrowing wedge in front of Старый парк only fits tables at its west end.
 const deck=site(292,560.5,-.067).frame(0,.38,0)
 deck.box(0,-.54,0,12,1.08,2.98,'#886348')
 for(const x of [-4.45,-1.45,1.55,4.55])table(deck,x,0,true)
 for(const x of [-3.65,3.65]){
  const p=deck.frame(x,0,-1.49)
  for(const y of [.13,.88])p.box(0,y,0,4.7,.055,.055,iron)
  for(let j=-7;j<=7;j++)p.box(j*.33,.46,0,.04,.92,.04,iron)
  p.box(0,.78,-.16,1.85,.31,.33,'#bf9568')
  for(let j=-3;j<=3;j++){
   p.part('hedge',j*.24,.96,-.16,.39,.28,.37,'#4e702e')
   p.part('orb',j*.24,1.07,-.26,.18,.14,.16,j%2?'#de4440':'#fff1c7')
  }
 }
 const menu=site(299.4,559.05,-.13)
 menu.box(0,1,0,.89,1.35,.11,wood)
 menu.box(0,1,-.06,.79,1.23,.04,iron)
 for(const s of [-1,1])menu.box(s*.37,.33,0,.075,.95,.08,wood)
 for(let i=0;i<7;i++)menu.box(0,1.46-i*.14,-.09,i?.42:.6,i?.025:.075,.025,cream)
 along(922,323,354,3.53,2.65,(p,w,i)=>{
  p.box(0,.41,0,w,2,.36,'#ad7550')
  for(let j=1;j<=7;j++)p.box(0,j*.18,-.185,w,.017,.02,'#dbab81')
  p.box(0,1.43,0,w,.12,.44,cream)
  p.box(-w/2,1.94,0,.14,1.06,.16,iron)
  for(let j=0;j<4;j++)p.box(0,1.63+j*.22,-.1,w-.035,.17,.09,i%2?wood:'#ae6e46')
 })

 // Open return of the veranda past the east corner of Ветерок.
 for(let i=0;i<3;i++){
  const p=site(575.6+4*i,335.65).frame(0,.76,0)
  p.box(0,-.84,0,4,1.68,4.6,'#886343')
  p.box(0,.39,-2.2,4,.79,.22,'#cc9851')
  p.box(0,.81,-2.2,4,.1,.29,cream)
  for(const z of [-2.18,2.18]){
   for(const x of [-1.88,1.88]){
    p.box(x,.49,z,.31,.98,.31,'#e7dac2')
    p.cyl(x,1.97,z,.105,2.12,iron)
    p.box(x,1,z,.39,.12,.39,cream)
   }
   p.box(0,2.99,z,4,.22,.16,'#45362d')
   p.cyl(0,2.78,z,.055,.36,iron)
   p.part('orb',0,2.54,z,.36,.36,.36,'#fff3c9',0,0,2)
  }
  p.box(0,3.16,0,4.14,.16,5.29,'#eadcc1',0,0,0,-.014)
  table(p,0,0,false)
 }
}

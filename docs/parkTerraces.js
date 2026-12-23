// Small park restaurants. The Chess House shell and its west entrance are in landmarks.js.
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
 const north=site(64,567,1.64).frame(-20.5,0,0,PI/2)
 north.box(0,1.43,.36,17,9.6,.4,stone)
 north.box(0,6.2,.84,17.3,.43,1.8,cream)
 // A continuous plinth keeps the downhill arches on a common landing.
 north.box(0,-2.12,1.39,16.85,4.18,1.94,'#a07d59')
 north.box(0,-.1,1.42,16.93,.19,2.1,cream)
 for(let i=0;i<9;i++){
  const top=-.17*(i+1)
  north.box(2.35,top-1.65,2.62+i*.31,4.8,3.3,.33,stone)
  north.box(2.35,top-.037,2.63+i*.31,4.84,.08,.35,cream)
 }
 for(let j=-2;j<=2;j++){
  const p=north.frame(3.31*j,0,.61)
  p.box(0,1.58,0,2.78,3.2,.16,'#293c44')
  p.part('cyl',0,3.17,0,2.78,.16,2.78,'#293c44',0,0,0,PI/2)
  for(let i=0;i<12;i++){
   const a=PI*(i+.5)/12
   p.box(1.49*cos(a),3.17+1.49*sin(a),.1,.24,.4,.28,i===5||i===6?cream:'#e3bf87',0,a)
  }
  for(const side of [-1,1]){
   p.box(side*1.49,1.55,.1,.24,3.2,.28,'#e3bf87')
   p.box(side*1.49,3.1,.12,.34,.2,.34,cream)
  }
  p.box(0,2.26,.1,.075,4.52,.1,iron)
  p.box(0,3.1,.1,2.78,.08,.11,iron)
  p.box(0,-.07,.09,3.28,.22,.7,cream)
  p.box(0,6.95,1,3.33,.11,.11,wine)
  p.box(0,6.57,1,3.33,.07,.07,wine)
  for(let k=-4;k<=4;k++)p.cyl(k*.37,6.69,1,.058,.7,wine)
 }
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

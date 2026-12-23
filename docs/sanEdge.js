// Sanatornaya. Frontage dimensions and terrace furniture are estimates.
export function sanEdge(art,height,r,p,b){
 const a=r[762][2],{atan2,PI,hypot,sin,cos}=Math
 const iron='#313532',stone='#c9b497',cap='#e5d7be',wood='#955d38',dark='#583628'
 const cream='#f6eed8',glass='#3c494f',green='#24564a'
 function at(z,d){
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
  const u=a[i]+dx*(z-a[i+1])/dz-d*sin(t),v=z+d*cos(t)
  return art.place(u,height(u,v),v,d>0?t+PI:t)
 }
 function wall(id,i,j,fraction){
  const pts=b[id][5],dx=pts[j]-pts[i],dz=pts[j+1]-pts[i+1]
  const x=pts[i]+dx*fraction,z=pts[i+1]+dz*fraction
  return art.place(x,height(x,z),z,atan2(dz,dx))
 }
 art.level('land',480)
 // West hotel podium. Keep the driveway to the south unobstructed.
 const base=wall(1577,8,6,.5)
 base.box(0,1.06,.12,9.19,4.6,.32,stone)
 for(let j=-1;j<=1;j++){
  const f=base.frame(j*3.01,0,.32)
  f.box(0,1.18,0,2.65,2.72,.16,dark)
  for(let k=-4;k<=4;k++)f.box(k*.26,1.21,.1,.246,2.51,.05,'#704d38')
  f.box(0,1.27,.15,.057,2.48,.04,iron)
  for(const s of [-1,1])f.box(s*.136,1.14,.18,.032,.21,.047,cap)
  f.box(0,2.66,.08,2.83,.17,.29,cap)
 }
 base.box(0,3.09,.32,9.36,.25,.51,cap)
 for(const z of [-190,-187,-165,-162,-159,-156]){
  const f=at(z,12.77)
  f.cyl(0,.74,0,.21,1.94,dark)
  f.part('spire',0,2.03,0,1.46,4.33,1.46,'#335137')
  f.part('hedge',0,1.57,0,1.43,2.75,1.42,'#365c3c')
 }
 for(let j=0;j<18;j++){
  const f=at(-197+j*2.46,-9.64)
  f.box(0,.03,0,2.59,1.98,.57,stone)
  f.box(0,1,0,2.61,.14,.68,cap)
  if(j%2===0){
   f.box(-1.26,.83,0,.43,3.84,.61,stone)
   f.box(-1.26,2.74,0,.59,.17,.76,cap)
  }
  for(const y of [1.21,2.32])f.box(0,y,0,2.58,.065,.065,iron)
  for(let k=-5;k<=5;k++){
   const u=k*.224
   f.cyl(u,1.73,0,.036,1.49,iron)
   f.part('spire',u,2.53,0,.092,.166,.092,iron)
  }
 }
 // Outdoor seating between the two Lenina footpaths.
 const terrace=art.place(963,height(963,-117.1)+.51,-117.1,.28)
 terrace.box(0,-.58,0,10,1.39,4.58,dark)
 for(let j=0;j<4;j++)terrace.box(-5.17-j*.31,-.64-j*.18,0,.33,1.23,2.1,wood)
 terrace.box(5.22,-.36,0,.46,.76,2.12,wood)
 for(let j=-11;j<=11;j++)terrace.box(0,.14,j*.198,9.97,.067,.19,j%2?wood:'#a07652')
 for(const j of [-1,1]){
  const f=terrace.frame(j*2.07,0,0)
  f.cyl(0,1.68,0,.084,3.1,iron)
  f.part('spire',0,3.03,0,4.02,.87,4.02,cream)
  f.cyl(0,2.59,0,4.02,.135,cream)
  f.cyl(0,.94,0,1.43,.095,wood)
  for(let k=0;k<4;k++){
   const q=f.frame(0,0,0,k*PI/2)
   for(const side of [-1,1])for(const t of [-1,1])q.box(.24*side,.39,1.17+t*.21,.042,.49,.042,iron)
   q.box(0,.65,1.17,.59,.061,.54,dark)
   for(const y of [.86,1.03])q.box(0,y,1.41,.59,.135,.059,wood)
   for(const s of [-1,1])q.box(s*.24,.84,1.42,.039,.55,.05,iron)
   q.rod(0,3.4,0,0,2.55,1.9,.044,iron)
  }
 }
 for(const k of [-4.48,0,4.48])for(const s of [-1,1]){
  const f=terrace.frame(k,0,s*1.85)
  f.box(0,.5,0,.78,.69,.72,dark)
  for(let j=0;j<5;j++)f.box(0,.27+j*.127,0,.81,.1,.75,wood)
  f.part('hedge',0,1.02,0,.89,.81,.85,'#476630')
  for(let j=0;j<7;j++)f.part('orb',.32*sin(j),1.29,.31*cos(j),.144,.15,.15,j%2?'#af3853':cream)
 }
 const board=terrace.frame(4.49,0,0,-PI/2)
 for(const s of [-1,1])board.box(s*.4,.92,0,.06,1.53,.072,iron)
 board.box(0,1.09,0,.84,1.13,.061,cream)
 board.sign(0,1.42,.045,.7,.25,'МЕНЮ',dark,cream,true)
 for(let j=0;j<5;j++)board.box(0,.69+.107*j,.044,j%2?.41:.59,.026,.02,dark)
 // Podium outside Plaza's west wing. Keep the upper balcony bays exposed.
 for(let j=0;j<3;j++){
  const f=at(-72+j*5.44,-13.1)
  f.box(0,.79,-1.76,5.68,5.44,3.52,'#d4ccba')
  f.box(0,3.52,-1.59,5.7,.18,3.84,cream)
  f.box(0,1.43,.08,5.01,3.16,.17,iron)
  for(let k=0;k<12;k++)f.box(0,.076+k*.246,.192,4.86,.232,.075,'#ece9df')
  f.box(0,.49,.26,.43,.051,.07,iron)
  f.box(0,.02,.91,4.36,.16,.21,'#393e3c')
  for(let k=-2;k<=2;k++)f.box(k*.84,.08,.91,.38,.09,.23,'#d7ad3c')
 }
 const shop=wall(1792,0,2,.36)
 shop.box(0,1.1,.09,9.6,3.68,.19,dark)
 for(let i=-2;i<=2;i++){
  shop.box(i*1.85,1.27,.2,1.74,2.4,.067,glass)
  shop.box(i*1.85,1.88,.25,1.74,.072,.062,wood)
  shop.box(i*1.85,.32,.25,1.73,.35,.072,wood)
 }
 shop.sign(0,2.88,.24,7.84,.73,'КОНДИТЕРСКАЯ','#81503a',cream)
 for(let j=0;j<5;j++){
  const f=at(-51.2+1.87*j,5.34)
  f.cyl(-.96,.47,0,.081,1.26,green)
  for(const y of [.17,1])f.box(0,y,0,1.98,.063,.067,green)
  for(const s of [-1,1])f.rod(-.96,.59+s*.41,0,.96,.59-s*.41,0,.046,green)
 }
 art.level('land')
}

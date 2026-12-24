// Внутренний проезд Цандера. Размеры малых строений и оград приблизительны.
export function zanCourt(art,height,r,p,b){
 const {atan2,hypot,ceil,PI}=Math
 const iron='#3c403e',stone='#978f7e',cream='#e3d7bc',glass='#425359',green='#266449'
 const site=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 function edge(x,z,u,v,step,draw){
  const n=ceil(hypot(u-x,v-z)/step),w=hypot(u-x,v-z)/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   draw(site(x+t*(u-x),z+t*(v-z),atan2(v-z,u-x)),w,i)
  }
 }
 art.level('land',340)
 // Open metal school railings and a covered refuse bay.
 edge(-1129,-1665,-1098,-1715,2.5,(f,w)=>{
  f.box(-w/2,.8,0,.09,2.52,.09,iron)
  for(let h of [.19,1.63])f.box(0,h,0,w+.04,.05,.056,iron)
  for(let j=1;j<12;j++)f.box(w*(j/12-.5),.91,0,.035,1.69,.035,iron)
 })
 const awning=site(-1088,-1729,-.19)
 awning.box(0,1.12,-1.06,5.3,2.8,.1,'#848984')
 awning.box(0,2.63,0,5.64,.15,2.73,'#b8b9af',0,0,0,.13)
 for(const s of [-1,1])awning.box(2.62*s,1.18,0,.08,2.8,2.12,'#818a86')
 for(const x of [-1.62,0,1.62]){
  awning.box(x,.69,.05,1.34,1.16,1.14,'#49615b')
  awning.box(x,1.28,.05,1.42,.1,1.22,iron)
  awning.box(x,.83,.65,1.17,.11,.044,'#82948c')
 }
 // Low garden walls leave access roads clear.
 for(const [x,u] of [[-1058,-1027],[-1018,-993],[-980,-947],[-940,-912]]){
  const line=a=>-1716+(a+960)*.073+8.95
  edge(x,line(x),u,line(u),2,(f,w,i)=>{
   f.box(0,.06,0,w+.01,.83,.32,stone)
   f.box(0,.5,0,w+.025,.094,.38,'#bcb4a0')
   f.box(-w/2,.65,0,.048,.7,.048,iron)
   f.box(0,.94,0,w+.03,.043,.05,iron)
  })
 }
 // Ground-floor shop near the bend.
 const shop=site(-881,-1716,.19)
 shop.box(0,3.89,-2.92,10.32,8.85,5.88,'#c7a265')
 shop.box(0,8.39,-2.92,10.65,.24,6.23,'#746653')
 for(const x of [-3.72,-1.26,1.26,3.72]){
  shop.box(x,6.31,.085,1.45,1.87,.21,cream)
  shop.box(x,6.31,.21,1.29,1.73,.08,glass)
  shop.box(x,6.31,.27,.059,1.74,.065,cream)
  shop.box(x,5.36,.21,1.63,.089,.4,cream)
 }
 shop.box(0,1.77,.097,9.62,3.37,.23,iron)
 for(let j=-4;j<=4;j++){
  shop.box(j*1.04,1.76,.25,.97,2.94,.1,glass)
  shop.box(j*1.04,2.61,.34,1.05,.052,.05,iron)
 }
 shop.box(0,3.56,.79,10.51,.17,1.68,'#7b6860')
 shop.box(0,4.04,.23,10.43,1.11,.25,'#eee4d9')
 shop.sign(0,4.04,.383,6.71,1.08,'⑤ Пятёрочка','#bd3025','#eee4d9',true)
 for(let i=0;i<3;i++)shop.box(0,.06-i*.13,.67+i*.34,3.9,.6,.37,stone)
 // Ball court on the west side. Green open mesh above a trimmed hedge.
 edge(-877,-1679,-896,-1646,2.87,(f,w,i)=>{
  f.box(-w/2,1.7,0,.1,4.35,.1,green)
  for(let j=0;j<=8;j++)f.box(0,.56+j*.39,0,w+.03,.026,.025,green)
  for(let j=1;j<8;j++)f.box(w*(j/8-.5),2.1,0,.023,3.16,.023,green)
  f.part('stone',0,.48,-.74,3.52,1.46,1.3,i%2?'#4c7037':'#5b7c3b')
 })
 const garage=site(-901,-1592,-2.47)
 garage.box(0,1.01,-2.61,3.71,3,5.24,'#858a7c')
 garage.box(0,2.59,-2.61,3.98,.17,5.49,'#785342',0,0,0,.07)
 for(const s of [-1,1]){
  garage.box(s*.85,1.14,.08,1.65,2.37,.097,'#737d74')
  garage.box(s*.11,1.13,.15,.047,.25,.05,iron)
 }
 // Retaining wall follows the grade. Break at the next courtyard access.
 for(const a of [[-856,-1574,-838,-1548],[-838,-1548,-829,-1536],[-818,-1523,-805,-1516]]){
  edge(...a,1.65,(f,w,i)=>{
   f.box(0,1.13,0,w+.035,3.61,.39,i%3?'#a29781':'#998f7d')
   f.box(0,2.98,0,w+.06,.1,.45,'#847e72')
   f.box(-w/2,3.6,0,.064,1.31,.064,iron)
   for(let j=0;j<3;j++)f.box(0,3.3+j*.4,0,w+.05,.038,.05,green)
  })
 }
 const a=b[110][5],t=atan2(a[3]-a[1],a[2]-a[0])
 const chemist=site(-806.5,-1504.5,t+PI)
 chemist.box(0,3.18,.22,5.21,.99,.4,'#a62620')
 chemist.sign(0,3.18,.44,4.96,.92,'АПТЕКА','#fff9e9','#a62620',true)
 const sign=site(-798,-1501.9,2.02)
 sign.cyl(0,1.07,0,.075,2.93,'#888782')
 for(let j=0;j<19;j++){
  sign.box(0,1.98+j*.046,0,.06+.052*j,.048,.067,'#b6342b')
  if(j>=4&&j<17)sign.box(0,1.98+j*.046,.043,.07+.052*(j-4),.05,.034,'#fffdf3')
 }
}

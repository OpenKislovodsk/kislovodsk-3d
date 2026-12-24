// Lineynaya near Gastello. Window spacing, walls and gates are estimates.
export function linWest(art,height,r,p,b,lamps=[]){
 const {PI,atan2,sin,cos,tan,hypot}=Math
 const a=r[378][2],white='#ede7da',iron='#443b39',glass='#546476'
 function station(z){
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  return [a[i]+(z-a[i+1])/tan(t),t]
 }
 function at(z,d){
  const [u,t]=station(z),x=u-d*sin(t),v=z+d*cos(t)
  return art.place(x,height(x,v),v,t+(d>0?PI:0))
 }
 function facade(id,i,j){
  const q=b[id][5]
  let y=0
  for(let k=0;k<q.length-2;k+=2)y+=height(q[k],q[k+1])/(q.length/2-1)
  return art.place((q[i]+q[j])/2,y,(q[i+1]+q[j+1])/2,atan2(q[j+1]-q[i+1],q[j]-q[i]))
 }
 art.level('land',425)
 const block=facade(255,4,6)
 block.box(0,7.35,0,53.04,17.06,.44,'#c2a777')
 block.box(0,.14,.21,53.11,1.68,.28,'#766459')
 for(let j=0;j<5;j++){
  const y=1.76+j*3.09
  for(let i=-7;i<=7;i++){
   const x=i*3.44
   const balcony=j>0&&i%3===0,d=balcony?1.56:.34
   if(balcony){
    block.box(x,y-.89,.8,3.17,1.19,1.66,'#989691')
    block.box(x,y-1.43,.82,3.28,.16,1.8,'#706e6b')
    block.box(x,y+1.44,.82,3.26,.15,1.77,'#a8a5a1')
    for(const s of [-1,1])block.box(x+s*1.49,y+.56,.81,.14,1.74,1.48,glass)
   }
   const w=balcony?3.09:1.72,h=balcony?1.75:1.58,m=y+(balcony?.52:0)
   block.box(x,m,d,w,h,.15,white)
   for(let k=-1;k<=1;k++)block.box(x+k*w/3,m,d+.1,w/3-.097,h-.15,.091,glass)
   block.box(x,m+.37,d+.15,w,.062,.04,white)
  }
 }
 const house=facade(4367,2,4)
 house.box(0,2.97,0,12.13,7.64,.32,'#994735')
 for(let j=0;j<2;j++)for(const x of [-4.5,-1.5,1.5,4.5]){
  const y=1.63+j*3.25
  house.box(x,y,.25,1.48,1.84,.2,white)
  for(const s of [-1,1])house.box(x+s*.34,y,.37,.59,1.68,.1,glass)
  if(!j){
   for(let k=-3;k<=3;k++)house.box(x+k*.21,y,.48,.04,1.82,.04,iron)
   for(const s of [-1,1])house.box(x,y+s*.57,.48,1.55,.045,.04,iron)
  }
 }
 for(let z=-733;z<-703;z+=2.4)at(z,-8.16).part('hedge',0,.75,0,4.52,2.22,2.17,'#567338',z)
 art.level('land',290)
 function gate(z,d,col,w=4.32){
  const f=at(z,d)
  f.box(0,1,0,w,2.7,.21,col)
  for(const s of [-1,1]){
   f.box(s*w/2,1.07,0,.27,2.99,.38,'#958777')
   f.box(s*.09,1.01,.14,.062,2.53,.065,iron)
   f.box(s*.21,1.19,.19,.058,.31,.08,iron)
  }
  f.box(0,2.39,.06,w+.49,.17,.66,iron)
 }
 for(const [z,d,col] of [[-725,5.27,'#76443c'],[-715,5.19,'#573c30'],[-678,-5.16,'#74422f'],[-663,-4.91,'#633934'],[-640,-5.36,'#d3d2c6'],[-633,-5.37,'#929698'],[-624,-5.36,'#797d7e'],[-619,6.88,'#734936'],[-611,6.77,'#674234'],[-595,6.78,'#875f47']])gate(z,d,col)
 for(const [lo,hi,d,col] of [[-735,-728,5.11,'#ae6a55'],[-691,-677,4.65,'#989285'],[-690,-681,-5.23,'#ae9785'],[-675,-666,-4.39,'#a47768'],[-675,-659,4.12,'#c09b61'],[-647,-643,-5.44,'#a4a19e'],[-630,-627,-5.33,'#9b9d9e'],[-625,-622,5.16,'#a08466'],[-620,-609,-5.38,'#ae9071'],[-567,-550,7.12,'#a68866'],[-592,-590,6.33,'#8c7059'],[-573,-548,-6.15,'#ceb18a']]){
  const step=1.86
  for(let z=lo;z<hi;z+=step*sin(station(z)[1])){
   if(d===-6.15&&Math.abs(z+570)<1.94)continue
   const f=at(z,d)
   f.box(0,.91,0,1.95,2.74,.28,col)
   f.box(0,2.28,0,2,.16,.48,'#71675e')
   f.box(0,.14,0,1.98,.83,.41,'#887967')
   if(z< -650)for(let i=0;i<5;i++){
    f.box(0,.65+i*.33,.15,1.93,.028,.024,'#756854')
    f.box(i%2?.44:-.44,.81+i*.33,.15,.032,.33,.024,'#756854')
   }
  }
 }
 const canopy=at(-675,4.31)
 canopy.box(0,2.79,-.04,5.44,.13,1.84,'#58483b',0,0,0,.13)
 for(const s of [-1,1])canopy.rod(s*2,1.96,.2,s*2,2.64,.78,.09,iron)
 gate(-570,-6.28,'#543a2f',2.06)
 const arch=at(-570,-6.28)
 arch.box(0,2.48,0,1.95,.48,.17,'#543a2f')
 arch.box(0,2.81,0,1.47,.31,.17,'#543a2f')
 for(let i=0;i<13;i++){
  const a=i*PI/12
  arch.box(cos(a)*1.16,2.28+sin(a)*.79,.02,.34,.49,.55,'#be976a',0,a-PI/2)
  arch.box(cos(a)*1.17,2.35+sin(a)*.96,.02,.36,.16,.6,'#656565',0,a-PI/2)
 }
 for(const [z,d] of [[-714,4.12],[-687,5.56],[-684,-4.53],[-654,-4.52],[-607,-4.74]]){
  const f=at(z,d),[x,,v]=f.world(0,0,0)
  if(lamps.some(([u,w])=>hypot(x-u,v-w)<2.8))continue
  f.cyl(0,3.65,0,.21,8.6,'#8f8a83')
  f.box(0,7.35,0,1.22,.12,.12,iron)
  for(const k of [-1,0,1])f.cyl(k*.49,7.55,0,.12,.35,white)
 }
 for(const [z,d] of [[-675,-5.42],[-649,-4.53],[-616,-4.24],[-576,4.85],[-565,5.28],[-559,5.65],[-551,5.64]]){
  const f=at(z,d),h=7.6+1.29*sin(z)
  f.cyl(0,2.09,0,.36,5.12,'#5e493b')
  for(let k=-1;k<=1;k++){
   f.rod(0,2.61,0,k*1.77,h*.8,cos(z+k),.14,'#5c493d')
   f.part('stone',k*1.77,h-k*k,cos(z+k),5.49,6.66,5.42,k?'#4f6c35':'#638444',z+k)
  }
 }
 art.level('land')
}

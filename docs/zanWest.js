// Запад проезда Цандера. Ограждения, остановка и рисунок лоджий
// приближённо привязаны к кромке дороги, тротуарам и контуру дома.
export function zanWest(art,height,r,p,b){
 const {sin,cos,atan2,PI,hypot,round}=Math
 const pale='#e9e5d8',metal='#848b8d',ink='#2c3134',lime='#daea49',blue='#225696'
 function place(x,z,t=0){return art.place(x,height(x,z),z,t)}
 function at(x,d,turn=0){
  const a=r[x<-1225?1987:588][2]
  let i=2
  while(i<a.length-2&&a[i]<x)i+=2
  const k=(a[i+1]-a[i-1])/(a[i]-a[i-2]),t=atan2(k,1)
  return place(x-d*sin(t),a[i+1]+(x-a[i])*k+d*cos(t),t+turn)
 }
 art.level('land',405)
 // Bus bay facing north-west.
 const stop=at(-1242,6.79)
 stop.box(0,-.19,0,5.35,.57,2.29,'#b4aa96')
 for(const x of [-2.34,-.78,.78,2.34])stop.box(x,1.23,.77,.092,2.67,.09,ink)
 for(const x of [-1.56,0,1.56]){
  stop.box(x,1.43,.77,1.47,2,.065,'#869c9e')
  stop.box(x,1.15,.72,1.46,.057,.044,pale)
  stop.box(x,.45,.46,.083,.66,.45,ink)
 }
 for(let j=0;j<4;j++)stop.box(0,.65,.26+j*.116,4.22,.075,.108,'#a06d46')
 stop.box(0,2.62,.03,5.11,.15,1.97,'#555752')
 stop.box(0,2.59,-.96,5.12,.14,.06,'#cb6b26')
 stop.box(-2.34,1.44,.03,.1,2.19,1.43,ink)
 stop.box(-2.41,1.44,.03,.05,2,1.25,'#b3442b')
 stop.box(-2.44,2.11,.03,.04,.41,1.25,pale)
 const bus=at(-1245.4,4.12,PI/2)
 bus.cyl(0,1.14,0,.08,2.96,metal)
 bus.box(0,2.36,0,.78,1.07,.081,blue)
 bus.box(0,2.43,.05,.6,.69,.032,pale)
 bus.box(0,2.46,.079,.49,.236,.033,ink)
 for(let j=-2;j<=2;j++)bus.box(j*.09,2.49,.1,.073,.086,.025,pale)
 for(const s of [-1,1])bus.part('orb',s*.138,2.346,.109,.09,.09,.04,ink)
 function person(f,x,y,z,k){
  f.part('orb',x+.04*k,y+.18*k,z,.098*k,.098*k,.05,ink)
  f.rod(x+.032*k,y+.124*k,z,x-.024*k,y-.057*k,z,.058*k,ink)
  for(const s of [-1,1]){
   f.rod(x-.02*k,y-.045*k,z,x+s*.136*k,y-.169*k,z,.042*k,ink)
   f.rod(x+.02*k,y+.06*k,z,x+s*.13*k,y-.004*k,z,.04*k,ink)
  }
 }
 for(const x of [-1264,-1179])for(const s of [-1,1]){
  const f=at(x-s*2.54,x===-1179&&s<0?-6.61:s*(s>0&&x===-1264?3.69:3.92),s*PI/2)
  f.cyl(0,x===-1264?1.57:1.14,0,.085,x===-1264?3.73:2.97,metal)
  f.box(0,2.28,0,1.09,1.09,.08,lime)
  f.box(0,2.28,.052,.86,.86,.035,blue)
  for(let j=0;j<15;j++)f.box(0,2.64-j*.048,.08,.051+j*.049,.051,.031,'#fffdf2')
  person(f,0,2.244,.108,1)
  if(x===-1264){
   f.box(0,3.42,0,1.09,1.09,.08,lime)
   for(let j=0;j<18;j++){
    f.box(0,3.83-j*.047,.054,.056+j*.052,.051,.036,'#ad382d')
    if(j>3&&j<16)f.box(0,3.83-j*.047,.08,.053*(j-3),.05,.03,pale)
   }
   person(f,-.103,3.29,.115,.59)
   person(f,.104,3.32,.115,.74)
  }
 }
 // Railings follow each segment of the school walk, including the bend.
 function span(x,z,u,v,type){
  const t=atan2(v-z,u-x),d=hypot(u-x,v-z),n=round(d/(type==='panel'?2.64:2.09)),w=d/n
  for(let j=0;j<n;j++){
   const a=(j+.5)/n,g=place(x+a*(u-x),z+a*(v-z),t)
   if(type==='rail'){
    g.box(-w/2,.42,0,.065,1.29,.065,metal)
    g.box(0,1.04,0,w+.035,.068,.068,metal)
    for(const s of [-1,1])g.rod(s*w/2,.16,0,-s*w/2,1.02,0,.041,metal)
    continue
   }
   if(type==='panel'){
    g.box(0,.8,0,w+.018,2.3,.19,'#cdc8b8')
    for(let i=-1;i<=1;i++)for(const s of [-1,1])for(const k of [-1,1])
     g.rod(i*w/3,.89+s*.78,.103,(i+k*.5)*w/3,.89,.103,.062,pale)
   }else{
    for(const y of [.29,1.79])g.box(0,y,0,w+.02,.067,.082,ink)
    for(let i=-5;i<=5;i++)g.box(i*w/11,1.14,0,.038,1.85,.043,ink)
    if(type!=='gate')g.box(0,.08,0,w,.71,.27,'#afa892')
   }
   if(j%2===0||type==='panel'){
    g.box(-w/2,.95,0,.32,2.51,.33,pale)
    g.box(-w/2,2.23,0,.43,.11,.46,'#9e9a93')
   }
  }
 }
 span(-1261,-1663.5,-1234,-1677,'panel')
 span(-1228,-1680,-1211,-1688,'panel')
 span(-1211,-1688,-1202,-1689,'bars')
 span(-1202,-1689,-1195,-1689.55,'bars')
 span(-1195,-1689.55,-1179,-1683.92,'bars')
 span(-1179,-1683.92,-1173,-1680.3,'gate')
 span(-1173,-1680.3,-1136,-1661.8,'bars')
 for(const [x,u] of [[-1211,-1202],[-1202,-1192],[-1192,-1183],[-1175,-1143]]){
  for(const side of [-1,1]){
   if(side===1&&x===-1211||side===-1&&x===-1175)continue
   const a=at(x,side*3.86).world(0,0,0),b=at(u,side*3.86).world(0,0,0)
   span(a[0],a[2],b[0],b[2],'rail')
  }
 }
 for(const x of [-1259,-1257.5]){
  const g=at(x,-7.89)
  g.box(0,.61,0,1.23,1.28,.97,'#435a45')
  g.box(0,1.27,0,1.32,.12,1.01,'#384539')
  g.box(0,1.11,.5,.62,.055,.092,ink)
 }
 const a=b[2383][5],t=atan2(a[19]-a[9],a[18]-a[8])
 let y=0
 for(let i=0;i<a.length-2;i+=2)y+=height(a[i],a[i+1])
 const facade=art.place(a[8],y/(a.length/2-1),a[9],t)
 for(const u of [6,19,36,53]){
  for(let i=1;i<5;i++){
   const k=i*3.18
   if(i===1&&u>31)continue
   facade.box(u,k,.53,3.81,.155,1.21,'#bdb6a6')
   facade.box(u,k+.57,1.07,3.62,1,.113,i%2?pale:'#afa99a')
   facade.box(u,k+1.98,1.07,3.62,1.77,.09,'#728895')
   facade.box(u,k+2.96,.53,3.81,.14,1.21,pale)
   for(let j=-2;j<=2;j++)facade.box(u+.89*j,k+1.97,1.137,.054,1.83,.055,pale)
   for(const s of [-1,1])facade.box(u+s*1.817,k+1.47,.54,.092,2.84,1.135,'#d0cbbc')
  }
 }
 art.level('trees',530)
 const colors=['#406635','#51793d','#375828','#62813d']
 for(const s of [-1,1])for(let x=-1278;x<=-1142;x+=6){
  if(s<0&&(x<-1264||x>-1238&&x<-1222)||s>0&&x>-1258&&x<-1230)continue
  const f=at(x,s*(11.51+.68*sin(x)))
  const h=7.27+sin(x)*1.67
  f.cyl(0,.343*h,0,.41,.8*h,'#635545')
  if(s>0&&x>=-1230&&x<=-1200){
   for(let i=0;i<6;i++)f.part('spire',0,2.7+i*1.41,0,5.14-.63*i,4.29,5.14-.63*i,i%2?'#284e3e':'#2e5847')
  }else for(let i=0;i<4;i++){
   const v=1.57*i+x,u=1.71*cos(v),z=1.71*sin(v)
   f.rod(0,.39*h,0,u,h-.7,z,.18,'#645540')
   f.part('stone',u,h+.91*sin(v*3),z,5.29,5.79,5.24,colors[(i-x)%4],v)
  }
 }
}

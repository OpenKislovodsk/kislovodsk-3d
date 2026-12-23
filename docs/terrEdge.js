// Территориальная. Отделка и высоты по уличной сверке, размеры оценочные.
export function terrEdge(art,height,r,p,b){
 const {atan2,hypot,sin,cos,PI}=Math
 const cream='#efdbb3',white='#faf1db',wine='#813f36',dark='#413e3e',gray='#818485',stone='#987c65'
 const a=r[55][2]
 function street(x,d){
  let i=0
  while(i+4<a.length&&a[i+2]>x)i+=2
  const slope=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=Math.atan(slope)
  const z=a[i+1]+(x-a[i])*slope+d*cos(t),u=x-d*sin(t)
  return art.place(u,height(u,z),z,t+(d>0?PI:0))
 }
 art.level('land',520)
 function wall(start,end,d,c,cap,post,h=2.25,kind=''){
  const n=Math.round((end-start)/3),step=(end-start)/n
  for(let i=0;i<n;i++){
   const f=street(start+(i+.5)*step,d),w=step*1.02
   f.box(0,-.01,0,w,1.32,.39,stone)
   f.box(0,(h+.55)/2,0,w,h-.55,.28,c)
   f.box(0,h,0,w+.03,.1,.39,cap)
   f.box(-w/2,h/2,0,.39,h+.19,.44,post)
   f.box(-w/2,h+.14,0,.47,.1,.52,cap)
   if(kind==='stone'||kind==='old'){
    for(let j=0;j<2;j++)for(let k=-1;k<=1;k++)
     f.box(k*w*.29+(j?.09:-.09),.15+j*.31,.2,w*.27,.28,.036,['#ac9274','#826b58','#b29c82'][(i+j+k+1)%3])
    if(kind==='old')f.box(.27*(i%5-2),.77,.145,.43+.13*(i%4),.17+.18*(i%3),.03,'#bfae91')
   }
   if(kind==='brick')for(let j=.8;j<h;j+=.22)f.box(0,j,.14,w,.017,.025,'#daab86')
   if(kind==='metal')for(let j=-5;j<=5;j++)f.box(j*w/12,(h+.65)/2,.15,.05,h-.65,.04,'#a4a4a1')
  }
 }
 function gate(x,d,c,open=false){
  const f=street(x,d)
  for(const s of [-1,1]){
   f.box(s*2.52,1.06,0,.4,2.72,.44,cream)
   f.box(s*2.52,2.46,0,.5,.12,.54,c)
   f.box(s*1.17,open?.44:1,0,2.33,open?.84:2.06,.13,c)
   for(const y of [.15,.83,1.99])f.box(s*1.17,y,.09,2.34,.08,.08,c)
   for(let j=0;j<11;j++){
    const u=s*(.08+j*.216)
    f.box(u,1.15,.08,.045,2.02,.05,c)
    if(open)f.part('pyr',u,2.24,.08,.12,.2,.12,c)
   }
   if(open)for(const t of [-1,1])for(const q of [-1,1])
    f.rod(s*1.17,1.43+t*.5,.13,s*1.17+q*.86,1.43,.13,.055,dark)
  }
 }
 // Gaps at Делегатская and Войкова.
 wall(1278.5,1291,7,cream,wine,white,3.1,'stone')
 gate(1276,7,dark)
 wall(1244,1273.5,7,'#b55c43',wine,'#ad513d',2.45,'brick')
 wall(1178,1244,7,'#b6604c',wine,'#a9503c')
 wall(1195,1272,-7.4,'#dfbc79',wine,white,2.45,'stone')
 wall(1170.5,1195,-7.4,cream,wine,white)
 gate(1168,-7.4,'#292726')
 wall(1139,1165.5,-7.4,cream,wine,white)
 wall(1125,1164,6.7,'#dfcba7','#aaa092','#d2bc98',2.1,'old')
 gate(1108,6.55,gray)
 wall(1089,1105.5,6.55,gray,dark,gray,2.12,'metal')
 wall(1018,1071,7,'#b66342',wine,'#a15439',2.35,'brick')
 wall(1002,1069,-7.1,cream,dark,white)
 gate(989,-7.1,'#62666a',true)
 wall(906,977,-7.1,gray,dark,gray,2,'metal')
 wall(853,906,-7.1,'#e7a780','#426953',white)
 wall(847,912,6.45,cream,'#b49370',white,2.2,'stone')
 function turret(x,d){
  const f=street(x,d)
  f.cyl(0,3.94,0,4.2,9.12,cream)
  f.cyl(0,8.44,0,4.56,.32,white)
  f.part('spire',0,10.74,0,5,4.4,5,'#573d38')
  for(let i=0;i<8;i++)f.frame(0,0,0,i*PI/4).box(0,6.72,2.09,.78,1.9,.12,'#4c5556')
 }
 turret(1278,12)
 turret(1047,-17)
 const villa=street(1039,-17)
 villa.box(0,2.72,0,14.8,7.99,10.3,cream)
 villa.part('mansard',0,8,0,15.7,2.74,11.2,'#614b40')
 for(const y of [1.81,5.03])for(let j=-2;j<=2;j++){
  villa.box(j*2.68,y,5.2,1.65,1.98,.24,white)
  villa.box(j*2.68,y,5.34,1.39,1.75,.08,dark)
  villa.box(j*2.68,y,5.4,.077,1.77,.08,white)
 }
 // Endpoints ordered so the local +Z axis faces the street.
 function front(id,i,j,c,floors,mode='',depth=0){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const x=a[i]+dx/2,z=a[i+1]+dz/2,f=art.place(x,height(x,z),z,atan2(dz,dx))
  const h=floors*3.3,raw=mode==='raw',hall=mode==='hall',base=mode==='base'?1.42:.52
  if(depth)f.box(0,h/2-.45,-depth/2,w,h+.9,depth,c)
  f.box(0,h/2-.42,.04,w,h+.84,.32,c)
  f.box(0,base/2-.55,.19,w,base+1.1,.22,mode==='orange'?dark:stone)
  f.box(0,h,.15,w+.35,.24,.57,raw?gray:white)
  const count=Math.max(2,Math.round(w/(raw?4:2.95))),step=w/count
  for(let k=0;k<count;k++){
   const u=(k+.5)*step-w/2
   if(mode==='base')f.box(u,.81,.32,.93,.47,.08,dark)
   if(raw)f.box(u-step/2,h/2,.29,.32,h,.32,gray)
   for(let l=0;l<floors;l++){
    const y=l*3.3+1.99+(mode==='base'?.38:0),v=hall?step-.19:raw?step*.62:1.53
    f.box(u,y,.26,v, hall?2.47:1.76,.15,raw?'#b4afa5':white)
    f.box(u,y,.36,v-.15,hall?2.24:1.56,.08,raw?'#393937':'#476374')
    if(!raw)f.box(u,y,.42,.074,hall?2.28:1.59,.06,white)
   }
  }
  if(raw)for(let l=1;l<=floors;l++)f.box(0,l*3.3,.36,w+.46,.29,.45,gray)
  if(mode==='pink')f.part('pyr',0,8,-6.5,w+1.2,3.1,14.3,wine)
 }
 front(11567,18,16,'#e0bf94',2,'',9)
 front(4576,6,4,'#e7ada1',2,'pink')
 front(4578,6,4,'#afaca3',4,'raw',14)
 front(11550,2,0,'#dbb25f',2,'raw',10)
 front(4520,2,0,cream,2,'base')
 front(3099,6,4,'#d4824b',5,'orange',14)
 for(const i of [14,22,26])front(12638,i+2,i,'#d6c7ad',2,'hall')
 art.level('land')
}

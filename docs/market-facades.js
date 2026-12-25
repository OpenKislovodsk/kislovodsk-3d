// Торговые ряды и витрины у рынка. Размеры деталей оценочные.
// https://kislovodskrynok.ru/o-rynke/ — стальные фермы и световые полосы.
// https://kalugafoto.net/images/foto/2020kislovodsk/2020kislovodsk016.jpg — Горького, 29 и 31.
// https://www.sportmaster.ru/store/5422/ — адрес ТЦ «Кристалл».
// https://www.dns-shop.ru/shops/kislovodsk/503475-v-tts-detskiy-mir — Горького, 15.
export function marketFacades(art,height,b){
 const white='#ece9df',glass='#426474',steel='#434b50',stone='#988473'
 const {atan2,hypot,round}=Math
 function face(id,i,j){
  const [,h,n,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const o=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,atan2(dz,dx))
  return {o,w:hypot(dx,dz),h,n}
 }
 function panes(o,w,y,h,d,cols,rows,shade=glass){
  o.box(0,y,d,w,h,.12,shade,0,0,1)
  for(let k=0;k<=cols;k++)o.box(w*(k/cols-.5),y,d+.074,.085,h+.09,.07,white)
  for(let k=0;k<=rows;k++)o.box(0,y+h*(k/rows-.5),d+.08,w,.084,.08,white)
 }
 function entrance(o,x,y,z,w){
  o.box(x,y+1.27,z,w,2.54,.22,steel)
  o.box(x,y+1.32,z+.13,w-.22,2.21,.065,'#253d47')
  for(const u of [-1,0,1])o.box(x+u*w*.24,y+1.31,z+.18,.065,2.27,.08,white)
  for(const s of [-1,1])o.box(x+s*.17,y+1.18,z+.26,.045,.45,.11,white)
  o.box(x,y+.06,z+.45,w+.44,.19,1.08,stone)
 }
 art.level('public',1240)
 art.identify('Центральный рынок')
 // Привязка каждого ряда к его собственному контуру. Открытые торцы позволят
 // увидеть фермы и прилавки с улицы.
 for(const [id,title] of [[2565,'ОВОЩИ И ФРУКТЫ'],[2678,'МЯСО · МОЛОКО · СЫРЫ'],[4300,'ВЕЩЕВОЙ ПАВИЛЬОН']]){
  const a=b[id][5],i=id===2565?0:id===2678?6:4,j=id===4300?6:id===2565?2:0
  const x=(a[i]+a[j])/2,z=(a[i+1]+a[j+1])/2
  const w=hypot(a[i]-a[j],a[i+1]-a[j+1]),d=id===2678?hypot(a[0]-a[2],a[1]-a[3]):hypot(a[2]-a[4],a[3]-a[5])
  const o=art.place(x,height(x,z),z,atan2(a[i+1]-a[j+1],a[i]-a[j]))
  const bays=round(d/5.2),step=d/bays
  o.box(0,-.25,-d/2,w,.52,d,'#aea89e')
  for(const s of [-1,1]){
   o.box(s*w/4,6.42,-d/2,w*.51,.22,d+.7,'#859294',0,-s*.084)
   o.box(s*(w/2-.1),4.64,-d/2,.15,1.18,d,'#4993ab')
   o.box(s*(w/2-.1),1.45,-d/2,.2,3.05,d,'#c8baa3')
   o.box(s*(w/2-.1),5.76,-d/2,.28,.24,d+.35,steel)
   for(let k=0;k<=bays;k++){
    const v=-k*step
    o.box(s*(w/2-.18),2.95,v,.27,6.07,.28,steel)
    o.rod(s*w/2,5.79,v,0,6.98,v,.15,steel)
    if(k===0||k===bays||k%3===0){
     o.rod(s*w*.5,5.8,v,s*w*.25,4.95,v,.12,steel)
     o.rod(s*w*.25,4.95,v,0,6.98,v,.12,steel)
     o.rod(0,4.95,v,s*w*.25,6.39,v,.12,steel)
    }
    if(k===bays)continue
    for(const u of [3.7,w/2-3.2]){
     o.box(s*u,.45,v-step/2,1.57,.92,step-.78,'#c1ac88')
     o.box(s*u,.94,v-step/2,1.7,.12,step-.62,white)
     if(id!==2565)continue
     for(let j=0;j<5;j++){
      const r=v-step*(j+1)/6
      o.box(s*u,1.07,r,1.45,.18,.64,'#987143')
      o.box(s*u,1.21,r,1.31,.16,.55,['#bc5535','#9a9b3f','#deaa3e'][j%3])
     }
    }
   }
  }
  for(let k=0;k<=bays;k++)o.box(0,4.95,-k*step,w,.12,.13,steel)
  o.box(0,5.6,.16,w,.98,.25,'#733446')
  o.sign(0,5.61,.31,14,.85,title,white,'#733446',true)
 }
 // Открытые навесы вдоль вещевого павильона, без сплошного корпуса.
 for(const [x,z,w,angle] of [[-682,-1041,65,1.91],[-730,-976,46,.59]]){
  const row=art.place(x,height(x,z),z,angle)
  row.box(0,3.41,0,w,.24,5.8,'#a69c85')
  for(let i=-w/2+1;i<w/2;i+=4.4){
   for(const v of [-2.38,2.38])row.box(i,1.63,v,.14,3.42,.16,steel)
   row.box(i,.5,0,3.9,1.02,1.53,'#887667')
  }
 }
 // На фасаде у рынка видны разновысокие застеклённые выступы и зелёные кровли.
 for(const id of [4293,4269]){
  const {o,w,h}=face(id,2,0)
  const main=id===4293
  o.box(0,h/2,.09,w,h,.25,'#d6b98c')
  o.box(0,.36,.25,w,.82,.31,'#b59971')
  panes(o,w-.7,h*.48,h-.98,.29,round(w/1.15),7,'#266b76')
  for(const s of [-1,1]){
   const x=s*w*.27
   o.box(x,h*.5,.52,8.8,h+.21,.55,'#d4b48c')
   panes(o,8.48,h*.5,h-1.15,.84,8,7,'#2b7680')
   o.part('pyr',x,h+.85,-3.55,10.1,1.64,10.2,'#485d40')
  }
  o.box(0,h*.57,.95,w,.87,.22,main?'#bb3033':white)
  if(main)o.sign(0,h*.57,1.08,6.5,.82,'МАГНИТ',white,'#bb3033',true)
  entrance(o,0,0,.92,3.1)
 }
 art.identify('ТЦ «Мир»')
 const mir=art.place(-700,height(-700,-900.5),-900.5,-2.564)
 mir.box(0,4.5,0,44,13,21,'#d4c2a6')
 mir.box(0,11.14,0,44.4,.42,21.4,'#777a76')
 for(const side of [0,1,2,3]){
  const o=mir.frame(0,0,0,side*Math.PI/2),w=side%2?21:44,d=side%2?22:10.5
  for(let k=0;k<3;k++){
   const y=1.91+3.62*k
   panes(o,w-.77,y,2.77,d+.1,round(w/1.74),2)
   o.box(0,y+1.64,d+.18,w,.41,.46,'#ae957a')
  }
  for(let j=0;j<=round(w/5.5);j++)o.box(w*(j/round(w/5.5)-.5),5.5,d+.24,.32,11,.53,white)
 }
 entrance(mir,0,0,11.02,6)
 mir.box(0,3.27,11.67,13.7,.27,2.52,'#9b3c32')
 mir.sign(0,4.15,11.12,6.4,1.34,'МИР',white,'#973c32',true)
 art.identify('ТЦ «Кристалл»')
 const {o:mall,w:width,h:high}=face(2825,0,6)
 mall.box(0,high/2,.1,width,high,.31,'#c2c5c3')
 panes(mall,width-1,1.92,3.2,.33,18,2)
 for(let k=1;k<=2;k++)panes(mall,width-1,1.92+3.57*k,2.61,.33,18,2,'#365873')
 for(const x of [-width*.47,-width*.22,width*.22,width*.47])mall.box(x,high/2,.41,.56,high,.36,white)
 mall.box(0,3.74,1.02,width,.22,1.95,steel)
 entrance(mall,0,0,.64,5.6)
 mall.sign(0,4.51,.72,12.3,1.22,'СПОРТМАСТЕР',white,'#275eaa',true)
 mall.sign(0,high-.79,.74,10.8,1.24,'КРИСТАЛЛ',white,'#324967',true)
 art.identify(null)
 // Строения вдоль Горького и 40 лет Октября. Обмеры по контурам, отделка условная.
 art.level('public',690)
 for(const [id,i,j] of [[4379,0,2],[171,4,2],[4295,12,14],[2567,8,6],
  [1604,8,6],[4278,4,2],[115,8,6],[2392,4,2],[2389,14,12],[2388,14,12],[2385,8,10]]){
  const {o,w,h,n}=face(id,i,j)
  const count=round(w/3.55),span=w/count,step=h/n
  const wall=['#d6c9ae','#d5b394','#d3d2c5'][id%3]
  o.box(0,h/2,.06,w,h,.19,wall)
  o.box(0,.2,.17,w,1.18,.21,stone)
  o.box(0,h-.06,.17,w,.28,.41,white)
  for(let k=0;k<count;k++){
   const x=(k+.5)*span-w/2
   for(let floor=0;floor<n;floor++){
    const y=(floor+.55)*step
    if(!floor&&k%6===2){
     entrance(o,x,0,.27,1.96)
     o.box(x,2.71,.61,2.52,.16,1.28,steel)
    }else if(floor>0&&n>=3&&k%4===1){
     o.box(x,y-.47,.72,span-.44,2.64,1.25,white)
     panes(o.frame(x,0,0),span-.64,y+.09,1.38,1.37,3,1)
     o.box(x,y-1,.79,span-.6,.81,1.27,wall)
    }else{
     panes(o,1.76,y,1.58,.23,2,1)
     o.box(x,y-.9,.28,1.99,.13,.37,white)
    }
   }
  }
 }
 art.level('land')
}

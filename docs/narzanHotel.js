// Курортный бульвар, 19. Фасад со стороны Карла Маркса поднимается к вокзалу.
const {PI,cos,sin}=Math
// Ракурсы со стороны бульвара и вокзала:
// https://sannarzan.ru/portfolio-posts/korpusa-sanatoriya-2/
// https://www.profkurort.ru/geo/rossiya/stavropolskiy_kray/kislovodsk/narzan/
const stucco='#efb681',white='#fff5df',glass='#536976',iron='#302e2b',roof='#7e8584'
function windowBay(p,arched,door){
 const base=door?-1.54:-1.02,top=arched?.62:1.08
 p.box(0,(base+top)/2,.06,1.48,top-base,.16,glass,0,0,1)
 p.box(0,(base+top)/2,.18,.075,top-base,.09,white)
 p.box(0,.48,.18,1.49,.08,.09,white)
 p.box(0,base,.17,1.88,.15,.47,white)
 for(const s of [-1,1])p.box(s*.81,(base+top)/2,.12,.18,top-base+.11,.25,white)
 if(!arched)p.box(0,1.12,.14,1.82,.19,.34,white)
 else{
  for(let j=0;j<8;j++){
   const a=PI*j/8,b=PI*(j+1)/8
   p.rod(.81*cos(a),top+.81*sin(a),.14,.81*cos(b),top+.81*sin(b),.14,.18,white)
  }
  for(let j=0;j<4;j++)p.box(0,top+.09+j*.17,.07,1.49*cos(Math.asin((j+.5)*.21)),.18,.14,glass,0,0,1)
  p.box(0,.96,.18,.075,.74,.09,white)
 }
 p.box(0,arched?1.46:1.21,.22,.28,.31,.24,white)
 // Профилированный наличник, выступающий подоконник и деление фрамуги.
 for(const side of [-1,1]){
  p.box(.96*side,(base+top)/2,.14,.07,top-base,.13,white)
  p.box(.83*side,base-.14,.17,.21,.27,.33,white)
  if(arched)p.box(side*.81,top,.19,.29,.16,.36,white)
 }
 if(!arched)p.box(0,1.28,.21,2.01,.12,.41,white)
}
function balcony(p,w){
 p.box(0,0,.65,w+.22,.22,1.42,white)
 p.box(0,-.14,.6,w+.07,.09,1.29,stucco)
 for(const y of [.22,1.04]){
  p.box(0,y,1.29,w,.057,.054,iron)
  for(const s of [-1,1])p.box(s*w/2,y,.65,.054,.057,1.3,iron)
 }
 const n=Math.round(w/.25)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  p.box(x,.59,1.29,.035,.95,.035,iron)
  if(j%3===1){
   p.part('orb',x,.63,1.29,.11,.23,.08,iron)
   for(const side of [-1,1]){
    p.rod(x,.78,1.29,x+side*.17,.59,1.29,.044,iron)
    p.rod(x+side*.17,.59,1.29,x,.4,1.29,.044,iron)
   }
  }
 }
 for(const s of [-1,1])for(let j=1;j<5;j++)p.box(s*w/2,.59,j*.258,.035,.95,.035,iron)
}
function shop(p,w,name,shade=iron){
 p.box(0,1.75,.08,w-.63,3.55,.19,iron)
 p.box(0,1.49,.19,w-.91,2.78,.085,'#30424c',0,0,1)
 p.box(0,1.5,.25,.09,2.91,.07,iron)
 p.box(0,2.43,.25,w-.89,.09,.07,iron)
 for(const s of [-1,1])for(let j=0;j<7;j++)p.box(s*(w/2-.19),.27+j*.54,.12,.36,.46,.32,white)
 p.box(0,-.49,.33,w-.35,1.27,.77,iron)
 if(name){
  p.box(0,3.38,.63,w-.27,.09,1.15,shade,0,0,0,.19)
  p.sign(0,3.25,1.23,w-.35,.42,name,white,shade)
 }
}
function entrance(p){
 // Деревянные двери с остеклением и два фонаря по краям козырька.
 const timber='#733d26'
 p.box(0,1.93,.37,4.22,3.86,.79,timber)
 p.box(0,2.11,.79,3.75,3.37,.09,'#392820')
 for(const side of [-1,1]){
  const q=p.frame(side*.73,0,.9)
  q.box(0,1.62,0,1.41,2.95,.17,timber)
  q.box(0,1.94,.11,1.1,1.72,.069,glass,0,0,2)
  q.box(0,.61,.1,1.1,.65,.1,'#89492c')
  q.box(0,2.24,.16,1.14,.067,.06,timber)
  q.box(0,1.94,.16,.075,1.73,.06,timber)
  q.cyl(-side*.49,1.42,.18,.067,.53,'#d6aa56')
  const post=p.frame(side*2.76,0,2.39)
  post.cyl(0,1.53,0,.13,3.06,iron)
  post.cyl(0,.41,0,.24,.82,iron)
  post.cyl(0,2.82,0,.25,.18,iron)
  post.rod(0,2.89,0,0,3.55,-.93,.08,iron)
  post.rod(0,2.89,0,side*.63,3.55,0,.08,iron)
  const lamp=post.frame(0,0,.31)
  lamp.cyl(0,2.88,0,.29,.11,iron)
  lamp.box(0,3.16,0,.4,.52,.4,'#fff6c9',0,0,2)
  lamp.part('pyr',0,3.53,0,.61,.24,.61,iron)
  for(const u of [-.2,.2])for(const v of [-.2,.2])lamp.box(u,3.15,v,.05,.56,.05,iron)
  const tub=p.frame(side*1.96,0,2.48)
  tub.part('cup',0,.34,0,.66,.72,.66,'#9a7152')
  tub.part('hedge',0,.87,0,.8,.56,.8,'#316743')
  tub.part('spire',0,1.45,0,.66,1.15,.66,'#496739')
 }
 p.box(0,3.58,1.28,8.96,.18,2.64,iron)
 p.box(0,3.65,1.36,9,.14,2.69,'#454342')
 p.sign(0,4.02,2.73,8.82,.72,'САНАТОРИЙ НАРЗАН',iron,white)
 for(let i=-4;i<4;i++){
  p.rod(i,3.52,2.54,i+.5,3.22,2.54,.052,iron)
  p.rod(i+.5,3.22,2.54,i+1,3.52,2.54,.052,iron)
 }
 p.box(0,.13,1.61,4.92,.24,1.9,'#c8c1b5')
 p.box(0,.052,2.58,4.95,.16,.53,'#a49b8e')
}
function dormer(p){
 p.box(0,.78,0,1.97,1.54,1.28,white)
 p.box(0,.76,.68,1.39,1.2,.09,glass)
 p.box(0,.76,.74,.075,1.23,.07,white)
 for(const side of [-1,1]){
  p.box(side*.51,1.55,0,1.28,.16,1.56,roof,0,-side*.46)
  p.rod(side*1.04,1.3,.78,0,1.92,.78,.098,white)
 }
}
function cornice(p,width,h){
 for(const [dy,depth] of [[-.51,.38],[-.25,.67],[.06,.81]])p.box(0,h+dy,.13,width,.17,depth,white)
 for(let x=-width/2+.23;x<width/2;x+=.46)p.box(x,h-.38,.29,.17,.27,.3,white)
}
export function narzanHotel(art,height){
 art.identify('Санаторий «Нарзан»')
 const y=height(-210,-94)
 function wing(x,z,angle,width,depth,h,count,names,backStart=0){
  const p=art.place(x,y,z,angle),w=width/count
  art.level('spa',3200)
  p.box(0,h/2-3,-depth/2,width,h+6,depth,stucco)
  p.part('mansard',0,h+.88,-depth/2,width+.49,1.86,depth+.5,roof)
  p.box(0,h,-depth/2,width+.55,.34,depth+.62,white)
  art.level('spa',950)
  cornice(p,width,h)
  for(let j=0;j<count;j++){
   const u=(j+.5)*w-width/2,q=p.frame(u,0,0)
   const [gx,,gz]=q.world(0,0,.7),ground=height(gx,gz)-y
   const floors=Math.floor((h-3.52-ground)/3.55),lintel=h-3.55*floors
   const entranceBay=x===-208&&j>=2&&j<=4
   if(!entranceBay)shop(q.frame(0,ground,0),w,names[j],names[j]==='ЗДОРОВЬЕ'?'#315443':iron)
   q.box(0,lintel,.16,w,.28,.44,white)
   if(lintel>ground+4.32)q.box(0,ground+3.89,.14,w,.17,.35,white)
   for(const v of [h-7.42,h-10.94])q.box(0,v,.12,w,.18,.29,white)
   if(j%4===1)dormer(q.frame(0,h+.36,-1.73))
   for(let i=0;i<floors;i++){
    const v=h-2.06-3.55*i
    const long=i===1&&j%6>=1&&j%6<=3&&j-j%6+3<count
    const single=(j%6===0||j===count-1)&&i>0
    windowBay(q.frame(0,v,0),i<2,long||single)
    if(long&&j%6===2)balcony(q.frame(0,v-1.55,0),w*2+2.66)
    if(single)balcony(q.frame(0,v-1.55,0),2.63)
    if(j>=backStart){
     const rear=q.frame(0,v,-depth,PI)
     rear.box(0,0,.07,1.58,2.21,.18,white)
     rear.box(0,0,.18,1.36,2.03,.09,glass,0,0,1)
     rear.box(0,0,.24,.07,2.03,.06,white)
     rear.box(0,-1.11,.1,1.74,.09,.38,white)
    }
   }
   const seam=p.frame(u-w/2,0,0)
   if(j%3===0||j===count-1){
    seam.box(0,(h+lintel)/2,.055,.32,h-lintel,.14,white)
    for(let i=0;i<24;i++)seam.box(0,h-.68-i*.46,.15,.42,.12,.15,white)
   }
  }
 }
 wing(-208,-94.6,-.039,26,12.6,18.65,8,{6:'ЛЯ ГУРМЭ',7:'ОПТИКА'},4)
 wing(-227,-117,PI/2-.055,38.2,16.5,18.65,11,{2:'СЫРЫ КАВКАЗА',8:'ЗДОРОВЬЕ'},3)
 wing(-161.5,-91.5,-.044,67.95,14,19.06,19,{2:'Dr. Koffer',9:'Harizma'})
 // Торец уступа и боковой фасад со стороны вокзала.
 for(const [x,z,az,h] of [[-127.56,-93,-PI/2-.044,19.06],[-195.44,-90,PI/2-.044,19.06]]){
  const side=art.place(x,y,z,az)
  for(let i=0;i<3;i++)for(let j=0;j<(x< -180?1:4);j++){
   const u=x< -180?-2:1.76+j*3.46
   windowBay(side.frame(u,h-2.06-3.55*i,0),i<2,false)
  }
 }
 // Скруглённый угол между двумя уличными фасадами.
 art.level('spa',3000)
 const corner=art.place(-221.5,y,-99)
 corner.cyl(0,7.32,0,9.4,22.66,stucco)
 corner.part('ringRoof',0,19.46,0,9.83,1.94,9.83,roof)
 for(const v of [4.45,18.17,18.66])corner.cyl(0,v,0,9.82,.24,white)
 art.level('spa',900)
 for(const angle of [PI/12,PI/4,5*PI/12]){
  const p=corner.frame(0,0,0,angle).frame(0,0,4.66)
  for(let i=0;i<4;i++)windowBay(p.frame(0,16.59-3.55*i,0),i<2,i===3)
  for(let i=0;i<28;i++)p.box(-1.16,5.83+i*.44,.1,.3,.31,.24,white)
  const [x,,z]=p.world(0,0,0)
  if(angle!==PI/4)shop(p.frame(0,height(x,z)-y,0),2.36)
  else{
   const front=p.frame(0,height(x,z)-y,0)
   front.box(0,2.14,.14,2.62,3.23,.28,iron)
   front.box(0,2.12,.31,2.29,2.88,.14,glass,0,0,1)
   front.box(0,2.1,.4,.097,2.92,.1,iron)
   front.sign(0,3.86,.58,2.88,.59,'АПТЕКА',white,'#386044')
   for(let j=0;j<4;j++){
    const rise=.64-j*.16
    front.box(0,rise/2,.52+j*.33,2.82,rise,.36,'#aaa296')
   }
   for(const side of [-1,1]){
    front.rod(side*1.4,1.55,.5,side*1.4,.98,1.58,.064,iron)
    for(let j=0;j<4;j++)front.cyl(side*1.4,1.03-j*.155,.57+j*.33,.052,1.05,iron)
   }
  }
 }
 const step=PI/14
 for(let j=0;j<7;j++){
  const a=(j+.5)*step
  const q=corner.frame(0,0,0,a).frame(0,4.42,4.68)
  balcony(q,1.32)
 }
 entrance(art.place(-209.62,height(-209.62,-94.1),-94.53,-.039))
 art.identify(null)
}

// Курортный бульвар, 19. Фасад со стороны Карла Маркса поднимается к вокзалу.
import {raised} from './raised-letters.js?v=1'
const {PI,cos,sin,floor,max}=Math
// Угол, вход, башенки и трёхэтажный корпус на бульваре:
// https://narzan-kislovodsk-kmvkis.ru/o-sanatorii/fotogalereya
// https://bronkmv.ru/sanatorii-kislovodska/sanatorij-narzan-kislovodsk/
// https://vsesanatorii.ru/kislovodsk/sanatorium-narzan/
const stucco='#fbcf90',shade='#ecb574',white='#fff9ee',line='#a7a49d',glass='#62788a',iron='#2f2d2b',roof='#7e8584',timber='#7b4527',stone='#cdb291'
// Уровни отсчитываются от карниза, шаг этажа 3,55 м.
const storey=3.55,axis=i=>-2.06-storey*i
function glazing(p,w,b,t,frame=white){
 p.box(0,(b+t)/2,.05,w,t-b,.12,glass,0,0,1)
 for(const s of [-1,1])p.box(s*(w/2-.04),(b+t)/2,.12,.09,t-b,.08,frame)
 for(const v of [b+.04,t-.04,b+(t-b)*.68])p.box(0,v,.12,w,.08,.08,frame)
 p.box(0,(b+t)/2,.12,.08,t-b,.08,frame)
}
// Белая полоса по дуге над проёмом.
function arc(p,r,y,z,size,color=white,rise=r,n=8){
 for(let j=0;j<n;j++){
  const a=PI*j/n,b=PI*(j+1)/n
  p.rod(r*cos(a),y+rise*sin(a),z,r*cos(b),y+rise*sin(b),z,size,color)
 }
}
function crown(p,w,y,color){
 for(let j=0;j<9;j++)p.box(0,y+(j+.5)*w/18,.05,w*Math.sqrt(1-((j+.5)/9)**2),w/18+.01,.12,color,0,0,color===glass?1:0)
}
// Четыре вида окон сверху вниз: малое, арочное, прямоугольное с сандриком, с лучковым верхом.
function opening(p,i,door){
 const b=door?-1.5:-.98
 if(i===0){
  glazing(p,.98,-.5,.62)
  p.box(0,.75,.1,1.24,.17,.2,white)
  p.box(0,-.57,.1,1.16,.09,.22,white)
 }else if(i===1){
  glazing(p,1.04,b,.62)
  crown(p,1.04,.62,glass)
  p.box(0,.86,.12,.07,.5,.08,white)
  arc(p,.63,.62,.12,.24)
  for(const s of [-1,1])p.box(s*.68,.52,.12,.34,.24,.24,white)
  p.box(0,1.3,.16,.2,.26,.24,white)
 }else if(i===2){
  glazing(p,1.12,b,1.02)
  p.box(0,1.15,.12,1.42,.24,.22,white)
  for(const s of [-1,1])p.box(s*.71,.95,.12,.24,.32,.22,white)
  p.box(0,1.33,.14,.24,.22,.26,white)
 }else{
  glazing(p,1.12,b,.88)
  arc(p,.68,.9,.12,.24,white,.3,6)
  for(const s of [-1,1])p.box(s*.7,.62,.12,.2,.6,.22,white)
  p.box(0,1.28,.14,.22,.24,.26,white)
 }
 if(!door&&i)p.box(0,b-.05,.13,1.36,.1,.28,white)
}
// Широкая балконная дверь в нише башенки.
function french(p){
 glazing(p,1.86,-1.5,1.05)
 for(const s of [-1,1])p.box(s*.45,-.22,.12,.08,2.5,.08,white)
 p.box(0,1.16,.1,2.1,.2,.2,white)
}
function balcony(p,w,out=1.15){
 p.box(0,-.03,out/2,w+.16,.12,out+.12,white)
 p.box(0,-.22,out/2-.05,w,.28,out,shade)
 for(const y of [.14,.98]){
  p.box(0,y,out,w,.05,.05,iron)
  for(const s of [-1,1])p.box(s*w/2,y,out/2,.05,.05,out,iron)
 }
 const n=Math.round(w/.21)
 for(let j=0;j<=n;j++)p.box(w*(j/n-.5),.54,out,.03,.86,.03,iron)
 for(const s of [-1,1])for(let j=1;j<5;j++)p.box(s*w/2,.54,j*out/5,.03,.86,.03,iron)
}
// Белый руст с узкими цветными швами.
function rust(p,w,b,t,z=.05){
 const n=max(1,Math.round((t-b)/.46)),step=(t-b)/n
 for(let j=0;j<n;j++)p.box(0,b+(j+.5)*step,z,w,step-.12,.16,white)
}
// Пояса на одних и тех же отметках по всему зданию.
function belts(p,w,h,b,z=0,from=0){
 if(from===0){
  p.box(0,h-3.42,z+.09,w,.66,.2,white)
  p.box(0,h-3.04,z+.17,w,.12,.38,line)
 }
 if(from<=1&&b<h-8.2)for(const [v,c] of [[h-7.12,line],[h-7.62,white]])p.box(0,v,z+.1,w,.13,.26,c)
 if(b<h-11.8){
  p.box(0,h-10.72,z+.13,w,.14,.32,line)
  p.box(0,h-10.9,z+.1,w,.2,.24,white)
  p.box(0,h-11.56,z+.1,w,.17,.24,white)
  const n=max(1,Math.round(w/1.35))
  for(let j=0;j<n;j++)p.box((j+.5)*w/n-w/2,h-11.23,z+.08,.27,.5,.2,white)
 }
}
const shopTop=top=>Math.min(max(top-.95,2.6),4.5)
function shop(p,w,top,name,color){
 const hi=shopTop(top)
 p.box(0,hi/2+.1,.04,w,hi-.2,.2,timber)
 p.box(0,hi/2+.15,.1,w-.26,hi-.5,.14,'#3a4247',0,0,1)
 for(const u of [-w/6,w/6])p.box(u,hi/2+.1,.17,.09,hi-.4,.07,timber)
 p.box(0,hi*.72,.17,w-.2,.09,.07,timber)
 p.box(0,-.4,.12,w+.1,1,.34,stone)
 if(name){
  p.box(0,hi+.02,.72,w+.3,.09,1.35,color,0,0,0,.42)
  p.sign(0,hi-.42,1.36,w+.26,.46,name,white,color)
 }
}
// Башенка: гладкие широкие пилоны, ниша с балконами и мягкий лучковый карниз.
function pavilion(p,w,h,ground,o={}){
 const {flat,name,color,deep=3.2}=o,gap=flat?0:.62,mid=2.5,side=(w-mid)/2
 const floors=Math.min(4,floor((h-2.95-ground)/storey)),low=h-storey*floors,base=ground-1.2
 const tall=h-3.3-base
 p.box(0,base+tall/2,-gap-deep/2,w,tall,deep,stucco)
 if(!flat)for(const s of [-1,1])p.box(s*(w-side)/2,base+tall/2,-gap/2,side,tall,gap+.02,stucco)
 // Верхний этаж снова в одной плоскости с пилонами.
 p.box(0,h-1.45,-deep/2,w,3.9,deep,stucco)
 const top=u=>h+.5+.72*max(0,1-(u/1.85)**2)
 for(let j=0;j<10;j++){
  const a=-1.85+j*.37,b=a+.37,m=(a+b)/2
  p.box(m,(h+top(m))/2,-.5,.38,top(m)-h,1,stucco)
  p.rod(a,top(a)+.05,.14,b,top(b)+.05,.14,.36,white)
  p.rod(a,top(a)+.24,.02,b,top(b)+.24,.02,.16,line)
  p.box(m,top(m)+.13,-.45,.38,.12,1.1,roof)
 }
 for(const s of [-1,1]){
  p.box(s*(w/2+1.8)/2,h+.55,.06,w/2-1.75,.32,.52,white)
  p.box(s*(w/2+1.8)/2,h+.75,-.3,w/2-1.7,.12,1.4,line)
 }
 // Арка верхнего этажа с глубоким белым откосом.
 const q=p.frame(0,h-2.06,.02)
 q.box(0,-.32,.02,2.5,1.9,.1,'#efe6d6')
 crown(q,2.5,.62,'#efe6d6')
 glazing(q.frame(0,0,.03),1.7,-1.24,.62)
 crown(q.frame(0,0,.04),1.7,.62,glass)
 for(const s of [-.42,0,.42])q.box(s,.98,.14,.06,.74,.07,white)
 arc(q,1.28,.62,.12,.2)
 balcony(p.frame(0,h-3.18,.1),2.72)
 belts(p,w,h,ground)
 for(let i=1;i<floors;i++){
  const v=h+axis(i),r=p.frame(0,v,-gap)
  if(flat){
   opening(r,i,i===3)
   if(i===3)balcony(p.frame(0,v-1.52,0),2.2)
  }else if(i<3){
   french(r)
   balcony(p.frame(0,v-1.52,-gap),mid-.06,1.55)
  }else opening(r.frame(0,0,gap*.8),i)
 }
 if(!flat&&floors>3)p.box(0,h+axis(3),-gap*.55,mid,storey-.2,gap*.9,stucco)
 // Руст второго и первого этажей на пилонах.
 const lift=max(h-11.7,ground+3.2)
 for(const s of [-1,1])rust(p.frame(s*(w-side)/2,0,0),side+.05,ground+.3,lift)
 p.box(0,low+.02,.04,w,.2,.3,white)
 p.box(0,ground+.05,.03,w+.12,.7,.22,stone)
 if(!flat)p.box(0,(ground+low)/2,-gap/2,mid,low-ground,gap,stucco)
 const s=p.frame(0,ground,.02)
 if(!o.door)shop(s,mid-.2,low-ground,name,color)
 return {low,front:s}
}
// Участок стены между башенками.
function wall(p,w,h,count,o={}){
 const {from=0,names={},balconies={},plain,plan}=o,step=w/count
 p.box(0,h-.1,.16,w,.34,.42,white)
 p.box(0,h+.12,.22,w,.13,.66,line)
 belts(p,w,h,from?h-5:h-14,0,from)
 for(let j=0;j<count;j++){
  const u=(j+.5)*step-w/2,q=p.frame(u,0,0)
  const [x,,z]=q.world(0,0,.7),ground=plan(x,z)
  const top=h+storey*from,floors=Math.min(4,floor((top-2.95-ground)/storey)),low=top-storey*floors
  for(let i=from;i<floors;i++){
   const span=balconies[i]?.find(([a,b])=>j>=a&&j<=b)
   opening(q.frame(0,top+axis(i),0),i,Boolean(span))
   if(span&&j===span[0])balcony(p.frame((span[0]+span[1]+1)*step/2-w/2,top+axis(i)-1.52,0),(span[1]-span[0])*step+2.1)
  }
  q.box(0,low+.02,.06,step,.2,.26,white)
  p.box(u,ground-.1,.06,step,1,.24,stone)
  const open=step-1.05
  for(const s of [-1,1])rust(q.frame(s*(step/2-.27),0,0),.55,ground+.4,low-.1)
  if(low-ground>3.3)rust(q,open+.1,ground+shopTop(low-ground)+.2,low-.1)
  if(!plain?.(j))shop(q.frame(0,ground,0),open,low-ground,names[j]?.[0],names[j]?.[1])
 }
}
function rear(p,w,h,count,floors,from=0){
 for(let j=0;j<count;j++)for(let i=from;i<floors;i++){
  const q=p.frame((j+.5)*w/count-w/2,h+axis(i),0)
  q.box(0,0,.06,1.3,2,.14,white)
  q.box(0,0,.12,1.1,1.8,.09,glass,0,0,1)
  q.box(0,0,.18,.07,1.8,.05,white)
 }
}
// Козырёк во всю стену: белая буква на каждой тёмной плитке.
function entrance(p,w){
 p.box(0,1.62,.12,2.5,3.24,.3,timber)
 for(const s of [-1,1]){
  p.box(s*.58,1.55,.3,1,2.7,.08,'#8d5230')
  p.box(s*.58,1.85,.35,.72,1.8,.05,glass,0,0,2)
  for(const v of [1.4,2])p.box(s*.58,v,.38,.74,.06,.04,timber)
  p.box(s*.58,1.85,.38,.06,1.8,.04,timber)
  p.cyl(s*.14,1.4,.42,.06,.5,'#d6aa56')
  // Большие витрины холла по сторонам двери.
  for(const u of [4.8,8.1]){
   const q=p.frame(s*u,0,0)
   q.box(0,1.75,.1,2.3,2.45,.2,timber)
   q.box(0,1.75,.18,2.04,2.2,.1,'#59615f',0,0,1)
   for(const v of [-.95,.95])q.box(v,1.75,.24,.26,2.15,.05,'#d9c6a4')
   q.box(0,.42,.12,2.5,.16,.3,white)
  }
  for(const u of [2.1,3,6.45]){
   const q=p.frame(s*u,2.45,.3)
   q.box(0,-.3,-.1,.1,.6,.1,iron)
   q.rod(0,-.45,-.1,0,-.2,.3,.05,iron)
   q.box(0,.05,.32,.24,.36,.24,'#fff6c9',0,0,2)
   q.part('pyr',0,.32,.32,.36,.2,.36,iron)
   q.box(0,-.15,.32,.28,.05,.28,iron)
  }
  const tub=p.frame(s*1.95,0,.95)
  tub.part('cup',0,.3,0,.6,.6,.6,'#b98f68')
  tub.part('hedge',0,.78,0,.72,.6,.72,'#4c7a3e')
 }
 p.box(0,3.55,1.3,w,.12,2.6,'#5d5a57')
 p.box(0,3.47,1.3,w-.2,.05,2.5,'#c9c0b2')
 p.box(0,3.58,2.62,w+.1,.26,.1,white)
 for(let j=0,n=Math.round(w/.55);j<n;j++)p.box((j+.5)*w/n-w/2,3.36,2.62,.05,.2,.04,iron)
 for(let j=0;j<=6;j++)p.rod(w*(j/6-.5)*.97,4.6,.12,w*(j/6-.5)*.97,3.62,2.5,.045,iron)
 const name=[...'САНАТОРИЙ НАРЗАН'],pitch=(w-1.6)/name.length
 name.forEach((c,i)=>{
  if(c===' ')return
  const u=(i-(name.length-1)/2)*pitch
  p.box(u,4.12,2.6,.82,.78,.1,'#2f2b2a')
  raised(p,c,u,3.87,2.69,.5,.1,white,{lit:1})
 })
 p.box(0,.06,.75,3.4,.16,1.3,'#c8c1b5')
}
// Трёхэтажный корпус на бульваре с арочным щипцом между двумя столбами.
function lowGable(p,h){
 p.box(0,h+1.25,-1.6,6.2,2.5,3.2,stucco)
 for(let j=0;j<8;j++){
  const u=-2.45+j*.7,t=y=>1.3*Math.sqrt(max(0,1-(y/2.8)**2))
  p.box(u,h+2.5+t(u)/2,-1.6,.71,t(u)+.02,3.2,stucco)
  p.rod(u-.35,h+2.56+t(u-.35),.08,u+.35,h+2.56+t(u+.35),.08,.26,white)
  p.box(u,h+2.62+t(u),-1.6,.72,.1,3.2,roof)
 }
 for(const s of [-1,1]){
  p.box(s*3.35,h+1.8,-.5,.95,3.6,1.1,stucco)
  p.box(s*3.35,h+3.68,-.5,1.15,.2,1.3,white)
  p.box(s*3.35,h+3.9,-.5,.7,.26,.8,stucco)
  p.box(s*3.35,h+2.5,.02,1,.14,.2,white)
 }
 for(const u of [-1.75,0,1.75])opening(p.frame(u,h+1.45,0),1,!u)
 balcony(p.frame(0,h+.02,0),3.1)
}
export function narzanHotel(art,height){
 art.identify('Санаторий «Нарзан»')
 const y=height(-210,-94),plan=(x,z)=>height(x,z)-y,h=18.65,H=19.06
 const south=art.place(-208,y,-94.6,-.039),long=art.place(-161.5,y,-91.5,-.044),west=art.place(-227,y,-117,PI/2-.055)
 const body=(p,a,b,depth,top)=>{
  const w=b-a,u=(a+b)/2
  p.box(u,top/2-3,-depth/2,w,top+6,depth,stucco)
  p.box(u,top+.08,-depth/2,w+.3,.24,depth+.4,white)
  p.part('mansard',u,top+.5,-depth/2,w+.3,.7,depth+.5,roof)
 }
 art.level('spa',3200)
 body(south,-13.4,13,12.6,h)
 body(long,-30,33.97,14,H)
 body(long.frame(0,0,-3.7),-34.7,-30,10.3,H)
 body(west,4.8,18.4,16.5,h)
 body(west,-19.1,4.8,14,h-2*storey)
 // Башенки видны и издалека.
 const at=(p,u,z,a,w,top,o)=>{
  const q=p.frame(u,0,z,a),[x,,v]=q.world(0,0,.7)
  return pavilion(q,w,top,plan(x,v),o)
 }
 const green='#23674d',red='#b22b32',dark='#33302e'
 art.level('spa',1700)
 const corner=art.place(-221.46,y,-99.64)
 const facet=(a,o)=>at(corner.frame(0,0,0,a),0,6.04,0,5,h,o)
 facet(0,{})
 facet(PI/2,{name:'ЗДОРОВЬЕ',color:green})
 const door=facet(PI/4,{flat:true,door:true})
 corner.cyl(0,h+.6,0,8.4,.3,roof)
 at(west,7.1,.75,0,4.6,h,{name:'СУВЕНИРЫ',color:green})
 // Скошенный угол, где дом выступает на улицу.
 at(long,-33.22,-1.02,PI/4,4.6,H,{name:'ЛЯ ГУРМЭ',color:'#6b3a29'})
 at(long,-29.2,.75,0,4.8,H,{name:'ОПТИКА',color:red})
 for(const u of [-8.73,11.54])at(long,u,.75,0,4.4,H,{name:u<0?'Harizma':undefined,color:dark})
 at(long,31.77,.75,0,4.4,H)
 art.level('spa',950)
 wall(south.frame(.4,0,0),22.4,h,7,{plan,plain:()=>true,balconies:{1:[[1,1],[5,5]],2:[[2,4]]}})
 wall(west.frame(12.15,0,0),5.5,h,2,{plan})
 const rhythm={1:[[1,1],[4,4]],2:[[1,2],[4,4]],3:[[4,4]]}
 for(const [k,u] of [-18.86,1.41,21.65].entries())wall(long.frame(u,0,0),15.84,H,6,{plan,balconies:rhythm,names:[{1:['Dr. Koffer',dark]},{4:['ЦВЕТЫ',green]},{}][k]})
 const court=west.frame(-7.15,0,0)
 wall(court,23.86,h-2*storey,9,{plan,from:2,balconies:{2:[[1,2],[4,4],[6,7]]},names:{1:['СЫРЫ КАВКАЗА',dark]}})
 lowGable(court,h-2*storey)
 // Вход в аптеку на срезанном углу.
 const front=door.front,rise=max(3.1,door.low)
 front.box(0,1.5,.1,1.7,3,.28,iron)
 front.box(0,1.5,.22,1.4,2.7,.14,glass,0,0,1)
 front.box(0,1.5,.31,.08,2.7,.06,timber)
 front.sign(0,Math.min(3.35,rise-.2),.42,2.3,.5,'АПТЕКА','#e4bd62','#2f2b2a')
 for(let j=0;j<3;j++)front.box(0,.36-j*.12,.45+j*.36,3.2+j*.5,.14,.4+j*.12,'#aaa296')
 const [ex,,ez]=south.world(.4,0,.6)
 entrance(art.place(ex,height(ex,ez),ez,-.039).frame(0,0,-.6),20.8)
 // Дворовые окна и торец у вокзала.
 rear(south.frame(4,0,-12.6,PI),16,h,5,4)
 rear(long.frame(0,0,-14,PI),64,H,19,3)
 rear(west.frame(-7,0,-14,PI),22,h,7,4,2)
 const end=long.frame(33.97,0,-7.4,-PI/2)
 belts(end,13.2,H,H-10)
 for(let j=0;j<4;j++)for(let i=0;i<3;i++)opening(end.frame(j*3.1-4.65,H+axis(i),0),i)
 const inner=west.frame(4.8,0,-9,PI/2)
 for(let j=0;j<3;j++)for(let i=0;i<2;i++)opening(inner.frame(j*3.4-3.4,h+axis(i),0),i)
 art.identify(null)
}

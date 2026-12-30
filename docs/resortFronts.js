// Курортный бульвар. Оценочные габариты по контурам корпусов у фонтана.
// Закруглённые фасады обращены к двум входам на площадь.
const {PI,sin,cos,tan}=Math
const cream='#efd7b7',white='#fff7e6',stone='#c8a389',glass='#334854',frame='#493d36',iron='#262b2e'

function terrace(p){
 // Радиальные ступени и два крыла балюстрады с проходом между ними.
 for(let i=0;i<7;i++)p.cyl(0,-.55+.09*i,0,19.8-.6*i,1.4+.18*i,i%2?stone:'#dbb999')
 const step=PI/24
 for(let i=-6;i<=6;i++){
  if(Math.abs(i)<2)continue
  const q=p.frame(0,0,0,step*i)
  for(const v of [1.34,2.16])q.box(0,v,7.84,1.05,.14,.29,white)
  for(const x of [-.34,0,.34]){
   q.cyl(x,1.76,7.84,.099,.73,white)
   q.part('cup',x,1.69,7.84,.18,.41,.18,white)
   q.cyl(x,1.92,7.84,.2,.08,white)
  }
  if(i%2)continue
  q.box(0,1.81,7.84,.48,1.09,.48,cream)
  q.box(0,2.34,7.84,.58,.12,.58,white)
  if(Math.abs(i)!==2){
   q.part('cup',0,2.66,7.84,.66,.56,.66,white)
   q.part('hedge',0,3,7.84,.73,.6,.73,'#61763d')
  }else{
   q.cyl(0,3.28,7.84,.12,1.9,iron)
   q.cyl(0,2.67,7.84,.24,.54,iron)
   for(const x of [-.43,0,.43]){
    const top=x?3.96:4.33
    q.rod(0,3.45,7.84,x,top,7.84,.067,iron)
    q.cyl(x,top,7.84,.26,.1,iron)
    q.part('orb',x,top+.21,7.84,.35,.42,.35,white,0,0,1)
   }
  }
 }
}

function cafe(art,height,north){
 const z=north?-299:-253,x=north?-226:-224,side=north?1:-1
 const p=art.place(x,height(x-5,z+5*side),z,north?0:PI)
 art.identify(north?'Соседи':'Пассаж')
 art.level('public',1800)
 // Тыльная часть, вытянутый зал и эркер со стороны фонтана.
 p.box(side*17,2,-8,44,7.6,16,cream)
 p.box(side*17,5.92,-8,44.6,.31,16.55,white)
 p.box(side*17,6.11,-8,44,.09,16,'#938777')
 p.cyl(side*37,2,-8,13,7.8,cream)
 p.cyl(side*37,5.84,-8,14,.5,white)
 p.cyl(0,3,0,12.3,9.4,cream)
 p.cyl(0,7.61,0,14.55,.46,white)
 p.cyl(0,7.89,0,14.05,.15,'#867a68')
 // Standing-seam metal cone with a glazed lantern, and roof plant behind.
 p.part('spire',0,8.75,0,13.4,1.6,13.4,'#7d8b90')
 for(let i=0;i<16;i++){
  const a=i*PI/8
  p.rod(6.6*Math.cos(a),8.02,6.6*Math.sin(a),.6*Math.cos(a),9.5,.6*Math.sin(a),.09,'#97a4a8')
 }
 p.cyl(0,9.6,0,1.7,.7,glass)
 p.part('spire',0,10.2,0,2.1,.6,2.1,'#7d8b90')
 for(let i=0;i<7;i++){
  const u=side*(9+i*4.6)
  p.box(u,6.45,-8,3.3,.5,5.4,white)
  p.part('box',u,6.86,-9.3,3.1,.1,2.9,'#6f8894',0,0,1,-.2)
  p.part('box',u,6.86,-6.7,3.1,.1,2.9,'#6f8894',0,0,1,.2)
 }
 for(const u of [side*13.6,side*27.4]){
  p.box(u,6.6,-13.6,1.8,1.1,1.2,'#c3c6c4')
  p.cyl(u,7.2,-13.6,.9,.12,'#6b7072')
 }
 const porch=p.frame(0,0,0,side*PI/4)
 art.level('public',880)
 terrace(porch)
 const alley=p.frame(-5*side,0,-10.75,side*PI/2)
 for(let i=-2;i<=2;i++){
  const q=alley.frame(i*2.08,0,0)
  q.box(0,2.67,.06,2,3.93,.14,glass,0,0,1)
  q.box(0,2.67,.16,.06,3.93,.09,frame)
  q.box(0,3.86,.16,2.06,.09,.12,frame)
  q.box(0,4.71,.44,2.08,.22,1.08,white)
 }
 for(let i=0;i<15;i++){
  const u=side*(7+i*2.13)
  p.box(u,2.77,.09,2.09,3.84,.16,glass,0,0,1)
  p.box(u,2.78,.23,.067,3.86,.13,frame)
  p.box(u,4.56,.75,2.14,.15,1.62,i%2?cream:'#b08f70',0,0,0,.19)
  p.box(u,4.35,1.52,2.14,.23,.09,i%2?cream:'#b08f70')
  p.box(u,3.9,.2,2.13,.08,.1,frame)
 }
 for(let i=-5;i<=5;i++){
  const q=porch.frame(0,0,0,i*PI/12)
  q.box(0,2.89,6.11,1.61,3.33,.13,glass,0,0,1)
  q.box(.8,2.93,6.18,.084,3.4,.12,frame)
  q.box(0,3.98,6.2,1.61,.072,.12,frame)
  q.box(0,4.73,6.2,1.67,.26,.45,white)
  q.box(0,6.11,6.13,1.64,1.94,.16,i%3?'#403339':'#795349')
 }
 for(const a of [-PI/4,0,PI/4]){
  const q=porch.frame(0,0,0,a)
  q.box(0,6.09,6.23,4.04,1.49,.14,frame)
  q.sign(0,6.09,6.31,4,1.39,north?'СОСЕДИ':'ПАССАЖ',white,'#43343b')
 }
}

function shop(art,height){
 art.identify('Курортный бульвар, 9А')
 art.level('public',1700)
 // Два этажа. Стеклянный вход расположен на скошенном углу здания.
 const y=height(-228,-353)
 const body=art.place(-210,y,-355)
 body.box(-8.5,2.95,5.5,17,9.3,11,white)
 body.box(-8.5,7.62,5.5,17.14,.24,11.12,white)
 body.box(-8.5,7.81,5.5,17,.14,11,'#9c9487')
 const p=art.place(-229,y,-350.5,Math.atan2(9,4))
 // Ступенчатое заполнение за витриной следует контуру от -231 до -227.
 for(let j=0;j<8;j++){
  const u=(j-3.5)*1.23
  const d=Math.min(2.53-u*4/9,10.9+2.25*u)
  const inset=.92-.035*u*u
  if(d>inset)p.box(u,3.6,-(d+inset)/2,1.24,8,d-inset,white)
  p.box(u,7.65,-d/2,1.24,.27,d+.16,white)
 }
 art.level('public',860)
 const depth=x=>-.76+.035*x*x
 for(let i=-5;i<=5;i++){
  const u=i*.88,w=depth(u),a=Math.atan(.07*u)
  const b=p.frame(u,0,w,a)
  b.box(0,4.16,-.14,.9,6.93,.29,glass,0,0,1)
  b.box(0,4.16,.06,.065,6.93,.11,'#869096')
  for(const h of [3.7,7.48])b.box(0,h,.07,.9,.11,.13,white)
  b.box(0,7.64,.15,.91,.28,.84,white)
 }
 for(let i=0;i<6;i++){
  const x=(i-2.5)*1.9,w=depth(x)+.46
  p.cyl(x,4.16,w,.42,6.56,white)
  p.box(x,1.13,w,.63,.56,.62,white)
  for(const h of [1.43,6.87,7.24])p.cyl(x,h,w,.59,.14,white)
  p.part('cup',x,7.06,w,.76,.36,.76,white)
  p.box(x,7.4,w,.79,.22,.79,white)
 }
 p.box(0,.32,-.53,9.8,.81,.82,stone)
 p.box(0,.38,.39,6.6,.7,1.21,stone)
 for(let j=0;j<6;j++)p.box(0,.08+j*.12,2.26-j*.31,6.6,.18,.38,j%2?white:'#e6dac9')
 for(const x of [-2.9,2.9]){
  p.rod(x,.93,2.26,x,1.54,.7,.06,iron)
  for(let i=0;i<3;i++)p.rod(x,.13+i*.23,2.26-i*.62,x,.93+i*.23,2.26-i*.62,.044,iron)
 }
 p.box(0,2.21,-.53,2.68,3.03,.15,frame)
 for(const x of [-.64,.64])p.box(x,2.21,-.4,1.17,2.8,.1,glass,0,0,1)
 p.sign(0,6.17,.16,6.65,.97,'ЛЭТУАЛЬ',white,'#263877')
 for(const z of [0,11]){
  const side=body.frame(-8.5,0,z,z?0:PI)
  for(let i=-2;i<=2;i++){
   const x=i*3.25
   for(const h of [2.09,5.63]){
    side.box(x,h,.07,2.33,2.72,.16,stone)
    side.box(x,h,.17,2.1,2.49,.09,glass,0,0,1)
    side.box(x,h,.24,.08,2.5,.09,white)
    side.box(x,h-1.31,.16,2.44,.14,.36,white)
   }
  }
 }
}

export function resortFronts(art,height){
 cafe(art,height,true)
 cafe(art,height,false)
 shop(art,height)
 art.identify(null)
}

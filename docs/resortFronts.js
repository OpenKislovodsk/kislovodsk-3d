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
 art.identify('Л’Этуаль')
 art.level('public',1700)
 // Витрина вогнута между белыми колоннами на скошенном углу.
 const p=art.place(-224,height(-228,-353),-352,2.59)
 p.box(0,3.1,-5.6,13.2,9.6,7.3,white)
 p.box(0,7.95,-5.6,13.8,.28,7.75,white)
 p.box(0,8.12,-5.6,13.14,.11,7.3,'#9c9487')
 art.level('public',860)
 for(let j=0;j<6;j++)p.box(0,-.65+j*.09,-.08-j*.17,14,1.5+.18*j,5.04-.34*j,j%2?white:'#e6dac9')
 const depth=x=>-1.53+.047*x*x
 for(let i=-5;i<=5;i++){
  const u=i*1.2,w=depth(u),a=Math.atan(.094*u)
  const b=p.frame(u,0,w,a)
  b.box(0,4.37,-1.14,1.2/cos(a)+.05,7.18,2.31,glass,0,0,1)
  b.box(0,4.38,.08,.074,7.26,.11,'#869096')
  for(const y of [3.6,5.41,7.49])b.box(0,y,.07,1.2/cos(a)+.03,.11,.13,white)
  b.box(0,7.85,-.79,1.27/cos(a),.58,2.42,white)
 }
 for(let i=0;i<6;i++){
  const x=(i-2.5)*2.43,w=depth(x)+.44
  p.cyl(x,4.23,w,.52,6.64,white)
  p.box(x,1.26,w,.78,.59,.78,white)
  for(const y of [1.59,6.92,7.35])p.cyl(x,y,w,.72,.14,white)
  p.part('cup',x,7.17,w,.89,.36,.89,white)
  p.box(x,7.5,w,.97,.23,.97,white)
 }
 p.sign(0,6.17,-.32,6.65,.97,'ЛЭТУАЛЬ',white,'#263877')
}

export function resortFronts(art,height){
 cafe(art,height,true)
 cafe(art,height,false)
 shop(art,height)
 art.identify(null)
}

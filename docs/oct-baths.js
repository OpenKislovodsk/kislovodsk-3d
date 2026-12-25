// Курортный бульвар, 8. Главный вход со стороны Пятачка, часы слева от арки.
// Снимки фасада и двух горельефов, ноябрь 2024:
// https://www.windoftravel.ru/inkislovodsk/270-oktyabrskie-vanny-v-kislovodske.html
// Исторический вид с площади: https://russiainphoto.ru/photos/119667/
const {sin,cos,PI}=Math
const wall='#d8b568',stone='#e6e3da',white='#fbf7ea',roof='#6c7376'
const glass='#576268',iron='#332d2d',red='#a33024',bronze='#473d36'

function clock(p){
 p.box(0,11.63,-2.8,5.42,7.3,5.6,stone)
 p.box(0,15.3,-2.8,5.74,.19,5.9,roof)
 const f=p.frame(0,13.57,0)
 f.box(0,0,.06,4.19,3.21,.17,iron)
 f.box(0,0,.17,3.99,3.01,.1,white)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  f.sign(1.32*sin(a),1.2*cos(a),.24,.49,.52,String(i||12),iron,white,true)
  f.box(1.64*sin(a),1.41*cos(a),.28,.061,.14,.063,iron,0,-a)
 }
 // stationHands распознаёт стрелки по длине и толщине. Начальный угол равен нулю.
 f.rod(0,0,.38,1.38,0,.38,.17,iron)
 f.rod(0,0,.48,1.89,0,.48,.105,iron)
 f.cyl(0,0,.54,.21,.18,iron)
}

function relief(p,side){
 const x=side*6.26
 p.box(x,4.45,.14,3.84,2.97,.31,white)
 p.box(x,6.02,.38,3.98,.45,.88,stone)
 p.box(x,3.16,.37,3.84,.43,.62,'#525250',0,-side*.09)
 // Две группы движутся к центру портала. Силуэты собраны из объёмных деталей.
 for(let j=0;j<6;j++){
  const u=x+side*(1.45-j*.58),v=3.4+(j-2.5)*.052
  const f=p.frame(u,v,.39),lean=side*(j%3===0?.18:.05)
  f.part('orb',0,1.75,.07,.33,.39,.31,bronze)
  f.box(lean,1.17,.05,.38,.77,.31,bronze,0,-lean)
  for(const k of [-1,1]){
   f.rod(lean,.83,.02,k*.24,.13,.12,.18,bronze)
   f.box(k*.24,.07,.12,.28,.13,.26,bronze)
   f.rod(lean+k*.16,1.37,.05,k*.28,j===5&&k===-side?2.08:1.08,.18,.14,bronze)
  }
 }
}

function portal(p){
 const f=p.frame(4.45,0,0)
 f.box(0,5.69,-2.11,17.96,13.37,4.22,wall)
 f.box(0,.72,.12,17.97,1.44,.27,stone)
 f.box(0,12.39,.03,18.3,.21,.44,roof)
 for(const side of [-1,1]){
  f.box(side*7.81,6.68,.14,.39,10.45,.4,stone)
  f.box(side*4.05,3.82,.19,.82,7.64,.53,white)
  f.box(side*4.05,1.15,.28,1.02,2.3,.7,stone)
  f.box(side*4.05,7.14,.32,1.06,.36,.85,white)
  relief(f,side)
 }
 // Арка, внутренний откос и красные литеры над входом.
 f.box(0,4.03,.13,7.48,7.15,.26,'#edd395')
 f.part('cyl',0,7.13,.13,7.51,.26,7.51,'#edd395',0,0,0,PI/2)
 for(const [r,c,w] of [[4.26,white,.43],[3.83,stone,.28],[3.17,'#d1b069',.14]]){
  for(let j=0;j<28;j++){
   const a=PI*j/28,b=PI*(j+1)/28
   f.rod(r*cos(a),7.13+r*sin(a),.32,r*cos(b),7.13+r*sin(b),.32,w,c)
  }
 }
 const label='ОКТЯБРЬСКИЕ ВАННЫ'
 for(let i=0;i<label.length;i++){
  const a=(i-8)*.133
  f.sign(3.39*sin(a),7.13+3.39*cos(a),.53,.425,.56,label[i],red,'#edd395',true,-a)
 }
 f.sign(0,11.86,.11,9.1,.81,'ОКТЯБРЬСКИЕ ВАННЫ',red,wall,true)
 f.box(0,3.22,.31,3.41,4.9,.12,iron)
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
  f.box((j-1.5)*.77,2.63+i*.62,.39,.59,.48,.05,glass,0,0,1)
 }
 f.box(0,3.24,.43,.14,4.9,.14,iron)
 for(const x of [-.27,.27])f.box(x,2.9,.57,.069,.54,.09,'#c9b18d')
 f.box(0,.35,1.6,16,.72,3.1,stone)
 for(let i=0;i<5;i++)f.box(0,.31-.07*i,3.3+i*.47,15.5,.64-.14*i,.48,'#c4b8a2')
}

function bay(p,x,z){
 p.box(x,4.8,z,3.76,6.69,.15,iron)
 for(let i=-2;i<=2;i++)p.box(x+i*.72,4.8,z+.1,.62,6.51,.075,glass,0,0,1)
 for(let i=0;i<7;i++)p.box(x,1.91+i*.94,z+.14,3.76,.098,.09,iron)
 p.box(x+2.07,4.66,z+.18,.54,7.48,.37,white)
}

function veranda(art,height){
 const p=art.place(-266.9,height(-267,-149),-149,-PI/2)
 art.level('public',1100)
 art.identify('Веранда · Курортный бульвар')
 p.box(0,1.41,0,37,5.64,9.15,'#d1bb9f')
 p.box(0,4.4,.16,37.75,.4,10.07,'#754935')
 for(let j=-7;j<=7;j++){
  const x=j*2.4
  p.box(x,2.32,4.63,2.29,3.59,.18,'#374948',0,0,1)
  p.box(x+1.17,2.06,4.81,.16,4.38,.33,'#765544')
  p.box(x,2.53,4.79,2.38,.14,.16,'#765544')
  p.box(x,4.27,5.25,2.44,.16,1.87,'#e6d4b3',0,0,0,.19)
 }
 p.sign(0,4.62,5.43,6.6,.77,'ВЕРАНДА',white,'#754935',true)
 for(const x of [-15,-10,-5,5,10,15]){
  const q=p.frame(x,0,6.2)
  q.box(0,.28,0,2.85,.57,.68,'#755b43')
  for(let j=-2;j<=2;j++)q.part('hedge',j*.53,.7,0,.66,.72,.64,'#557037')
 }
 const cafe=art.place(-270,height(-270,-174),-174,-PI/2)
 art.identify('Кафе · Курортный бульвар')
 cafe.box(0,1.7,0,12.4,5.84,17.7,'#e1d7c1')
 cafe.box(0,4.77,0,12.62,.43,18.01,roof)
 for(let j=-2;j<=2;j++){
  cafe.box(j*2.42,2.39,8.93,2.16,3.77,.12,glass,0,0,1)
  cafe.box(j*2.42+1.13,2.29,9.12,.21,4.59,.36,white)
 }
 cafe.box(0,4.1,9.5,12.6,.24,1.94,'#895943')
}

function square(art,height){
 art.identify('Сквер у Октябрьских ванн')
 art.level('land',880)
 for(const [x,z] of [[-311,-99],[-318,-98],[-281,-100],[-276,-98]]){
  const p=art.place(x,height(x,z),z)
  p.cyl(0,.28,0,1.57,.61,'#a99a88')
  p.part('hedge',0,1.1,0,1.62,1.38,1.67,'#466530')
 }
 for(const x of [-311,-282]){
  const p=art.place(x,height(x,-94),-94)
  p.box(0,.47,0,3.16,.14,.61,'#986441')
  for(const s of [-1,1])p.box(s*1.25,.22,0,.14,.45,.52,iron)
  for(let i=0;i<3;i++)p.box(0,.72+i*.16,-.28,3.13,.12,.1,'#a77550')
  p.seat(0,.54,0)
 }
 art.level('trees',1350)
 const fir=art.place(-283,height(-283,-105),-105)
 fir.cyl(0,3.44,0,.69,7,'#634e3e')
 for(let i=0;i<9;i++){
  const r=3.95-.38*i
  fir.part('spire',0,3.55+i*1.48,0,2*r,4.34,2*r,i%2?'#2e5147':'#38594f')
 }
}

export function octBaths(art,height){
 const p=art.place(-297,height(-297,-113),-110)
 art.level('public',3100)
 art.identify('Октябрьские ванны')
 // Разомкнутый внутренний двор по контуру 1586.
 for(const [x,z,w,d] of [[-19,-11,13,42],[18,-23,12,62],[0,-9.5,25,13],[-9,-25,9,17],[1,-48,20,12]]){
  p.box(x,3.35,z,w,12.7,d,wall)
  p.box(x,9.78,z,w+.43,.31,d+.45,roof)
  p.box(x,9.47,z,w+.36,.19,d+.33,white)
 }
 art.level('public',1350)
 for(const x of [-23.4,-19.1,-14.8])bay(p,x,10.06)
 for(const x of [15.2,19.5])bay(p,x,8.06)
 const east=p.frame(24,0,-23,-PI/2)
 for(let j=-6;j<=6;j++)bay(east,j*4.34,.09)
 const west=p.frame(-25.5,0,-11,PI/2)
 for(let j=-4;j<=4;j++)bay(west,j*4.34,.09)
 portal(p)
 clock(p)
 veranda(art,height)
 square(art,height)
 art.identify(null)
}

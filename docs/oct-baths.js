// Курортный бульвар, 8. Главный вход со стороны Пятачка, часы слева от арки.
// Снимки фасада и двух горельефов, ноябрь 2024:
// https://www.windoftravel.ru/inkislovodsk/270-oktyabrskie-vanny-v-kislovodske.html
// Исторический вид с площади: https://russiainphoto.ru/photos/119667/
import {raised} from './raised-letters.js?v=1'
const {sin,cos,PI,sqrt}=Math
const wall='#d8b568',stone='#e6e3da',white='#fbf7ea',roof='#6c7376'
const frame='#5d302b',glass='#77878b',iron='#332d2d',red='#a33024',bronze='#473d36'

function clock(p){
 // White cube with four dials on an ochre base, as in the street photos.
 p.box(0,10.3,-2.8,5.5,5,5.6,wall)
 p.box(0,12.75,-2.8,5.7,.2,5.8,white)
 p.box(0,14.6,-2.8,4.84,3.6,4.84,white)
 p.box(0,16.47,-2.8,5.1,.18,5.1,roof)
 for(let k=0;k<4;k++){
  const a=k*PI/2,f=p.frame(-2.42*sin(a),14.6,-2.8+2.42*cos(a),a)
  f.box(0,0,.03,3.5,3.1,.08,frame)
  f.box(0,0,.09,3.36,2.96,.07,white)
  for(const s of [-1,1])f.box(s*2.08,0,.09,.68,3.6,.26,white)
  // Цифры стоят по квадрату, как на настоящем циферблате.
  for(let i=0;i<12;i++){
   const b=i*PI/6,k=1/Math.max(Math.abs(sin(b)),Math.abs(cos(b)))
   raised(f,String(i||12),1.36*k*sin(b),1.17*k*cos(b)-.19,.16,.38,.075,iron)
  }
  for(let i=0;i<16;i++){
   const b=i*PI/8,c=b+PI/8
   f.rod(.72*cos(b),.72*sin(b),.16,.72*cos(c),.72*sin(c),.16,.045,iron)
  }
  // stationHands распознаёт стрелки по длине и толщине. Начальный угол равен нулю.
  f.rod(0,0,.26,1.38,0,.26,.17,iron)
  f.rod(0,0,.34,1.89,0,.34,.105,iron)
  f.part('cyl',0,0,.38,.21,.12,.21,iron,0,0,0,PI/2)
 }
}

// Domed rotunda of the pump hall rises behind the entrance.
function rotunda(p){
 p.cyl(9.5,10.7,-13,12.6,3.6,wall)
 p.cyl(9.5,12.5,-13,13.1,.28,white)
 p.part('orb',9.5,12.5,-13,12.2,1.7,12.2,'#8d979b')
 for(let i=0;i<12;i++){
  const a=i*PI/6,f=p.frame(9.5-6.25*sin(a),11.2,-13+6.25*cos(a),a)
  f.box(0,0,.05,1.5,1.3,.16,frame)
  f.part('cyl',0,.6,.05,1.5,.16,1.5,frame,0,0,0,PI/2)
  f.box(0,.1,.14,1.2,1.4,.06,glass,0,0,1)
 }
}

function relief(p,side){
 const x=side*6.83
 p.box(x,5.15,.14,2.86,3.1,.2,white)
 p.box(x,6.98,.16,2.95,.62,.26,white)
 p.box(x,3.78,.3,2.7,.36,.42,'#525250',0,-side*.09)
 // Две группы движутся к центру портала. Силуэты собраны из объёмных деталей.
 for(let j=0;j<6;j++){
  const u=x+side*(1.07-j*.43),v=3.98+(j-2.5)*.045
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

// Кольцо из коротких отрезков между двумя радиусами.
function band(f,r0,r1,z,d,color,n=30){
 const step=PI/n,r=(r0+r1)/2,w=2*r1*Math.tan(step/2)+.01
 for(let j=0;j<n;j++){
  const a=(j+.5)*step
  f.part('box',r*cos(a),7.13+r*sin(a),z,w,r1-r0,d,color,0,a-PI/2)
 }
}
function portal(p){
 const f=p.frame(4.45,0,0),light='#e7c779'
 // Задняя часть портала. Глубокая ниша собрана из боковин и перемычки.
 f.box(0,5.69,-2.75,17.96,13.37,2.95,wall)
 for(const s of [-1,1])f.box(s*6.59,5.69,-.66,4.78,13.37,1.32,wall)
 f.box(0,12.66,-.66,8.42,2.5,1.32,wall)
 for(let j=0;j<28;j++){
  const u=(j+.5)*.3-4.2,y=7.13+sqrt(Math.max(0,4.2**2-u*u))
  f.box(u,(y+11.5)/2,-.66,.31,11.5-y,1.32,wall)
 }
 for(const s of [-1,1]){
  f.box(s*7.2,12.45,-2,3.9,.18,4.6,white)
  f.box(s*7.2,12.58,-2,4,.14,4.7,roof)
  // Белый цоколь, тонкие тяги и пояс на высоте архивольта.
  f.box(s*6.62,.72,.1,4.84,1.55,.3,white)
  for(const u of [8.3,5.35,4.45])f.box(s*u,6.95,.05,.13,10.9,.16,white)
  for(const [u,w] of [[8.65,.6],[4.9,.8]])f.box(s*u,10.42,.05,w,.42,.18,white)
  relief(f,s)
  // Ступенчатые белые откосы.
  f.box(s*3.86,3.9,-.42,.74,6.5,.5,white)
  f.box(s*2.95,3.9,-.86,1.14,6.5,.5,white)
  f.box(s*4.12,7.02,-.12,.34,.3,.5,white)
  f.rod(s*8.4,9.6,.1,s*8.1,9.1,1.1,.07,iron)
  f.box(s*8.08,9,1.15,.34,.22,.3,iron)
 }
 band(f,4.05,4.38,0,.3,white)
 band(f,3.42,4.12,-.42,.5,white)
 band(f,2.34,3.5,-.86,.5,white)
 for(let j=0;j<9;j++){
  const a=PI*(j+.5)/9
  f.part('box',3.79*cos(a),7.13+3.79*sin(a),-.15,.68,.3,.05,light,0,a-PI/2)
 }
 raised(f,'КУРОРТНАЯ ПОЛИКЛИНИКА',0,7.13,-.54,.42,.1,red,{arc:{r:2.7,step:.132,from:-1.32}})
 // Афиша на левом пилоне и таблички у входа.
 f.box(-4.9,6.9,.16,.74,4.6,.08,'#7c1f28')
 f.box(-4.9,8.2,.21,.5,.5,.04,'#e9d7ab')
 for(let j=0;j<5;j++)f.box(-4.9,7.3-j*.42,.21,.48,.08,.04,'#e9d7ab')
 for(const s of [-1,1])for(const y of [3.1,4])f.box(s*2.95,y,-.58,.62,.7,.06,'#6e2026')
 // Внутренняя стенка с филёнками и деревянной дверью.
 f.box(0,3.9,-1.18,4.8,6.5,.2,light)
 f.part('cyl',0,7.13,-1.18,4.8,.2,4.8,light,0,0,0,PI/2)
 band(f,1.86,1.96,-1.04,.1,'#c9a54f',20)
 for(const y of [6.55,7.08])f.box(0,y,-1.02,4.5,.1,.14,'#c9a54f')
 f.box(0,3.33,-1.02,3.06,5.3,.14,'#3f2521')
 for(const s of [-1,1]){
  f.box(s*.72,3.3,-.93,1.32,5.1,.08,frame)
  for(let i=0;i<5;i++)for(const u of [.42,1.02])f.box(s*u,2.35+i*.78,-.87,.46,.62,.05,i>3?'#6b4a40':glass,0,0,1)
  f.box(s*.72,1.25,-.87,1,.7,.05,'#4b2a25')
  f.box(s*.2,3,-.82,.06,.6,.09,'#c9b18d')
  f.part('cup',s*3.1,1.3,-.1,.5,.66,.5,white)
  f.part('orb',s*3.1,1.75,-.1,.42,.5,.42,white)
 }
 // Повышенная середина с двумя строками красных букв.
 f.box(0,13.1,-1.4,10.5,1.7,2.84,wall)
 f.box(0,13.95,-1.4,10.7,.16,3,white)
 f.box(0,14.07,-1.4,10.8,.1,3.1,roof)
 raised(f,'ОКТЯБРЬСКИЕ',0,12.98,.14,.76,.19,red,{gap:.26})
 raised(f,'ВАННЫ',0,11.86,.14,.76,.19,red,{gap:.26})
 f.box(0,.3,1.6,16,.62,3.1,stone)
 for(let i=0;i<5;i++)f.box(0,.28-.07*i,3.3+i*.47,15.5,.6-.14*i,.48,'#c4b8a2')
}

function bay(p,x,z){
 p.box(x,.75,z+.04,3.9,1.5,.1,'#d3bd98')
 p.box(x,4.8,z,3.76,6.69,.15,frame)
 for(let i=-2;i<=2;i++)p.box(x+i*.72,4.8,z+.1,.62,6.51,.075,glass,0,0,1)
 for(let i=0;i<7;i++)p.box(x,1.91+i*.94,z+.14,3.76,.098,.09,frame)
 p.box(x+2.07,4.66,z+.18,.54,7.48,.37,white)
}

function veranda(art,height){
 const p=art.place(-266.9,height(-267,-149),-149,-PI/2)
 const tile='#bfa28f',brown='#5b3a2f',dark='#3d2b26'
 art.level('public',1100)
 art.identify('Веранда · Курортный бульвар')
 p.box(0,.02,0,37,1.5,9.1,'#9a6650')
 p.box(0,2.2,-.2,36.6,3.2,8.5,'#4a3a33')
 p.box(0,3.93,.1,38.4,.26,10.9,white)
 p.part('mansard',0,4.62,.1,38.5,1.15,11,tile)
 // Tall windows with a transom between cream posts.
 for(let j=-8;j<=8;j++){
  const x=j*2.15
  if(Math.abs(x-7.5)<2.4)continue
  p.box(x,2.27,4.13,2,2.85,.14,'#586a6c',0,0,2)
  p.box(x,3.05,4.22,2.05,.1,.1,brown)
  p.box(x,2.27,4.22,.08,2.85,.1,brown)
  p.box(x+1.07,2.27,4.24,.16,2.9,.2,brown)
 }
 for(let j=-4;j<=4;j++)for(const d of [-.2,.2]){
  const x=j*4.45+d
  if(Math.abs(x-7.5)<4)continue
  p.box(x,2.15,5.05,.19,3.5,.19,white)
  p.box(x,3.72,5.05,.2,.22,.75,white)
 }
 // Two-tier entrance pavilion with the painted clerestory.
 const q=p.frame(7.5,0,.3)
 q.box(0,3.1,0,10.6,5.6,9.6,brown)
 q.box(0,1.75,4.86,9.7,3.5,.14,dark)
 for(const x of [-3.7,-1.9,1.9,3.7]){
  q.box(x,1.95,4.98,1.6,3,.1,'#586a6c',0,0,2)
  q.box(x,2.8,5.05,1.65,.09,.09,brown)
 }
 for(const x of [-.62,.62]){
  q.box(x,1.6,5,1.14,2.7,.1,'#586a6c',0,0,2)
  q.box(x-.28*Math.sign(x),1.5,5.1,.06,.7,.08,'#d8b877')
 }
 q.box(0,3.7,5.5,12.2,.24,3.2,white)
 q.part('box',0,4.05,5.6,12.2,.14,3.1,tile,0,0,0,.24)
 for(const x of [-5.2,-1.6,1.6,5.2]){
  q.box(x,1.9,6.55,.3,3.5,.3,white)
  q.box(x,.4,6.55,.48,.6,.48,white)
  q.box(x,3.45,6.55,.46,.24,.7,white)
 }
 q.box(0,.1,5.8,11.4,.34,2.2,'#8f6f5c')
 q.box(0,.0,7.1,11.4,.2,.5,'#8f6f5c')
 q.box(0,5.95,0,10.9,.2,9.9,white)
 q.box(0,6.75,0,9.9,1.5,8.9,dark)
 const faces=[[0,4.5,0,9.9],[5,0,-PI/2,8.9],[-5,0,PI/2,8.9],[0,-4.5,PI,9.9]]
 for(const [u,w,a,l] of faces){
  const f=q.frame(u,6.76,w,a),n=Math.round(l/1.45)
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*l/n
   f.box(x,0,.03,1.06,1.16,.1,'#2c6fa6',0,0,2)
   f.box(x,0,.1,.7,.7,.06,'#efbd3a',0,PI/4,2)
   f.box(x,0,.15,.32,.32,.05,i%2?'#c33a2d':'#2f8a63',0,PI/4)
   f.box(x+l/n/2,0,.1,.18,1.5,.24,white)
  }
 }
 q.box(0,7.55,0,13.2,.24,12,white)
 q.part('mansard',0,8.1,0,13.3,.95,12.1,tile)
 q.part('pyr',0,8.95,0,8.6,1.15,7.6,tile)
 q.sign(0,5.05,4.93,6.4,1.05,'Веранда','#ef4a3d',brown,true)
 for(const x of [-14.5,-10,-5.5,-1,14.5]){
  const b=p.frame(x,0,6.4)
  b.box(0,.28,0,2.85,.57,.68,'#8c6a55')
  for(let j=-2;j<=2;j++)b.part('hedge',j*.53,.7,0,.66,.72,.64,j%2?'#c8d3a2':'#557037')
 }
 for(const x of [5.2,9.8]){
  p.part('cup',x,.62,7.6,.8,.9,.8,'#4b4b4d')
  for(let k=0;k<3;k++)p.part('orb',x,1.4+k*.52,7.6,.86-k*.2,.6,.86-k*.2,'#3f6a35')
 }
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
 // Цветники перед ступенями.
 for(const x of [-300,-285]){
  const p=art.place(x,height(x,-101),-101)
  p.box(0,.12,0,5.2,.4,1.7,'#cfc4ae')
  for(let i=0;i<14;i++)p.part('orb',-2.2+.34*i,.42,.4*Math.sin(i*2.3),.55,.45,.55,['#d23f49','#f2c14e','#f4ece0'][i%3])
 }
 art.level('trees',1350)
 const fir=art.place(-283.2,height(-283.2,-97.2),-97.2)
 fir.cyl(0,3.44,0,.69,7,'#634e3e')
 for(let i=0;i<9;i++){
  const r=2.8-.27*i
  fir.part('spire',0,3.55+i*1.48,0,2*r,4.34,2*r,i%2?'#4a6f6e':'#5a807d')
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
 // Простенок между крылом и порталом, внутренняя сторона крыла.
 for(const x of [-10.35,-6.65])bay(p,x,-2.94)
 const inner=p.frame(-12.5,0,3.8,-PI/2)
 for(const u of [-3.6,.7])bay(inner,u,.09)
 raised(west,'ОКТЯБРЬСКИЕ',14.2,8.8,.14,.46,.1,white)
 raised(west,'ВАННЫ',14.2,8.16,.14,.46,.1,white)
 // Аптека на углу левого крыла.
 p.sign(-14.8,8.75,10.35,3.5,.6,'АПТЕКА',white,'#2f8a55',true)
 for(const [w,h] of [[1.1,.34],[.34,1.1]])p.box(-12.2,8.4,10.6,w,h,.16,'#35a566',0,0,1)
 // Stone base course and clipped balls along both wings.
 for(const x of [-23.4,-19.1,-14.8,15.2,19.5]){
  const q=p.frame(x,0,x<0?11.3:9.4)
  q.part('orb',0,.62,0,1.3,1.25,1.3,'#476b38')
 }
 portal(p)
 rotunda(p)
 clock(p.frame(-2.02,0,-.55))
 veranda(art,height)
 square(art,height)
 art.identify(null)
}

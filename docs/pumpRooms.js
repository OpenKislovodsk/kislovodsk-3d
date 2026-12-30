// Нарзанные бюветы. Координаты в метрах, ось Z направлена на юг.
import {terrainSurface} from './clearance.js?v=2125'

const {PI,cos,sin,hypot,max,min}=Math
const stone='#c9b79a',light='#f6efe1',ink='#283331',bronze='#74533c'
const glazing=['#50636a','#42575a','#34494d','#47585e']
const tau=2*PI

// Под фундаментами выравниваем локальную площадку, сохраняя уклон улиц.
export function pumpRoomGrade(x,z,original){
 let target,edge,blend
 if(x> -210&&x< -128&&z> -407&&z< -327){
  target=-63.7
  edge=hypot(x+170,z+367)-17
  blend=20
 }else if(x> -53&&x<3&&z> -751&&z< -699){
  target=-52.6
  edge=hypot(x+25,z+725)-10
  blend=15
 }else if(x>878&&x<962&&z> -168&&z< -105){
  target=-.6
  const u=.966*(x-921)+.26*(z+133),v=.966*(z+133)-.26*(x-921)
  edge=max(Math.abs(u)-18,Math.abs(v)-11)
  blend=16
 }else return original
 const t=min(1,max(0,edge/blend))
 return target+(original-target)*t*t*(3-2*t)
}

function bed(art,height,x,z,a,w,d,colors){
 const base=terrainSurface(height,x,z)
 const p=art.place(x,base,z,a)
 p.box(0,.09,0,w,.23,d,'#6c614d')
 for(const s of [-1,1]){
  p.box(s*w/2,.14,0,.16,.33,d+.2,'#9c9183')
  p.box(0,.14,s*d/2,w,.33,.16,'#9c9183')
 }
 const rows=Math.ceil(d/.42),cols=Math.ceil(w/.43)
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const u=((i+.5)/cols-.5)*w,v=((j+.5)/rows-.5)*d
  p.part('hedge',u,.26,v,.49,.41,.53,'#52723b')
  p.part('cup',u,.51+.03*sin(i+3*j),v,.25,.19,.25,colors[(i+2*j)%colors.length])
 }
}

// Вокзальная, 3. Белый выносной козырёк, витражи, светлые дверные рамы.
// https://pikabu.ru/story/byuvet_5_11417865
// https://yandex.tj/maps/org/byuvet_5/39596847710/
function five(art,height){
 const x=-169,z=-367.5,r=10.12
 const p=art.place(x,terrainSurface(height,x,z),z,.06)
 art.identify('Нарзанный бювет № 5')
 art.level('public',1250)
 p.cyl(0,-.32,0,20.34,1.12,'#a99d87')
 p.cyl(0,.22,0,20.58,.21,'#d5c7b5')
 p.cyl(0,5.42,0,23.98,.36,'#e4e1da')
 p.cyl(0,5.64,0,24.12,.13,light)
 p.cyl(0,5.17,0,20.73,.24,'#b3b6b2')
 const count=28,w=2*r*Math.tan(PI/count)
 for(let j=0;j<count;j++){
  const q=p.frame(0,0,0,tau*j/count).frame(0,0,r)
  const entry=j===1||j===-3+count||j===13
  for(let k=0;k<2;k++){
   const u=(k-.5)*w/2
   q.box(u,1.81,0,w/2-.05,3.04,.1,glazing[(j+k)%4])
   q.box(u,4.16,0,w/2-.05,1.63,.11,glazing[(j+1)%4])
   q.box(u,3.36,.07,w/2+.02,.08,.09,ink)
  }
  q.box(-w/2,2.72,.09,.11,4.88,.14,ink)
  q.box(0,2.72,.09,.088,4.88,.15,ink)
  q.box(0,4.91,.08,w+.03,.09,.12,ink)
  if(entry){
   for(const u of [-.95,0,.95])q.box(u,1.81,.17,.095,3.08,.13,'#d6d9d4')
   for(const y of [.49,1.03,3.31])q.box(0,y,.17,1.94,.12,.14,'#d6d9d4')
   for(const u of [-.16,.16])q.box(u,1.68,.32,.062,.5,.13,light)
   q.box(0,.22,.29,2.02,.19,.64,'#a49f95')
   if(j!==13)q.sign(0,3.78,.19,2.13,.61,'НАРЗАННЫЙ БЮВЕТ № 5',light,'#42302b',true)
  }else{
   q.box(0,.35,.09,w+.03,.15,.13,'#bdb09e')
   q.box(0,3.28,.08,w,.04,.08,'#273637')
  }
 }
 art.identify(null)
 art.level('trees',440)
 for(const [u,v] of [[-175,-354],[-165,-353]])bed(art,height,u,v,.06,5.6,2.2,['#b12d65','#ab397e','#873a72'])
}

// Питьевой бювет Желябовского источника. Передняя арка обращена к
// дороге и лестнице у ул. Кирова. Контур малых крыльев по дому №3.
// https://etoretro.ru/pic96344.htm
// https://etoretro.ru/pic59866.htm
export function paintZhelyabovsky(c){
 c.save()
 c.translate(-25,-725)
 c.rotate(PI/2-.11)
 c.fillStyle='#d9c9ad'
 c.beginPath()
 c.arc(0,0,7.1,0,tau)
 c.fill()
 c.fillRect(-3.2,-11,6.4,27)
 c.fillStyle='#b7a48c'
 for(let i=0;i<20;i++)c.fillRect(-3.2,6+i*.48,6.4,.025)
 c.restore()
}

function zhelyabovsky(art,height){
 const x=-25,z=-725
 const p=art.place(x,terrainSurface(height,x,z),z,-PI/2+.11)
 art.identify('Желябовский источник')
 art.level('public',1350)
 const wall='#d7c399',trim='#f0dcb5',frame='#58382c',rock='#a08c6e'
 p.cyl(0,3.03,0,10.36,6.95,wall)
 p.cyl(0,.32,0,10.68,.71,rock)
 for(const [y,w,h,c] of [[6.46,10.81,.24,trim],[6.76,10.93,.33,stone],[7.01,10.74,.18,trim]]){
  p.cyl(0,y,0,w,h,c)
 }
 p.part('orb',0,7.09,0,10.33,4.39,10.33,'#859599')
 for(let i=0;i<24;i++){
  const q=p.frame(0,0,0,i*tau/24)
  q.box(0,6.44,5.31,.24,.24,.23,stone)
  for(let k=0;k<8;k++){
   const a=k*PI/16,b=(k+1)*PI/16
   q.rod(0,7.09+2.2*sin(a),5.18*cos(a),0,7.09+2.2*sin(b),5.18*cos(b),.048,'#6d7979')
  }
 }
 for(const s of [-1,1]){
  const wing=p.frame(4.84*s,0,-.83)
  wing.box(0,2.41,0,2.45,5.58,5.46,wall)
  wing.box(0,.36,0,2.56,.75,5.52,rock)
  wing.box(0,5.29,0,2.73,.19,5.77,trim)
  wing.box(0,5.48,0,2.84,.18,5.88,'#7e8989')
  for(const e of [-1,1]){
   wing.box(.92*e,2.67,2.77,.48,5.33,.34,'#c4ae89')
   wing.box(.92*e,4.76,2.84,.65,.32,.47,trim)
  }
 }
 const front=p.frame(0,0,4.64)
 front.box(0,2.94,.93,6.37,6.5,2.04,wall)
 front.box(0,3.04,1.98,3.6,5.93,.13,'#b49d7b')
 front.box(0,1.53,2.07,3.2,3.02,.14,frame)
 front.box(0,1.59,2.19,2.97,2.83,.09,'#34434b')
 for(const u of [-1.04,0,1.04])front.box(u,1.58,2.27,.1,2.82,.08,frame)
 for(const h of [.62,1.26,2.46])front.box(0,h,2.29,3,.082,.07,frame)
 for(const s of [-1,1])front.box(s*.13,1.61,2.31,.055,.43,.07,'#c1b491')
 front.box(0,3.31,2.19,4.12,.17,.71,trim)
 front.sign(0,3.56,2.27,1.87,.34,'БЮВЕТ № 23',light,'#713d2c',true)
 const y=4.48,z0=2.24
 front.box(0,4.15,z0,2.72,1.14,.11,'#38494e')
 for(let j=0;j<16;j++){
  const a=j*PI/16,b=(j+1)*PI/16
  const u=cos(a),v=cos(b),h=sin((a+b)/2)
  front.box(1.36*(u+v)/2,y+h*.68,z0,1.36*(u-v)+.01,h*1.36,.11,'#38494e')
  for(const r of [1.38,.76,1.68])front.rod(r*u,y+r*sin(a),z0+.13,r*v,y+r*sin(b),z0+.13,r>1.6?.29:.087,r>1.6?trim:frame)
 }
 for(const u of [-1,-.5,.5,1])front.box(u,4.14,z0+.1,.066,1.03,.07,frame)
 for(let k=0;k<5;k++){
  const a=k*PI/4
  front.rod(.76*cos(a),y+.76*sin(a),z0+.1,1.36*cos(a),y+1.36*sin(a),z0+.1,.075,frame)
 }
 front.box(0,y,z0+.12,2.63,.09,.11,frame)
 for(const s of [-1,1]){
  front.box(s*2.65,3.01,2.22,.77,6.12,.47,stone)
  for(const [h,w,d] of [[.54,.93,.92],[4.65,.99,.86],[5.81,1.09,.95],[6.06,1.16,.91]])front.box(s*2.65,h,2.24,w,.28,d,trim)
  for(let i=0;i<9;i++)front.box(s*2.68,.34+i*.4,2.51,.71,.38,.11,i%2?stone:'#bcab8e')
  for(const [h,d,c] of [[6.18,.31,trim],[6.41,.16,stone]])front.rod(s*3.42,h,2.2,0,h+.85,2.2,d,c)
  for(let j=0;j<9;j++){
   const h=.85*(1-j/9)
   front.box(s*(j+.5)*.36,6.17+h/2,1.04,.39,h+.17,2.11,wall)
  }
 }
 for(let i=0;i<3;i++)front.box(0,.07-i*.11,2.4+i*.35,4.72+i*.32,.39,.42,'#a8997f')
 art.identify(null)
}

// Проспект Ленина. Две ротонды на общем постаменте, центральный
// восьмигранный раздаточный узел и светильники у клумб.
// https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/pitevoi-biuvet-rebrovskii-ul-lenina
function rebrovsky(art,height){
 const x=921,z=-133
 const p=art.place(x,terrainSurface(height,x,z),z,PI/2+.26)
 art.identify('Ребровский бювет')
 art.level('public',1250)
 const dark='#4b4648',plinth='#725e52',cap='#ddd0b6'
 for(const [u,r,n] of [[0,5.25,10],[-7.92,2.64,6]]){
  const q=p.frame(u,0,0)
  const h=u?3.76:4.28
  q.cyl(0,.14,0,r*2+.83,.66,plinth)
  q.cyl(0,.49,0,r*2+.65,.16,cap)
  q.cyl(0,h,0,r*2+.94,.54,cap)
  q.cyl(0,h+.31,0,r*2+.98,.16,light)
  q.part('orb',0,h+.31,0,r*2+1,u?2.52:4.24,r*2+1,dark)
  for(let j=0;j<n;j++){
   const col=q.frame(0,0,0,j*tau/n+.5*tau/n)
   col.cyl(0,(h+.48)/2,r,u?.41:.64,h-.91,stone)
   for(const [y,w,d] of [[.68,.81,.26],[.86,.74,.14],[h-.4,.74,.16],[h-.26,.86,.19]])col.cyl(0,y,r,w*(u?.78:1),d,cap)
   col.box(0,.61,r,.94*(u?.78:1),.21,.95*(u?.78:1),cap)
   col.box(0,h,r+.45,.34,.34,.1,light)
   if(!u&&j!==2&&j!==7)continue
   if(u&&j===0)continue
   const rail=col.frame(0,0,0,PI/n)
   const w=2*r*sin(PI/n)
   rail.box(0,1.4,r*cos(PI/n),w,.12,.19,cap)
   for(let k=0;k<8;k++)rail.cyl(w*(k/8-.44),.97,r*cos(PI/n),.085,.87,cap)
  }
 }
 p.cyl(0,1.94,0,3.68,2.86,'#414145')
 p.cyl(0,3.59,0,3.64,.63,cap)
 for(let j=0;j<8;j++){
  const q=p.frame(0,0,0,j*PI/4)
  q.box(0,1.03,1.73,1.44,1.09,.24,'#36353a')
  q.box(0,1.12,1.86,.91,.36,.11,stone)
  q.box(0,2.43,1.77,1.42,1.81,.23,cap)
  q.box(0,2.28,1.91,.91,1.4,.15,'#272929')
  for(const u of [-.61,.61])q.cyl(u,2.43,1.99,.18,1.81,stone)
  for(let j=0;j<10;j++){
   const a=j*PI/10,b=(j+1)*PI/10
   q.rod(.47*cos(a),2.96+.47*sin(a),2,.47*cos(b),2.96+.47*sin(b),2,.085,stone)
  }
  q.box(0,1.67,2,.93,.14,.33,stone)
  q.cyl(0,1.91,2,.07,.31,bronze)
  q.rod(0,2.06,2,0,2.06,2.24,.068,bronze)
  if(j%2===0)q.sign(0,2.61,2.01,.85,.23,['НАРЗАН','СЛАВЯНОВСКАЯ','ЕССЕНТУКИ-4','НАРЗАН'][j/2],light,'#363432',true)
 }
 for(let i=0;i<3;i++)p.box(0,.34-i*.125,5.43+i*.26,3.35,.49,.3,cap)
 art.identify(null)
 art.level('trees',480)
 for(let i=0;i<2;i++){
  const [u,,v]=p.world(-3,0,10.2+i*5.4)
  bed(art,height,u,v,PI/2+.26,1.79,4.75,['#f3ba22','#663988','#f5d049','#834598'])
 }
}

export function pumpRooms(art,height){
 five(art,height)
 zhelyabovsky(art,height)
 rebrovsky(art,height)
 art.level('land')
}

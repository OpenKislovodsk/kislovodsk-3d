// Берёзовская от Сапёрного до Южного. Обмеры приблизительные, фасады
// привязаны к рёбрам city.b. Панорамы 2025 года использованы для сверки.
const {PI,sin,cos,atan2}=Math
const milk='#f4eada',steel='#383b3c',glass='#506571',sand='#c5a367',rust='#824332'
function windowBay(p,x,y,w,h,c=milk){
 p.box(x,y,.12,w+.2,h+.2,.16,c)
 p.box(x,y,.22,w,h,.065,glass,0,0,1)
 p.box(x,y,.27,.06,h,.06,c)
 p.box(x,y+h*.23,.27,w,.07,.065,c)
 p.box(x,y-h/2-.12,.2,w+.32,.1,.36,c)
}
function mansion(p){
 // Сапёрный, 7. Два выступающих эркера с веерным остеклением.
 p.box(0,4.45,-1.55,20.5,10.6,3.25,sand)
 p.box(0,9.7,-1.45,20.96,.26,3.6,'#b49159')
 for(let i=0;i<9;i++)p.box(0,i*.38,.091,20.5,.028,.03,'#856a48')
 for(const x of [-6,-2,2,6]){
  windowBay(p,x,1.56,1.5,1.95,'#e2cc9b')
  for(let i=0;i<10;i++){
   const t=(i+.5)*PI/10
   p.box(x+1.04*cos(t),2.45+.85*sin(t),.18,.31,.23,.21,'#e4cc99',0,t-PI/2)
  }
  if(Math.abs(x)===2){windowBay(p,x,6,1.3,3.8,sand);continue}
  for(const h of [3.55,9.05,9.29])p.cyl(x,h,-.25,3.73,.21,'#e0c08a')
  p.cyl(x,6.25,-.25,3.45,5.4,sand)
  for(let k=-2;k<=2;k++){
   const q=p.frame(x,0,-.25,k*.53).frame(0,0,1.62)
   windowBay(q,0,6.5,.63,3.88,'#daba80')
  }
 }
}
function cottage(p,w,top,base,extra){
 // Вторые этажи, отсутствующие в 3D-контуре, заглублены за линию крыши.
 p.box(0,1.15,-.41,w,3.98,.9,base)
 p.box(0,4.7,extra?-3.72:-.41,w,3.23,extra?7.54:.92,top)
 p.box(0,6.36,extra?-3.58:-.32,w+.18,.21,extra?7.99:1.34,extra?'#785446':milk)
 if(extra)p.part('mansard',0,6.87,-3.58,w+.17,.93,7.91,'#836057')
 for(const i of [-1,0,1]){
  const x=i*w*.32
  windowBay(p,x,1.56,1.08,1.4)
  windowBay(p,x,4.74,1.23,1.84)
  p.box(x,5.87,.15,1.72,.14,.22,top)
 }
}
export function berezovskaya(art,height,roads){
 const [width,,line]=roads[509]
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 function verge(z,side,d=.65){
  let j=0
  while(j+3<line.length-2&&line[j+3]<z)j+=2
  const b=(line[j+2]-line[j])/(line[j+3]-line[j+1])
  return at(line[j]+(z-line[j+1])*b+side*(width/2+d)*Math.hypot(1,b),z,atan2(1,b))
 }
 art.level('public',650)
 art.identify('Особняк на Сапёрном')
 mansion(at(-520,400,atan2(16,-14)))
 art.identify(null)
 for(const [x,z,w] of [[-544.75,435.5,10.6],[-546.25,447.5,8.8],[-548,467.5,8.9]]){
  const p=at(x,z,PI/2+.075)
  p.box(0,1.44,-.37,w,3.99,.89,'#dedac6')
  for(const i of [-1,1])windowBay(p,i*w*.24,1.69,1.44,1.45)
  p.rod(-w/2,2.88,.38,w/2,2.88,.38,.092,'#cf9a53')
  p.rod(w/2,2.88,.38,w/2,.37,.38,.092,'#cf9a53')
 }
 const red=at(-559,491.5,atan2(-13,2))
 cottage(red,12.5,'#a95c42','#d3ae71',false)
 for(let i=0;i<3;i++){
  red.box(-3.95+i*.97,4.58,.95,.92,2.55,.09,glass)
  red.cyl(-4.42+i*.97,3,.98,.1,6,steel)
 }
 red.box(-3,3.21,.53,3.16,.24,1.15,steel)
 red.box(-3,5.92,.53,3.16,.19,1.15,steel)
 red.cyl(-1.53,3,.98,.1,6,steel)
 const bal=at(-549,493,PI/2)
 cottage(bal,11.8,'#f4e8d0','#eee1c6',true)
 bal.box(3.45,3.03,.76,3.8,.2,1.56,milk)
 for(const y of [3.3,4])bal.box(3.45,y,1.51,3.8,.07,.07,steel)
 for(let i=0;i<=14;i++)bal.cyl(1.59+i*.265,3.59,1.51,.046,.91,steel)
 for(const x of [1.6,5.3])bal.cyl(x,1.45,1.42,.15,3.2,milk)
 const white=at(-549.5,542.5,atan2(11,1))
 cottage(white,10.7,milk,'#ccc1aa',true)
 for(const x of [-5,-1.7,1.7,5]){
  white.box(x,4.66,.18,.23,3,.23,milk)
  white.box(x,6.07,.18,.43,.18,.3,milk)
 }
 const pink=at(-559.24,546,-PI/2)
 cottage(pink,13.25,'#cf9181','#e3d9c8',true)
 art.level('land',440)
 for(const [z,s] of [[534.5,-1],[530,1],[448,-1]]){
  const p=verge(z,s,1.22)
  for(const x of [-2.13,2.13])p.box(x,.96,0,.35,2.5,.42,'#a78f75')
  for(const x of [-1,1])p.box(x,.95,0,1.95,2.06,.13,rust)
  p.box(0,2.19,0,4.8,.11,.84,'#723730')
 }
 for(let i=0;i<10;i++){
  const p=verge(441+i*1.45,-1)
  if(i>=3&&i<=6)continue
  p.box(0,.53,0,1.52,1.72,.34,'#a58b6e')
  p.box(0,1.43,0,1.55,.13,.47,'#cdc2b2')
 }
 let prev
 for(const z of [394,415,424,454,479,513,532,554]){
  const p=verge(z,z<=424?-1:1,1.04)
  p.cyl(0,3.78,0,.23,8.12,'#938c80')
  const next=p.world(0,7.56,0)
  if(prev){
   const run=art.place(...prev)
   for(const d of [-.15,.15])run.rod(d,0,0,next[0]-prev[0]+d,next[1]-prev[1],next[2]-prev[2],.03,steel)
  }
  prev=next
 }
 art.level('trees',650)
 for(const [x,z,h] of [[-531,393,8],[-524,396,10],[-558,445,7],[-564,449,8],[-561,472,9],[-551,551,13],[-566,536,10]]){
  const p=at(x,z)
  p.cyl(0,h*.33,0,.34,h*.72,'#634a35')
  if(z===393){
   for(let i=0;i<5;i++)p.part('spire',0,2.9+i*1.03,0,3.8-i*.52,3.39,3.8-i*.52,'#365c49')
  }else p.part('stone',0,h*.67,0,h>12?3:5,h*.77,h>12?3:5,'#4c712e')
 }
 for(let i=0;i<12;i++)white.part('hedge',i*.64-4.5,.49,1.1,1.1,1.35,.99,i%2?'#607c31':'#41652b')
 for(let i=0;i<15;i++)white.part('hedge',-1.8+.18*sin(i),1+i*.28,.4,.61,.61,.5,'#507235')
 art.level('land')
}

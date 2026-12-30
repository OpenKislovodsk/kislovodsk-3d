import {kurortWest} from './kurortWest.js?v=2125'
// North end of Kurortny Boulevard. Dimensions approximate the street views.
// All facades face local +Z. The rear wings follow the mapped courtyard.
const cream='#eee2cb',trim='#c7b49d',glass='#344757',wood='#53352b',roof='#83594b'
const half=Math.PI/2
function mass(p,width,depth,h,tone,cap=roof){
 p.box(0,h/2-1,-depth/2,width,h+2,depth,tone)
 p.box(0,.12,-depth/2,width+.15,1,depth+.15,'#937865')
 p.box(0,h-.2,-depth/2,width+.35,.38,depth+.35,cream)
 p.box(0,h+.04,-depth/2,width+.56,.16,depth+.56,trim)
 p.part('mansard',0,h+.92,-depth/2,width+.26,1.75,depth+.26,cap)
}
function side(p,count,spacing){
 for(let i=0;i<count;i++)for(const y of [2.2,6.35]){
  const x=(i-(count-1)/2)*spacing
  p.box(x,y,.035,1.65,2.4,.12,cream)
  p.box(x,y,.12,1.37,2.1,.16,'#4b6374',0,0,1)
  p.box(x,y,.21,.075,2.1,.1,cream)
  p.box(x,y+.45,.21,1.37,.075,.1,cream)
  p.box(x,y-1.15,.14,1.8,.19,.3,trim)
 }
}
function arched(p,x,base,r,h){
 const y=base+h
 p.box(x,base+h/2,.08,2*r,h,.15,glass,0,0,1)
 p.part('cyl',x,y,.08,2*r,.15,2*r,glass,0,0,1,half)
 for(const s of [-1,1]){
  p.box(x+s*(r+.095),base+h/2,.14,.19,h,.23,cream)
  p.box(x+s*r*.37,base+h/2,.19,.072,h,.07,cream)
  p.rod(x+s*r*.37,y,.19,x+s*r*.73,y+r*.67,.19,.079,cream)
 }
 for(let i=0;i<12;i++){
  const a=i*Math.PI/12,b=(i+1)*Math.PI/12
  p.rod(x+(r+.07)*Math.cos(a),y+(r+.07)*Math.sin(a),.14,x+(r+.07)*Math.cos(b),y+(r+.07)*Math.sin(b),.14,.19,cream)
 }
 p.box(x,y+r+.1,.21,.32,.34,.23,trim)
 p.rod(x,y,.19,x,y+r,.19,.073,cream)
 for(const f of [0,.35,.7,1])p.box(x,base+h*f,.19,2*r,.083,.09,cream)
 p.box(x,base-.11,.16,2*r+.57,.22,.39,trim)
}
function shops(p,w,count,label){
 const step=w/count
 p.box(0,1.88,.12,w,3.8,.26,wood)
 for(let i=0;i<count;i++){
  const x=(i-(count-1)/2)*step
  p.box(x,1.83,.28,step-.2,3.2,.09,glass,0,0,2)
  p.box(x,2.83,.34,step-.2,.12,.095,wood)
  p.box(x,1.83,.34,.07,3.2,.1,wood)
 }
 p.box(0,3.76,.39,w,.62,.33,wood)
 p.box(0,3.36,.9,w,.16,1.87,'#533e35',0,0,0,.14)
 if(label)p.sign(0,3.77,.568,Math.min(w-.3,5.5),.58,label,cream,wood,true)
 for(const x of [-w/2+.2,w/2-.2]){
  p.cyl(x,1.5,1.64,.13,3.5,cream)
  p.box(x,.15,1.64,.34,.72,.34,wood)
  p.box(x,3.12,1.64,.29,.18,.29,cream)
 }
}
function peak(p,x,y,wall){
 p.box(x,y-.05,.07,2.8,2.8,.48,wall,0,Math.PI/4)
 for(const s of [-1,1]){
  p.rod(x,y+1.93,.35,x+s*2.13,y-.2,.35,.25,trim)
  p.rod(x,y+1.72,.39,x+s*1.91,y-.19,.39,.11,cream)
 }
}
// Гостиница на углу у сквера. В старых данных карты обозначена как «Корона».
// https://sofia-hotel26.ru/ · https://yandex.com/maps/11062/kislovodsk/streetview/?ll=42.716917%2C43.903970&z=18
function sofia(art,height){
 art.identify('Гостиница «София»')
 const p=art.place(-238.5,height(-238,-446),-445.5,half-.05)
 const facade='#e6c391',light='#f9ebd0',slate='#545d60',iron='#332e29'
 mass(p,15.5,21.5,7.72,facade,slate)
 mass(p.frame(-3.7,0,-21.5),8.1,5,7.72,facade,slate)
 p.part('mansard',0,9.14,-10.75,15.8,2.89,21.7,slate)
 p.box(0,7.72,-10.7,16,.27,21.9,light)
 p.box(0,3.94,.1,15.8,.34,.45,light)
 p.box(0,.34,.03,15.6,.75,.22,'#a3917b')
 for(const x of [-7.5,-4.35,4.35,7.5]){
  for(let i=0;i<17;i++)p.box(x,.55+i*.42,.08,.55,.35,.31,i%2?trim:light)
 }
 for(const x of [-6,-2.8,0,2.8,6]){
  for(const y of [2.1,5.8]){
   const h=y<3&&Math.abs(x)<4?3.3:2.61
   const w=Math.abs(x)<4?1.68:1.57
   const q=p.frame(x,y,0)
   q.box(0,0,.11,w+.26,h+.25,.2,light)
   q.box(0,0,.24,w,h,.11,wood)
   q.box(0,0,.3,w-.22,h-.22,.08,glass,0,0,y<3?1:0)
   q.box(0,0,.37,.085,h,.07,wood)
   q.box(0,h*.27,.37,w,.08,.07,wood)
   for(const side of [-1,1])q.box(side*(w/2+.1),h*.4,.25,.16,.45,.23,light)
   q.box(0,h/2+.19,.2,w+.54,.18,.41,light)
   q.box(0,-h/2-.05,.24,w+.53,.15,.46,trim)
  }
 }
 for(const x of [-6,-.88,.88,6]){
  p.box(x,9.19,-.47,2.14,2.92,1.39,facade)
  p.box(x,10.67,-.44,2.25,.17,1.58,light)
  arched(p.frame(x,0,.25),0,8.14,.61,1.68)
  p.box(x,10.91,.18,2.14,.05,.07,iron)
  for(let i=-3;i<=3;i++)p.box(x+i*.31,10.78,.18,.036,.3,.05,iron)
 }
 for(const x of [-6.4,6.4]){
  const side=p.frame(x,0,-10.74,-Math.sign(x)*half)
  for(let j=-2;j<=2;j++)for(let y of [2.12,5.77]){
   side.box(4*j,y,1.4,1.81,2.61,.21,light)
   side.box(4*j,y,1.52,1.57,2.33,.11,glass)
   side.box(4*j,y,1.6,.09,2.35,.09,wood)
  }
 }
 p.box(0,3.89,1.46,8.55,.31,2.94,light)
 for(const x of [-4,4]){
  p.cyl(x,1.99,2.62,.2,3.82,iron)
  p.cyl(x,.4,2.62,.38,.79,iron)
  p.cyl(x,3.62,2.62,.32,.32,iron)
  p.box(x,4.66,1.47,.05,1.15,2.81,iron)
  for(let n=0;n<12;n++)p.box(x,4.68,.25+n*.22,.05,1.17,.05,iron)
 }
 for(let i=0;i<=40;i++)p.box(i*.2-4,4.72,2.73,.045,1.24,.05,iron)
 for(let i=0;i<8;i++){
  const x=i-3.5
  p.rod(x-.48,4.22,2.74,x+.48,5.16,2.74,.042,iron)
  p.rod(x-.48,5.16,2.74,x+.48,4.22,2.74,.042,iron)
 }
 p.box(0,5.31,2.73,8.14,.08,.13,iron)
 for(let i=0;i<3;i++)p.box(0,.43-.16*i,1.38+i*.42,8.55,.23,2.8,trim)
 for(const x of [-3.42,3.42]){
  p.part('cup',x,.89,2.37,.74,.71,.74,iron)
  p.part('hedge',x,1.37,2.37,.98,.71,.98,'#71933b')
 }
 p.sign(0,3.56,2.94,4.21,.56,'СОФИЯ',light,iron,true)
}
export function venice(art,height){
 art.level('public',1250)
 kurortWest(art,height,{mass,side,arched,peak})
 art.identify('Курортный бульвар, 3')
 const east=art.place(-243.5,height(-243,-537),-537,half-.061)
 mass(east,16,16,7.35,'#f2dfc2','#654741')
 side(east.frame(0,0,-16,Math.PI),4,3.7)
 for(const s of [-1,1])side(east.frame(s*8,0,-8,-s*half),4,3.65)
 for(let i=-2;i<=2;i++)arched(east,i*3.04,.94,.91,4.67)
 for(let i=-1;i<=1;i++)east.part('box',i*4,8.61,-1.12,1.82,.08,1.38,'#7891a0',0,0,0,.76)
 // No. 5 already has the catalogue facade. Add the roof name and rail.
 art.identify('Старый дворик')
 const yard=art.place(-243,height(-243,-512),-512,half)
 // Ground-floor shopfronts open straight onto the promenade.
 shops(yard.frame(0,0,.12),14.4,5)
 yard.box(0,7.49,.32,11,.96,.13,wood)
 yard.sign(0,7.5,.39,10.95,.92,'СТАРЫЙ ДВОРИК','#ffdc84',wood,true)
 for(let i=-7;i<=7;i++)yard.box(i,7.15,.25,.063,1.08,.065,wood)
 yard.box(0,7.67,.25,14.12,.07,.07,wood)
 sofia(art,height)
 art.identify('Кофейный дом')
 const cafe=art.place(-240,height(-240,-463),-463,half)
 mass(cafe,8,21,8.92,'#cfb28c','#736455')
 cafe.box(0,6.5,.12,8.1,4.88,.21,glass)
 for(let i=-4;i<=4;i++)cafe.box(i,6.5,.28,.075,4.92,.075,trim)
 for(let i=0;i<=4;i++)cafe.box(0,4.05+1.21*i,.27,8.09,.067,.08,trim)
 for(const side of [-1,1]){
  const q=cafe.frame(side*4,0,-3,-side*half)
  q.box(0,6.5,.1,6,4.88,.21,glass)
  for(let i=-3;i<=3;i++)q.box(i,6.5,.22,.075,4.92,.075,trim)
  for(let i=0;i<=4;i++)q.box(0,4.05+1.21*i,.22,6,.067,.08,trim)
 }
 shops(cafe,7.91,4,'КОФЕЙНЫЙ ДОМ')
 for(const s of [-1,1])side(cafe.frame(s*4,0,-13.5,-s*half),4,3.13)
 art.identify(null)
}

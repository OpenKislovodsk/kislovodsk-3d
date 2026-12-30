// Первомайский проспект, 8а. Вогнутая колоннада и терраса.
// Панорама 2025 года со стороны парковки.
// https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.714711%2C43.902167&panorama%5Bdirection%5D=138%2C6&panorama%5Bfull%5D=true
import {terrainSurface} from './clearance.js?v=2125'
const {PI,sin,cos}=Math
const ivory='#f2f2ea',cream='#d2d8d6',mosaic='#8ba4ad',trim='#606568'
const glass='#293d48',roof='#858b8c',stone='#90847a',gold='#bc9131'
function column(p,h,r){
 p.cyl(0,h/2,0,r,h,ivory)
 for(const [y,d,w] of [[.13,1.4,.26],[.31,1.23,.11],[h-.34,1.14,.1],[h-.18,1.37,.18]])
  p.cyl(0,y,0,r*d,w,cream)
 p.box(0,h-.065,0,r*1.44,.13,r*1.44,ivory)
}
function balcony(p,w){
 p.box(0,.083,0,w,.166,.27,cream)
 p.box(0,.91,0,w,.134,.31,ivory)
 const n=Math.ceil(w/.32)
 for(let k=0;k<n;k++){
  const u=w*((k+.5)/n-.5)
  p.cyl(u,.5,0,.092,.72,ivory)
  p.part('cup',u,.398,0,.171,.39,.171,ivory)
 }
}
function windowBay(p,w,h){
 p.box(0,h*.5,0,w,h,.15,glass,0,0,1)
 const n=Math.max(2,Math.round(w/.89))
 for(let i=0;i<=n;i++)p.box((i/n-.5)*w,h*.5,.1,.064,h,.079,trim)
 for(const y of [0,h*.71,h])p.box(0,y,.12,w+.08,.072,.082,trim)
}
function crown(p){
 // Прямые грани, а не сплошной конус над галереей.
 const sides=12,radius=4.65,span=2*radius*Math.tan(PI/sides)
 for(let i=0;i<sides;i++){
  const q=p.frame(0,0,0,i*PI/6).frame(0,0,radius)
  q.box(0,11.09,-.14,span+.08,3.54,.28,mosaic)
  q.box(0,12.94,-.14,span+.36,.28,.56,ivory)
  q.box(0,15.87,-.13,span+.34,.43,.66,ivory)
  q.box(0,16.13,-.13,span+.32,.1,.68,roof)
  column(q.frame(-span/2,13.05,0),2.64,.4)
  balcony(q.frame(0,13.09,0),span-.1)
  if(i>1&&i<11)windowBay(q.frame(0,10.36,.07),span-.53,1.74)
 }
 p.cyl(0,12.88,0,9.64,.26,ivory)
 p.cyl(0,16,0,9.78,.2,cream)
 p.box(0,11.38,4.87,6.18,2.63,.23,ivory)
 p.sign(0,10.93,5,5.58,1.03,'Чайка',gold,ivory)
 for(const side of [-1,1]){
  p.rod(0,11.72,5.04,side*1.04,12.29,5.04,.17,gold)
  p.rod(side*1.04,12.29,5.04,side*2.26,12.46,5.04,.113,gold)
  p.rod(side*.22,11.72,5.04,side*1.34,12.2,5.04,.09,gold)
 }
 p.part('orb',0,11.72,5.08,.62,.26,.24,gold)
}
function forecourt(art,height){
 art.level('trees',515)
 // Изгородь разделяет парковку и проход к ресторану.
 for(const [x,z,az,n] of [[-413.4,-233,.01,7],[-408.4,-235.6,-1.36,7]]){
  const hedge=art.place(x,height(x,z),z,az)
  for(let i=0;i<n;i++){
   const u=i*.79
   const [px,,pz]=hedge.world(u,0,0)
   const top=terrainSurface(height,px,pz)-height(x,z)
   hedge.part('hedge',u,top+.51,0,1.34,1.26,1.16,'#49643a')
   hedge.part('hedge',u+.21,top+.86,0,.91,.68,.83,'#729054')
  }
 }
}
export function chaika(art,height){
 art.level('public',1200)
 art.identify('chaika')
 const floor=height(-403,-209)+.5
 const p=art.place(-386.5,floor,-206.5,1.84)
 function block(x,z,w,d,h){
  const q=p.frame(x,0,z)
  q.box(0,-2.7,0,w,5.41,d,stone)
  q.box(0,h/2,0,w,h,d,mosaic)
  q.box(0,h,0,w+.47,.35,d+.5,ivory)
  q.part('mansard',0,h+.56,0,w+.34,1.03,d+.35,roof)
  for(const s of [-1,1]){
   const face=q.frame(s*w/2,0,0,-s*PI/2)
   for(let j=-1;j<=1;j++)for(const y of [.95,5.35])
    windowBay(face.frame(j*d*.252,y,0),1.59,2.06)
  }
 }
 block(0,-2.45,33.4,22.3,10.28)
 block(-18.35,1.42,6.7,12.4,8.21)
 block(18.63,2.54,6.74,10.08,8.21)
 block(-.8,-15.73,8.18,6.4,10.76)
 const rear=p.frame(0,0,-13.63,PI)
 for(const s of [-1,1])for(let i=0;i<4;i++)
  for(const y of [1,5.36])windowBay(rear.frame(s*(6+2.72*i),y,0),1.55,2.4)
 const step=.072
 function ray(i,r){
  const a=i*step
  return p.frame(r*sin(a),0,76-r*cos(a),a)
 }
 for(let i=-4;i<=4;i++){
  column(ray(i,60),9,.66)
  const back=ray(i,64.85)
  back.box(0,4.48,0,.48,8.96,.58,ivory)
 }
 for(let i=-3.5;i<4;i++){
  const q=ray(i,64.85)
  q.box(0,2.19,-3.65,4.78,13.88,7.39,mosaic)
  q.box(0,-2.65,2.3,4.82,5.3,6.41,stone)
  q.box(0,.045,2.63,4.82,.135,5.88,cream)
  q.box(0,4.46,2.06,4.72,.28,4.77,ivory)
  q.box(0,9.19,2.52,4.79,.46,7.76,ivory)
  q.box(0,9.52,2.22,4.79,.18,8.5,roof,0,0,0,.085)
  q.box(0,9.01,6.25,4.46,.16,.22,cream)
  q.box(0,9.81,-1.38,4.68,1.53,2.94,ivory)
  q.box(0,10.63,-1.36,4.68,.124,3.13,roof)
  windowBay(q.frame(0,.19,.09),4.12,3.88)
  windowBay(q.frame(0,4.77,.09),4.12,3.88)
  balcony(q.frame(0,4.6,4.21),4.38)
  const [x,,z]=q.world(0,0,5.7)
  const steps=Math.min(15,Math.max(0,Math.ceil((floor-terrainSurface(height,x,z))/.167)))
  for(let j=0;j<steps;j++){
   const top=.05-j*.165
   q.box(0,(top-4.35)/2,5.67+j*.28,4.34,4.35+top,.35,j%2?stone:'#a19382')
  }
  if(Math.abs(i)<1){
   for(const s of [-1,1])q.box(s*.135,1.49,.27,.063,.62,.103,gold)
   q.box(0,3.02,1.07,4.23,.134,2.28,trim)
  }
 }
 crown(p.frame(0,0,10.65))
 for(const s of [-1,1]){
  const q=ray(s*2.56,60.35)
  q.sign(0,10.21,.02,10.13,1.18,s<0?'Ресторан':'Гостиница',trim,ivory)
 }
 forecourt(art,height)
 art.identify(null)
 art.level('land')
}

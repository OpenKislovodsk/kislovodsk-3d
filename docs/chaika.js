// The theatre faces north-west. The back of house and the fly tower follow
// the footprint, while the front gallery is built as twelve radial bays.
const {PI,sin,cos}=Math
const ivory='#f8f1da',cream='#d9cfba',mosaic='#95b6ba',trim='#74453b'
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
function windowBay(p,w,arch){
 const h=arch?2.1:3.32
 if(arch){
  const r=w/2
  p.part('cyl',0,h,0,w,.135,w,glass,0,0,1,PI/2)
  for(let j=0;j<12;j++){
   const a=j*PI/12,b=a+PI/12
   p.rod(r*cos(a),h+r*sin(a),.09,r*cos(b),h+r*sin(b),.09,.098,trim)
   if(j%3===0)p.rod(0,h,.089,r*cos(a),h+r*sin(a),.089,.055,trim)
  }
 }
 p.box(0,h*.5,0,w,h,.141,glass,0,0,1)
 for(let i=-1;i<=1;i++)p.box(i*w/2,h*.5,.103,.092,h,.097,trim)
 for(const y of [0,h*.68,h])p.box(0,y,.1,w+.08,.102,.115,trim)
}
function crown(p){
 // A roof terrace above the foyer, with an open circular belvedere.
 p.cyl(0,11,0,10.1,4,cream)
 p.cyl(0,13,0,10.63,.33,ivory)
 for(let i=0;i<16;i++){
  const q=p.frame(0,0,0,i*PI/8)
  column(q.frame(0,13.1,4.89),2.55,.33)
  balcony(p.frame(0,13.15,0,(i+.5)*PI/8).frame(0,0,4.81),1.95)
  if(i>1&&i<15)q.box(0,11.66,5,1.41,1.81,.14,glass)
 }
 p.cyl(0,15.71,0,10.91,.26,ivory)
 p.part('ringRoof',0,16.16,0,10.9,.72,10.9,roof)
 p.box(0,11.62,4.97,6.27,2.68,.31,ivory)
 p.sign(0,11.1,5.16,5.68,1.16,'Чайка',gold,ivory)
 for(const s of [-1,1]){
  p.rod(0,11.93,5.22,s*1.05,12.55,5.22,.17,gold)
  p.rod(s*1.05,12.55,5.22,s*2.24,12.68,5.22,.118,gold)
  p.rod(s*.3,12,5.22,s*1.47,12.58,5.22,.096,gold)
 }
 p.part('orb',0,11.97,5.24,.65,.24,.25,gold)
}
export function chaika(art,height){
 art.level('public',1200)
 art.identify('chaika')
 const floor=height(-406,-203)+.54
 const p=art.place(-386,floor,-209,2*PI/3)
 function block(x,z,w,d,h){
  const q=p.frame(x,0,z)
  q.box(0,-2.7,0,w,5.41,d,stone)
  q.box(0,h/2,0,w,h,d,mosaic)
  q.box(0,h,0,w+.47,.35,d+.5,ivory)
  q.part('mansard',0,h+.56,0,w+.34,1.03,d+.35,roof)
  for(const s of [-1,1]){
   const face=q.frame(s*w/2,0,0,-s*PI/2)
   for(let j=-1;j<=1;j++)for(const y of [.95,5.35])
    face.box(j*d*.252,y+1,0,1.55,2.1,.185,glass)
  }
 }
 block(0,-2.45,33.4,22.3,10.28)
 block(-21.56,5.32,15.1,7.44,8.21)
 block(21.98,4.16,17.3,7.32,8.21)
 block(-.8,-15.73,8.18,6.4,10.76)
 const rear=p.frame(0,0,-13.63,PI)
 for(const s of [-1,1])for(let i=0;i<4;i++)
  for(const y of [1,5.36])windowBay(rear.frame(s*(6+2.72*i),y,0),1.55,false)
 const step=.108
 function ray(i,r){
  const a=i*step
  return p.frame(r*sin(a),0,r*cos(a)-18.5,-a)
 }
 for(let i=-6;i<=6;i++){
  column(ray(i,37.65),9,.63)
  if(Math.abs(i)<5){
   const inner=ray(i,34.92)
   column(inner,4.48,.48)
   column(inner.frame(0,4.48,0),4.49,.43)
  }
 }
 for(let i=-5.5;i<6;i++){
  const side=Math.abs(i)>4
  const q=ray(i,32.35)
  q.box(0,2.19,-3.77,3.64,13.88,7.6,mosaic)
  q.box(0,-2.65,2.3,4.16,5.3,6.41,stone)
  q.box(0,.045,2.63,4.15,.135,5.88,cream)
  q.box(0,4.46,1.47,3.89,.28,3.47,ivory)
  q.box(0,9.19,2.41,4.27,.46,7.76,ivory)
  q.box(0,9.52,2.16,4.3,.18,8.5,roof,0,0,0,.085)
  q.box(0,9.01,6.25,4.21,.16,.22,cream)
  q.box(0,9.81,-1.38,3.59,1.53,2.94,ivory)
  q.box(0,10.63,-1.36,3.68,.124,3.13,roof)
  for(const y of [.28,4.99])windowBay(q.frame(0,y,.09),side?1.91:3.21,side)
  if(!side)balcony(q.frame(0,4.61,3.13),3.91)
  else for(let row=0;row<15;row++)for(const s of [-1,1]){
   q.box(s*1.32,.35+row*.58,.06,.49,.54,.077,
    ['#91afb3','#abc5bd','#9fbcbc'][(i+.5+row+6)%3])
  }
  // The street falls from the south entrance towards the car park.
  const [x,,z]=q.world(0,0,6)
  const steps=Math.min(15,Math.max(0,Math.ceil((floor-height(x,z))/.167)))
  for(let j=0;j<steps;j++){
   const top=.05-j*.165
   q.box(0,(top-4.35)/2,5.67+j*.28,4.16+j*.031,4.35+top,.35,j%2?stone:'#a19382')
  }
  if(Math.abs(i)<2){
   for(const s of [-1,1])q.box(s*.135,1.49,.27,.063,.62,.103,gold)
   q.box(0,3.02,1.07,3.59,.134,2.28,trim)
  }
 }
 crown(p.frame(0,0,11.16))
 for(const s of [-1,1]){
  const q=ray(s*3,32.8)
  q.box(0,11.05,0,8.8,1.1,.15,cream)
  q.sign(0,11.05,.085,8.76,1.06,s<0?'КИНОКОНЦЕРТНЫЙ':'ЗАЛ',trim,cream)
 }
 const kiosk=art.place(-403,height(-403,-176),-176,PI/2)
 kiosk.box(0,1.05,0,7.4,4.29,4.2,'#e7e4d9')
 kiosk.box(0,3.24,0,7.86,.28,4.65,'#295291')
 kiosk.box(-.72,1.6,2.13,3.61,1.52,.16,glass)
 for(let i=-2;i<=2;i++)kiosk.box(i*.9-.72,1.6,2.25,.086,1.61,.11,ivory)
 kiosk.box(2.21,1.28,2.13,1.13,2.51,.13,trim)
 art.identify(null)
}

// Main guest block, dining pavilion and the stepped western accommodation.
// Their outlines follow city.b 147, 195 and 12664 respectively.
// План территории — https://www.krugozor.su/3d_plan.html
// Клумбы, козырьки и входные площадки — https://www.krugozor.su/gallery.html
// Павильон — https://www.krugozor.su/byvet.html
import {terrainSurface} from './clearance.js?v=2125'
const {PI,sin,cos}=Math
const cream='#f6dfb2',frame='#fffaeb',red='#b4644e',roof='#545a5f',pane='#385364',iron='#434045',gold='#dcb264'
// Террасы между корпусами, без переноса отметок на улицу Клары Цеткин.
export function krugozorGrade(x,z,original){
 if(x<530||x>750||z< -820||z> -680)return original
 const level=(cx,cz,rx,rz,y)=>{
  const d=Math.max(Math.abs(x-cx)-rx,Math.abs(z-cz)-rz)
  const t=Math.min(1,Math.max(0,d/17))
  original+=(y-original)*(1-t*t*(3-2*t))
 }
 level(700,-731,28,21,-3.6)
 level(579,-755,23,19,-7.6)
 level(638,-768,23,19,-5.5)
 level(611,-791,13,20,-6.9)
 level(625,-718,10,16,-6.9)
 return original
}
// Аллеи от двух входов к корпусам, площадкам и питьевому павильону.
const walks=[
 [2.8,596,-699,590,-712,585,-725,581,-737],
 [3,590,-712,609,-706,630,-701,645,-700,665,-701,674,-694,677,-684],
 [2.9,674,-694,687,-700,689,-710,694,-718],
 [2.2,609,-706,613,-697,627,-696,631,-709,635,-731,639,-746],
 [2.4,645,-700,643,-706,639,-721,642,-734,639,-746,640,-758],
 [2.1,639,-746,629,-753,625,-769,618,-778,620,-789],
 [2.2,581,-737,574,-742,556,-740,550,-733,544,-730,540,-738,547,-745,556,-740],
 [2.2,574,-742,585,-731,597,-736,611,-746,619,-751],
 [2.2,574,-742,553,-751,543,-767,548,-782,557,-790,570,-791],
 [2.4,557,-790,579,-797,599,-789,601,-781,618,-778],
 [2.3,687,-700,698,-696,704,-692],
 [1.9,635,-731,645,-728,650,-730],
 [2.1,665,-701,665,-705],
 [2.1,650,-700,647,-705]
]
export function paintKrugozor(c){
 c.save()
 c.lineCap=c.lineJoin='round'
 for(const [width,...a] of walks){
  c.beginPath()
  c.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle='#a88d75';c.lineWidth=width+.27;c.stroke()
  c.strokeStyle='#dfc4a8';c.lineWidth=width;c.stroke()
 }
 c.restore()
}
export function krugozorClear(x,z){
 if(x<530||x>755||z< -815||z> -672)return false
 if(Math.abs(x-640)<20&&Math.abs(z+767)<15||Math.abs(x-612)<12&&Math.abs(z+791)<17)return true
 if(Math.abs(x-625)<9&&Math.abs(z+718)<12||Math.hypot(x-621,z+755)<6.4)return true
 if(Math.abs(x-645)<11&&Math.abs(z+710)<10||Math.abs(x-664)<9&&Math.abs(z+710)<9)return true
 for(const [w,...a] of walks)for(let i=2;i<a.length;i+=2){
  const u=a[i]-a[i-2],v=a[i+1]-a[i-1],dx=x-a[i-2],dz=z-a[i-1]
  const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(u*u+v*v)))
  if(Math.hypot(dx-u*t,dz-v*t)<w*.5+1.4)return true
 }
 return false
}
export function krugozor(s,height){
 s.level('spa',2200)
 const base=height(702,-730),p=s.place(702.5,base,-730,.593)
 function window(q,w,h,lit){
  q.box(0,0,.034,w,h,.15,frame)
  q.box(0,0,.117,w-.14,h-.14,.042,pane,0,0,lit?1:0)
  for(const k of [-1,1])q.box(k*w*.167,0,.156,.058,h,.05,frame)
  q.box(0,h*.27,.152,w,.056,.05,frame)
  q.box(0,-h/2,.12,w+.22,.11,.34,cream)
 }
 function body(o,w,d,h,c){
  o.box(0,h*.5-2.6,0,w,h+5.2,d,c)
  o.box(0,.52,0,w+.15,1.33,d+.15,'#948577')
  o.box(0,h,0,w+.54,.49,d+.54,cream)
  o.box(0,h+.21,0,w+1.23,.23,d+1.18,'#414345')
  o.box(0,h+.4,0,w+.94,.15,d+.86,roof)
  for(const side of [-1,1]){
   o.box(side*w/2,h+.47,0,.17,.29,d+.88,'#797c7d')
   o.box(0,h+.47,side*d/2,w+.8,.29,.17,'#757d82')
  }
 }
 body(p,51.9,18,21.9,'#d7a078')
 for(const k of [-1,1]){
  const f=p.frame(0,0,9*k,k===1?0:PI)
  for(let j=-7;j<=7;j++){
   const x=j*3.42
   for(let i=0;i<6;i++){
    const y=1.05+i*3.32
    if(!i&&Math.abs(j)<2&&k===1)continue
    const b=f.frame(x,y,0)
    window(b.frame(0,1.41,0),2.21,1.96,(j+2*i)%3!==0)
    if(i){
     b.box(0,0,.61,3.45,.19,1.66,cream)
     b.box(0,.55,1.34,3.4,.98,.12,'#6d3b40')
     b.box(0,1.14,1.38,3.45,.07,.16,frame)
     for(const dx of [-1.68,0,1.68])b.box(dx,.6,1.44,.07,1.08,.07,'#8f8a86')
     // Faceted pyramids of cast panels: each face catches the light apart.
     for(let t=0;t<3;t++){
      const dx=(t-1)*1.13
      b.part('pyr',dx,.36,1.58,1.09,.36,.72,t%2?'#e9d6a4':'#dcc590',0,0,0,PI/2)
      b.box(dx-.565,.36,1.42,.05,.72,.05,'#5d4a3c')
     }
     b.box(0,.86,1.42,3.4,.22,.08,'#7d434a')
     b.box(0,-.02,1.42,3.46,.1,.19,'#e8cfa0')
     if(k===1){
      b.box(0,1.54,.94,.047,1.09,.047,iron)
      b.rod(0,1.56,.94,0,1.1,1.42,.048,iron)
     }
     if((i*11+j*3)%7===0){
      b.box(1.34,2.36,.23,.79,.51,.39,'#e6e0d5')
      b.part('cyl',1.46,2.36,.44,.36,.04,.36,'#858781',0,0,0,PI/2)
     }
    }
   }
   f.box(x,20.96,.24,3.36,1.29,.16,pane)
   for(let d=-1;d<=1;d++)f.box(x+d*.83,20.96,.35,.063,1.3,.14,frame)
   f.box(x,20.82,.38,3.35,.04,.071,frame)
   f.box(x+1.61,20.96,.37,.1,1.49,.18,frame)
  }
  const end=p.frame(k*25.96,0,0,-k*PI/2)
  for(let j=-2;j<=2;j++)for(let i=0;i<6;i++)window(end.frame(j*3.3,2.51+i*3.32,0),1.69,1.83,i%2)
  for(let j=0;j<5;j++)end.box(0,4.37+j*3.32,.14,18.24,.18,.56,cream)
  for(let j=-2;j<=2;j++)window(end.frame(j*3.3,20.96,0),2.73,1.31,j%2)
  for(let j=-3;j<=3;j++)end.box(2.48*j,10.86,.076,.11,21.73,.21,'#c49474')
 }
 const entry=p.frame(0,0,9.06)
 entry.box(0,12.8,-.24,13.45,.41,.6,'#d7a27d')
 entry.box(0,22.67,.22,14.8,2.31,.77,'#674639')
 entry.box(0,23.92,.2,15.43,.36,1.25,'#3f4144')
 entry.box(0,23.22,.64,14.77,.07,.17,'#ad7a5a')
 entry.sign(1.02,22.66,.66,10.85,1.82,'Санаторий КРУГОЗОР','#efb284','#684233')
 for(const [y,c] of [[22.52,'#4d8bb8'],[22.8,'#ad5655']])entry.box(-5.64,y,.71,1.46,.29,.16,c,0,-.32)
 entry.part('orb',-5.72,22.41,.69,1.54,.63,.16,'#365978')
 entry.box(0,2.05,.4,9.8,3.6,1.05,'#663f34')
 for(let i=-3;i<=3;i++)window(entry.frame(i*1.21,2.1,.95),1.19,3.18,true)
 entry.box(0,4.21,2.53,12.8,.63,5.72,'#55362d')
 for(let i=0;i<15;i++){
  const a=(i+.5)*PI/15-PI/2
  const r=6.18
  const q=entry.frame(sin(a)*r,4.42,cos(a)*1.13+4.61,-a*.19)
  q.box(0,0,0,1.31,.41,.31,'#4e3026')
  q.box(0,.26,0,1.31,.086,.44,'#9e7552')
 }
 // Dark red barrel canopy on lattice trusses.
 for(let i=0;i<14;i++){
  const a=(i+.5)/14*2-1,y=4.62+1.15*(1-a*a)
  entry.box(a*6.5,y,2.7,.96,.12,6.3,'#6b2f2c',0,-Math.atan(2.3*a/6.5))
  for(const z of [-.2,5.75])entry.rod(a*6.5,4.45,z,(i%2?a+.07:a-.07)*6.5,y,z,.07,'#7a3a34')
 }
 for(const x of [-5.9,-3.9,-1.9,1.9,3.9,5.9]){
  entry.box(x,3.94,5.06,.17,.09,.23,'#f6edb4',0,0,1)
  entry.rod(x,4.2,5.33,x,3.62,5.33,.028,iron)
  entry.part('cup',x,3.52,5.33,.56,.33,.56,'#6c4f42')
  entry.part('hedge',x,3.71,5.33,.68,.34,.69,'#4a6b38')
  for(let j=0;j<7;j++)entry.part('orb',x+.27*cos(j),3.63+.09*sin(j),5.33+.27*sin(j),.19,.21,.22,'#c33f49')
 }
 for(let k of [-1,1])for(let x of [4.86,5.51])entry.cyl(k*x,2.08,4.87,.19,4.08,iron)
 entry.sign(0,4.21,5.42,6.44,.62,'КРУГОЗОР',cream,roof)

 for(let i=0;i<7;i++)entry.box(0,.91-i*.146,1.61+i*.5,9.93,1.22,.53,'#c7af98')

 const hall=s.place(715.5,height(715,-682),-682,.574)
 body(hall,29.7,29.3,11.61,'#edd3ad')
 hall.part('pyr',0,13.86,0,30.9,4.38,30.7,'#81898a')
 // Covered walkway to the dining room on the lower side of the court.
 const link=s.place(710,height(710,-705),-705,-.35)
 link.box(0,.08,0,5.32,.49,21.3,'#d3bd9a')
 link.box(0,3.88,0,5.73,.37,21.55,roof)
 for(const k of [-1,1]){
  const q=link.frame(k*2.66,0,0,-k*PI/2)
  for(let i=0;i<8;i++){
   const x=(i-3.5)*2.62
   q.box(x,2,0,2.6,3.52,.13,'#52747d')
   q.box(x-1.28,2.11,.11,.13,3.63,.19,frame)
   q.box(x,2.49,.12,2.62,.1,.21,frame)
  }
 }
 for(let i=0;i<4;i++){
  const q=hall.frame(0,0,0,i*PI/2)
  for(let j=-4;j<=4;j++)for(let a=0;a<3;a++)
   window(q.frame(j*3.14,2.22+3.69*a,14.9),2.47,2.3,i%2)
  // Bronze lattice bands run between the ribbons of the dining pavilion.
  for(const y of [3.98,7.68,11.2]){
   q.box(0,y,14.95,29.6,.98,.5,'#4c3529')
   for(let j=-9;j<9;j++)for(const t of [-1,1])q.rod((j+.5)*1.62-t*.7,y-.42,15.25,(j+.5)*1.62+t*.7,y+.42,15.25,.1,'#c9a877')
  }
 }
 // Western block on the hillside, with a glazed loggia and round stair windows.
 const w=s.place(584,height(584,-759),-759,-.64)
 for(const [x,z,W,D,h] of [[-15,-5.6,24.5,29.3,17.61],[-1,-4,11.5,16,16.8],[13,9,18.5,28,17.61]]){
  const b=w.frame(x,0,z)
  body(b,W,D,h,'#f4ead6')
  for(let i=0;i<4;i++){
   if(i===1&&x<0)continue
   const length=i%2?D:W,depth=i%2?W:D,n=Math.floor(length/3.4)
   const side=b.frame(0,0,0,-i*PI/2).frame(0,0,depth/2)
   for(let j=0;j<n;j++)for(let a=0;a<5;a++){
    const bay=side.frame(((j+.5)/n-.5)*length,2.36+3.21*a,0)
    if(j===0&&!i&&x<0&&a<4){
     bay.part('cyl',0,0,.06,1.33,.19,1.33,frame,0,0,0,PI/2)
     bay.part('cyl',0,0,.18,1.12,.13,1.12,pane,0,0,0,PI/2)
     for(let k=0;k<2;k++)bay.box(0,0,.26,1.11,.07,.06,frame,0,k*PI/2)
    }else window(bay,1.89,1.73,j%2)
    if(i===0&&j>=n-2){
     bay.box(0,-1.17,.74,length/n,.18,1.58,frame)
     bay.box(0,-.66,1.49,length/n,.92,.15,cream)
     if(a===4)window(bay.frame(0,.69,1.49),length/n-.06,1.87,true)
    }
   }
  }
 }
 const wing=w.frame(-15,0,9.29)
 wing.box(0,15.47,1.56,14.1,3.63,3.16,cream)
 for(let i=-4;i<=4;i++){
  window(wing.frame(i*1.51,15.49,3.19),1.49,3.31,true)
  wing.box(i*1.53,13.69,1.56,.15,.32,3.27,frame)
 }
 wing.box(0,17.56,1.77,15.23,.42,3.85,roof)
 wing.box(0,13.38,1.76,14.34,.42,3.32,cream)
 for(const k of [-1,1])wing.box(5.23*k,7.1,.59,.56,12.25,.91,cream)
 const porch=wing.frame(0,-.37,1.46)
 porch.box(0,3.28,3.33,7.53,.28,6.84,'#7b4033')
 for(let j=0;j<14;j++){
  const a=(j+.5)*PI/14
  porch.box(3.74*cos(a),3.36+1.02*sin(a),3.33,.86,.15,6.9,'#925243',0,-.28*cos(a))
 }
 for(const k of [-1,1])for(const z of [.44,5.79])porch.cyl(k*3.48,1.63,z,.22,3.31,iron)
 porch.sign(0,3.79,6.8,5.35,1.07,'КРУГОЗОР','#f5dc96','#5f433b')
 const tower=w.frame(19.9,0,10.7)
 tower.cyl(0,9.07,0,5.51,18.7,'#e0c499')
 tower.cyl(0,18.98,0,4.47,2.49,roof)
 tower.part('cup',0,20.06,0,4.61,.64,4.61,'#806550')
 for(let i=0;i<5;i++){
  const q=tower.frame(0,2.12+i*3.22,0)
  for(let j=-3;j<=3;j++){
   const f=q.frame(0,0,0,j*PI/9)
   window(f.frame(0,0,2.77),.96,2.04,i%2)
   f.box(0,-1.1,3.41,1.44,.23,1.36,frame)
   f.box(0,-.55,4.03,1.46,.91,.17,cream)
  }
 }
 const garden=s.place(661,height(661,-744),-744,.29)
 for(const k of [-1,1]){
  const b=garden.frame(k*3,0,0)
  b.box(0,.31,0,6.21,.67,4.65,'#9b7456')
  b.part('pyr',0,3.64,0,6.89,1.94,5.37,roof)
  for(let j=-1;j<=1;j++)for(let side of [-1,1])b.box(2.89*j,1.71,2.03*side,.18,2.85,.18,cream)
  for(let j=0;j<13;j++)for(let side of [-1,1])b.rod(j*.41-2.9,.63,-2.11,j*.41-2.9+side*.63,1.42,-2.11,.052,cream)
 }
 // A paved court, yellow benches, globe lamps and the clipped beds
 // visible in the entrance photographs. Keep their bases on the terrain.
 const ground=(x,z)=>terrainSurface(height,x,z)+.07
 const point=(q,u,v,a=0)=>{
  const [x,,z]=q.world(u,0,v)
  return s.place(x,ground(x,z),z,a)
 }
 const apron=entry.frame(0,0,6)
 s.level('land',750)
 for(let j=0;j<20;j++){
  const f=point(apron,0,j*.86,.593)
  f.box(0,-.02,0,10.4,.16,.93,j%2?'#d3b59a':'#e3c5a5')
  for(let k=-4;k<=4;k++){
   f.box(k*1.15,.075,0,.12,.018,.91,j%2?'#d7bea3':'#c4937c')
   if(j%4===1)f.box(k*1.15+.57,.076,0,.52,.018,.52,'#b58774')
  }
 }
 for(const k of [-1,1]){
  for(const j of [3,12]){
   const f=point(apron,k*4.96,j,.593-k*PI/2)
   for(const x of [-1,.95])f.box(x,.2,0,.12,.49,.49,iron)
   for(let i=0;i<4;i++)f.box(0,.46,i*.14-.26,2.41,.088,.11,'#d9aa4b')
   for(let i=0;i<4;i++)f.box(0,.67+i*.128,-.31,2.41,.087,.1,'#dba941')
  }
  for(const z of [1.6,10,18]){
   const f=point(apron,k*6,z,.593)
   f.cyl(0,1.55,0,.12,3.22,iron)
   f.rod(0,2.49,0,k*.52,2.49,0,.055,iron)
   f.rod(k*.52,2.49,0,k*.52,2.12,0,.029,iron)
   f.part('cup',k*.52,2,0,.5,.31,.49,'#6c4b38')
   f.part('hedge',k*.52,2.12,0,.63,.34,.62,'#516d3b')
   for(let j=0;j<6;j++)f.part('orb',k*.52+.24*cos(j),2.06+.13*sin(j),.24*sin(j),.2,.19,.19,'#d03644')
   for(const x of [-.36,.36]){
    f.rod(0,2.89,0,x,3.17,0,.073,iron)
    f.part('orb',x,3.4,0,.56,.59,.56,'#fff9e3',0,0,1)
   }
  }
 }
 s.level('trees',850)
 for(let j=0;j<7;j++)for(const k of [-1,1]){
  const b=point(entry,k*8.6,6.8+2.19*j)
  b.cyl(0,.76,0,.14,1.66,'#635142')
  b.part('hedge',0,1.64,0,1.69,1.56,1.77,j%2?'#587744':'#486739')
  b.part('hedge',0,.37,0,1.6,.61,1.63,j%2?'#c57471':'#fbdf77')
 }
 for(const [x,z,h] of [[673,-706,11],[723,-701,10.3],[588,-722,10.1],[608,-727,9.5]]){
  const b=s.place(x,ground(x,z),z)
  b.cyl(0,h*.32,0,.27,h*.72,'#605138')
  for(let j=0;j<6;j++)b.part('spire',0,h*(.36+j*.11),0,(.47-j*.06)*h,.41*h,(.47-j*.06)*h,j%2?'#30523f':'#456448')
 }
 for(let j=0;j<13;j++){
  const f=s.place(569+j*1.92,ground(569+j*1.92,-723+j*.51),-723+j*.51,.26)
  f.part('hedge',0,.87,0,2.5,1.86,1.83,j%2?'#5a7938':'#698842')
 }
 // Small stone-lined pool and arched garden bridge from the west terrace.
 s.level('land',420)
 const pond=s.place(621,ground(621,-755),-755,.63)
 pond.cyl(0,.12,0,9.14,.36,'#8e8878')
 pond.cyl(0,.32,0,8.66,.065,'#638d86')
 for(let i=0;i<30;i++){
  const a=i*PI/15
  pond.part('stone',4.45*cos(a),.36,4.45*sin(a),1.19,.83,1.13,i%2?'#ab9880':'#908379',a)
 }
 for(let j=0;j<21;j++){
  const x=(j-10)*.44,y=1.32-.032*x*x
  pond.box(x,y,0,.46,.15,1.46,'#7e5e46')
  for(const side of [-1,1]){
   const z=side*.68
   pond.box(x,y+.59,z,.044,1.13,.044,iron)
   if(j)pond.rod(x-.44,1.32-.032*(x-.44)**2+1.21,z,x,y+1.21,z,.076,iron)
  }
 }
 grounds(s,height,point,entry,w)
}

// Треугольный цветник главного корпуса и круглая клумба у корпуса «Люкс».
function grounds(s,height,point,entry,w){
 const place=(x,z,a=0)=>s.place(x,terrainSurface(height,x,z)+.08,z,a)
 const red='#be4743',flower=['#e5b936','#a04162','#dc5b47','#f3dc53','#8b5790']
 s.level('trees',540)
 function flowers(f,x,z,i){
  f.part('hedge',x,.18,z,.52,.31,.46,'#54763c')
  f.part('orb',x,.33,z,.32,.12,.32,flower[i%5])
 }
 const bed=point(entry,-11.3,11,.593)
 for(let row=0;row<10;row++){
  const width=10-row
  for(let j=0;j<width;j++)flowers(bed,(j-width/2)*.46,(row-5)*.47,row<2?0:row<4?4:row<7?2:3)
 }
 const round=point(w,-13,24,-.64)
 round.cyl(0,.1,0,6.24,.23,'#54462d')
 for(let row=1;row<=5;row++){
  const r=.55*row
  for(let j=0;j<row*8;j++)flowers(round,r*cos(j*PI/(4*row)),r*sin(j*PI/(4*row)),[0,4,1,2,3][row-1])
 }
 round.part('orb',0,.46,0,1.1,.78,1.1,'#527836')
 for(const [x,z,r] of [[574,-721,1],[577,-719,1.25],[590,-717,.9],[595,-721,1.16],[587,-731,.93],[580,-734,.85]]){
  const f=place(x,z)
  f.cyl(0,.4,0,.14,.93,iron)
  f.part('orb',0,1,0,r,r,r,'#516e35')
 }
 s.level('spa',1200)
 // К2, К6, К3 и К4. Ось кровли параллельна длинной стене.
 for(const [x,z,a,width,depth] of [[664,-710.5,.38,10.7,9.8],[645,-711,.27,11.3,11.5],
    [649,-738,.22,9.2,14.3],[565,-797,.1,18.5,9.8]]){
  const f=place(x,z,a)
  f.box(0,2.8,0,width,9.2,depth,'#e9d2a8')
  f.box(0,7.55,0,width+.46,.28,depth+.51,frame)
  f.part('mansard',0,8.65,0,width+.87,2.25,depth+.87,red)
  for(let k=0;k<4;k++){
   const span=k%2?depth:width,b=k%2?width:depth
   const side=f.frame(0,0,0,k*PI/2).frame(0,0,b/2)
   const columns=Math.round(span/3.1)
   side.box(0,3.75,.09,span,.19,.23,cream)
   for(let j=0;j<columns;j++){
    const u=(j+.5-columns*.5)*span/columns
    for(let i=0;i<2;i++){
     if(k===0&&i===0&&j===1)continue
     side.box(u,2+i*3.52,.03,1.92,2.06,.19,frame)
     side.box(u,2+i*3.52,.141,1.69,1.82,.07,pane)
     side.box(u,2+i*3.52,.19,.048,1.9,.06,frame)
    }
   }
   if(!k){
    const u=(1.5-columns*.5)*span/columns
    side.box(u,1.4,.13,1.62,2.69,.21,iron)
    side.box(u,3.02,.64,2.37,.19,1.58,red)
    side.box(u,.17,.72,2.5,.37,1.55,'#917d69')
   }
  }
 }
 // Д1. Спортивный зал с высокими окнами и торцевым входом.
 const gym=place(612,-719,.29)
 gym.box(0,2.35,0,7.25,8.94,22.7,'#ecd2a8')
 gym.box(0,6.88,0,7.72,.34,23.11,cream)
 gym.part('mansard',0,7.77,0,8.15,1.72,23.44,'#884c42')
 for(const k of [-1,1]){
  const side=gym.frame(k*3.62,0,0,-k*PI/2)
  for(let j=-3;j<=3;j++){
   const x=j*2.98
   side.box(x,3.67,.03,2.4,3.57,.16,frame)
   side.box(x,3.67,.13,2.23,3.41,.07,pane)
   for(let i=-1;i<=1;i++)side.box(x,3.67+i*1.16,.18,2.23,.05,.049,frame)
   side.box(x,3.67,.19,.056,3.51,.073,frame)
  }
 }
 gym.box(0,1.62,11.42,2.46,3.24,.31,'#835448')
 gym.box(0,3.44,12.18,3.82,.16,1.64,cream)
 // Д2. Небольшой павильон с красной кровлей напротив К1.
 const pavilion=place(675,-690,.23)
 pavilion.box(0,1.21,0,7.6,4.97,5.2,'#f1e2bf')
 pavilion.box(0,3.69,0,8.27,.23,5.81,cream)
 pavilion.part('pyr',0,4.68,0,8.64,1.94,6.12,red)
 for(let k=0;k<4;k++){
  const f=pavilion.frame(0,0,0,k*PI/2).frame(0,0,k%2?3.8:2.6)
  const n=k%2?2:3
  for(let j=0;j<n;j++){
   const u=(j-(n-1)*.5)*2.19
   f.box(u,1.78,.05,1.96,2.49,.16,frame)
   f.box(u,1.78,.16,1.81,2.35,.08,pane)
   f.box(u,2.4,.21,1.84,.097,.061,frame)
   f.box(u,1.78,.21,.076,2.35,.061,frame)
  }
 }
 const front=pavilion.frame(0,0,-2.6,PI)
 front.box(0,1.5,.24,1.78,2.94,.17,'#3d5258')
 front.box(0,1.48,.36,.08,2.94,.05,frame)
 front.box(0,3.12,.81,3.15,.14,1.62,cream)
 front.sign(0,3.37,.32,3.59,.41,'БЮВЕТ','#603b2c','#edddbf',true)
 front.box(0,.1,.94,3.04,.26,1.77,'#ac9982')
 for(const side of [-1,1])front.cyl(side*1.35,1.51,1.46,.13,3.11,iron)
 s.level('land',700)
 // Солнечная терраса с двумя отдельными бассейнами за корпусом К3.
 const terrace=place(640,-767,.19)
 terrace.box(0,-.63,0,30,1.37,17.6,'#d7bca0')
 for(const [x,width,depth] of [[-5.65,15.5,9.7],[8.65,6.32,5.85]]){
  const f=terrace.frame(x,0,0)
  f.box(0,.14,0,width+.8,.28,depth+.8,frame)
  f.box(0,.285,0,width,.036,depth,'#59aec4')
  for(const k of [-1,1]){
   f.box(0,.31,k*depth/2,width+.27,.14,.28,'#82a3ac')
   f.box(k*width/2,.31,0,.28,.14,depth+.27,'#82a3ac')
   f.rod(k*.32,.18,depth/2-.4,k*.32,1.09,depth/2,.056,iron)
   f.rod(k*.32,1.09,depth/2,k*.32,.33,depth/2+.33,.056,iron)
  }
 }
 for(let j=-4;j<=4;j++){
  const f=terrace.frame(j*2.93,0,-6.89)
  f.box(0,.48,0,.78,.085,1.83,frame)
  f.box(0,.7,-.74,.77,.1,.67,frame,0,0,0,.78)
  for(const k of [-1,1])f.box(0,.27,k*.65,.62,.43,.08,'#936f58')
 }
 for(const [x,z,width,length] of [[625,-718,10,17],[611,-791,16,28]]){
  const f=place(x,z,.21)
  f.box(0,-.46,0,width,1.15,length,'#6a8f62')
  for(const k of [-1,1]){
   f.box(0,.129,k*(length/2-1),width-1.4,.022,.09,frame)
   f.box(k*(width/2-.7),.129,0,.09,.024,length-2,frame)
   f.box(0,.129,k*length*.22,width-1.4,.021,.09,frame)
   f.cyl(k*(width/2-.51),.68,0,.11,1.26,iron)
  }
  f.box(0,.12,0,.09,.026,length*.44,frame)
  f.box(0,.76,0,width-1.03,.91,.076,'#385947')
  f.box(0,1.21,0,width-1.06,.09,.1,frame)
 }
 // Беседка в нижнем парке, у дорожки вдоль западного ограждения.
 const gazebo=place(550,-733)
 gazebo.cyl(0,-.58,0,6.8,1.68,'#d9c6ad')
 gazebo.part('spire',0,3.48,0,7.15,2.05,'#a74d37')
 for(let i=0;i<8;i++){
  const f=gazebo.frame(0,0,0,i*PI/4)
  f.cyl(0,1.43,2.95,.23,2.85,frame)
  if(i!==1)f.box(1.04,.89,2.51,2.2,.21,.24,'#926343',-.39)
 }
 s.level('land')
}

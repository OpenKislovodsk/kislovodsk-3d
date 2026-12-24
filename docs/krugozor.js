// Main guest block, dining pavilion and the stepped western accommodation.
// Their outlines follow city.b 147, 195 and 12664 respectively.
const {PI,sin,cos}=Math
const cream='#f6dfb2',frame='#fffaeb',red='#b4644e',roof='#545a5f',pane='#385364',iron='#434045',gold='#dcb264'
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
 body(p,51.9,18,21.9,'#c67e64')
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
     b.box(0,.55,1.34,3.36,.83,.12,'#957970')
     b.box(0,1.04,1.35,3.45,.089,.19,frame)
     for(const dx of [-1.59,0,1.59])b.box(dx,.56,1.41,.086,.94,.09,frame)
     // Thick folded triangles repeat across the visible balcony parapets.
     for(let t=0;t<4;t++){
      const dx=(t-1.5)*.82
      b.box(dx,.38,1.43,.56,.56,.15,'#d9ac76',0,PI/4)
      b.box(dx,.38,1.51,.44,.44,.088,t%2?'#e8c98a':'#f2d79b',0,PI/4)
      b.rod(dx-.4,.2,1.57,dx,.58,1.57,.052,cream)
      b.rod(dx+.4,.2,1.57,dx,.58,1.57,.052,cream)
     }
     b.box(0,.12,1.42,3.46,.18,.19,'#f3c381')
     b.box(0,.78,1.47,3.46,.09,.11,'#be9071')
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
 entry.box(0,4.57,2.53,13.26,.17,5.93,gold)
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
   window(q.frame(j*3.14,2.22+3.69*a,14.9),2.47,2.68,i%2)
 }
 // Western block on the hillside, with a glazed loggia and round stair windows.
 const w=s.place(584,height(584,-759),-759,-.64)
 for(const [x,z,W,D,h] of [[-15,-5.6,24.5,29.3,17.61],[-1,-4,11.5,16,16.8],[13,9,18.5,28,17.61]]){
  const b=w.frame(x,0,z)
  body(b,W,D,h,'#eedab5')
  for(let i=0;i<4;i++){
   if(i===1&&x<15||i===3&&x>0)continue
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
 const ground=(x,z)=>height(x,z)+.07
 const point=(q,u,v,a=0)=>{
  const [x,,z]=q.world(u,0,v)
  return s.place(x,ground(x,z),z,a)
 }
 const apron=entry.frame(0,0,6)
 s.level('land',750)
 for(let j=0;j<20;j++){
  const f=point(apron,0,j*.86,.593)
  f.box(0,-.02,0,10.4,.16,.93,j%2?'#cbab89':'#e3c5a5')
  for(let k=-4;k<=4;k++)f.box(k*1.15,.075,0,.19,.018,.91,j%2?'#d7bea3':'#c4937c')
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
}

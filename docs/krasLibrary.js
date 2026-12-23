// Красноармейская. Street elevations follow city.b edges. Relief and colours estimated from 2025 views.
const {sin,cos,atan2,hypot,PI}=Math
const plaster='#fff4dc',iron='#303039',glass='#496074',oak='#6b4331'
function balcony(p,x,y,c){
 p.box(x,y, .73,2.26,.15,1.24,plaster)
 for(const t of [.16,.9]){
  p.box(x,y+t,1.31,2.18,.06,.06,c)
  for(const s of [-1,1])p.box(x+s*1.06,y+t,.76,.06,.06,1.15,c)
 }
 for(let i=-4;i<=4;i++)p.cyl(x+i*.26,y+.52,1.31,.043,.8,c)
 for(const s of [-1,1]){
  p.rod(x+s*.8,y-.57,.17,x+s*.8,y,1.21,.1,c)
  p.cyl(x+s*1.06,y+.52,.78,.05,.8,c)
  for(const dy of [.16,.9])for(const b of [-1,1])
   p.rod(x+s*.52,y+dy,1.32,x+s*.52+b*.29,y+.53,1.32,.043,c)
 }
}
function facade(p,w,h,f,n,color,arched,rail,entrance){
 const floor=h/f
 p.box(0,h/2-.75,-.15,w,h+1.5,.61,color)
 p.box(0,-.3,.16,w,1.43,.15,'#a28c75')
 for(let i=1;i<=f;i++){
  p.box(0,i*floor-.23,.22,w,.1,.26,plaster)
  p.box(0,i*floor-.08,.26,w+.18,.16,.43,plaster)
 }
 for(let i=1;i<8;i++)p.box(0,i*.38,.163,w,.03,.028,'#ae9877')
 for(const s of [-1,1])for(let i=0;i<h/.43-1;i++)
  p.box(s*(w/2-.3),.25+i*.43,.21,i%2?.56:.39,.38,.15,plaster)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  for(let i=0;i<f;i++){
   const bottom=i*floor,door=!i&&j===entrance,bal=i===1&&rail&&(j===1||j===n-2)
   const top=bottom+2.44,sill=bottom+(door||bal?.05:.8)
   p.box(x,(sill+top)/2,.21,1.42,top-sill,.1,door?oak:glass,0,0,door?0:1)
   p.box(x,sill,.29,1.72,.11,.28,plaster)
   p.box(x,(sill+top)/2,.29,.066,top-sill,.08,plaster)
   p.box(x,top-.4,.29,1.46,.072,.08,plaster)
   for(const s of [-1,1])p.box(x+s*.72,(sill+top)/2,.28,.13,top-sill,.19,plaster)
   if(arched){
    const point=k=>[x+.72*cos(k*PI/8),top+.43*sin(k*PI/8),.29]
    for(let k=0;k<8;k++)p.rod(...point(k),...point(k+1),.14,plaster)
    p.box(x,top+.42,.32,.23,.29,.19,plaster)
   }
   p.box(x,top,.29,1.56,.096,.18,plaster)
   if(bal)balcony(p,x,bottom,rail)
  }
 }
}
export function krasLibrary(art,height,roads){
 art.level('public',880)
 function wall(name,x,z,u,v,...args){
  art.identify(name)
  const p=art.place((x+u)/2,height((x+u)/2,(z+v)/2),(z+v)/2,atan2(v-z,u-x))
  facade(p,hypot(u-x,v-z),...args)
  return p
 }
 const lib=wall('Центральная библиотека',-338,133,-320,127,6.8,2,6,'#ecd4ac',true,iron,2)
 lib.box(0,6.75,.25,19.25,.14,.78,plaster)
 const blade=lib.frame(-5.94,4.31,.86,-PI/2)
 blade.box(0,0,0,.62,3.96,.135,'#4e342d')
 for(const s of [-1,1]){
  blade.box(.26,s*1.86,0,1.16,.073,.103,iron)
  const side=blade.frame(0,0,s*.075,s<0?PI:0)
  Array.from('БИБЛИОТЕКА').forEach((letter,i)=>side.sign(0,1.62-i*.36,0,.49,.36,letter,plaster,'#4e342d',true))
 }
 wall('Читальный зал',-357,141,-340,134,7.6,2,6,'#f2dbc4',true,iron,3)
 const mansion=wall('Особняк Тамбиева',-406,166,-357,141,9.8,3,17,'#ecc77e',true,iron,12)
 mansion.sign(12.96,3.04,.51,4,.43,'ЭЛОРМА','#79432d',plaster)
 wall('Красноармейская, 1',-374,164,-395,175,6.8,2,7,'#e0cfac',false,'#47675a',3)
 wall('Красноармейская, 3',-396,176,-415,187,6.8,2,6,'#dbc5aa',false,'#47675a',2)
 wall('Дом доктора Склотовского',-438,207,-451,221,6.8,2,6,'#edd2a2',true,iron,3)
 const house=wall('Красноармейская, 6',-439,188,-433,182,3.7,1,3,'#efdc97',false,null,0)
 house.box(1,4,-2,.59,2.5,.71,'#b28466')
 house.box(1,5.22,-2,.71,.14,.82,oak)
 house.box(6,1,.1,3.3,2.4,.16,oak)
 for(let i=-5;i<=5;i++)house.box(6+i*.29,1,.2,.04,2.37,.06,iron)
 art.identify(null)
 // Park strip, back from the angled parking bays.
 const line=roads[402][2]
 for(const x of [-319,-328,-337,-346,-355]){
  let i=0
  while(i+3<line.length-2&&line[i+2]>x)i+=2
  const a=atan2(line[i+1]-line[i+3],line[i]-line[i+2])
  const z=line[i+1]+(x-line[i])*Math.tan(a)+13.5/cos(a)
  const p=art.place(x,height(x,z),z,a)
  art.level('trees',850)
  p.cyl(0,2.3,0,.42,5.4,oak)
  for(let j=0;j<5;j++){
   const u=1.96*cos(j*2.5),v=1.96*sin(j*2.5)
   p.rod(0,2.6,0,u,5.7,v,.2,oak)
   p.part('hedge',u,6.2+sin(j+x),v,5,5.9,5,j%2?'#65853d':'#57783a')
   p.part('hedge',j*.58-1.15,.52,0,1.16,1.2,1.2,'#62863a')
  }
  art.level('land',570)
  for(let j=0;j<3;j++){
   p.box(0,.51,-1.78+j*.15,1.92,.08,.13,oak)
   p.box(0,.68+j*.15,-1.48,1.92,.13,.07,oak)
  }
  for(const s of [-1,1])p.box(s*.74,.19,-1.61,.103,.74,.43,iron)
  art.level('lamps',730)
  p.cyl(2.35,1.84,-1.35,.11,4.12,iron)
  p.cyl(2.35,.37,-1.35,.31,1.06,iron)
  p.part('cup',2.35,4.07,-1.35,.43,.56,.43,plaster,0,0,2)
  p.part('pyr',2.35,4.47,-1.35,.65,.3,.65,iron)
 }
 art.level('land')
}

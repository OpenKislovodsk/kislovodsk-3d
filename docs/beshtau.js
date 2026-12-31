import {octBaths} from './oct-baths.js?v=21323'
// Западная сторона у Нарзанной галереи. Местные оси вдоль витрин и на улицу.
const white='#fff6df',frame='#593e32',glass='#405668',iron='#292a2e',slate='#756e65'
function windowBay(p,x,y,z){
 p.box(x,y,z,1.79,2.57,.19,white)
 p.box(x,y,z+.11,1.51,2.3,.11,frame)
 p.box(x,y,z+.18,1.34,2.11,.06,glass,0,0,1)
 p.box(x,y,z+.22,.072,2.15,.055,frame)
 p.box(x,y+.52,z+.23,1.36,.078,.06,frame)
 p.box(x,y-1.22,z+.11,1.98,.16,.42,white)
 p.box(x,y+1.3,z+.11,2,.14,.45,white)
 p.box(x,y+1.44,z+.12,1.74,.15,.33,white)
}
function row(art,height,hotel){
 const [x,z,w,d,h,bays]=hotel?[-289,-58,36,16,11.65,10]:[-287,1,54,23,8.05,15]
 const p=art.place(x,height(x,z),z,-Math.PI/2)
 const layer=hotel?'hotel':'spa',stucco=hotel?'#edcf9e':'#f4e8d7'
 art.identify(hotel?'Бештау · Курортный бульвар, 10':'Санаторий «Нарзан» · МИМ кафе')
 art.level(layer,3300)
 p.box(0,h/2-1.6,-d/2,w,h+3.2,d,stucco)
 if(hotel)p.box(0,h+.15,-d/2,w+.3,.33,d+.45,'#596063')
 else p.part('mansard',0,h+.89,-d/2,w+.42,1.85,d+.42,slate)
 for(const y of [3.8,h-.45,h-.12])p.box(0,y,-d/2,w+.65,.23,d+.65,white)
 art.level(layer,850)
 for(let j=0;j<bays;j++){
  const u=(j+.5)*3.6-w/2
  for(let y=5.63;y<h;y+=3.6)windowBay(p,u,y,.06)
  p.box(u,1.61,.06,2.84,3.1,.18,frame)
  p.box(u,1.59,.17,2.61,2.91,.08,glass,0,0,1)
  p.box(u,1.6,.24,.1,3,.09,frame)
  p.box(u,2.56,.24,2.61,.09,.09,frame)
 }
 for(let j=0;j<=bays;j++){
  const u=(j-bays/2)*3.53
  for(let k=0;k<8;k++)p.box(u,.22+.43*k,.12,.65,.4,.32,white)
  if(j===0||j===bays||j%3===2){
   p.box(u,(h+3.5)/2,.15,.52,h-4,.38,white)
   for(const y of [4.1,h-.73])p.box(u,y,.21,.86,.29,.52,white)
  }
 }
 for(const side of [-1,1]){
  const end=p.frame(side*w/2,0,-d/2,-side*Math.PI/2)
  for(let u=2-d/2;u<d/2-1;u+=3.6)
   for(let y=2;y<h;y+=3.6)windowBay(end,u,y,0)
 }
 if(hotel){
  // Архивный фасад гостиницы «Бештау». Сохраняем два выступа с парными окнами.
  for(const y of [4.24,7.38,7.79,10.83])p.box(0,y,.28,w+.28,.21,.44,white)
  for(let j=0;j<=10;j++){
   const x=(j-5)*3.6
   p.box(x,7.65,.25,.44,7.21,.32,white)
   for(const y of [4.32,7.58,10.86])p.box(x,y,.42,.75,.31,.57,white)
   p.box(x,h+.59,.14,.07,.94,.09,iron)
  }
  for(const y of [h+.45,h+.94])p.box(0,y,.15,w,.069,.084,iron)
  for(const x of [-5.4,5.4]){
   const f=p.frame(x,0,.45)
   f.box(0,7.71,0,3.54,7.48,.43,stucco)
   for(const u of [-1.47,1.47]){
    f.box(u,7.72,.33,.44,7.76,.36,white)
    for(const y of [4.3,7.82,10.87])f.box(u,y,.42,.72,.33,.66,white)
    f.part('spire',u,12.47,.38,.62,1.3,.62,white)
    f.part('orb',u,11.92,.38,.52,.66,.47,white)
   }
   for(const y of [5.56,9.13]){
    const top=y+.55
    for(const t of y<6?[0]:[-.53,.53]){
     const width=y<6?1.49:.86
     f.box(t,y,.34,width,1.97,.23,frame)
     f.part('cyl',t,top+.41,.34,width,.24,width,frame,0,0,0,Math.PI/2)
     f.box(t,y,.49,width-.2,1.78,.1,glass)
     f.box(t,y,.57,.07,1.96,.1,frame)
     f.box(t,y+.51,.57,width,.067,.09,frame)
     for(let j=0;j<12;j++){
      const a=(j+.5)*Math.PI/12
      f.box(t+Math.cos(a)*width*.54,top+.41+Math.sin(a)*width*.54,.5,.16,width*.17,.29,white,0,a)
     }
    }
   }
   f.box(0,11.62,.12,3.57,.31,.61,white)
   f.part('pyr',0,12.27,.12,2.77,1.38,.83,white)
   f.part('orb',0,12.99,.24,.36,.52,.42,white)
  }
  const corner=p.frame(-15.79,0,-2.34)
  corner.box(0,5.02,0,4.7,12.17,5.32,stucco)
  for(const y of [3.94,7.6,11.22])corner.box(0,y,0,5.16,.36,5.8,white)
  corner.part('mansard',0,12.27,0,5.21,1.8,5.95,'#394751')
  corner.box(0,13.2,0,3.68,.18,4.12,'#323b42')
  for(const angle of [0,Math.PI/2]){
   const f=corner.frame(0,0,0,angle)
   const z=angle?2.36:2.67
   for(const x of [-1.6,0,1.6]){
    f.box(x,7.36,z+.1,.27,6.96,.28,white)
    if(x===0)continue
    for(const y of [5.67,9.39]){
     f.box(x*.51,y,z+.12,.56,2.01,.24,frame)
     f.part('cyl',x*.51,y+1,z+.12,.56,.24,.56,frame,0,0,0,Math.PI/2)
    }
   }
  }
  corner.box(0,1.91,2.7,2.31,3.49,.21,frame)
  for(const x of [-.54,.54])corner.box(x,1.91,2.84,.92,2.7,.18,glass)
  for(let i=0;i<5;i++)corner.box(0,.51-i*.11,2.91+i*.27,3.91,.23,.37,'#b6a590')
  corner.box(0,3.7,3.37,4.2,.19,1.76,'#645448')
  for(const x of [-1.73,1.73])corner.cyl(x,1.9,4.1,.18,3.5,white)
  p.sign(-8.8,3.36,.42,8,.78,'S O K O L O V',white,'#382f2d')
  p.sign(7.3,3.36,.42,14,.78,'Кисловодский сувенир','#6a402a',white)

 }else{
  const cafe=p.frame(-11,0,0)
  cafe.box(0,3.26,.39,22,.92,.4,'#39261e')
  cafe.sign(0,3.27,.62,7.4,.84,'МИМ  кафе',white,'#39261e')
  cafe.box(0,3.91,.72,22,.22,1.7,white)
  for(const y of [4.14,4.88,5])cafe.box(0,y,1.51,22,.065,.07,iron)
  for(let j=-44;j<=44;j++){
   cafe.box(j*.25,4.52,1.51,.042,.98,.042,iron)
   if(j%2===0)cafe.part('box',j*.25,4.49,1.51,.27,.27,.057,iron,0,.785)
  }
  for(const u of [-11,11]){
   cafe.box(u,5,.77,.07,.07,1.5,iron)
   for(let j=0;j<6;j++)cafe.box(u,4.5,.25*j,.05,1,.05,iron)
  }
 }
}
export function beshtau(art,height){
 row(art,height,false)
 row(art,height,true)
 octBaths(art,height)
 art.identify(null)
}

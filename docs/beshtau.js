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
 p.part('mansard',0,h+.89,-d/2,w+.42,1.85,d+.42,slate)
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
  p.sign(-8.8,3.36,.42,11,.78,'S O K O L O V',white,'#382f2d')
  p.sign(7.3,3.36,.42,14,.78,'Кисловодский сувенир','#6a402a',white)
  p.sign(0,11.23,.59,7.6,.78,'Б Е Ш Т А У',frame,white)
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
function baths(art,height){
 const p=art.place(-297,height(-297,-113),-101)
 const ochre='#d8a74e',cement='#a7a29a'
 art.identify('Октябрьские ванны')
 art.level('public',3200)
 // Два выступающих крыла и внутренний двор за главным залом.
 for(const [x,z,w,d] of [[-19,-20,12,41],[18,-31,12,62],[-.5,-18.5,25,12],[-9,-33,9,17],[1,-56.5,20,12]]){
  p.box(x,3.45,z,w,13.1,d,ochre)
  p.box(x,10.12,z,w+.44,.28,d+.44,slate)
  p.box(x,9.55,z,w+.18,.19,d+.18,white)
 }
 p.box(0,4.94,-11,16,11,3.6,ochre)
 p.box(0,13.52,-13,7.5,6.28,7.4,cement)
 p.box(0,16.81,-13,8.1,.36,8,slate)
 art.level('public',1100)
 p.box(0,5.51,-9.16,13.9,8.85,.16,glass,0,0,1)
 for(let i=-6;i<=6;i++)p.box(i*1.15,5.51,-9,.1,8.9,.17,frame)
 for(let i=0;i<6;i++)p.box(0,1.15+i*1.75,-9,14,.11,.2,frame)
 p.box(0,3.62,-8.3,15,.32,2.56,white)
 p.sign(0,4.25,-8.77,12,.86,'ОКТЯБРЬСКИЕ ВАННЫ',frame,white)
 for(let i=0;i<7;i++)p.box(0,.08+i*.15,-7.36-i*.17,14,.18,3.9-i*.34,cement)
 for(const [x,z] of [[-19,.5],[18,0]]){
  for(const y of [2.18,5.1,8]){
   for(let j=-2;j<=2;j++)p.box(x+j*2,y,z+.05,1.51,1.96,.17,glass,0,0,1)
   p.box(x,y-1.08,z+.08,11.8,.14,.24,white)
  }
 }
 const east=p.frame(24,0,-31,-Math.PI/2)
 for(let u=-28;u<=28;u+=3.5)for(const y of [2.18,5.1,8])
  east.box(u,y,.05,2.22,2,.16,glass,0,0,1)
 const face=p.frame(0,13.57,-9.19)
 face.box(0,0,0,5.2,5.2,.36,iron)
 face.box(0,0,.21,4.86,4.86,.09,'#f2ecda')
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  face.box(2.05*Math.sin(a),2.05*Math.cos(a),.29,.14,.47,.08,iron,0,-a)
 }
 face.box(0,0,.51,.24,.24,.12,iron)
 face.rod(0,0,.36,1.38,0,.36,.17,iron)
 face.rod(0,0,.46,1.89,0,.46,.105,iron)
}
export function beshtau(art,height){
 row(art,height,false)
 row(art,height,true)
 baths(art,height)
 art.identify(null)
}

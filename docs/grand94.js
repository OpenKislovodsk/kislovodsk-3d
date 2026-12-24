// Победы, 94. Локальная ось u направлена к центру города, w к проезжей части.
const x=513,z=-3733,yaw=1.8326
const stone='#e1d7c7',steel='#899395',frame='#384857',white='#faf7ef'
export function paintGrand94(c){
 c.save()
 c.translate(x,z)
 c.rotate(yaw)
 c.fillStyle='#aca498'
 c.fillRect(-54,-1,67,10)
 c.fillStyle='#cbbda9'
 c.fillRect(-54,-1,67,4)
 c.fillStyle='#e9e6db'
 for(let i=-52;i<=12;i+=2.75){
  if(i>-20&&i<-13||Math.abs(i)<3)continue
  c.fillRect(i,3,.1,4.7)
 }
 c.restore()
}

function entrance(p,u,w){
 p.box(u,1.43,w,2.78,3.14,.22,steel)
 for(const dx of [-.65,.65]){
  p.box(u+dx,1.49,w+.12,1.21,2.8,.06,'#21384a',0,0,1)
  p.cyl(u+dx*.26,1.39,w+.23,.049,.73,white)
 }
 p.box(u,3.03,w+.58,3.59,.13,1.31,frame)
}

export function grand94(art,height){
 art.level('public',1100)
 art.identify('ТЦ «Гранд» · проспект Победы, 94')
 const p=art.place(x,height(x,z),z,yaw)
 // 3667. The eastern boundary cuts diagonally across the back of the block.
 for(let i=0;i<14;i++){
  const end=-7-23*(i+.5)/14
  p.box(-13.5+i,6.6,(end-1)/2,1.01,18.8,-1-end,stone)
 }
 const bevel=p.frame(-7,0,-18.5,Math.atan2(-23,14))
 bevel.box(0,6.6,0,26.94,18.8,1.15,stone)
 for(let j=0;j<4;j++){
  bevel.box(0,2+j*3.61,-.89,23,1.89,.26,frame)
  for(let k=-11;k<12;k++)bevel.box(k,2+j*3.61,-1.03,.077,1.93,.09,steel)
 }
 p.box(6,6.6,-15.5,12,18.8,29,stone)
 p.box(13.5,6.6,-22,3,18.8,16,stone)
 p.box(5,16.12,-17,9,.3,15,steel)
 for(const u of [-11,10]){
  p.box(u,7.65,-1,6,16.68,.24,stone)
  for(let j=0;j<4;j++){
   p.box(u,2+j*3.61,-.86,5.15,2.42,.12,'#465d71')
   for(let k=-2;k<=2;k++)p.box(u+k,2+j*3.61,-.77,.08,2.43,.07,steel)
  }
 }
 for(const f of [p.frame(12,0,-7.5,-Math.PI/2),p.frame(7.5,0,-30,Math.PI)]){
  for(let j=0;j<4;j++){
   f.box(0,2+j*3.61,.09,11,2.4,.23,'#41596c')
   for(let k=-5;k<=5;k++)f.box(k,2+j*3.61,.24,.07,2.41,.08,steel)
  }
 }
 // Convex glazed bay, built in narrow facets with a closed curved parapet.
 const bow=u=>1.24-u*u*.035
 for(let i=0;i<12;i++){
  const u=(i-5.5)*4/3,w=bow(u),a=Math.atan(-.07*u)
  const f=p.frame(u,0,w,a),l=4/3/Math.cos(a)+.02
  f.box(0,6.56,-1.5,l,18.86,2.89,frame)
  f.box(0,-.75,0,l,2.49,.23,frame)
  for(let j=0;j<4;j++){
   const y=2.15+j*3.59
   f.box(0,y,0,l,3.55,.14,['#314854','#52718c','#476684','#627d92'][j],0,0,j?0:1)
   f.box(0,y+.85,.1,l,.068,.063,frame)
   f.box(0,y+1.78,.1,l,.093,.09,frame)
  }
  f.box(-l/2,7.52,.09,.064,14.4,.08,frame)
  f.box(0,6.92,.16,l,1.02,.18,stone)
  f.box(0,15.32,.05,l,1.55,.23,stone)
  f.box(0,16.11,.07,l,.12,.29,steel)
 }
 p.box(0,15.72,1.05,10,2.02,.93,stone)
 for(let i=0;i<5;i++)p.sign((i-2)*1.75,15.72,1.53,1.75,1.99,'GRAND'[i],i===2?'#c08a1a':'#214079',stone,true)
 p.box(0,6.93,1.19,9.58,1.04,.71,stone)
 p.sign(0,6.93,1.56,9.52,1.01,'МЕБЕЛЬ БЕЛАРУСИ','#833e3a',stone,true)
 p.sign(-8.3,6.92,.34,4.2,1.01,'askona',white,'#168884',true)
 p.sign(-8.3,3.48,.34,4.2,1.01,'Burger com',white,'#393332',true)
 entrance(p,0,1.46)
 for(const [u,text,bg] of [[-4.65,'Пятёрочка','#c12c21'],[4.65,'WILDBERRIES','#94296c']]){
  const f=p.frame(u,0,bow(u),Math.atan(-.07*u))
  f.box(0,3.48,.26,5.56,1,.36,bg)
  f.sign(0,3.48,.45,5.5,.97,text,white,bg,true)
 }

 // Low brick showroom north of the forecourt, footprint 3458.
 art.identify('Торговый павильон · проспект Победы')
 const [sx,,sz]=p.world(-39,0,0)
 const q=art.place(sx,height(sx,sz),sz,yaw)
 q.box(0,1.44,-4.7,29,6.38,10.2,'#593e34')
 q.box(-6,1.44,-11.05,17,6.38,3.2,'#593e34')
 q.box(0,4.4,.47,29.2,.84,.42,stone)
 q.box(0,4.89,.47,29.35,.14,.56,frame)
 for(let k=-4;k<=4;k++){
  if(!k)continue
  q.box(k*3.12,2.1,.47,2.66,2.93,.15,white)
  q.box(k*3.12,2.1,.56,2.42,2.69,.07,'#394751',0,0,1)
  q.box(k*3.12,2.84,.61,2.47,.08,.06,white)
 }
 entrance(q,0,.57)
 art.identify(null)
}

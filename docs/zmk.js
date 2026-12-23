// Ground plan registered against the mapped factory footprints at Kalinina 168.
const factory='Завод металлоконструкций · Калинина, 168'
const origin=[2220,-2291],angle=Math.atan2(103,94)
const {cos,sin,hypot}=Math

export function isZmkBuilding(id){return id===2597||id===2579}

export function paintZmk(c){
 c.save()
 c.translate(...origin)
 c.rotate(angle)
 c.fillStyle='#595956'
 c.fillRect(-77,8,145,26)
 c.fillStyle='#77766d'
 c.fillRect(-43,34,93,10)
 c.fillStyle='#626969'
 c.fillRect(-77,22,33,17)
 c.restore()
}

export function zmk(art,height){
 const clad='#838989',roof='#6d757a',steel='#6d7879',glass='#30494e',trim='#b1b5b4'
 const ground=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const site=ground(...origin,angle)
 function at(u,v,turn=0){
  const [x,,z]=site.world(u,0,v)
  return ground(x,z,angle+turn)
 }
 function hall(p,length,width,height,service){
  const pitch=Math.atan2(1.8,width/2)
  p.box(0,(height-1.5)/2,0,length,height+1.5,width,clad)
  for(const side of [-1,1]){
   p.box(0,height+.9,side*width/4,length+.38,.17,hypot(width/2,1.8)+.22,roof,0,0,0,side*pitch)
   for(let u=-length/2+.6;u<length/2;u+=1.28)
    p.box(u,height+.99,side*width/4,.039,.047,width/2+.04,'#80888d',0,0,0,side*pitch)
   p.box(0,height-.42,side*(width/2+.03),length,.22,.16,trim)
  }
  p.box(0,height+1.86,0,length+.4,.09,.27,'#a0a7a8')
  for(const side of [-1,1])for(let u=-length/2+4;u<length/2-2;u+=8){
   const wall=p.frame(u,0,side*(width/2+.035),side===1?0:Math.PI)
   wall.box(0,0,0,.22,height*2,.13,trim)
   wall.box(-3.56,height-1.85,.032,6.87,1.46,.065,glass)
   for(let j=0;j<11;j++)wall.box(-6.8+j*.65,height-1.85,.072,.057,1.52,.05,steel)
   if(side===1&&Math.floor((u+length/2)/8)%3===0){
    wall.box(-3.3,1.79,.06,3.35,3.61,.12,'#9a9f9c')
    wall.box(-3.3,2.68,.136,2.66,.44,.035,glass)
    for(let j=1;j<10;j++)wall.box(-3.3,j*.24,.144,3.31,.022,.025,'#737b7b')
   }else if(!service&&side===1){
    wall.box(-3.35,3.54,.043,6.36,2.16,.066,glass)
    for(let j=0;j<9;j++)wall.box(-6.35+j*.74,3.54,.086,.052,2.2,.034,steel)
   }
  }
  for(const end of [-1,1]){
   const wall=p.frame(end*(length/2+.06),0,0,-end*Math.PI/2)
   for(let j=0;j<9;j++)
    wall.box(0,height+j*.2+.11,.02,width*(1-j/9),.223,.14,clad)
   wall.box(0,4.9,.03,width-.95,3.34,.072,glass)
   for(let j=0;j<Math.floor(width);j++)wall.box(j-width/2+.6,4.9,.078,.074,3.36,.05,steel)
  }
 }
 art.identify(factory)
 art.level('public',1400)
 hall(site,139,19,9.2,false)
 site.sign(-61,6.34,9.61,3.45,.96,'ЗМК','#e8ece9','#506367',true)
 art.identify('ЗМК · Покрасочный и сборочный цеха')
 hall(ground(2225.5,-2227.5,angle),24,22,8.5,true)

 art.identify('ЗМК · Погрузочный двор')
 art.level('land',800)
 for(const u of [-39,-20,-1,18,37])for(const rail of [35.3,38.5]){
  for(let j=0;j<34;j++){
   const p=at(u-9+j*.55,rail)
   p.box(0,.02,0,.23,.08,1.34,'#a19d88')
  }
  for(const side of [-.51,.51]){
   const a=at(u-9.2,rail+side),b=at(u+9.2,rail+side)
   site.rod(...a.world(0,.09,0),...b.world(0,.09,0),.077,'#777b78')
  }
 }
 for(const [u,v,h] of [[-18,31,7.2],[25,35.7,9]]){
  const p=at(u,v)
  p.box(0,.23,0,2.7,.48,2.25,'#9e9f94')
  p.part('box',0,h/2,0,1.02,h,1.02,'#aeb6b1')
  p.box(0,h,.14,2.4,.86,1.62,steel)
  p.rod(0,h,0,1.1,h+6.5,-10,.21,steel)
  p.rod(0,h+1.8,0,1.1,h+6.5,-10,.052,'#b9bfbc')
  p.rod(1.1,h+6.5,-10,1.1,h-2.2,-10,.034,'#7a8281')
  p.box(1.1,h-2.24,-10,.23,.24,.17,'#757463')
 }
 for(const [u,v] of [[-35,42],[-15,42],[1,43],[15,42],[32,42]])for(let i=0;i<5;i++)
  at(u,v+i*.47).box(0,.15+(i%2)*.31,0,9.3,.28,.32,'#767d7d')
 for(let u=-66;u<=53;u+=3.5){
  const p=at(u,45.8)
  p.box(0,.92,0,3.42,1.81,.12,'#7a807c')
  p.box(-1.7,1.04,0,.13,2.08,.19,'#686f6c')
 }
 art.identify(null)
}

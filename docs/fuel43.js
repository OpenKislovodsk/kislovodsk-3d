// Победы у Московской. Оси площадки повторяют контур навеса 2834.
// Локальная ось w направлена вдоль подъездных полос на юг.
const x=69.5,z=-2005.5,yaw=.214
const white='#f5f4ed',yellow='#ffcf1a',red='#c63422',steel='#7c8280',black='#252629'
const concrete='#b9b6ad',glass='#384f59'

export function paintFuel43(c){
 c.save()
 c.translate(x,z)
 c.rotate(yaw)
 c.fillStyle='#a29f97'
 c.beginPath()
 c.moveTo(-10,-14.6)
 c.lineTo(-12,-5)
 c.lineTo(-12,11)
 c.lineTo(-15,18)
 c.lineTo(-9,21)
 c.lineTo(13,17)
 c.lineTo(13,-15.3)
 c.lineTo(-6,-16.4)
 c.closePath()
 c.fill()
 c.fillStyle='#d6d0bc'
 c.fillRect(-4,-15.3,11,7.1)
 c.fillStyle='#688043'
 c.fillRect(-10.7,-7.4,2.4,15.4)
 c.fillRect(11,-14,1.8,29)
 c.fillStyle='#eeeadd'
 for(const u of [-3.75,.85,5.45]){
  c.fillRect(u-.08,6,.16,2.1)
  c.beginPath()
  c.moveTo(u-.51,6.3)
  c.lineTo(u,5.25)
  c.lineTo(u+.51,6.3)
  c.fill()
 }
 c.restore()
}

function dispenser(p){
 // A low island with tubular end guards and two hose loops.
 p.box(0,-.1,0,1.29,.57,5.6,concrete)
 for(const side of [-1,1]){
  p.cyl(0,-.1,side*2.8,1.29,.57,concrete)
  for(const u of [-.37,.37])p.cyl(u,.53,side*2.82,.077,.72,yellow)
  p.rod(-.37,.88,side*2.82,.37,.88,side*2.82,.077,yellow)
 }
 p.box(0,.74,1.18,.68,1.19,1.18,white)
 p.box(0,.7,1.18,.705,.84,1.19,yellow)
 p.box(0,1.56,1.18,.76,.69,1.41,black)
 p.box(0,1.94,1.18,.79,.11,1.44,white)
 for(const side of [-1,1]){
  const f=p.frame(0,0,1.18,side*Math.PI/2)
  f.box(0,1.63,.388,.75,.27,.04,'#b8c9c5')
  f.box(0,1.38,.388,.45,.09,.04,steel)
  f.rod(.57,1.8,.38,.83,.48,.5,.05,black)
  f.rod(.83,.48,.5,.61,.39,.49,.05,black)
  f.rod(.61,.39,.49,.46,1.12,.39,.05,black)
  f.rod(.46,1.12,.4,.53,1.42,.4,.095,side>0?'#499347':red)
 }
}

function priceBoard(p){
 p.box(0,2.55,0,1.76,5.53,.49,black)
 p.box(0,.27,0,2.04,.55,.77,concrete)
 p.box(0,6.03,0,1.8,1.6,.54,white)
 p.box(0,5.35,0,1.82,.36,.56,yellow)
 for(const angle of [0,Math.PI]){
  const f=p.frame(0,0,0,angle)
  for(let i=-3;i<=3;i++){
   const h=1.13-Math.abs(i)*.18
   f.box(i*.19,5.65+h/2,.275,.14,h,.03,i%2?black:yellow)
  }
  f.sign(0,5.35,.29,1.78,.33,'РОСНЕФТЬ',black,yellow,true)
  // No prices are inferred from the panorama.
  for(const [i,type] of ['92','95','ДТ'].entries()){
   f.sign(-.52,4.62-.72*i,.255,.56,.39,type,white,black,true)
   f.box(.26,4.62-.72*i,.252,1.02,.43,.03,'#353738')
  }
  for(const v of [2.64,1.66,.75])f.box(0,v,.25,1.72,.045,.025,steel)
  f.sign(0,2.14,.255,1.28,.37,'АЗС',white,black,true)
 }
}

export function fuel43(art,height){
 art.level('public',860)
 art.identify('АЗС «Роснефть»')
 const roof=art.place(x,height(x,z),z,yaw)
 function ground(u,w){
  const [X,,Z]=roof.world(u,0,w)
  return art.place(X,height(X,Z),Z,yaw)
 }
 roof.box(0,5.3,0,15.5,.98,9.7,yellow)
 roof.box(0,4.83,0,15.55,.16,9.75,red)
 roof.box(0,4.72,0,15.52,.08,9.72,white)
 roof.box(0,5.78,0,15.55,.07,9.75,white)
 roof.box(0,5.83,0,15.23,.08,9.43,'#c6c6bd')
 for(const side of [-1,1]){
  roof.frame(0,0,0,side*Math.PI/2).sign(0,5.32,7.76,4.63,.71,'РОСНЕФТЬ',black,yellow,true)
  const u=.85+side*2.32
  const pump=ground(u,0)
  dispenser(pump)
  // Extend each support from its own island up to a common horizontal soffit.
  const h=4.73+height(x,z)-pump.world(0,0,0)[1]
  pump.cyl(0,h/2,-1.41,.79,h,white)
  pump.cyl(0,.59,-1.41,.85,.98,steel)
  pump.cyl(0,1.09,-1.41,.86,.1,red)
  pump.cyl(0,h-.52,-1.41,.82,.68,yellow)
  for(const a of [-3.79,.85,5.49])roof.box(a,4.66,side*2.41,1.03,.075,.54,'#fff4d6',0,0,1)
 }
 roof.sign(0,5.32,4.86,4.63,.71,'РОСНЕФТЬ',black,yellow,true)
 const shop=ground(.96,-12.06)
 shop.box(0,1.48,0,6.67,4.02,5.21,white)
 shop.box(0,3.64,0,7,.45,5.48,yellow)
 shop.box(0,3.41,0,7.02,.08,5.5,red)
 shop.box(0,3.89,0,6.9,.09,5.39,steel)
 shop.box(0,.02,2.92,6.68,.48,.69,concrete)
 for(let i=-2;i<=2;i++){
  const h=i===0?2.56:1.87
  shop.box(i*1.17,2.8-h/2,2.62,1.09,h,.085,glass)
  shop.box(i*1.17,2.31,2.68,1.09,.066,.044,white)
 }
 shop.box(.33,1.27,2.71,.055,.6,.09,white)
 shop.sign(0,3.63,2.76,2.7,.41,'РОСНЕФТЬ',black,yellow,true)
 priceBoard(ground(-9.52,-5.9))
 for(const [u,w] of [[-9.53,-2.3],[-9.53,7.58],[11.86,-11],[11.86,3],[11.86,14]]){
  const lamp=ground(u,w)
  lamp.cyl(0,1.48,0,.08,3.24,white)
  lamp.cyl(0,.33,0,.2,.93,steel)
  lamp.part('orb',0,3.27,0,.49,.49,.49,'#fff7dc',0,0,1)
 }
 art.identify(null)
 art.level('trees',650)
 for(const [u,start,end] of [[-9.53,-4.1,7],[11.86,-13,14]]){
  for(let w=start;w<end;w+=1.12){
   const p=ground(u,w)
   p.part('hedge',0,.61,0,1.94,1.64,2.05,'#527333')
   p.part('hedge',-.35,.9,.21,1.18,1.1,1.53,'#729649')
  }
 }
}

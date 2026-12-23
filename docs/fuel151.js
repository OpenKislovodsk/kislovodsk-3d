// Canopy 3452 and station shop 8 share the same bearing. Local +Z follows
// the southbound service lane from road 237 to road 1455.
const x=580,z=-4157,yaw=Math.atan2(1,3)
const yellow='#ffcb0a',black='#252729',white='#fbf8ea',gray='#acaea9',red='#cc3729'
export function paintFuel151(c){
 c.save()
 c.translate(x,z)
 c.rotate(yaw)
 c.fillStyle='#969491'
 c.beginPath()
 c.moveTo(-31,-9)
 for(const v of [[-8,-10],[4,-15],[20,-21],[21,-14],[11,-9],[11,7],[23,7],[23,14],[1,15],[-9,9],[-31,9]])c.lineTo(...v)
 c.closePath();c.fill()
 c.fillStyle='#d2c9b5'
 c.fillRect(-30,-7.3,23,14.6)
 c.fillStyle='#73914e'
 c.fillRect(11.1,-8,7.3,14.8)
 c.fillRect(-6,15,20,4)
 c.fillStyle='#eeeada'
 for(const u of [-4.9,-1.2,2.7,6.8]){
  c.fillRect(u-.08,-7.94,.16,1.81)
  c.beginPath();c.moveTo(u,-5.66);c.lineTo(u+.44,-6.54);c.lineTo(u-.44,-6.54);c.fill()
 }
 for(let j=0;j<5;j++)c.fillRect(16+j*1.1,7.04,.54,7.2)
 c.restore()
}

function board(p){
 p.box(0,.02,0,2.42,.74,.94,gray)
 p.box(0,2.92,0,2.04,5.63,.5,black)
 p.box(0,6.3,0,2.04,1.27,.5,yellow)
 for(let j=-4;j<=4;j++){
  const h=1.45-Math.abs(j)*.206
  p.box(.217*j,6.55+h/2,0,.218,h,.49,j%2?black:gray)
 }
 for(const a of [0,Math.PI]){
  const f=p.frame(0,0,0,a)
  f.sign(0,6.04,.26,1.94,.51,'РОСНЕФТЬ',black,yellow,true)
  f.sign(0,5.23,.26,1.86,.46,'PULSAR',white,black,true)
  for(const [i,label] of ['92','95','ДТ'].entries()){
   f.sign(-.41,4.51-.76*i,.27,.87,.58,label,white,black,true)
   f.box(.47,4.51-.76*i,.26,.61,.074,.046,[yellow,red,'#7cc2e0'][i])
  }
  f.sign(0,1.7,.26,1.42,.45,'АЗС',white,black,true)
 }
}
function island(p,h,n){
 p.box(0,-.12,0,1.17,.63,6.14,gray)
 p.box(0,h/2,-1.4,.83,h,.97,yellow)
 p.box(0,.61,-1.4,.88,1.18,1.01,black)
 p.sign(0,h-.69,-.9,.68,.65,String(n),black,yellow,true)
 p.box(0,.75,.78,.79,1.39,1.25,yellow)
 p.box(0,1.67,.78,.84,.7,1.34,black)
 p.box(0,2.06,.78,.91,.12,1.39,gray)
 for(const s of [-1,1]){
  const f=p.frame(0,0,.78,s*Math.PI/2)
  f.box(0,1.74,.43,.77,.31,.031,'#b9cac5')
  f.box(0,1.47,.43,.38,.09,.034,gray)
  f.rod(.58,1.86,.45,.8,.48,.58,.049,black)
  f.rod(.8,.48,.58,.48,.39,.55,.049,black)
  f.rod(.48,.39,.55,.39,1.13,.46,.049,black)
  f.rod(.39,1.13,.46,.47,1.45,.45,.1,s<0?'#5b9146':red)
  for(const u of [-.43,.43])p.cyl(u,.54,2.86*s,.093,.76,red)
  p.rod(-.43,.92,2.86*s,.43,.92,2.86*s,.09,red)
 }
}

export function fuel151(art,height){
 art.identify('АЗС «Роснефть» · Победы, 151А')
 art.level('public',820)
 const y=height(x,z),roof=art.place(x,y,z,yaw)
 function at(u,w,a=0){
  const [X,,Z]=roof.world(u,0,w)
  return art.place(X,height(X,Z),Z,yaw+a)
 }
 roof.box(0,5.28,0,19.1,.98,11.36,black)
 roof.box(0,5.52,0,19.19,.54,11.43,yellow)
 roof.box(0,5.82,0,19.18,.09,11.45,gray)
 roof.box(0,4.77,0,18.94,.12,11.19,white)
 for(const a of [0,Math.PI,-Math.PI/2]){
  const f=roof.frame(0,0,0,a)
  f.sign(0,5.51,a<0?9.62:5.73,3.84,.49,'РОСНЕФТЬ',black,yellow,true)
 }
 for(let i=0;i<3;i++){
  const u=-3.1+3.94*i,p=at(u,0)
  island(p,4.76+y-p.world(0,0,0)[1],i+1)
  for(const s of [-1,1])roof.box(u,4.68,3.45*s,1.22,.09,.58,'#fff5d1',0,0,1)
 }
 const shop=at(-18.8,0,-Math.PI/2)
 shop.box(0,1.1,0,12.31,5.3,19.4,'#c8c5b9')
 shop.box(0,3.94,0,12.58,.47,19.65,yellow)
 shop.box(0,4.23,0,12.59,.14,19.68,black)
 shop.box(0,.03,10.43,12.53,.34,1.52,gray)
 for(let i=-3;i<=3;i++){
  shop.box(1.61*i,1.7,9.73,1.5,2.78,.12,'#394e56')
  shop.box(1.61*i,2.52,9.81,1.5,.071,.05,white)
 }
 shop.box(.47,1.39,9.87,.066,.6,.07,gray)
 shop.sign(0,3.93,9.86,3.4,.43,'МАГАЗИН',black,yellow,true)
 board(at(17.65,-.8,-.21))
 for(const [w,entry] of [[-13.8,true],[15.7,false]]){
  const p=at(17.1,w,-Math.PI/2)
  p.cyl(0,1.25,0,.072,2.88,gray)
  p.part('cyl',0,2.28,.07,.81,.08,.81,entry?'#225da8':red,0,0,0,Math.PI/2)
  if(entry){
   p.box(0,2.28,.122,.13,.56,.025,white)
   for(const s of [-1,1])p.rod(0,2.54,.13,s*.21,2.33,.13,.09,white)
  }else p.box(0,2.28,.122,.56,.13,.025,white)
 }
 art.identify(null)
 art.level('trees',540)
 for(const [u,w] of [[12.4,-5],[12.4,0],[12.4,4],[3,17],[7,17],[-7,-11]]){
  const p=at(u,w)
  p.part('hedge',0,.57,0,2.41,1.83,2.35,'#435f32')
  p.part('hedge',.31,1.08,.08,1.62,1.19,1.61,'#69803e')
 }
}

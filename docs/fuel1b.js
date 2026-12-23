// Победы, 1Б. Локальная ось X направлена вдоль выезда из города.
// Открытая ферма повторяет состояние навеса на панораме 2025 года.
const yaw=Math.atan2(-57,28),half=Math.PI/2
const yellow='#ffca1f',dark='#282931',grey='#aaa9a3',steel='#885441'
const white='#f4f2e8',red='#cf3f25',orange='#f87927',glass='#455862'
export function paintFuel1b(c){
 c.save()
 c.translate(821,-4952)
 c.rotate(yaw)
 c.fillStyle='#979390'
 c.beginPath()
 c.moveTo(-13,3.19)
 for(const p of [[-10,26],[10,26],[36,17.7],[39,8],[38,4.1],[26,4.1],[22,3.19]])c.lineTo(...p)
 c.closePath();c.fill()
 c.fillStyle='#c3baab'
 c.fillRect(24,5.3,11.9,11.9)
 c.fillStyle='#7a8e50'
 c.fillRect(36,4.1,4.6,7.8)
 c.fillStyle='#eee9dc'
 for(let j=-12;j<23;j++)c.fillRect(j,3.36,.52,.33)
 for(let j=-7;j<5;j+=3)c.fillRect(j,6,.14,4.7)
 c.restore()
}

function tower(p){
 p.box(0,-.08,0,2.65,.6,.98,grey)
 p.box(0,4.16,0,2.24,7.89,.48,'#d4d5d3')
 p.box(0,3.29,0,2.32,6.05,.52,yellow)
 p.box(0,.58,0,2.34,.48,.54,red)
 p.box(0,.92,0,2.34,.23,.54,orange)
 for(const angle of [0,Math.PI]){
  const f=p.frame(0,0,0,angle)
  for(let j=-3;j<=3;j++){
   const h=1.42-Math.abs(j)*.23
   f.box(j*.22,7.06+h/2,.25,.18,h,.07,dark)
   if(Math.abs(j)<2)f.box(j*.22,7.39,.301,.18,.68,.042,yellow)
  }
  f.sign(0,6.66,.26,2.16,.53,'РОСНЕФТЬ',dark,'#d4d5d3',true)
  f.sign(0,6.04,.28,1.58,.39,'Евро-5',dark,yellow,true)
  // Leave price fields blank rather than displaying dated fuel prices.
  for(const [i,label] of ['92','95','95+','ДТ','100'].entries()){
   const y=5.52-.52*i
   f.box(0,y,.28,1.91,.48,.055,dark)
   f.sign(-.52,y,.316,.73,.4,label,white,dark,true)
   for(let j=0;j<3;j++)f.box(.15+j*.28,y,.31,.18,.048,.022,yellow)
  }
  f.sign(0,2.8,.28,1.88,.49,'PULSAR',dark,white,true)
  f.sign(0,2.14,.28,1.87,.42,'СЕМЕЙНАЯ КОМАНДА',dark,yellow,true)
  f.sign(0,1.63,.28,1.87,.42,'ТОПЛИВНЫЕ КАРТЫ',dark,yellow,true)
 }
}

function shop(p){
 p.box(0,1.38,0,9,4.28,10.5,'#c8c7c0')
 p.box(0,3.92,0,9.12,.8,10.62,yellow)
 p.box(0,4.36,0,9.48,.11,10.92,grey)
 p.part('mansard',0,4.53,0,9.36,.28,10.82,'#807e75')
 for(const a of [0,-half]){
  const f=p.frame(0,0,0,a),w=a?4.5:5.25
  f.sign(0,3.91,w+.069,4.89,.74,'МЫ РАДЫ ВАМ!',dark,yellow,true)
  for(const s of [-1,1]){
   f.box(3.94*s,3.91,w+.078,1.02,.75,.04,orange)
   f.box(4.21*s,3.91,w+.11,.49,.75,.045,red)
  }
  for(let i=-4;i<=4;i++)f.box(i,1.58,w+.015,.026,3.78,.038,grey)
  for(const x of [-2,0,2]){
   const door=x===0||!a
   f.box(x,1.56,w+.057,1.49,2.66,.13,white)
   if(a)f.box(x,door?1.56:1.82,w+.13,1.23,door?2.43:1.61,.05,glass)
   if(door)f.box(x+.49,1.38,w+.2,.057,.5,.086,dark)
   if(a)f.box(x,1.7,w+.175,1.24,.073,.058,white)
  }
 }
}

function canopy(p){
 const metal='#654437'
 p.box(0,5.81,0,23,.11,13.2,'#a58d7b')
 for(const side of [-1,1]){
  const f=p.frame(0,0,0,side===1?0:Math.PI)
  for(const y of [4.94,5.33,5.87]){
   f.box(0,y,6.6,23.14,.09,.112,steel)
   f.box(11.5,y,0,.12,.09,13.19,metal)
  }
  for(let j=-5;j<=5;j++)f.box(j*2.09,5.41,6.6,.084,.93,.11,steel)
  for(let j=-3;j<=3;j++)f.box(11.5,5.41,j*2.2,.12,.93,.12,metal)
  for(const u of [-6,6]){
   f.cyl(u,2.45,3.17,.41,6.2,grey)
   for(const y of [3.97,4.22,4.47])f.cyl(u,y,3.17,.47,.092,white)
   f.rod(u,4,3.17,u,5.61,6.4,.14,metal)
  }
 }
 for(let j=-5;j<=5;j++){
  p.box(j*2.09,5.48,0,.12,.3,13.24,metal)
  for(const side of [-1,1])p.box(j*2.09,5.26,side*3.32,.35,.1,1.2,white)
 }
}

function dispenser(p){
 p.box(0,-.06,0,5.21,.52,1.19,grey)
 p.box(0,.84,0,1.62,1.25,.73,yellow)
 p.box(0,1.75,0,1.72,.61,.76,dark)
 p.box(0,2.14,0,1.8,.17,.84,white)
 for(const s of [-1,1]){
  p.box(0,1.78,.39*s,1.08,.33,.04,'#9bb3ad')
  p.cyl(2.29*s,.62,0,.12,.89,red)
  p.cyl(2.29*s,.91,0,.122,.11,white)
  for(const i of [-1,1]){
   p.rod(.81*i,1.87,.37*s,1.14*i,.49,.51*s,.054,dark)
   p.rod(1.14*i,.49,.51*s,.74*i,.39,.51*s,.054,dark)
   p.rod(.74*i,.39,.51*s,.62*i,1.09,.45*s,.054,dark)
   p.rod(.62*i,1.09,.45*s,.53*i,1.39,.42*s,.102,i<0?'#488557':red)
  }
 }
}

export function fuel1b(art,height){
 art.identify('АЗС «Роснефть» · 1Б')
 art.level('public',830)
 const base=art.place(821,0,-4952,yaw)
 function at(u,w,a=0){
  const [x,,z]=base.world(u,0,w)
  return art.place(x,height(x,z),z,yaw+a)
 }
 tower(at(-15.2,6.3,half))
 shop(at(30,11.19,Math.PI))
 canopy(at(15.3,13.7))
 for(const w of [10.53,16.87])dispenser(at(18.14,w))
 for(let j=0;j<9;j++){
  const p=at(-13.9,8.1+j*1.88)
  p.box(0,.91,0,.09,2.36,1.91,'#b9bdbe')
  p.box(0,.93,.91,.17,2.49,.13,grey)
 }
 const sign=at(-12.19,5.58,half)
 sign.cyl(0,1.54,0,.082,3.37,grey)
 for(const [j,label] of ['5','4,5 м'].entries()){
  const y=2.19+j*.73
  sign.part('cyl',0,y,.085,.69,.076,.69,red,0,0,0,half)
  sign.part('cyl',0,y,.133,.58,.04,.58,white,0,0,0,half)
  sign.sign(0,y,.165,.47,.29,label,dark,white,true)
 }
 const stop=at(23.8,4.9,half)
 stop.cyl(0,1.24,0,.077,2.59,grey)
 stop.part('cyl',0,2.35,.081,.74,.065,.74,red,0,0,0,half)
 stop.box(0,2.35,.12,.51,.14,.024,white)
 for(let i=0;i<3;i++){
  const f=at(38,5.1+2.48*i)
  f.cyl(0,4,0,.09,8,grey)
  f.box(.61,7.22,0,1.21,1.21,.039,yellow)
  f.box(.61,6.76,0,1.21,.31,.045,orange)
 }
 for(let j=0;j<10;j++){
  const p=at(-4.5+j*2.9,4.12)
  if(j%4===0){
   p.box(0,.39,0,1.51,.71,.38,red)
   p.box(0,.11,0,1.62,.22,.59,red)
  }else{
   p.box(0,.044,0,.44,.076,.44,dark)
   p.part('spire',0,.394,0,.37,.71,.37,orange)
   p.cyl(0,.39,0,.194,.099,white)
  }
 }
 art.identify(null)
}

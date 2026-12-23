// Local +u follows the avenue south. The shopfront is the west edge of 3669.
const shop=[536,-3830,Math.atan2(28,-8)],site=[580,-3983,Math.atan2(34,-8)]
const steel='#343c40',silver='#c1c0b8',red='#b32c29',white='#f8f6eb',stone='#a59a89'

export function paintDom98(c){
 for(const [x,z,a] of [shop,site]){
  c.save()
  c.translate(x,z)
  c.rotate(a)
  if(x===shop[0]){
   c.fillStyle='#b3a999'
   c.fillRect(-14.5,-1,29,5.75)
   c.fillStyle='#ccc0ab'
   c.fillRect(-14.5,-1,29,2.86)
   c.fillStyle='#a69a8b'
   for(let i=-14;i<=14;i++)c.fillRect(i,0,.04,1.86)
  }else{
   c.fillStyle='#a3957f'
   c.fillRect(-22,-11,44,14.6)
  }
  c.restore()
 }
}

function showroom(p){
 p.box(0,4,-4.15,28.8,9.6,8.2,silver)
 p.box(0,8.83,-4.15,28.95,.13,8.34,steel)
 p.box(0,8.9,-4.15,28.43,.05,7.84,'#8a8c88')
 p.box(0,.13,.04,28.8,.63,.19,stone)
 for(let j=0;j<16;j++){
  const x=(j-7.5)*1.8
  p.box(x,3.88,0,1.8,6.9,.12,['#52656a','#495b63','#52656a','#4c5a61'][j%4])
  p.box(x-.9,4.59,.09,.065,8.32,.08,steel)
 }
 p.box(14.37,4.59,.09,.065,8.32,.08,steel)
 for(const y of [.48,2.69,3.88,5,7.29,8.77])p.box(0,y,.09,28.8,.075,.08,steel)
 for(const x of [-8.1,6.3]){
  for(const s of [-1,1]){
   p.box(x+s*.46,1.55,.12,.89,2.14,.08,'#28363a')
   p.box(x+s*.46,1.58,.17,.79,1.86,.04,'#44535a')
   p.box(x+s*.09,1.47,.22,.04,.55,.06,white)
   p.rod(x+s*1.43,1.32,.27,x+s*1.43,.98,1.55,.045,steel)
   p.box(x+s*1.43,.52,1.55,.05,.94,.05,steel)
  }
  for(let j=0;j<3;j++)p.box(x,(.44-j*.14)/2-.12,.84+j*.41,3,.68-j*.14,.45,stone)
  p.box(x,.32,.39,3,.26,.64,stone)
 }
 p.sign(6.3,3.53,.2,9,.8,'АККУМУЛЯТОРЫ',red,white,true)
 p.sign(6.3,2.93,.2,9,.43,'БАТАРЕЙКА',white,'#235199',true)
 p.sign(6.3,7.99,.21,5.65,.85,'ДОМИКС',steel,silver,true)
 p.rod(3.5,8.44,.24,6.3,8.96,.24,.16,red)
 p.rod(6.3,8.96,.24,9.1,8.44,.24,.16,red)
 p.sign(6.3,5.46,.18,4.8,.54,'ЛАМИНАТ',white,'#425257',true)
 p.sign(.9,5.46,.18,4.8,.54,'ПЛИТКА',white,'#425257',true)
}

function frameSite(p,height,art){
 // Exposed slabs, unfinished masonry and inclined glazing supports.
 for(const y of [0,4.2,8.4])p.box(0,y,-5.6,40,.37,11.2,stone)
 p.box(0,-.78,-5.6,39.8,1.5,11,'#817869')
 p.box(0,4.2,-11,40,8.4,.36,'#998e7d')
 for(let i=-4;i<=4;i++){
  for(const w of [-.3,-5.5])p.box(i*4.94,4.23,w,.44,8.47,.46,stone)
  if(i<4)p.box(i*4.94+2.47,7.68,-.1,4.94,1.32,.23,'#b5a995')
 }
 for(const x of [-19.74,8.1,19.74])p.box(x,4.62,-5.55,.39,9.44,11.33,'#b5a995')
 for(let i=-12;i<=12;i++)p.rod(i*1.62,4.1,1.12,i*1.62,8.7,.1,.11,steel)
 p.box(0,4.14,.56,39.6,.24,1.14,steel)
 // Short stepped fence sections follow the slope, rather than floating downhill.
 for(let i=-5;i<=5;i++){
  const [x,,z]=p.world(i*4,0,3.4)
  const f=art.place(x,height(x,z),z,site[2])
  f.box(0,.15,0,4.02,.78,.26,'#88715b')
  f.box(0,1.42,0,4,1.76,.105,'#784329')
  f.box(-1.96,1.18,0,.105,2.48,.18,silver)
  f.box(0,2.31,0,4,.06,.15,steel)
  for(let j=-9;j<=9;j++)f.box(j*.2,1.42,.062,.039,1.76,.051,'#925338')
 }
}

export function dom98(art,height){
 const place=([x,z,a])=>art.place(x,height(x,z),z,a)
 art.level('public',960)
 art.identify('Домикс · проспект Победы, 98')
 showroom(place(shop))
 art.identify('Строительная площадка на проспекте Победы')
 frameSite(place(site),height,art)
 art.identify(null)
}

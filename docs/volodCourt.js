// Володарского 1Б. Двор и газон перед кафе дополняют фасады volNorth.
// Шаг парковочных барьеров и границы клумб оценены по уличным видам.
const cafeAngle=Math.PI-.814
export function paintVolodCourt(c,r,real,fine){
 const [x,z]=r[3064][2].slice(-2)
 c.save()
 c.translate(x,z)
 c.rotate(-.07)
 c.fillStyle=real?'#b9a581':'#d9c8a1'
 c.fillRect(-2,-8.75,18,10.3)
 if(fine){
  c.fillStyle=real?'#a39376':'#c5b58f'
  for(let i=0;i<34;i++)c.fillRect(-2,-8.75+i*.3,18,.026)
  for(let i=0;i<30;i++)c.fillRect(-2+i*.6,-8.75,.025,10.3)
 }
 c.fillStyle='#c79547'
 for(let i=0;i<5;i++)c.fillRect(2.36+i*2.76,-8.69,.1,4.68)
 c.restore()
 c.save()
 c.translate(403.5,76)
 c.rotate(cafeAngle)
 for(const u of [-8,1.9]){
  c.fillStyle='#c5b79e'
  c.fillRect(u,7.39,6.3,1.59)
  c.fillStyle=real?'#678044':'#8fa55b'
  c.fillRect(u+.12,7.51,6.06,1.35)
 }
 c.restore()
}

export function volodCourt(art,height,r,p,b,trees){
 const [x,z]=r[3064][2].slice(-2)
 const yard=art.place(x,0,z,-.07)
 function grounded(base,u,w){
  const [a,,d]=base.world(u,0,w)
  return base.frame(u,height(a,d),w)
 }
 art.level('land',320)
 // Keep the through lane, the hotel path and the existing parked row clear.
 for(let i=0;i<4;i++){
  const f=grounded(yard,3.79+i*2.76,-6.1),red='#bc3523'
  for(const s of [-1,1]){
   f.box(s*.47,.023,0,.15,.087,.45,'#514d48')
   f.rod(s*.47,.05,0,s*.39,.52,0,.062,red)
   f.rod(s*.39,.52,0,s*.29,.61,0,.062,red)
  }
  f.rod(-.3,.61,0,.3,.61,0,.062,red)
  f.rod(0,.61,0,0,.04,.42,.06,'#933124')
 }
 for(let i=0;i<3;i++){
  const f=grounded(yard,15.73,-6.22+2*i)
  f.box(0,.72,0,.36,2.14,2.01,'#a15d41')
  f.box(0,1.8,0,.47,.11,2.01,'#c4ad92')
  if(i===2)continue
  f.box(-.96,.62,0,.97,1,1.41,'#376444')
  f.box(-.96,1.15,0,1.08,.13,1.52,'#295638')
  for(const s of [-1,1])f.cyl(-1.31,.09,s*.55,.16,.22,'#302d29')
 }
 for(let i=0;i<5;i++){
  const a=438+i*2.25,d=62.76-(a-438)*.033
  const f=art.place(a,height(a,d),d,-.033)
  f.box(0,.06,0,2.26,.45,.83,'#a47656')
  f.box(0,.3,0,2.2,.08,.72,'#614837')
  f.part('spire',0,.81,0,.79,1.1,.79,'#365838')
  for(const s of [-1,1])f.part('hedge',s*.7,.52,0,.65,.52,.58,'#739244')
 }
 const cafe=art.place(403.5,0,76,cafeAngle)
 art.level('trees',340)
 for(const u of [-7.2,-4.65,-2.5,2.6,5.1,7.5]){
  const f=grounded(cafe,u,8.1)
  f.part('hedge',0,.37,0,1.06,.95,.91,'#536e32')
  f.part('stone',.37,.44,0,.64,.69,.71,'#809f41')
 }
 art.level('land')
}

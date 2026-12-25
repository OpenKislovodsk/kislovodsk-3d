// Восточная сторона у моста. Ось фасадов направлена к центру города.
const stone='#d7b790',cream='#f4e2bf',roof='#51483e',iron='#433932',glass='#483e38'
const fronts=[[755.5,-4557.5,1.85,39,17],[753,-4594,1.86,12,14],[757.5,-4629,1.65,14,14],[777,-4611,1.89,18,24]]
export function paintPalace140(c){
 for(const [x,z,t,w,d] of fronts){
  c.save();c.translate(x,z);c.rotate(t)
  c.fillStyle='#bdac95'
  c.fillRect(-w/2-1,-d-1,w+2,d+12)
  c.fillStyle='#cfbeaa'
  c.fillRect(-3,0,6,12)
  c.restore()
 }
}
function arch(p,x,y,w,h,z){
 const r=w/2
 p.box(x,y+h/2,z,w,h,.12,glass,0,0,.65)
 for(const s of [-1,1])p.box(x+s*r,y+h/2,z+.07,.14,h,.17,cream)
 for(let i=0;i<10;i++){
  const a=Math.PI*i/10,b=Math.PI*(i+1)/10
  const u=x+r*Math.cos(a),v=x+r*Math.cos(b),k=r*Math.sin(a),l=r*Math.sin(b)
  p.box((u+v)/2,y+h+(k+l)/4,z,u-v+.012,(k+l)/2,.12,glass,0,0,.65)
  p.rod(u,y+h+k,z+.07,v,y+h+l,z+.07,.15,cream)
 }
 p.box(x,y+(h+r)/2,z+.08,.092,h+r,.07,roof)
 p.box(x,y+h,z+.09,w,.1,.07,roof)
 p.box(x,y,z+.08,w+.35,.16,.29,cream)
}
function hall(p,w,d,h){
 p.box(0,h/2-1,-d/2,w,h+2,d,stone)
 p.box(0,.05,-d/2,w+.25,1.35,d+.25,'#a48367')
 p.box(0,h,-d/2,w+.62,.38,d+.62,cream)
 p.part('mansard',0,h+1.02,-d/2,w+.61,1.86,d+.61,roof)
 for(let x=-w/2+2;x<w/2-1;x+=3.5){
  p.box(x,h*.59,-d,1.7,2.6,.16,glass,0,0,.65)
  p.box(x,h*.59-1.3,-d,2,.12,.4,cream)
 }
 for(const s of [-1,1]){
  const end=p.frame(s*w/2,0,-d/2,-s*Math.PI/2)
  for(let x=-d/2+2;x<d/2-1;x+=3.5)arch(end,x,2,1.58,2.8,.02)
 }
}
export function palace140(art,height){
 const [p,m,r,restaurant]=fronts.map(([x,z,t])=>art.place(x,height(x,z),z,t))
 art.level('public',890)
 art.identify('Дворец торжеств · проспект Победы, 140А')
 hall(p,39,17,7.45)
 // Верхний ряд стрельчатых окон и балкон над главным входом.
 p.box(0,4.54,.48,22.96,8.1,.65,'#69594b')
 for(const side of [-1,1]){
  for(const x of [5.15,7.41,9.67]){
   const u=side*x
   p.box(u,5.56,.86,1.68,2.41,.16,'#796348')
   for(const y of [5.3,6.28])p.box(u,y,.965,1.64,.09,.12,iron)
   p.box(u,5.64,.96,.085,2.58,.12,iron)
   for(const dir of [-1,1]){
    p.rod(u+dir*.88,6.72,1,u,7.9,1,.15,cream)
    p.box(u+dir*.88,5.56,1,.13,2.47,.22,cream)
   }
   for(let j=0;j<7;j++)p.box(u,6.8+j*.146,.88,1.52-j*.22,.15,.12,'#937855')
  }
  for(const x of [5.1,8.7]){
   const u=side*x
   p.box(u,2.07,.94,2.64,3.16,.19,glass)
   p.box(u,2.02,1.07,.1,3.15,.12,iron)
   p.box(u,3.48,1.07,2.64,.09,.12,iron)
  }
  p.box(side*7.4,3.95,1.94,7.15,.21,2.36,iron)
  for(const x of [4,10.8])p.cyl(side*x,1.97,2.94,.12,3.87,iron)
 }
 p.sign(-7.4,4.42,3.13,6.93,.88,'WHITE HORSE','#fff6da','#292724',true)
 p.sign(-7.4,3.81,3.14,5.16,.32,'KARAOKE BAR','#ffffff','#a37b1d',true)
 p.box(0,4.22,1.85,6.6,.24,2.28,cream)
 p.box(0,5.21,2.91,6.53,.12,.14,iron)
 for(let i=-9;i<=9;i++)p.cyl(i*.35,4.73,2.91,.1,.91,iron)
 p.box(0,9.03,.33,23,1.15,.83,stone)
 for(let i=-7;i<=7;i++)p.box(i*1.52,9.36,.33,.87,.84,.81,stone)
 for(const s of [-1,1]){
  for(const x of [13.83,17.48])arch(p,s*x,2.27,1.76,3.12,.04)

  for(const x of [3.67,11.5]){
   p.box(s*x,5,.55,.85,10.63,1.12,cream)
   p.part('pyr',s*x,11.02,.55,1.02,1.61,1.24,iron)
  }
  p.rod(0,11.55,.86,s*3.66,9.24,.86,.24,cream)
 }
 p.part('pyr',0,10,.28,7.4,3.42,.98,stone)
 p.sign(0,9.49,1,6.46,.98,'ДВОРЕЦ ТОРЖЕСТВ','#912f25',cream,true)
 arch(p,0,.85,5.89,5.66,.84)
 for(let i=-2;i<=2;i++)p.box(i*1.04,3.72,1,.12,5.62,.15,cream)
 p.box(0,3.54,1.04,6,.24,.2,cream)
 for(let i=0;i<6;i++)p.box(0,.12*i,.96+(6-i)*.23,7,.28,(6-i)*.46,'#ba9c7e')
 hall(m,12,14,5.53)
 for(let i=-1;i<=1;i++)arch(m,i*3.65,.7,2.52,2.84,.04)
 m.box(0,3.55,1.54,12.5,.26,3.4,roof)
 for(let i=-2;i<=2;i++)m.cyl(i*2.89,1.44,3,.14,4,iron)
 art.identify('Проспект Победы, 140 · соседний корпус')
 hall(r,14,14,8.22)
 for(const s of [-1,1]){
  const x=s*6.67
  r.cyl(x,5.67,0,3.21,6.71,stone)
  r.part('cup',x,2,0,3.22,1.41,3.22,stone)
  r.cyl(x,8.93,0,3.56,.32,cream)
  r.part('spire',x,10.51,0,3.83,3.03,3.83,iron)
  for(const t of [-.76,0,.76])arch(r.frame(x,0,0,t),0,4.68,.64,1.72,1.57)
  arch(r,s*4,8.24,1.16,.68,.04)
 }
 for(let i=-2;i<=2;i++){
  arch(r,i*1.94,.34,1.43,2.12,.06)
  r.box(i*1.94,5.57,0,1.79,3.46,.19,glass,0,0,.62)
  r.box(i*1.94,6.21,.13,1.78,.11,.1,roof)
 }
 r.box(0,3.42,.5,10.24,.31,1.28,cream)
 r.part('cyl',0,8.21,-.43,5.83,1,5.83,stone,0,0,0,Math.PI/2)
 arch(r,0,8.09,3.91,.42,.12)
 art.identify('Снежный барс · проспект Победы, 140')
 hall(restaurant,18,24,6.8)
 for(const x of [-7,-4.3,4.3,7]){
  restaurant.box(x,3.6,.15,2.16,4.6,.28,cream)
  restaurant.box(x,3.6,.33,1.92,4.32,.14,glass)
  for(const y of [3.05,4.73])restaurant.box(x,y,.44,1.96,.1,.1,iron)
  restaurant.box(x,3.63,.44,.08,4.32,.1,iron)
 }
 restaurant.box(0,2.12,.2,4.49,3.95,.36,glass)
 for(const x of [-2.24,0,2.24])restaurant.box(x,2.1,.45,.11,4,.17,cream)
 restaurant.box(0,4.32,1.5,6.87,.2,3.27,roof)
 for(const x of [-3.15,3.15])restaurant.cyl(x,2.08,2.98,.21,4.21,iron)
 restaurant.sign(0,4.81,3.11,6.56,.79,'СНЕЖНЫЙ БАРС',cream,iron,true)
 art.identify(null)
 art.level('public',470)
 for(let n=4490;n<=4634;n+=3){
  if(Math.abs(n-4554)<5||Math.abs(n-4591)<4||Math.abs(n-4628)<4)continue
  const x=n<4548?733+(n-4548)*.14:733+(n-4548)*.19
  const f=art.place(x,height(x,-n),-n,1.75)
  f.box(0,.13,0,3.1,.65,.31,'#a89479')
  f.box(-1.52,.87,0,.21,2.3,.22,iron)
  for(const y of [.53,1.62])f.box(0,y,0,3.1,.073,.09,iron)
  for(let i=-5;i<=5;i++)f.box(i*.253,1.07,0,.043,1.34+.25*Math.cos(i*.51),.046,iron)
  if(n%12===2)f.part('orb',-1.52,2.18,0,.45,.45,.45,'#fff0cc',0,0,1)
 }
 art.level('trees',670)
 for(let n=4492;n<=4619;n+=4){
  if(Math.abs(n-4554)<5||Math.abs(n-4591)<4||n>4577&&n<4603)continue
  const x=737+(n-4548)*(n<4548?.14:.19)
  const f=art.place(x,height(x,-n),-n)
  f.cyl(0,.96,0,.24,2.8,iron)
  if(n>4532)f.part('orb',0,2.7,0,1.97,5.48,1.97,'#385929')
  else for(let k=0;k<4;k++)f.part('spire',0,3.1+k*1.43,0,5-k,4.76,5-k,'#38583a')
 }
}

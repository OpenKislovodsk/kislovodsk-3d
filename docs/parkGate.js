// Парковый пешеход. Узор портала, глубина арки и размеры двора оценочные.
const {PI,sin,cos,atan2}=Math
const white='#f6f0de',blue='#347ead',iron='#282f32',stone='#c2a47d'
export function prepareParkGate(city){
 const a=city.b[15472][5]
 if(a[0]===9)for(let i=0;i<a.length;i+=2)a[i]+=3.7
}
export function paintParkGate(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const asphalt=real?'#777472':'#858483'
 line([-143,714,-142,729],13,asphalt)
 line([-140,728,-140,750],12,asphalt)
 line([-141,718,-130,717,-130,704,-120,704],7.5,asphalt)
 line([-130,717,-125,717],4.4,'#a8a091')
 line([-141,718,-154,715],8.2,'#b79c86')
 line([9,886,16,896,38,924],4.32,asphalt)
 line(r[388][2],5.55,'#959086')
 if(fine){
  line([9.7,885.5,16.76,895.4,38.77,923.4],.097,'#e1ddcf')
  for(let i=0;i<8;i++)line([-140,728.92+i*2.86,-134.33,728.92+i*2.86],.094,'#e5e2d4')
  for(let i=0;i<23;i++)line([-141.6-i*.52,714.1-i*.12,-143.45-i*.52,721.5-i*.12],.038,'#826c55')
 }
 c.restore()
}
function leaf(f){
 for(const u of [-1.08,-.98,.98,1.08])f.box(u,1.14,0,.051,2.26,.052,iron)
 for(const y of [.12,.23,1.13,2.19])f.box(0,y,0,2.18,.047,.066,iron)
 for(const s of [-1,1]){
  for(const h of [2.18,2.34])f.rod(s*1.08,h,0,0,h+.81,0,.06,iron)
  for(let j=0;j<4;j++){
   const x=s*.49,y=.19+j*.49
   for(const k of [-1,1]){
    f.rod(x,y,0,x+.46*k,y+.245,0,.04,iron)
    f.rod(x+.46*k,y+.245,0,x,y+.49,0,.04,iron)
   }
  }
 }
 f.box(0,1.54,0,.054,2.91,.055,iron)
}
export function parkGate(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',575)
 for(const s of [-1,1]){
  const post=at(-130+3.4*s,712.78)
  post.box(0,1.18,0,.69,3.45,.69,stone)
  post.box(0,2.92,0,.79,.18,.79,white)
  post.cyl(0,3.08,0,.24,.24,iron)
  post.part('cup',0,3.31,0,.35,.42,.35,'#ebd89f',0,0,1)
  post.part('spire',0,3.66,0,.5,.33,.5,iron)
  leaf(post.frame(-s*.34,0,1.33,PI/2))
 }
 for(let i=0;i<5;i++){
  const g=at(-135-i*1.77,712.68)
  g.box(0,-.12,0,1.82,1.46,.31,'#875b48')
  g.box(0,.65,0,1.83,.15,.37,white)
  for(const h of [.79,1.77])g.box(0,h,0,1.8,.048,.04,iron)
  for(let j=-4;j<=4;j++)g.cyl(j*.19,1.29,0,.04,1.29,iron)
 }
 const bench=at(-122.18,719,PI)
 for(const u of [-1,1])bench.box(u,.23,0,.1,.65,.57,iron)
 for(let j=0;j<4;j++)bench.box(0,.48,-.24+j*.15,2.45,.088,.12,'#276345')
 for(let j=0;j<3;j++)bench.box(0,.68+j*.15,-.26,2.45,.125,.08,'#276345')
 // Лазурная мозаика в простенках над проходом.
 const g=at(-120.9,698.8)
 for(const s of [-1,1]){
  const u=s*4.68
  g.box(u,3.68,0,1.39,9.29,2.21,white)
  g.box(u,.36,0,1.62,1.1,2.54,'#878782')
  g.box(u,4.65,1.12,.86,7.37,.062,blue)
  for(let j=0;j<9;j++)for(const a of [-1,1]){
   const y=1+j*.77
   g.rod(u,y,1.17,u+a*.37,y+.38,1.17,.075,white)
   g.rod(u+a*.37,y+.38,1.17,u,y+.77,1.17,.075,white)
  }
 }
 g.box(0,6.61,0,10.86,3.55,2.17,white)
 g.box(0,8.47,0,11.42,.29,2.83,white)
 for(let j=-1;j<=1;j++){
  g.box(j*2.52,6.65,1.1,1.91,2.85,.055,'#c3d8dc')
  for(let i=-4;i<=4;i++)for(const s of [-1,1])g.box(j*2.52+i*.18,6.65,1.17,.051,2.76,.048,white,0,s*.126)
 }
 g.part('orb',0,8.57,0,4.38,3.35,2.76,'#227ba5')
 for(let i=-6;i<=6;i++)g.rod(i*.314,8.57,1.34*Math.sqrt(1-(i/7)**2),0,10.22,0,.052,white)
 g.cyl(0,10.37,0,.084,.76,'#b78f42')
 const face=at(-135.1,701.63)
 face.sign(0,13.6,.68,10.4,1.12,'УЗБЕКИСТОН','#146e46',white)
 for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)face.box(i*1.96+j%2*.42,.25+j*.42,.06,1.9,.38,.24,'#828381')
 // Южный поворот, карниз, водосток и выпуклое дорожное зеркало.
 const t=atan2(28,22),shed=at(32.7,900,t)
 shed.box(0,1.03,0,21,4.26,7.1,'#e7d5ae')
 shed.box(0,.02,0,21.1,1.06,7.2,'#918578')
 for(const s of [-1,1]){
  shed.box(0,3.98,1.94*s,21.6,.19,4.35,'#756a62',0,0,0,s*.46)
  for(let j=0;j<10;j++)shed.box(s*10.53,3.23+.18*j,0,.13,.21,7.04-.7*j,'#684833')
  shed.cyl(s*10.45,1.63,3.66,.146,3.57,'#594b41')
 }
 const bend=at(16,896,t)
 for(let i=0;i<12;i++){
  const x=16+cos(t)*(i*3+1.5)-sin(t)*3.65,z=896+sin(t)*(i*3+1.5)+cos(t)*3.65
  const wall=at(x,z,t)
  wall.box(0,1.09,0,3.09,4.15,.39,'#ad9f87')
  wall.box(0,3.19,0,3.15,.14,.48,'#817869')
  if(i%3===1)wall.part('hedge',0,3,0,3.72,2.35,1.73,'#506637')
 }
 const mirror=bend.frame(3.9,2.33,3.29,PI-.64)
 mirror.part('cyl',0,0,0,.81,.13,.81,'#bb4938',0,0,0,PI/2)
 mirror.part('orb',0,0,.075,.71,.71,.19,'#acbec8')
}

import {bench,lamp} from './kurortNorth.js?v=2'
// Ось продолжает верхнюю аллею. n растёт на север, w — на восток от оси.
const {PI,cos,sin,abs,hypot,atan2}=Math
const angle=-PI/2-.04
const walks=[[105,323],[350,450]]
const beds=[
 [110,135,'roses'],[140,158,'roses'],[163,191,'loops'],[196,217,'loops'],
 [222,249,'red'],[272,295,'palm'],[299,319,'spiral'],
 [357,381,'yellow'],[388,414,'ribbons'],[421,448,'red']
]
const trunks=[114,124,134,144,154,164,174,184,194,204,214,224,234,244,274,284,294,304,314,361,371,381,391,401,411,424,434,444]
const seats=[118,147,167,198,218,238,278,298,318,365,385,405,428]
const lights=[129,149,169,189,209,229,249,270,289,309,357,377,397,417,437]
// Свободные места на восточной стороне под киоски и подходы.
const occupied=(s,n)=>s>0&&[236,400,424].some(k=>abs(n-k)<4.5)
const scarlet='#c52f39',cream='#f7e4c7',pink='#ed8496',gold='#fec44a'

// Общая схема посадки для наземной текстуры и объёмных цветов.
function flowers(emit){
 for(const [a,b,type] of beds){
  for(let n=a+2;n<=b-2;n+=.84)for(let j=-4;j<=4;j++){
   const w=j*.81,u=n-(a+b)/2
   let col=(j+Math.floor(n))%2?scarlet:'#e34236'
   if(type==='loops'&&abs(abs(w)-1.55-1.24*sin(n*.77))<.46)col=cream
   if(type==='roses'&&j%2)continue
   if(type==='roses'&&j%4)col=pink
   if(type==='yellow')col=j%3?gold:'#ffdd7a'
   if(type==='spiral'){
    const x=u*.44,r=hypot(w,x)
    if(r>3.67||cos(3.8*r-atan2(w,x))<-.25)continue
    col=r<2.7?pink:cream
   }
   if(type==='ribbons')col=[pink,cream,gold][Math.floor(10+w+.81*cos(n*.6))%3]
   if(type==='palm'&&hypot(n-285,w)<1.2)continue
   emit(n,w,col)
  }
 }
}
export function paintKurortBeds(c){
 c.save()
 c.translate(-257,-500)
 c.rotate(angle)
 function strip(n,w,l,d,col){
  c.fillStyle=col
  c.fillRect(n-500,w-d/2,l,d)
 }
 const t=c.getTransform?.()
 const close=t&&hypot(t.a,t.b)>6
 for(const [a,b] of walks){
  strip(a,0,b-a+.08,31,'#dec59f')
  for(const s of [-1,1]){
   const w=s*8.95
   strip(a,w,b-a+.08,6.16,'#ba9285')
   for(const edge of [-1,1]){
    strip(a,w+edge*2.65,b-a,.46,'#dfbc90')
    strip(a,w+edge*2.65,b-a,.24,'#e1d4ba')
   }
   for(let n=a;n<b;n+=11){
    const l=Math.min(9.7,b-n)
    strip(n,w,l,1.86,'#e5c598')
    strip(n+.39,w,l-.78,.32,'#e5d7b9')
    strip(n,w,.27,6.1,'#e7d8bf')
   }
   if(close){
    for(let k=-10;k<=10;k++)strip(a,w+.29*k,b-a,.019,'#88694a60')
    for(let n=a;n<b;n+=.58)strip(n,w,.018,6,'#88694a54')
   }
  }
 }
 for(const s of [-1,1])for(const n of trunks)if(!occupied(s,n))strip(n-1,s*13,2,1.62,'#708342')
 for(const [a,b] of beds){
  strip(a,0,b-a,11.76,'#738e48')
  if(close&&b-a>=24)strip(a+1.5,0,b-a-3,7.25,'#74533b')
 }
 flowers((n,w,col)=>strip(n-.43,w,.86,.82,col))
 c.restore()
}
function palm(p){
 p.cyl(0,.83,0,.34,1.75,'#82552e')
 for(let i=0;i<13;i++){
  const q=p.frame(0,0,0,i*PI*2/13)
  const h=2.24+.28*sin(3*i)
  q.rod(0,1.53,0,1.14,h,0,.072,'#788c35')
  for(let j=0;j<4;j++)for(const s of [-1,1]){
   q.part('hedge',.69+j*.27,h-.13*(j-1)**2,s*.16,.79,.11,.32,i%2?'#537731':'#789736',s*.59,.3-.26*j)
  }
 }
}
function topiary(p){
 p.part('cup',0,.44,0,1.22,.94,1.22,'#d6bda1')
 p.cyl(0,.85,0,1.33,.17,'#efe1ca')
 p.cyl(0,1,0,.22,.4,'#694934')
 p.part('orb',0,1.5,0,1.22,1.34,1.22,'#395f28')
 p.part('spire',0,2.46,0,1.23,2.35,1.23,'#497329')
}
function boulevardPoint(n,w){
 return [-257+(n-500)*cos(angle)-w*sin(angle),-500+(n-500)*sin(angle)+w*cos(angle)]
}

export function boulevardSeats(){
 return [-1,1].flatMap(s=>seats.filter((n,i)=>i%2===+(s===1)&&!occupied(s,n)).map(n=>{
  const turn=angle+(s>0?PI:0),[x,z]=boulevardPoint(n,12.55*s)
  return [x,z,-turn]
 }))
}

export function kurortBeds(art,height){
 function at(n,w,turn=0){
  const [x,z]=boulevardPoint(n,w)
  return art.place(x,height(x,z),z,angle+turn)
 }
 art.level('trees',720)
 for(const s of [-1,1])for(const n of trunks){
  if(occupied(s,n))continue
  const p=at(n,13*s)
  p.cyl(0,1.51,0,.29,3.13,'#624931')
  for(let i=0;i<6;i++){
   const x=.92*cos(i*PI/3),z=.92*sin(i*PI/3)
   p.rod(0,1.94,0,x,3.13,z,.11,'#624931')
   p.part('hedge',x,3.63+.18*cos(n+i),z,2.46,2.9,2.42,i%2?'#577936':'#628a38')
  }
  p.part('hedge',0,4.47,0,3.01,2.31,3,'#74993f')
 }
 art.level('land',630)
 for(const s of [-1,1]){
  for(const n of seats)if(!occupied(s,n))bench(at(n,12.55*s,s>0?PI:0))
  for(const w of [5.6,8.95,12.3])topiary(at(352,w*s))
  for(const w of [2.2,5.6,12.3])topiary(at(321.5,w*s))
  for(const w of [-2,2])bench(at(160.5+s*.49,w,-s*PI/2))
 }
 for(const [a,b,type] of beds)for(const s of [-1,1]){
  for(let n=a+1;n<=b;n+=2){
   at(Math.min(n,b-.5),s*5.84).box(0,.037,0,Math.min(2,b-n+1)+.012,.18,.16,'#aa957f')
   if(type==='roses'||type==='yellow')at(Math.min(n,b-.5),s*4).box(0,.21,0,Math.min(2,b-n+1)+.02,.57,.56,'#416d2d')
  }
  for(const n of [a+1.3,b-1.3])at(n,s*4.88).part('orb',0,.59,0,1.54,1.53,1.54,'#486f26')
 }
 palm(at(285,0))
 art.level('land',390)
 flowers((n,w,col)=>at(n,w).part('hedge',0,.19,0,1.15,.48+.1*sin(n+w),1.07,col))
 art.level('lamps',630)
 for(const s of [-1,1])for(const n of lights)if(!occupied(s,n))lamp(at(n,12.5*s))
}

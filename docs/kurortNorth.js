// Курортный бульвар, верхняя аллея. u increases northwards, w eastwards.
const {PI,sin,cos}=Math
const angle=-PI/2-.04,iron='#303237',wood='#7e4931'
const beds=[[457,475],[479,498],[502,529],[533,547],[551,563]]
const trunks=[459,470,484,494,505,515,525,541,555]

// Один рисунок на обеих аллеях. Поперечные полосы образуют проходы между клумбами.
export function paintAlleys(c,start,end){
 const t=c.getTransform?.()
 const close=t&&Math.hypot(t.a,t.b)>6
 const length=end-start
 function band(w,d,color){
  c.fillStyle=color
  c.fillRect(start-500,w-d/2,length,d)
 }
 band(0,31,'#dfc5a2')
 for(const s of [-1,1]){
  const w=s*8.95
  band(w,6.16,'#bd9589')
  band(w,2.28,'#e4c694')
  for(const edge of [-1,1]){
   band(w+edge*1.47,.53,'#d9cdb9')
   band(w+edge*2.54,.32,'#ead7ad')
  }
  if(close){
   for(let j=-10;j<=10;j++)band(w+j*.29,.016,'#795c4740')
   c.fillStyle='#795c4738'
   for(let n=start;n<end;n+=.58){
    for(let j=-10;j<10;j++)c.fillRect(n-500+(j%2)*.145,w+j*.29,.017,.29)
   }
  }
 }
}
// Перед витринами и на поперечном проходе к памятнику лежит мелкая
// прямоугольная брусчатка. Сохраняем полосы основной аллеи и газоны.
export function paintShopSquare(c){
 c.save()
 c.translate(-281,-449)
 c.rotate(-.04)
 const t=c.getTransform?.()
 const close=t&&Math.hypot(t.a,t.b)>6
 for(const [x,z,w,d] of [[-22,-12,27,32],[-14,-78,19,66],[5,-78,3,95],[39,-73,8,97]]){
  c.fillStyle='#b8aa9c'
  c.fillRect(x,z,w,d)
  if(!close)continue
  c.fillStyle='#6755484d'
  for(let row=0;row<d/.24;row++){
   const y=z+row*.24
   c.fillRect(x,y,w,.012)
   for(let u=.19+(row%2)*.22;u<w;u+=.44)c.fillRect(x+u,y,.013,.24)
  }
 }
 c.restore()
}
export function paintKurortNorth(c){
 c.save()
 c.translate(-257,-500)
 c.rotate(angle)
 function rect(n,w,l,d,col){
  c.fillStyle=col
  c.fillRect(n-500,w-d/2,l,d)
 }
 paintAlleys(c,450,565)
 for(const s of [-1,1]){
  for(const n of trunks)rect(n-1,s*12.98,2,1.62,'#708342')
  for(const n of [462,491,519,544,559]){
   rect(n,s*11.78,1.8,.49,'#453e37')
   for(let j=0;j<15;j++)rect(n+.04+j*.12,s*11.78,.033,.49,'#ad9b8f')
  }
 }
 for(const [a,b] of beds){
  rect(a,0,b-a,11.76,'#738e48')
  rect(a+1.6,0,b-a-3.2,7.22,a===479?'#765942':'#a83639')
  if(a!==479)for(let i=a+2;i<b-2;i+=.55){
   for(const s of [-1,1]){
    rect(i,s*(1.94+1.25*sin(i*1.17)),.6,.58,'#e3dbc2')
    rect(i,s*3.37,.6,.25,'#e28a76')
   }
  }
 }
 for(const [a,b] of beds.slice(1))rect(a-2.4,0,.32,30.9,'#e4d9c2')
 c.restore()
}
export function bench(p,hasSitter=false){
 if(hasSitter)p.seat(0,.5085,.032)
 for(let i=-2;i<=2;i++)p.box(0,.48,i*.1,2.12,.057,.089,wood)
 for(let i=0;i<4;i++)p.box(0,.63+i*.095,-.23-i*.027,2.12,.076,.06,wood)
 for(const s of [-.86,.86]){
  p.rod(s,.03,-.23,s,.71,.22,.055,iron)
  p.rod(s,.03,.23,s,.97,-.34,.055,iron)
  p.rod(s,.71,-.22,s,.71,.24,.055,iron)
  p.part('orb',s,.7,.22,.1,.1,.1,iron)
 }
 p.cyl(1.51,.32,0,.39,.67,iron)
 p.cyl(1.51,.65,0,.43,.04,'#a38253')
}
export function lamp(p){
 p.cyl(0,.43,0,.29,.91,iron)
 p.cyl(0,2,0,.12,3.9,iron)
 for(const side of [-1,0,1]){
  const y=side?3.37:3.95,x=.48*side
  if(side)p.rod(0,2.87,0,x,y,0,.077,iron)
  p.part('cup',x,y+.25,0,.34,.51,.34,'#ffedbd',0,0,.89)
  p.part('pyr',x,y+.64,0,.49,.27,.49,iron,PI/4)
  p.cyl(x,y+.81,0,.044,.18,iron)
  for(const s of [-1,1])p.rod(x+.1*s,y,0,x+.17*s,y+.5,0,.028,iron)
 }
}
export function kurortNorth(art,height){
 function at(n,w,turn=0){
  const x=-257+(n-500)*cos(angle)-w*sin(angle),z=-500+(n-500)*sin(angle)+w*cos(angle)
  return art.place(x,height(x,z),z,angle+turn)
 }
 art.level('land',630)
 for(const s of [-1,1]){
  for(const n of [465,489,512,536,560])bench(at(n,12.55*s,s>0?PI:0))
  for(const n of [461,481,509,522,544,558])lamp(at(n,12.5*s))
  for(const n of trunks){
   const p=at(n,12.98*s)
   p.cyl(0,1.5,0,.26,3.2,'#624d37')
   for(let j=0;j<6;j++){
    const a=j*PI/3,x=cos(a)*.81,z=sin(a)*.81
    p.rod(0,1.87,0,x,3,z,.084,'#624d37')
    p.part('hedge',x,3.52+.2*sin(n+j),z,2.28,2.85,2.19,j%2?'#547a2d':'#628a38')
   }
   p.part('hedge',0,4.45,0,2.63,1.97,2.65,'#74993f')
  }
 }
 art.level('land',480)
 for(const [a,b] of beds){
  for(const s of [-1,1]){
   for(let i=a;i<b;i++){
    at(i+.5,s*5.86).box(0,.045,0,1.018,.17,.15,'#a5917a')
    if(a===502&&i>a&&i<b-1)at(i+.5,s*3.87).box(0,.26,0,1.04,.62,.59,'#335b26')
   }
   for(const i of [a+1.48,b-1.48]){
    const p=at(i,s*4.87)
    p.cyl(0,.51,0,.13,1.22,'#664c33')
    p.part('orb',0,1.14,0,1.37,1.8,1.37,'#49701e')
    p.part('ringRoof',0,1.97,0,1.37,1.79,1.37,'#49701e')
    p.part('orb',0,2.82,0,.53,.34,.53,'#527929')
   }
  }
  if(a===479)continue
  for(let i=a+2;i<b-2;i+=.68)for(const s of [-1,1]){
   const h=s*(1.94+1.25*sin(i*1.17))
   at(i,h).part('hedge',0,.17,0,.82,.38,.72,'#e8dfc6')
   for(const w of [.68,2.63])if(Math.abs(Math.abs(h)-w)>.57){
    at(i,s*w).part('hedge',0,.18,0,.91,.45,1.25,i%2>1?'#bb232f':'#e0443a')
   }
  }
 }
 const p=at(489,0)
 p.cyl(0,.68,0,.36,1.49,'#755533')
 for(let i=0;i<16;i++){
  const q=p.frame(0,0,0,i*PI/8)
  q.box(1.77,.24,0,.45,.59,.74,'#456829')
  q.rod(0,1.28,0,.77,2.05,0,.065,'#648137')
  q.part('hedge',1.02,2.02+.17*sin(i*3),0,1.14,.21,.69,i%2?'#779636':'#5b7b27',0,-.31)
 }
}

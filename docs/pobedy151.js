import {crossing} from './liebknecht.js?v=21320'
import {busSign} from './stops45.js?v=2'

// Keep the deck off the ground-level footpath and pedestrian networks.
export function liftPaths151(map){
 map.p=map.p.filter(([,,a])=>a.at(-2)!==614||a.at(-1)!==-4080||
  ![579,639,614].includes(a[0]))
}

// Average of the two carriageways north of Chapaeva.
export function edge151(r,n,w){
 const i=n<4030?239:n<4080?1799:n<4093?1798:n<4122?1797:n<4144?1134:1135
 const a=n>4411?[682,-4411,689,-4431,703,-4480]:r[i][2]
 let j=2
 while(j<a.length-2&&-a[j+1]<n)j+=2
 const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],t=Math.atan2(dz,dx)
 return [a[j]-(n+a[j+1])*dx/dz-w*Math.sin(t),-n+w*Math.cos(t),t]
}
function gap(n,s){
 return s<0?[3980,4116,4138,4169,4192,4209,4231,4351].some(x=>Math.abs(x-n)<6):
 n<4008||n>4020&&n<4149||Math.abs(n-4255)<6||Math.abs(n-4351)<6||Math.abs(n-4411)<10
}
export function paint151(c,r,asphalt='#66686b'){
 function strip(n,w,l,d,col){
  const [x,z,t]=edge151(r,n,w)
  c.save();c.translate(x,z);c.rotate(t);c.fillStyle=col
  c.fillRect(-l/2,-d/2,l,d);c.restore()
 }
 for(const s of [-1,1])for(let n=3999;n<4466;n+=2){
  if(gap(n,s)||n>4224&&n<4310)continue
  strip(n,s*(n<4420?6.53:7.63),2.11,.26,n%4===1?'#343435':'#f6f5ed')
 }
 for(const n of [4133,4381,4449]){
  strip(n,5.84,1.25,.58,'#4b4743')
  for(let i=-5;i<=5;i++)strip(n+i*.103,5.84,.037,.58,'#979391')
 }
 strip(4220,-21.5,22,29,'#b7ad9f')
 strip(4223,11,49,8.7,'#c5b49d')
 strip(4279,12,38,11.2,'#bfb3a5')
 strip(4321,12,37,9.9,'#cebba8')
 strip(4016,10.5,21,4.7,'#bdb3a4')
 // Keep the inner edge strokes from crossing at the fork.
 for(let n=4417;n<=4433;n++){
  strip(n,0,1.1,3.9,asphalt)
  for(const s of [-1,1])strip(n,s*(.15+.046*(n-4417)),1.09,.15,'#f9f6ea')
 }
}
function shops(art,height,r){
 const white='#eee7d7',steel='#4d5354',glass='#344954',wine='#762c27'
 function front(n,w,turn=0){
  const [x,z,t]=edge151(r,n,w)
  return art.place(x,height(x,z),z,t+turn)
 }
 art.level('public',910)
 art.identify('Торговый центр · проспект Победы, 124Б')
 // The eastern row faces west. Local X runs south.
 const p=front(4280,15.1,Math.PI)
 p.box(0,2.87,-17,37,9.64,33.8,white)
 p.box(0,7.16,0,37.4,1.17,.56,wine)
 p.box(0,7.81,-16.75,37.5,.17,34.1,steel)
 for(let i=-5;i<=5;i++){
  const x=i*3.32
  for(const y of [1.59,4.99]){
   p.box(x,y,0,3.12,2.66,.17,glass,0,0,1)
   for(const u of [-.83,0,.83])p.box(x+u,y,.13,.062,2.68,.076,white)
   p.box(x,y+.68,.13,3.15,.067,.08,white)
  }
  p.box(x,3.09,.52,3.34,.18,1.27,'#a8a492')
 }
 for(const [u,title] of [[-11,'Сумочка'],[0,'ЦВЕТОК'],[10,'МЕБЕЛЬ']]){
  p.sign(u,3.57,.13,5,.78,title,white,wine,true)
  p.box(u,1.43,.21,1.69,2.81,.24,steel)
  for(const s of [-1,1])p.box(u+s*.4,1.42,.35,.73,2.42,.09,glass)
 }
 p.sign(0,7.16,.32,9,.93,'ТОРГОВЫЙ ЦЕНТР',white,wine,true)
 for(let i=0;i<20;i++){
  const u=9+i*.28,h=.17*(i+1)
  p.box(u,h/2,1.3,.29,h,1.55,'#ada598')
  if(i%3===0)p.cyl(u,h+.47,2,.056,.97,wine)
 }
 p.rod(9,1.12,2,14.39,4.37,2,.075,wine)
 p.box(15.5,3.31,1.3,2.2,.18,1.55,'#ada598')
 art.identify('Продукты · проспект Победы')
 const q=front(4239,12.9,Math.PI)
 q.box(0,2.73,-5.6,12.3,9.2,11.1,'#b8b4ad')
 q.box(0,1.41,0,12,3.17,.23,glass,0,0,1)
 for(let i=-5;i<=5;i++)q.box(i*1.14,1.51,.16,.08,3.1,.13,steel)
 q.box(0,3.41,.07,12.5,.87,.4,'#312e30')
 q.sign(0,3.4,.31,7.7,.8,'ПРОДУКТЫ   24/7',white,'#312e30',true)
 for(let i=-3;i<3;i++){
  const x=i*2.02
  q.rod(x,3.9,.09,x+2,7.19,.09,.12,steel)
  q.rod(x,7.19,.09,x+2,3.9,.09,.12,steel)
 }
 art.identify('Торговый ряд · Победы, 155')
 const f=art.place(596.5,height(596.5,-4220),-4220,Math.atan2(-23,7))
 f.box(0,3.52,-11,23.8,11.5,22.4,'#e7d4af')
 f.box(0,8.69,.27,24.2,1.33,.45,steel)
 f.sign(0,8.68,.55,5.3,1.21,'YOKO',white,steel,true)
 for(let i=-3;i<=3;i++){
  const x=i*3.3
  for(const y of [1.71,5.9]){
   f.box(x,y,.27,3.17,3.22,.16,glass,0,0,1)
   f.box(x,y,.39,.09,3.22,.09,white)
   f.box(x,y+.7,.39,3.17,.09,.09,white)
  }
 }
 f.sign(-5,3.83,.42,9,.79,'Совкомбанк',white,'#324282',true)
 f.sign(5,3.83,.42,8,.79,'АптекаПлюс',white,'#36843c',true)
 art.identify(null)
}
export function bays151(r){
 const rows=[]
 for(const [n,w] of [[4213,-22],[4216,-22],[4222,-22],[4225,-22],[4268,10],[4271,10],[4277,10],[4283,10],[4292,10]]){
  const [x,z,a]=edge151(r,n,w)
  rows.push([x,z,-a+(w<0?0:Math.PI),0])
 }
 return rows
}

export function pobedy151(art,height,r){
 shops(art,height,r)
 const half=Math.PI/2
 function at(n,w,turn=0){
  const [x,z,t]=edge151(r,n,w)
  return art.place(x,height(x,z),z,t+turn)
 }
 art.level('public',530)
 for(const [lo,hi,s] of [[4008,4021,1],[4032,4063,-1],[4151,4197,1],[4176,4187,-1],[4247,4260,-1]]){
  for(let n=lo;n<=hi-2.5;n+=2.5){
   const p=at(n,s*6.84)
   for(const x of [0,2.59])p.box(x,.46,0,.077,1.1,.077,'#8a867e')
   for(const y of [.83,.95])p.box(1.3,y,0,2.6,.056,.06,'#999790')
   for(const y of [.12,.82])p.rod(0,y,0,2.59,.94-y,0,.039,'#9d9b92')
   p.part('orb',1.3,.47,0,.13,.13,.08,'#bab8ad')
  }
 }
 for(let n=4425;n<4466;n+=2){
  const p=at(n,12.3)
  for(let j=0;j<12;j++)p.box(j*.174,.51,0,.035,1.13,.044,'#393e38')
  for(const y of [.16,.97])p.box(1.03,y,0,2.11,.05,.065,'#353e32')
 }
 for(const [n,s] of [[4214,1],[4265,-1]])busSign(at(n,s*7.49,s*half))
 for(const [n,s] of [[4240,1],[4246,-1]])crossing(at(n,s*7.5,s*half))
 for(const [n,s] of [[4011,1],[4131,1],[4178,1],[4311,1],[4376,1],[4394,1],[4436,-1]]){
  const p=at(n,s*(n>4420?8.3:7.28),s*half)
  p.cyl(0,1.49,0,.067,3.38,'#777772')
  if(n===4178||n===4311||n===4376){
   for(const [z,d,col] of [[.07,.81,'#bd3025'],[.13,.65,'#fff']])p.part('cyl',0,2.83,z,d,.08,d,col,0,0,0,half)
   p.sign(0,2.83,.18,.47,.34,'40','#222','#fff',true)
  }else{
   for(const [z,d,col] of [[.07,.71,'#fff'],[.13,.55,'#e9a632']])p.part('box',0,2.84,z,d,d,.07,col,0,Math.PI/4)
   if(n===4436||n===4131){
    p.part('cyl',0,2.01,.09,.72,.09,.72,'#2365aa',0,0,0,half)
    p.box(0,2.01,.15,.066,.44,.04,'#fff')
    for(const s of [-1,1])p.rod(0,2.23,.15,s*.13,2.08,.15,.064,'#fff')
   }
  }
 }
 for(let n=4152;n<4200;n+=3){
  const p=at(n,12.5)
  p.box(0,.88,0,3.16,2.21,.21,n<4177?'#a7a69a':'#954e30')
  p.box(-1.5,.94,0,.24,2.4,.32,'#867e73')
 }
 art.level('trees',790)
 for(const s of [-1,1])for(let i=0;i<57;i++){
  const n=4002+i*8.22+s*1.6+Math.sin(1.83*i)
  if(gap(n,s)||n>4196&&n<(s<0?4359:4301)||n>4054&&n<4148||
     s<0&&n>=4120&&n<=4181||n>4397&&n<4415)continue
  const p=at(n,s*(n>4420?9.12:7.93))
  const h=6.43+.56*(i%5)
  p.cyl(0,h*.33-.2,0,.41,h*.66+.4,'#604d3c')
  for(let k=0;k<7;k++){
   const a=i+k*2.4,x=2.11*Math.cos(a),z=2.11*Math.sin(a),y=h+.83*(k%3)
   p.rod(0,h*.53,0,x,y,z,.17,'#604b37')
   p.part('hedge',x,y,z,5,5.22,4.96,['#496832','#65853a','#6b9144','#557635'][(i+k)%4])
   if(i%3===0)for(let b=-1;b<=1;b++){
    const v=a+b*.31
    p.part('spire',3.95*Math.cos(v),y+.73+b*.48,3.95*Math.sin(v),.245,.54,.245,'#f2e5bc')
   }
  }
 }
 for(const n of [4152,4163,4174]){
  const p=at(n,16.7)
  p.cyl(0,2.2,0,.4,5.3,'#624c36')
  for(let i=0;i<8;i++){
   const w=6.6-i*.73
   p.part('spire',0,2.94+i*1.06,0,w,4.3,w,['#365951','#4a6e60','#41625f'][i%3])
  }
 }
}

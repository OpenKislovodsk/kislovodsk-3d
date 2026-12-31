import {crossing} from './liebknecht.js?v=21320'

// Along the avenue towards the north, then east, from the surveyed zebra.
const angle=-1.3258,pi=Math.PI,iron='#544440',cream='#ece1c4',glass='#455867'
export function paintApproaches(c){
 c.save()
 c.translate(-49,-1639)
 c.rotate(angle)
 // Follow the crossfall instead of suspending flat boxes over the slope.
 c.fillStyle='#f0ecdf'
 c.fillRect(-4.88,0,.36,6.08)
 c.fillRect(4.52,-6.08,.36,6.08)
 c.fillStyle='#c9bba3'
 c.fillRect(-21,-21,24,14.6)
 c.fillRect(-7,-40,6,22)
 c.fillRect(0,-12,31,3)
 c.fillRect(-2,6.4,5,19)
 c.fillRect(-10,9,8,16)
 c.fillRect(2,7.8,25,6.3)
 c.fillStyle='#b7a489'
 for(let i=-20;i<2;i+=2)for(let j=-20;j< -7;j+=2){
  c.fillRect(i,j,1.54,1.54)
  c.fillStyle='#d4c4aa'
  c.fillRect(i+.16,j+.16,1.22,1.22)
  c.fillStyle='#b7a489'
 }
 c.restore()
}

function shoppingRow(p,width,depth,n,names,base){
 const dx=width/n
 p.box(0,1.14,-depth/2,width,5.78,depth,base)
 p.box(0,4.03,-depth/2,width+.37,.26,depth+.42,iron)
 p.box(0,4.2,-depth/2,width+.41,.11,depth+.46,'#918578')
 for(let i=0;i<n;i++){
  const f=p.frame((i-(n-1)/2)*dx,0,0)
  f.box(0,1.76,.05,dx-.32,2.84,.12,glass)
  for(let j=-2;j<=2;j++)f.box(j*(dx-.36)/4,1.76,.14,.071,2.88,.09,iron)
  f.box(0,2.64,.16,dx-.26,.085,.08,iron)
  f.box(.21,1.56,.22,.04,.51,.06,cream)
  f.box(0,3.62,.51,dx,.77,1.16,base)
  if(names[i])f.sign(0,3.61,1.105,dx-.15,.65,names[i],cream,base,true)
  for(let j=0;j<3;j++)f.box(0,.22-j*.15,.31+j*.32,dx,1,.34,'#b6aa98')
  f.cyl(-dx/2+.15,1.54,.72,.29,3.61,cream)
 }
}

function businessCentre(p,width,depth,n){
 const roof='#854f43',stone='#976954'
 p.box(0,3.38,-depth/2,width,11.5,depth,'#e6d7ad')
 p.box(0,-.46,-depth/2,width+.12,4.21,depth+.11,stone)
 p.box(0,1.66,-depth/2,width+.25,.16,depth+.25,cream)
 p.box(0,9.15,-depth/2,width+.62,.22,depth+.67,roof)
 const dx=width/n
 for(let i=0;i<n;i++){
  const f=p.frame((i-(n-1)/2)*dx,0,0)
  const arch=i%3===0
  const w=arch?2.48:1.41
  for(const y of [3.34,6.87]){
   f.box(0,y,.079,w+.19,2.53,.15,cream)
   f.box(0,y,.185,w,2.32,.09,glass)
   for(const k of [-1,0,1])f.box(k*w/4,y,.253,.046,2.32,.054,iron)
   for(const k of [-1,0,1])f.box(0,y+k*.58,.259,w,.043,.066,iron)
   f.box(0,y-1.22,.18,w+.31,.11,.46,cream)
  }
  if(!arch)continue
  f.part('cyl',0,8.02,.396,w,.12,w,glass,0,0,0,pi/2)
  for(let k=0;k<12;k++){
   const a=k*pi/12,b=(k+1)*pi/12,r=w/2
   f.rod(r*Math.cos(a),8.02+r*Math.sin(a),.48,r*Math.cos(b),8.02+r*Math.sin(b),.48,.16,cream)
  }
  for(const t of [-.62,0,.62])f.box(t,8.03+Math.sqrt(1.54-t*t)/2,.49,.06,Math.sqrt(1.54-t*t),.06,iron)
  for(let j=0;j<10;j++)f.box(0,9.15+j*.135,-1.93,dx*1.25*(1-j/10),.15,4.02,'#e6d7ad')
  for(const side of [-1,1])f.box(side*dx*.315,9.83,-1.65,Math.hypot(dx*.63,1.39),.15,4.46,roof,0,-side*Math.atan2(1.39,dx*.63))
  for(let j=-6;j<=6;j++)f.box(j*.19,6.1,.44,.035,.84,.045,iron)
  f.box(0,6.52,.44,2.36,.056,.069,iron)
 }
}

export function crossingBlock(art,height){
 const origin=art.place(-49,0,-1639,angle)
 function at(u,w,a=0){
  const [x,,z]=origin.world(u,0,w)
  return art.place(x,height(x,z),z,angle+a)
 }
 art.level('public',1020)
 art.identify('проспект Победы, 33А')
 businessCentre(at(-41.8,-24),45.6,12,11)
 businessCentre(at(-13.7,-17.7),10.5,23.2,2)
 const label=at(-11.41,-17.7)
 label.sign(0,3.35,.37,3.47,.6,'АВТОЗАПЧАСТИ','#fff','#403b39',true)
 art.identify('проспект Победы, 12Б')
 shoppingRow(at(14.65,13.52,pi),20.6,15.6,4,['Store','МАЖОР','',''],'#73584c')
 art.identify('проспект Победы, 12А')
 shoppingRow(at(-4.3,24.2,pi),11.2,23.7,1,['ВИНОТЕКА  СТРИЖАМЕНТ'],'#563c33')
 art.identify(null)
 art.level('public',510)
 // Same stop offsets and incoming segment bearings as the two signal heads.
 for(const [u,v] of [[3,-13],[-5,19]]){
  const len=Math.hypot(u,v),dx=u/len,dz=v/len
  const x=-49-dx*4.7-dz*7.15,z=-1639-dz*4.7+dx*7.15
  const p=art.place(x,height(x,z),z,Math.atan2(dx,-dz))
  crossing(p.frame(0,2.02,0))
  if(v<0){
   for(const [r,w,color] of [[.8,.13,'#be2727'],[.66,.19,'#fff']])
    p.part('cyl',0,2.04,w,r,.08,r,color,0,0,0,pi/2)
   p.sign(0,2.04,.24,.49,.36,'40','#151515','#fff',true)
  }
 }
 const bus=at(5.7,8,pi/2)
 bus.cyl(0,1.51,0,.074,3.22,'#959592')
 bus.box(0,3,0,.67,.95,.075,'#205599')
 bus.box(0,3.12,.05,.53,.57,.03,'#f7f7ef')
 bus.box(0,3.12,.081,.42,.21,.035,'#202931')
 for(let j=-1;j<=1;j++)bus.box(j*.13,3.15,.107,.095,.079,.019,'#fdfdf8')
 for(const j of [-1,1])bus.part('cyl',.13*j,3,.095,.09,.04,.09,iron,0,0,0,pi/2)
 const cabin=at(1,-15.6)
 cabin.box(0,1,0,3.4,3.55,3.47,'#d5c6aa')
 cabin.part('pyr',0,3.42,0,4.37,1.57,4.37,'#995e4a')
 cabin.box(0,1.64,1.75,2.58,1.23,.1,glass)
 cabin.box(0,1.63,1.82,.075,1.32,.09,cream)
 const gate=at(-5,-13.8)
 gate.box(0,.51,0,.36,1.15,.36,'#ce5b31')
 gate.box(0,3.23,0,.086,4.51,.086,'#f4e9db')
 for(let i=0;i<6;i++)gate.box(0,1.38+i*.72,.053,.088,.34,.023,'#bf392e')
 function fence(u,w,count,b,garden=false){
  const len=2.4
  for(let i=0;i<count;i++){
   const p=at(u+i*len*Math.cos(b),w+i*len*Math.sin(b),b)
   const [x,y,z]=p.world(len,0,0),rise=height(x,z)-y
   const high=garden?1.86:.98,col=garden?iron:'#747976'
   p.box(0,high*.46,0,.095,high+.29,.095,col)
   for(const h of [.16,high-.14,high])p.rod(0,h,0,len,h+rise,0,.045,col)
   if(garden){
    for(let j=1;j<14;j++)p.box(len*j/14,1+rise*j/14,0,.031,1.77,.031,col)
   }else for(const h of [.16,high-.14])p.rod(0,h,0,len,high+.02-h+rise,0,.032,col)
  }
 }
 fence(-5,-13.8,11,-pi/2,true)
 fence(-5,-13.8,14,0,true)
 fence(-28,-6.94,3,0)
 fence(-27,6.94,4,0)
 fence(-10.2,6.94,3,0)
 fence(2.6,-6.94,12,0)
 art.level('trees',720)
 for(const [u,w] of [[-6,16],[-2,19],[8.8,11.5],[15,11.5],[22,11.2],[3,-20],[12,-18],[10,-29]]){
  const p=at(u,w)
  p.cyl(0,3.37,0,.51,7.4,'#5c4a39')
  for(let i=0;i<9;i++){
   const x=2.49*Math.cos(i*2.4),z=2.49*Math.sin(i*2.4)
   p.rod(0,2.83,0,x,6.57,z,.21,'#65523d')
   p.part('hedge',x,7.52+i%3,z,5.49,6.51,5.41,i%2?'#476e37':'#62833e')
  }
 }
}

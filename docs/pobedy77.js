import {busSign} from './stops45.js?v=2'
// Победы от санатория МЧС до домов 113А и 117.
import {verge,children} from './pobedy45.js?v=2'

const gaps=[[2680,2713],[3070,3113]]
function junction(n){
 return gaps.some(([lo,hi])=>n>=lo&&n<=hi)
}
function entrance(n,side){
 return junction(n)|| (side<0?n>=2868&&n<=2883||n>=3320&&n<=3328:
  n>=2901&&n<=2919||n>=3234&&n<=3267||n>=3313&&n<=3322)
}
function clear(n,side){
 if(entrance(n,side)||[2685,2707,3075,3107].some(x=>Math.abs(x-n)<12))return true
 return side<0?n>2640&&n<2690||n>2864&&n<2944||n>3035&&n<3060:
  n>2710&&n<2752||n>3100&&n<3147
}

export function paint77(c,roads){
 function strip(n,w,length,width,col){
  const [x,z,yaw]=verge(roads,n,w)
  c.save()
  c.translate(x,z);c.rotate(yaw)
  c.fillStyle=col
  c.fillRect(-length/2,-width/2,length,width)
  c.restore()
 }
 for(const side of [-1,1]){
  for(let n=2583;n<3334;n+=2){
   if(entrance(n,side))continue
   strip(n,6.56*side,2.09,.26,n%4===1?'#34363a':'#f8f6ed')
  }
 }
 // Rumble strips occupy the approaching half of the road only.
 for(const [n,side] of [[3001,1],[3014,1],[3121,-1],[3134,-1]])
  for(let j=0;j<4;j++)strip(n+j*.35,side*3.15,.107,6.1,'#e8e2d2')
 for(const [n,side] of [[2619,1],[2620,-1],[3181,-1],[3182,1],[3240,-1]]){
  strip(n,side*5.98,1.12,.65,'#3b3933')
  for(let i=-5;i<=5;i++)strip(n+i*.093,side*5.98,.035,.64,'#9d978d')
 }
 for(const [n,side] of [[2730,1],[2755,-1],[2910,1],[3026,-1],[3186,-1],[3251,1],[3318,1]]){
  strip(n,side*8.9,n===3251?30:8,4.4,'#bdb19e')
 }
}

export function pobedy77(art,height,roads){
 function at(n,w,b=0){
  const [x,z,a]=verge(roads,n,w)
  return art.place(x,height(x,z),z,a+b)
 }
 art.level('public',440)
 for(const [from,to,side] of [[2667,2681,-1],[2653,2676,1],[2715,2761,-1],[3023,3038,-1],[3053,3069,-1],[3051,3070,1],[3114,3145,-1],[3138,3148,1]]){
  const count=Math.ceil((to-from)/2.5),pitch=(to-from)/count
  for(let i=0;i<=count;i++){
   const p=at(from+pitch*i,side*6.78)
   p.cyl(0,.45,0,.085,1.04,'#86827a')
   if(i===count)continue
   p.box(pitch*.52,.9,0,pitch*1.04,.066,.075,'#918d85')
   for(const y of [.11,.83])p.rod(0,y,0,pitch*1.04,.94-y,0,.043,'#99968b')
  }
 }
 busSign(at(2730,7.19,Math.PI/2))
 const p=at(2749,7.15,Math.PI/2)
 p.cyl(0,1.94,0,.098,4.24,'#727374')
 children(p)
 p.sign(0,2.94,.11,.8,.27,'100 м','#222','#fff',true)
 for(const [z,r,col] of [[.09,.76,'#c12f23'],[.15,.63,'#fff']])
  p.part('cyl',0,2.39,z,r,.08,r,col,0,0,0,Math.PI/2)
 p.sign(0,2.39,.2,.47,.32,'40','#222','#fff',true)
 // Kindergarten perimeter, brick garden walls and a corrugated metal gate.
 for(const [start,end,side,col] of [[2750,2798,1,'#95684b'],[2801,2835,-1,'#965237'],[3173,3201,-1,'#a8a081'],[3236,3266,1,'#aba182'],[3246,3270,-1,'#ae977b']]){
  for(let n=start;n<=end-3;n+=3){
   const f=at(n+1.5,side*11.2)
   const gate=n===3248||n===3251||n===3252||n===3255
   f.box(0,.17,0,3.13,.67,.3,'#867c6c')
   if(start===2750){
    for(let j=0;j<13;j++)f.box(j*.24-1.44,1.14,0,.046,1.65,.05,'#373735')
    for(const y of [.8,1.8])f.box(0,y,0,3.14,.066,.06,'#363631')
   }else{
    f.box(0,1.02,0,3.13,1.86,.19,gate?(side===1?'#aaa69e':'#386051'):col)
    if(gate)for(let j=0;j<18;j++)f.box(-1.47+j*.17,1.03,0,.045,1.86,.24,'#797c72')
   }
   f.box(-1.54,.98,0,.25,2.13,.27,col)
   f.box(-1.54,2.06,0,.32,.085,.34,'#655143')
  }
 }
 art.level('trees',740)
 for(const side of [-1,1])for(let i=0;i<86;i++){
  const n=2585+i*8.74+side*1.25+Math.sin(i*4)
  if(clear(n,side))continue
  const sapling=side<0&&(n<2636||n>3142&&n<3220)
  const t=at(n,side*(7.73+.17*Math.sin(i))),h=sapling?3.7+i%3*.39:6.1+i%5*.64,r=sapling?1.23:2.3
  t.cyl(0,h*.32-.18,0,sapling?.17:.45,h*.64+.36,'#635446')
  for(let j=0;j<7;j++){
   const a=i*.78+j*2.4,x=r*Math.cos(a),z=r*Math.sin(a),y=h+r*.46*(j%3)
   t.rod(0,h*.56,0,x,y,z,sapling?.08:.19,'#625142')
   t.part('hedge',x,y,z,2.37*r,2.58*r,2.31*r,['#507333','#759541','#68863e','#60843a'][(i+j)%4])
   if(n>3220&&!sapling){
    for(let k=0;k<3;k++){
     const u=a+k*.35
     t.part('spire',x+2.23*Math.cos(u),y+.19+k*.42,z+2.23*Math.sin(u),.24,.52,.24,'#ede4c6')
    }
   }
  }
 }
}

// Парковый пешеход, 1. Рисунок мощения и размеры игровой площадки оценочные.
const {PI,atan2,hypot,ceil,cos,sin}=Math
const cream='#f3ede4',ivory='#e5dcca',iron='#30302e',sand='#d6b376'
const red='#ce4232',yellow='#e8b439',green='#399444',blue='#365fa0'
export function paintParkCafe(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function stripe(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 stripe([-176,693.1,-162.2,700],5.6,'#aa9e92')
 stripe([-161.6,698,-158.5,690.5],3.9,'#baa99a')
 stripe([-185,714.25,-166,714.25],8.6,real?'#394d49':'#586761')
 stripe([-172,710,-170,706.8],2,'#c0aa93')
 stripe([-183,711,-185,706],2.2,'#b6a994')
 if(fine){
  const colors=['#b7b7b4','#a56149','#aba197','#65778d','#d0cbc2']
  for(let j=0;j<8;j++)for(let i=0;i<27;i++){
   const x=-175.07+.482*i-.13*j,z=692.49+.241*i+.26*j
   stripe([x,z,x+.461,z+.23],.272,colors[(i*3+j*j+Math.floor(i/4))%5])
  }
 }
 c.restore()
}
export function parkCafe(art,height,r,p,b){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 art.level('land',485)
 function railing(x,z,u,v,church=false){
  const len=hypot(u-x,v-z),n=ceil(len/(church?3.4:2.45)),w=len/n
  for(let i=0;i<n;i++){
   const t=i/n,f=at(x+t*(u-x),z+t*(v-z),atan2(v-z,u-x))
   const dh=height(x+(i+1)*(u-x)/n,z+(i+1)*(v-z)/n)-height(x+t*(u-x),z+t*(v-z))
   if(church){
    f.box(w/2,.02+dh/2,0,w+.07,.94,.36,'#9d805d',0,atan2(dh,w))
    for(const h of [.61,1.98])f.rod(0,h,0,w,h+dh,0,.065,iron)
    for(let j=1;j<12;j++){
     const a=w*j/12,y=dh*j/12,peak=.35*sin(PI*j/12)
     f.cyl(a,1.29+y+.5*peak,0,.042,1.62+peak,iron)
     f.part('spire',a,2.18+y+peak,0,.109,.19,.11,iron)
     if(j%2===0)for(const s of [-1,1])f.rod(a,1.26+y,0,a+s*w/12,1.66+y,0,.04,iron)
    }
   }else{
    for(const h of [.13,1.04])f.rod(0,h,0,w,h+dh,0,.142,cream)
    for(let j=1;j<8;j++){
     const a=w*j/8,y=dh*j/8
     f.cyl(a,.58+y,0,.09,.84,cream)
     f.part('cup',a,.45+y,0,.19,.37,.19,ivory)
     f.cyl(a,.78+y,0,.14,.083,ivory)
    }
   }
   for(const a of i===n-1?[0,w]:[0]){
    const y=a===0?0:dh
    if(church){
     f.box(a,.91+y,0,.49,2.93,.49,sand)
     for(let j=0;j<13;j++)f.box(a,.45+y+.149*j,0,.495,.018,.495,'#c3a270')
     f.box(a,2.38+y,0,.62,.14,.62,ivory)
     f.part('pyr',a,2.56+y,0,.62,.24,.62,'#86745e')
    }else{
     f.box(a,.36+y,0,.225,1.58,.225,ivory)
     f.box(a,1.15+y,0,.31,.108,.31,cream)
    }
   }
  }
 }
 railing(-185,710,-185,718.5)
 railing(-185,718.5,-166,718.5)
 railing(-166,718.5,-166,710)
 railing(-185,710,-183.6,710)
 railing(-181.2,710,-173.5,710)
 railing(-170.6,710,-166,710)
 railing(-176.7,694.44,-173.1,696.24)
 railing(-170.4,697.59,-163.3,701.14)
 railing(-163.3,701.14,-161.2,695.94)
 railing(-207,701,-190,701,true)
 railing(-190,701,-190,717,true)
 // Южная витрина с пилонами и двустворчатой дверью.
 const shop=at(-169,695,atan2(6,12))
 shop.box(0,1.53,0,13.42,4.08,.23,cream)
 for(let i=-2;i<=2;i++){
  const f=shop.frame(i*2.59,0,.16)
  f.box(0,1.53,0,2.28,2.87,.15,iron)
  f.box(0,1.54,.106,2.14,2.75,.079,'#4c6671',0,0,1)
  f.box(0,1.47,.17,.077,2.84,.06,iron)
  f.box(0,2.46,.17,2.26,.067,.065,iron)
  if(i===-1){
   for(const s of [-1,1])f.cyl(s*.17,1.15,.276,.045,.71,'#c2a86b')
   f.box(0,.045,.39,2.37,.22,.86,'#a79982')
  }else f.box(0,.21,.18,2.35,.38,.33,ivory)
 }
 for(let i=0;i<6;i++){
  const x=(i-2.5)*2.59
  shop.box(x,1.52,.265,.35,3.35,.33,cream)
  for(let j=-2;j<=2;j++)shop.box(x+j*.061,1.59,.436,.025,2.79,.034,'#cfc5b4')
  for(const y of [.21,3.04])shop.box(x,y,.276,.43,.17,.42,ivory)
 }
 for(const y of [3.16,3.55])shop.box(0,y,.21,13.51,.14,.72,cream)
 shop.sign(0,3.38,.59,2.26,.57,'ТМИН',cream,'#4a4641')
 const end=at(-161.5,694.5,atan2(7,-3))
 end.box(0,1.48,0,7.6,4.03,.31,cream)
 end.box(0,1.57,.23,2.3,3.03,.22,'#415865')
 for(const x of [-1.15,0,1.15])end.box(x,1.58,.38,.084,3,.07,iron)
 for(const x of [-3.62,-1.4,1.4,3.62])end.box(x,1.57,.29,.33,3.34,.36,ivory)
 // Игровая башня, лесенка, покат и низкая сетка.
 const play=at(-176.9,714)
 const drop=height(-173.26,714)-height(-176.9,714),rise=height(-179,714)-height(-176.9,714)
 for(const s of [-1,1])for(const t of [-1,1])play.cyl(.73*s,1.38,.73*t,.104,3.12,yellow)
 play.box(0,1.19,0,1.58,.16,1.58,blue)
 play.part('pyr',0,3.13,0,2.21,.58,2.21,red)
 for(const s of [-1,1]){
  play.box(0,1.73,s*.74,1.47,.89,.1,green)
  play.rod(-2.09,.11+rise,.51*s,-.75,1.17,.51*s,.084,blue)
  play.rod(.7,1.41,.49*s,3.48,.32+drop,.49*s,.16,red)
 }
 for(let i=0;i<6;i++)play.box(-2.02+i*.235,.166+i*.19+rise*(1-i/5),0,.25,.086,1.01,yellow)
 play.box(2.08,.68+drop/2,0,hypot(2.78,1.09-drop),.13,.93,green,0,atan2(drop-1.09,2.78))
 play.box(3.64,.145+drop,0,.61,.15,.93,green)
 const climb=at(-181,715)
 for(const s of [-1,1])for(const k of [-1,1])climb.rod(s*1.13,-.19,k*1.14,s*1.13,2.2,0,.09,yellow)
 for(let i=-4;i<=4;i++)climb.rod(-1.13,2.2-Math.abs(i)*.47,i*.245,1.13,2.2-Math.abs(i)*.47,i*.245,.06,i%2?blue:red)
 for(const z of [712.4,716.3]){
  const seat=at(-167.33,z,PI/2)
  for(let j=0;j<5;j++)seat.box(0,.51,.11*j,2.18,.076,.088,'#e0c08c')
  for(let j=0;j<4;j++)seat.box(0,.67+j*.102,-.02,2.18,.08,.078,'#d8b57f')
  for(const x of [-.83,.83]){
   seat.box(x,.28,.21,.078,.6,.55,iron)
   seat.box(x,.77,-.067,.074,.61,.075,iron)
  }
 }
 art.level('land')
}

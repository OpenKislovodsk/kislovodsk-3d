// Чкалова, от 58-го дома до въезда у 76-го. Отступы от оси в метрах.
export function chkalovSlope(art,height,r,p,b){
 const {cos,sin,hypot,atan2,ceil,PI}=Math
 const a=r[2275][2],stone='#aea18a',trim='#ead9b8',glass='#364953',iron='#413c38'
 function point(n,d){
  let j=12
  while(-a[j+3]<n)j+=2
  const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],l=hypot(dx,dz)
  return [a[j]+dx*(-n-a[j+1])/dz-dz*d/l,-n+dx*d/l,atan2(dz,dx)]
 }
 const at=([x,z,t])=>art.place(x,height(x,z),z,t)
 function run(start,end,d,step,draw){
  let last=point(start,d)
  const stops=[362,371,396,398,417,452,507,579,609].filter(v=>v>start&&v<end)
  for(const v of [...stops,end]){
   const next=point(v,d),[x,z]=last,dx=next[0]-x,dz=next[1]-z,l=hypot(dx,dz),n=ceil(l/step)
   for(let i=0;i<n;i++){
    const t=(i+.5)/n
    draw(at([x+dx*t,z+dz*t,atan2(dz,dx)]),l/n,i)
   }
   last=next
  }
 }
 art.level('land',490)
 function wall(start,end,h,c){
  run(start,end,start>=516?-7.7:-6.4,2.56,(f,l,i)=>{
   f.box(0,h/2-.37,0,l+.03,h+.74,.39,c)
   f.box(0,h,.01,l+.05,.13,.48,stone)
   for(let k=0;k<h/.38;k++){
    f.box(0,.38*k,.2,l,.029,.021,'#938875')
    for(let j=0;j<2;j++)f.box((j-.74+.22*(k%2))*l/2,.38*k+.18,.2,.024,.35,.022,'#958b79')
   }
   if(i%3===0){
    f.box(-l/2,h*.5-.2,.08,.47,h+.49,.52,stone)
    for(let k=0;k<4;k++)f.part('hedge',-.82+k*.5,h+.05-.16*k,.38,.95,.85+.15*k,.62,k%2?'#47783f':'#426837')
   }
  })
 }
 wall(375,394,1.5,'#baaa8e')
 wall(402,430,1.9,'#af9c7f')
 wall(454,500,1.65,'#aa987d')
 wall(516,575,2.24,'#d9cfb9')
 wall(586,605,2.48,'#b09d81')
 wall(617,628,2.2,'#bca684')
 // Small garages set back behind a gravel forecourt.
 for(let i=0;i<4;i++){
  const f=at(point(435+i*4.05,-12.6))
  f.box(0,.91,0,4.24,3.44,5.86,'#9d9889')
  f.box(0,2.69,0,4.33,.19,6.36,'#746f65')
  for(const s of [-1,1]){
   f.box(.82*s,1.03,2.96,1.62,2.52,.09,'#777b7e')
   f.box(s*.14,1.16,3.03,.09,.27,.08,iron)
   for(const h of [.36,1.92])f.box(s*1.61,h,3.03,.26,.11,.09,iron)
  }
 }
 for(const [s,e] of [[378,391],[399,405],[426,430]])run(s,e,5.68,2.6,(f,l)=>{
  f.box(0,.82,0,l+.03,2.53,.09,'#969997')
  for(let j=0;j<11;j++)f.box(l*(j-5)/11,.96,-.061,.065,2.23,.056,'#adb0af')
  f.box(0,2.09,0,l+.04,.082,.14,'#777e7a')
 })
 for(const [s,e] of [[464,498],[510,531],[545,572]])run(s,e,8.18,2.61,(f,l,i)=>{
  f.box(0,.1,0,l+.02,.74,.4,stone)
  f.box(-l/2,.75,0,.18,2.24,.18,iron)
  for(const h of [.54,1.72])f.box(0,h,0,l,.06,.06,iron)
  for(let k=-5;k<=5;k++)f.box(k*l/11,1.08,0,.032,1.42,.032,iron)
  f.part('hedge',0,1.22,.54,l*1.42,2.03,1.61,i%2?'#395633':'#51743f')
 })
 // Set the trim in the plane of each mapped frontage.
 function front(id,i,count,floors,col,bay=false){
  const poly=b[id][5],x=poly[i],z=poly[i+1],dx=poly[i+2]-x,dz=poly[i+3]-z,l=hypot(dx,dz)
  const base=(height(x,z)+height(x+dx,z+dz))*.5
  const f=art.place(x+dx/2,base,z+dz/2,atan2(dz,dx)+PI),h=b[id][1]
  f.box(0,h/2-.8,.046,l,h+1.6,.18,col)
  f.box(0,-.65,.12,l,2.06,.22,stone)
  f.box(0,h-.19,.14,l+.3,.31,.46,trim)
  for(let j=0;j<floors;j++){
   const y=j*h/floors
   f.box(0,y+.24,.14,l,.15,.32,trim)
   for(let k=0;k<count;k++){
    const u=l*((k+.5)/count-.5),deep=bay&&j&&(k===1||k===count-2)
    if(deep){
     f.box(u,y+1.59,.45,2.88,3.18,.81,col)
     f.box(u,y+.04,.52,3.04,.17,1.04,trim)
    }
    const q=f.frame(u,y,deep?.89:.16)
    q.box(0,1.55,0,1.72,1.89,.16,trim)
    q.box(0,1.55,.09,1.47,1.68,.065,glass)
    if(bay&&j===1){
     q.part('cyl',0,2.34,.01,1.72,.16,1.72,trim,0,0,0,PI/2)
     q.part('cyl',0,2.34,.096,1.44,.07,1.44,glass,0,0,0,PI/2)
    }
    for(const v of [-.28,.28])q.box(v,1.54,.135,.049,1.7,.036,trim)
    q.box(0,2.06,.135,1.54,.058,.043,trim)
    q.box(0,.6,.082,1.91,.14,.38,trim)
   }
  }
 }
 art.level('hotel',460)
 front(3547,0,4,1,'#caa06f')
 front(2727,2,6,2,'#ceaa7c')
 front(3269,6,7,5,'#dac39e',true)
 front(3270,6,6,2,'#d5bc90')
 art.level('trees',530)
 run(346,366,-5.93,2.14,(f,l,i)=>f.part('stone',0,1.33,0,l*1.75,4,2.03,i%2?'#486d35':'#395931'))
 for(const [d,keys] of [
  [-7.51,[346,351,357,362,380,387,392,405,412,418,425,461,469,477,484,492,499]],
  [-8.65,[521,530,539,548,557,566,573,590,600,620,626]],
  [6.02,[347,353,364,372,381,391,402,428,437,445,453]],
  [7.46,[616,621]],
  [8,[465,474,482,490,497,511,520,529,548,558,570]]
 ])for(const n of keys){
  const f=at(point(n,d)),h=6.85+1.81*sin(n*1.2)
  f.cyl(0,h*.42,0,.39,h*.93,'#64503d')
  if(n>508)f.cyl(0,.69,0,.414,1.72,'#e5e2d5')
  for(let k=0;k<3;k++){
   const x=2.05*cos(k*2.1+n),z=1.85*sin(k*2.1+n)
   f.rod(0,2.53,0,x,h-.8,z,.23,'#695642')
   f.part('stone',x,h+.58*k,z,5.55,5.62,5.93,['#4a7239','#567b3b','#396232'][(n+k)%3])
  }
 }
 art.level('land')
}

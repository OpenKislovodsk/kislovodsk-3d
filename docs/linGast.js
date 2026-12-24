// Gastello at Lineynaya. Heights and setbacks estimated from street views.
export function linGast(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,hypot,PI}=Math
 const road=r[381][2],glass='#475968',trim='#e8e0ce',iron='#463e3a'
 function at(z,d){
  let j=0
  while(j+4<road.length&&road[j+3]<z)j+=2
  const t=atan2(road[j+3]-road[j+1],road[j+2]-road[j])
  const x=road[j]+(z-road[j+1])/Math.tan(t)-d*sin(t),v=z+d*cos(t)
  return art.place(x,height(x,v),v,t+(d>0?PI:0))
 }
 function front(id,i,j){
  const a=b[id][5]
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])/(a.length/2-1)
  return art.place((a[i]+a[j])/2,base,(a[i+1]+a[j+1])/2,atan2(a[j+1]-a[i+1],a[j]-a[i]))
 }
 function pane(f,x,y,z,w=1.58){
  f.box(x,y,z,w,1.67,.14,trim)
  f.box(x,y,z+.08,w-.15,1.52,.09,glass)
  f.box(x,y,z+.15,.066,1.61,.056,trim)
  f.box(x,y+.37,z+.15,w,.065,.06,trim)
  f.box(x,y-.86,z+.14,w+.14,.08,.31,trim)
 }
 art.level('land',350)
 const garages=at(-805,-9)
 for(let i=-1;i<=1;i++){
  const x=i*3.71
  garages.box(x,1.28,-1.26,3.71,3.66,4.7,'#a14838')
  garages.box(x,3.13,-1.26,3.74,.16,4.98,iron)
  for(const s of [-1,1]){
   garages.box(x+s*.73,1.08,1.12,1.44,2.57,.14,i===1?'#457fa1':'#7a3e2d')
   garages.box(x+s*.12,1.16,1.24,.06,.25,.06,iron)
  }
 }
 for(let i=0;i<3;i++){
  const f=at(-798.4+i*1.31,-5.49)
  f.box(0,.61,0,1.14,1,.92,i?'#345b3d':'#984834')
  f.box(0,1.14,0,1.2,.11,.99,iron)
  for(const s of [-1,1])f.cyl(s*.43,.08,0,.18,.24,iron)
 }
 for(const [lo,hi,d,step] of [[-809,-777,5.48,2.19],[-772,-755,5.34,1.53],[-742,-703,5.39,1.56],[-690,-648,5.73,1.62]]){
  for(let z=lo;z<hi;z+=step){
   const f=at(z,d)
   if(z< -777){
    f.box(0,.74,0,2.61,2.36,.18,'#723732')
    f.box(-1.24,.89,0,.18,2.43,.25,iron)
   }else{
    f.box(0,.41,0,2.24,1.6,.38,'#927e69')
    f.box(0,1.24,0,2.24,.11,.45,trim)
    for(let k=0;k<4;k++){
     f.box(0,.22+k*.245,.204,2.25,.024,.037,'#655647')
     f.box(k%2?.32:-.32,.34+k*.245,.204,.028,.21,.03,'#655647')
    }
   }
  }
 }
 for(const [lo,hi,d] of [[-792,-786,-4.28],[-777,-756,-4.28],[-736,-706,-4.55],[-690,-649,7.14]]){
  for(let z=lo;z<hi;z+=1.46)at(z,d).part('hedge',0,.72,0,2.69,1.93,1.54,'#456334',z)
 }
 for(const [z,d] of [[-795,-5.77],[-786,-5.4],[-774,-5.61],[-758,-5.46],[-735,-5.12],[-728,-4.95],[-689,7.1],[-679,7.02],[-663,7.11],[-651,7.43]]){
  const f=at(z,d),[x,,v]=f.world(0,0,0)
  if(lamps.some(([u,w])=>hypot(u-x,v-w)<1.65))continue
  f.cyl(0,2,0,.31,5.11,'#705640')
  for(let i=-1;i<=1;i++){
   f.rod(0,2.12,0,i*1.36,5.68,sin(z+i),.14,'#69513f')
   f.part('stone',i*1.36,6.74-i*i,sin(z+i),5.11,5.76,4.96,i?'#476833':'#6b853a',z+i)
  }
 }
 const house=front(4367,0,2)
 house.box(0,2.81,0,16.37,7.87,.38,'#954835')
 for(const x of [-6,-2,2,6]){
  pane(house,x,1.54,.26)
  pane(house,x,4.85,.26)
  if(Math.abs(x)===2)continue
  house.box(x,3.48,.8,3.18,.18,1.55,'#817165')
  for(const y of [3.62,4.53])house.box(x,y,1.52,3.1,.07,.08,iron)
  for(let j=-7;j<=7;j++)house.box(x+j*.21,4.04,1.52,.04,.91,.04,iron)
 }
 for(const x of [-7.9,0,7.9])house.cyl(x,3.36,.37,.135,6.8,'#838482')
 const veranda=at(-743,9.42)
 veranda.box(0,2.82,0,5.34,6.46,3.55,trim)
 veranda.box(0,6.12,0,5.56,.31,3.76,'#54835d')
 for(let i=-1;i<=1;i++)pane(veranda,i*1.62,4.53,1.79)
 const block=front(256,0,12)
 block.box(0,5.6,0,12.7,14.38,.45,'#cdb78e')
 for(let j=0;j<4;j++)for(const x of [-4.3,0,4.3]){
  if(!j&&!x)continue
  pane(block,x,1.9+3.06*j,.29)
 }
 block.box(0,1.31,.29,2.1,2.76,.25,iron)
 block.box(0,2.88,1.02,3.24,.15,2.09,'#646866')
 for(let i=0;i<3;i++)block.box(0,.22-i*.16,.42+i*.23,2.42,.61,.26,'#948e85')
 art.level('land')
}

// Луначарского. Оценочные размеры пристройки, оград и крон по панорамам.
export function lunaMid(art,height,r,p,b){
 const a=r[597][2],{sin,cos,atan2,hypot,ceil}=Math
 function point(x,d){
  let i=0
  while(a[i+2]<x)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  return [x-d*sin(t),a[i+1]+(x-a[i])*Math.tan(t)+d*cos(t),t]
 }
 function at(x,d){
  const [u,v,t]=point(x,d)
  return art.place(u,height(u,v),v,t)
 }
 // Закрытая веранда выходит с южного фасада дома 28.
 const wall=b[5395][5],x=(wall[4]+wall[6])/2,z=wall[5]+1.65
 const f=art.place(x,height(x,z),z,0),blue='#237689',chalk='#edeae0',glass='#394f5b'
 f.box(0,.49,0,5.7,3.72,3.4,chalk)
 f.box(0,3.52,0,5.73,2.36,3.46,blue)
 f.box(0,4.78,0,6.15,.19,3.97,'#536871')
 for(const side of [-1,1]){
  f.box(side*1.28,1.44,1.71,1.49,1.29,.12,glass)
  f.box(side*1.28,2.18,1.91,1.85,.1,.67,blue)
  for(let k=-2;k<=2;k++)f.box(side*1.28+k*.36,1.44,1.79,.048,1.31,.04,chalk)
 }
 for(let i=0;i<5;i++){
  f.box(-2.26+i*1.13,3.65,1.74,1.03,1.62,.07,glass)
  f.box(-2.26+i*1.13,4.12,1.79,1.05,.055,.04,blue)
 }
 function fence(start,end,d,stone=false){
  const count=ceil((end-start)/2.36)
  let [x,z]=point(start,d)
  for(let j=1;j<=count;j++){
   const [u,v]=point(start+(end-start)*j/count,d)
   const w=hypot(u-x,v-z)
   const g=art.place((u+x)/2,height((u+x)/2,(v+z)/2),(v+z)/2,atan2(v-z,u-x))
   if(stone){
    g.box(0,.39,0,w+.04,2.53,.42,j%2?'#afa08c':'#afa38f')
    g.box(0,1.68,0,w+.06,.12,.49,'#d1c7b5')
    for(let k=0;k<4;k++)g.box(0,.31+k*.36,.212,w,.022,.012,'#857866')
   }else{
    g.box(0,.64,0,w+.02,2.26,.09,'#999b97')
    g.box(-w/2,.75,0,.11,2.33,.14,'#655c53')
    for(let k=0;k<10;k++)g.box(w*(k/10-.45),.79,.05,.073,1.98,.037,'#828584')
   }
   x=u;z=v
  }
 }
 fence(-1036,-1022,-4.04)
 fence(-1018,-991,-4.14)
 fence(-983,-951,-4.19)
 fence(-938,-899,-4.28,true)
 fence(-895,-872,-4.28,true)
 const gate=at(-965,3.95)
 for(const s of [-1,1]){
  gate.box(s*.98,.89,0,1.94,2.03,.11,'#41352f')
  gate.cyl(s*2.04,1.13,0,.14,2.97,'#814a31')
  for(let j=0;j<7;j++)gate.box(s*(.16+j*.267),.93,-.067,.045,1.94,.044,'#614539')
 }
 art.level('trees',520)
 for(const n of [-1026,-1020,-1014,-1009,-984,-957,-947,-940,-933,-927,-918,-911,-905,-899,-891,-884,-875,-871]){
  const g=at(n,4.88+.52*sin(n)),h=5.86+1.36*cos(n)
  g.cyl(0,h*.4,0,.31,h*.93,'#65513f')
  for(let j=0;j<3;j++){
   const u=1.42*cos(n+j*2),v=1.42*sin(n+j*2)
   g.rod(0,2.08,0,u,h-.42,v,.18,'#645446')
   g.part('stone',u,h+j*.68,v,5.45,5.01,5.06,['#426032','#4b703a','#567c37'][j])
  }
 }
 for(const [start,end,d] of [[-989,-949,-3.52],[-962,-946,3.7],[-930,-870,3.84]]){
  for(let n=start;n<end;n+=1.47)at(n,d).part('hedge',0,.45,0,2.2,1.53+.6*sin(n),1.31,'#557b3a')
 }
 art.level('land')
}

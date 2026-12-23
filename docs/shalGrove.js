// North approach from the station. Dimensions are estimates from street views.
const ash='#c2af90',cream='#eadbbf',wood='#78442b',glass='#465767',iron='#4e514c'

// Kirova 4V. Long elevation faces the rising road on Shalyapina.
function stoneHouse(art,h){
 const p=art.place(-140.6,h(-141,-595),-594.35,1.073)
 art.level('public',1050)
 art.identify('улица Кирова 4В')
 p.box(0,2.25,0,18.65,11.62,10.06,'#d5c6aa')
 p.box(0,-1.4,0,18.8,4.12,10.2,'#a38f74')
 for(const y of [.64,4.05,7.92,8.17])p.box(0,y,0,19.06,.21,10.42,cream)
 for(const s of [-1,1]){
  p.box(0,8.96,s*2.67,19.52,.19,5.63,'#707270',0,0,0,s*.265)
  const end=p.frame(9.325*s,0,0,-s*Math.PI/2)
  for(let i=0;i<12;i++)end.box(0,8.29+.12*i,0,10.07-i*.846,.134,.19,ash)
 }
 p.box(0,9.73,0,19.52,.18,.27,'#595e61')
 for(const s of [-1,1])p.box(s*5.1,9.47,.95,.91,1.99,.75,ash)
 for(let i=0;i<4;i++){
  const w=i%2?10.06:18.65,f=p.frame(0,0,0,i*Math.PI/2).frame(0,0,i%2?9.325:5.03)
  for(const s of [-1,1]){
   for(let k=0;k<15;k++)f.box(s*(w/2-.34),.92+.47*k,0,k%2?.94:.67,.416,.22,cream)
  }
  for(let j=0;j<(i%2?3:6);j++){
   const x=(j-(i%2?1:2.5))*2.81
   for(const level of [1.09,4.72]){
    const q=f.frame(x,level,.06)
    q.box(0,.77,0,1.57,1.62,.16,wood)
    q.box(0,.78,.091,1.31,1.41,.076,glass,0,0,1)
    q.box(0,.77,.14,.071,1.48,.054,wood)
    q.box(0,.997,.14,1.37,.058,.059,wood)
    q.box(0,-.08,.044,2,.17,.42,cream)
    for(const s of [-1,1])q.box(s*.851,.779,0,.156,1.58,.241,ash)
    if(level<2)q.box(0,1.68,.044,1.92,.214,.29,cream)
    else{
     q.part('cyl',0,1.55,-.016,1.43,.14,1.42,glass,0,0,1,Math.PI/2)
     q.box(0,1.55,.136,1.49,.105,.08,wood)
     for(let k=0;k<10;k++){
      const a=k*Math.PI/10,b=a+Math.PI/10
      for(const [r,z,d,c] of [[.721,.083,.114,wood],[.851,.053,.166,ash]])
       q.rod(r*Math.cos(a),1.55+r*Math.sin(a),z,r*Math.cos(b),1.55+r*Math.sin(b),z,d,c)
     }
     q.box(0,2.41,.08,.24,.31,.235,cream)
    }
   }
  }
 }
 art.identify(null)
}
export function shalGrove(art,h,roads){
 stoneHouse(art,h)
 const a=roads[532][2]
 function edge(n,d){
  let i=0
  while(i+4<a.length&&-a[i+3]<n)i+=2
  const k=(a[i+2]-a[i])/(a[i+1]-a[i+3]),t=Math.atan2(-1,k)
  return [a[i]+(n+a[i+1])*k-d*Math.sin(t),-n+d*Math.cos(t),t]
 }
 function at(n,d){
  const [x,z,t]=edge(n,d)
  return art.place(x,h(x,z),z,t)
 }
 art.level('trees',590)
 function chestnut(n,d){
  const p=at(n,d),y=8.72+1.4*Math.sin(n*.61)
  p.cyl(0,2.9,0,.49,6.42,'#574437')
  for(const s of [-1,1]){
   p.rod(0,3.47,0,s*1.94,y-.94,.61*s,.29,'#524235')
   p.part('stone',s*1.74,y-.85,.72*s,5.91,5.42,6.38,s<0?'#385b30':'#527636')
  }
  p.part('stone',0,y+1.28,0,6.75,6.43,6.61,n%2?'#547a3a':'#64833d')
 }
 for(let n=412;n<=550;n+=6){
  if(n!==442)chestnut(n,-6.16)
  if(n<538&&n!==526&&n!==478)chestnut(n,8.46)
 }
 for(let n=416;n<552;n+=7){
  if(n<438||n>447)chestnut(n,-12.73)
  if(n<455||n>=528)chestnut(n,12.77)
 }
 for(let n=413;n<=549;n+=3){
  if(Math.abs(n-442)>4)at(n,-12.84).part('hedge',0,1.04,0,5.6,3.38,3.96,'#426537')
  if(Math.abs(n-527)>4)at(n,9.18).part('hedge',0,1.24,0,5.23,3.06,3.17,'#4a7036')
 }
 for(const n of [555,561,568,574,581,590,598])chestnut(n,-13.8)
 art.level('lamps',530)
 for(const n of [421,450,479,504,530,550,573,596]){
  const p=at(n,-5.18)
  p.cyl(0,2.93,0,.135,6.36,iron)
  p.cyl(0,.54,0,.215,1.42,iron)
  p.rod(0,5.89,0,0,6.27,1.15,.088,iron)
  p.box(0,6.28,1.37,.33,.14,.74,iron)
  p.box(0,6.18,1.37,.279,.074,.65,'#fff2d1',0,0,1)
 }
 art.level('land',555)
 function wall(start,end,d,fence){
  for(let n=start;n<end;n++){
   const [x,z,t]=edge(n,d),[u,v]=edge(n+1,d),l=Math.hypot(u-x,v-z)
   const p=art.place(x,h(x,z),z,Math.atan2(v-z,u-x))
   if(fence){
    p.box(l/2,.93,0,l+.03,2.5,.11,'#a5a6a1')
    for(let j=0;j<8;j++)p.box(j*l/8,.93,.061,.043,2.5,.04,'#ccc8bd')
   }else{
    const y=1.26+.38*Math.sin(n*.093)
    p.box(l/2,y/2-.28,0,l+.029,y+.56,.47,n%2?'#aa987b':'#a39376')
    p.box(l/2,y,0,l+.055,.151,.61,ash)
    if(n%4===1)p.box(0,y*.5,0,.53,y+.6,.64,'#b7a382')
   }
  }
 }
 wall(544,606,-10.93,false)
 wall(599,607,7.95,true)
 // Stepped parking terrace and uphill stair with handrails.
 const stair=at(554,7.45)
 for(let i=0;i<15;i++){
  const z=.36*i
  stair.box(0,.086*i-.45,z,2.23,1+.172*i,.37,'#c1b7a5')
  if(i%3===0)for(const s of [-1,1])stair.cyl(s,.172*i+.49,z,.055,.94,iron)
 }
 for(const s of [-1,1]){
  stair.rod(s,.96,0,s,3.024,4.32,.072,iron)
  for(let j=0;j<6;j++){
   const x=s*(1.83+j*1.39)
   stair.box(x,-.61+j*.18,5.13,1.41,5.71-j*.36,.57,'#aba592')
   stair.box(x,2.24,5.13,1.47,.14,.71,cream)
  }
 }
 art.level('land')
}

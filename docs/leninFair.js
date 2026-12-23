// Lenina pedestrian promenade. All dimensions are estimates from street views.
// Locate the path by its endpoint because scene preparation filters the list.
export function leninFair(art,height,r,p,b){
 const a=p.find(([,,v])=>v[0]===976&&v[1]===-120&&v[2]===970)[2]
 const {sin,cos,atan,atan2,PI}=Math
 const green='#1b5140',dark='#292e30',gold='#be9958',wood='#ae663d',white='#fcf8eb'
 function point(x,d=0){
  let i=0
  while(i+4<a.length&&a[i+2]>x)i+=2
  const k=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=atan(k)
  return [x-sin(t)*d,a[i+1]+(x-a[i])*k+cos(t)*d,t]
 }
 function at(x,d=0,angle=0){
  const [u,v,t]=point(x,d)
  return art.place(u,height(u,v),v,t+angle)
 }
 art.level('land',455)
 // Follow the crossfall while keeping the four risers level along the climb.
 for(const x of [707,762,903]){
  const f=at(x),s=atan2(height(...point(x,5).slice(0,2))-height(...point(x,-5).slice(0,2)),10)
  for(let j=0;j<4;j++){
   const u=(j-1.5)*.53,y=.04+j*.085
   f.box(u,y-.34,0,.53,.68,11,'#373b40',0,0,0,-s)
   f.box(u,y+.019,0,.545,.04,11,'#949392',0,0,0,-s)
  }
  for(const side of [-1,1]){
   const edge=at(x,side*5.68)
   edge.box(0,-.08,0,2.63,1.03,.41,'#483b3c',0,.155)
   edge.box(0,.47,0,2.67,.087,.46,'#9c7766',0,.155)
  }
 }
 function light(f){
  f.cyl(0,.19,0,.43,.73,green)
  f.cyl(0,1.97,0,.127,3.44,green)
  for(const y of [.53,.66,2.91,3.35])f.cyl(0,y,0,.23,.091,green)
  for(const i of [-1,0,1]){
   const u=i*.64,y=i?3.47:3.91
   if(i){
    f.rod(0,2.82,0,u,3.15,0,.062,green)
    f.rod(0,3.29,0,u,3.15,0,.049,green)
   }
   f.cyl(u,y-.24,0,.165,.25,green)
   f.part('orb',u,y,0,.42,.53,.42,'#fff0cc',0,0,2)
   f.cyl(u,y+.186,0,.54,.069,green)
   f.part('spire',u,y+.29,0,.54,.19,.54,green)
   f.cyl(u,y+.412,0,.06,.14,gold)
  }
 }
 function bench(f){
  for(const s of [-1,1]){
   f.box(.93*s,.15,0,.115,.61,.56,green)
   f.rod(.93*s,.34,-.2,.93*s,1,-.35,.087,green)
   f.box(.93*s,.61,0,.085,.075,.61,green)
   f.cyl(.93*s,.48,.24,.061,.3,green)
  }
  for(let i=0;i<4;i++){
   f.box(0,.44,i*.135-.18,2.14,.064,.121,wood)
   f.box(0,.556+i*.113,-.237-i*.028,2.14,.092,.066,wood)
  }
  f.cyl(1.54,.27,.09,.43,.79,green)
  f.cyl(1.54,.69,.09,.48,.068,dark)
 }
 for(const s of [-1,1]){
  for(const x of [655,675,702,724,748,770,791,812,849,870,895])light(at(x,s*5.25))
  for(const x of [663,681,729,799,859,882])bench(at(x,s*5.05,s>0?PI:0))
 }
 for(const x of [675,696,719,742,756,779,807,864,883,897]){
  const f=at(x)
  f.box(0,-.22,0,6,.87,1.18,'#54453a')
  for(const s of [-1,1]){
   f.box(0,-.14,.62*s,6.21,.78,.12,'#575853')
   f.box(s*3.04,-.14,0,.12,.78,1.17,'#575853')
  }
  for(let j=0;j<7;j++){
   const u=(j-3)*.81
   f.part('hedge',u,.32,0,.89,.49,.81,j%2?'#637e38':'#748d3b')
   f.part('stone',u,.51,.14*sin(j),.44,.17,.29,j%2?'#c94746':'#f3bc45')
  }
 }
 // Stalls with scalloped fabric edges, shaded tables and souvenir displays.
 for(const s of [-1,1])for(const x of [691,698,714,720,737,744,753,766,778,785]){
  const f=at(x,s*4,s>0?PI:0),cloth=x%2?'#197352':'#186249'
  f.cyl(0,1.14,-.35,.066,2.74,'#75654b')
  f.part('spire',0,2.41,-.35,3.44,.73,3.44,cloth)
  f.cyl(0,2.78,-.35,.13,.17,green)
  for(let j=0;j<12;j++){
   const q=f.frame(0,0,-.35,j*PI/6)
   q.box(0,2.009,1.656,.89,.109,.032,cloth)
   q.rod(0,2.78,0,0,2.048,1.66,.019,'#73a286')
  }
  f.box(0,.34,.19,1.92,.96,.87,white)
  for(let j=0;j<7;j++){
   const u=(j-3)*.26,c=['#be6945','#3f5267','#ab8655','#984334'][(x+j)%4]
   f.box(u,.34,.628,.036,.91,.032,'#dfd9cf')
   f.cyl(u,.93,.38,.154,.235,c)
   f.cyl(u,1.075,.38,.083,.053,gold)
   f.box(u,.905,.04,.21,.16,.24,c)
  }
 }
 const shop=at(830,5.5,PI)
 shop.box(0,1.01,0,3.94,3.11,2.47,'#88402a')
 shop.box(0,1.57,1.25,3.31,1.21,.078,'#392e28')
 shop.box(0,.98,1.39,3.51,.113,.52,wood)
 shop.box(0,2.53,.21,4.41,.22,3.13,'#542d24')
 shop.box(0,2.27,1.48,4.22,.32,.14,'#873821')
 for(const s of [-1,1])shop.cyl(1.79*s,1,1.32,.175,2.86,'#713d29')
 for(let i=-5;i<=5;i++)shop.cyl(i*.27,1.17,1.37,.15,.27,i%2?gold:'#a44d31')
 // A level pool on the sloping walk, with six separate plumes.
 const basin=at(840)
 basin.box(0,-.3,0,17.9,1.46,1.56,'#323a3c')
 basin.box(0,.452,0,17.58,.065,1.22,'#519fa4')
 for(const s of [-1,1]){
  basin.box(0,.49,s*.71,18,.19,.21,'#515555')
  basin.box(s*8.87,.49,0,.25,.19,1.26,'#515555')
 }
 for(let i=0;i<6;i++){
  const q=basin.frame((i-2.5)*2.9,0,0)
  q.cyl(0,.504,0,.56,.039,'#a0d8d4')
  for(let k=-1;k<=1;k++)q.part('spire',k*.107,.865-.09*Math.abs(k),0,.176,k?.65:1.04,.18,'#d2faf2',0,-k*.12)
 }
 art.level('land')
}

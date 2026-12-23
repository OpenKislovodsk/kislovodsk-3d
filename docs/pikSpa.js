// Rodnik, Piketny side. The service floor follows the grade below two
// continuous window bands. Roof levels and cladding dimensions are estimates.
export function pikSpa(art,height,r,p,b,lamps=[]){
 const {atan2,cos,sin,hypot,PI}=Math
 const a=r[1885][2],angle=atan2(a[5]-a[3],a[4]-a[2])
 const blue='#2e74b0',navy='#235b8b',panel='#cbd1d5',frame='#edf2f5'
 const slate='#78838c',glass='#466372',shadow='#354a57'
 const west=art.place(670,height(684,1191),1189,angle)
 const [x,,z]=west.world(41.32,0,0)
 const east=art.place(x,height(727,1196),z,angle)
 function ribbon(f,length,count,y){
  const step=length/count
  f.box(length/2,y,-.07,length,2.16,.18,glass)
  f.box(length/2,y+.66,-.17,length,.076,.09,frame)
  f.box(length/2,y-1.07,-.21,length,.094,.34,frame)
  for(let i=0;i<=count;i++)f.box(step*i,y,-.19,.092,2.21,.106,frame)
  for(let j=0;j<count;j+=3)f.box((j+.5)*step,y-.21,-.166,step-.16,1.57,.026,shadow)
 }
 function hall(f,length,depth,panes){
  f.box(length/2,2.98,depth/2,length,15.96,depth,panel)
  f.box(length/2,-.7,depth/2,length+.07,8.12,depth+.08,slate)
  for(const y of [3.78,7.22,10.62])f.box(length/2,y,depth/2,length+.24,.91,depth+.26,blue)
  for(const y of [5.52,8.95]){
   ribbon(f,length,panes,y)
   ribbon(f.frame(length,0,depth,PI),length,panes,y)
  }
  f.box(length/2,11.14,depth/2,length+.39,.18,depth+.46,navy)
  f.box(length/2,11.26,depth/2,length-.44,.13,depth-.49,'#96a7b3')
  for(const pos of [4,length-6]){
   f.box(pos,11.72,depth*.67,2.34,.88,1.73,slate)
   f.box(pos,12.19,depth*.67,2.6,.14,1.97,panel)
   for(let i=0;i<4;i++)f.box(pos,11.52+.14*i,depth*.67-.88,1.85,.069,.063,shadow)
  }
  for(let i=1;i<panes;i+=2)f.box(i*length/panes,.69,-.057,.029,5.34,.039,'#687681')
  for(const pos of [.16,length-.16]){
   f.cyl(pos,4.18,-.28,.12,13.67,panel)
   f.box(pos,11,-.14,.16,.14,.44,panel)
  }
 }
 function groundWindow(f,u){
  const [x,y,z]=f.world(u,0,0),h=height(x,z)-y+1.66
  f.box(u,h,-.11,1.67,1.03,.18,frame)
  f.box(u,h,-.218,1.48,.87,.065,shadow)
  f.box(u,h,-.26,.085,.88,.06,frame)
  f.box(u,h-.54,-.18,1.79,.09,.44,slate)
 }
 function door(f,u){
  const [x,y,z]=f.world(u,0,0),h=height(x,z)-y
  f.box(u,h+1.21,-.127,3.81,3.66,.19,navy)
  f.box(u,h+1.16,-.25,3.48,3.46,.09,'#919fa9')
  for(let i=0;i<11;i++)f.box(u,h+.14+i*.251,-.314,3.45,.036,.042,slate)
  f.box(u,h+.97,-.35,.49,.078,.074,shadow)
 }
 art.level('spa',1000)
 hall(west,41.32,14.05,27)
 hall(east,43.16,14.08,28)
 const end=west.frame(0,0,14.05,-PI/2)
 for(const y of [5.52,8.95])ribbon(end,14.05,9,y)
 for(const u of [2.5,5.6,8.7])groundWindow(end,u)
 for(const u of [3,6,10,14,18,23,28,31])groundWindow(west,u)
 door(west,36.5)
 for(const u of [12,16,20,24,29,33,37,40])groundWindow(east,u)
 // The narrow return connects to the retained residential block at 726,1211.
 east.box(21.42,3.1,14.45,8.85,15.74,1.62,panel)
 east.box(21.42,11.08,14.45,9.06,.27,1.81,blue)
 // Glazed stairwell at the change of level.
 const stair=east.frame(5.5,0,-.76)
 stair.box(0,4.09,7.82,8.44,16.9,15.69,panel)
 stair.box(0,12.61,7.82,8.78,.19,16.04,blue)
 stair.box(0,6.31,-.11,7.72,10.47,.18,glass)
 for(let i=-3;i<=3;i++)stair.box(1.24*i,6.32,-.24,.105,10.61,.13,frame)
 for(const h of [1.15,3.75,6.34,8.93,11.51])stair.box(0,h,-.28,7.73,.114,.14,frame)
 stair.box(0,2.62,-1.04,4.76,.22,2.13,blue)
 stair.box(0,1.12,-.37,3.56,2.89,.19,shadow)
 for(const u of [-1.67,0,1.67])stair.box(u,1.14,-.51,.094,2.8,.14,frame)
 art.level('land',355)
 for(const n of [700,704,708,721,725,728,732,736,741,745,749]){
  const d=4.37+.54*sin(n),x=n-d*sin(angle),z=a[3]+(n-a[2])*Math.tan(angle)+d*cos(angle)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.38))continue
  const f=art.place(x,height(x,z),z,angle),h=13.7+2.36*cos(n)
  f.cyl(0,h*.33,0,.31+.058*sin(n),h*.71,'#5a4737')
  for(let i=0;i<4;i++){
   const y=h*(.42+.111*i),w=4.97-i*.71
   f.part('spire',0,y+1.35,0,w,4.9,w,i<2?'#294e37':'#375e40')
   for(const s of [-1,1])f.rod(0,y,0,s*w*.38,y+.35,s*.48,.087,'#554234')
  }
 }
 art.level('land')
}

// Zhukovskogo 29–38. Heights and architectural finishes estimated from street level.
export function zhukMid(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,hypot,PI}=Math
 const metal='#47474a',white='#f1eee5',glass='#46616f'
 function face(id,i,j){
  const a=b[id][5],x=a[i*2],z=a[i*2+1],dx=a[j*2]-x,dz=a[j*2+1]-z
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  return [art.place(x,base/(a.length/2-1),z,atan2(dz,dx)),hypot(dx,dz)]
 }
 function pane(f,x,y,w,h,d){
  f.box(x,y,d,w,h,.12,white)
  f.box(x,y,d+.07,w-.14,h-.13,.07,glass)
  f.box(x+.16*w,y,d+.12,.053,h,.05,white)
  f.box(x,y-h/2,d+.1,w+.15,.08,.27,'#aca9a4')
 }
 art.level('land',410)
 const a=r[57][2]
 for(const [d,positions] of [[4,[699,717,724,732,739,746,754,762,770,778,783]],[-3.88,[815,822,830,838,846,853,861,869,877,886,903,912,921,927]]]){
  for(const n of positions){
   let i=0
   while(a[i+2]<n)i+=2
   const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i]),x=n-d*sin(t),z=a[i+1]+(n-a[i])*Math.tan(t)+d*cos(t)
   if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.35))continue
   const f=art.place(x,height(x,z),z,t),h=9.5+2*sin(n)
   f.cyl(0,2.3,0,.47,5.6,'#594c43')
   f.cyl(0,.45,0,.49,1.16,'#e1dfd3')
   for(const j of [-1,0,1]){
    const u=1.95*j,w=1.62*sin(n+3*j)
    f.rod(0,2.7,0,u,h*.64,w,.21,'#594c43')
    f.part('stone',u,h*.85-j*j,w,6.9,7.4,6.6,j===0?'#537937':j>0?'#456930':'#3b5c2f',n+j)
   }
  }
 }
 // Two street-facing walls of 29A and the adjoining shop at 29.
 for(const [id,i,j,count,col] of [[2327,7,6,1,'#773335'],[3770,8,7,2,'#325e51'],[3770,7,6,2,'#5d4941']]){
  const [wall,len]=face(id,i,j),w=len/count
  const [x,y,z]=wall.world(len/2,0,1),f=wall.frame(0,height(x,z)-y,0)
  f.box(len/2,1.82,.13,len,5.6,.32,'#ab866f')
  f.box(len/2,4.6,.34,len,.24,.77,'#e4d7c3')
  for(let k=0;k<count;k++){
   const x=(k+.5)*w
   pane(f,x-.9,2.42,w-2.34,2.02,.34)
   pane(f,x+w/2-1.02,2.1,1.42,2.75,.34)
   f.box(x,3.98,.41,w-.21,.82,.37,col)
   for(let m=-2;m<=2;m++)f.box(x+m*.69,4,.61,.49,.12+.15*(m%2===0),.04,white)
   for(let m=0;m<4;m++)f.box(x+w/2-1.06,.32-.08*m,.94+m*.35,2.1,.94-.15*m,1.21,'#aeaba4')
   for(let m=0;m<2;m++){
    const u=x+w/2-2.01+1.89*m
    f.rod(u,1.71,.69,u,1.22,2.45,.055,metal)
    for(let j=0;j<3;j++)f.cyl(u,1.23-j*.24,.69+.87*j,.052,1,metal)
   }
   for(let m=0;m<7&&id===3770;m++){
    f.box(x-w*.44,6.19+m*3,.09,.62,3,.22,'#ae6e56')
    f.box(x,5.1+m*3,.1,w,.15,.28,'#e3c6a1')
   }
  }
 }
 const [home,len]=face(201,2,1)
 home.box(len/2,7,.08,len,16.78,.2,'#c5c4be')
 home.box(len/2,-.24,.13,len,2.05,.31,'#887d72')
 for(let j=0;j<18;j++){
  const x=(j+.5)*len/18
  for(let k=0;k<b[201][2];k++){
   const y=2.13+3*k
   pane(home,x,y,1.89,1.62,.19)
   if(k&&j%3===1){
    home.box(x,y-1.34,.76,2.96,.18,1.46,'#999b97')
    home.box(x,y-.8,1.42,2.88,.98,.12,(k+j)%3?'#b5aca1':'#727d82')
    for(const s of [-1,1])home.box(x+1.37*s,y-.8,.81,.13,.98,1.23,metal)
    home.box(x,y-.27,1.42,2.91,.075,.15,metal)
    if((k+j)%2===0)pane(home,x,y+.51,2.85,1.42,1.42)
   }
  }
 }
 for(let x=3;x<len-3;x+=1.5){
  if(x%14<3.5)continue
  const [u,,v]=home.world(x,0,2.19)
  art.place(u,height(u,v),v).part('hedge',0,.54,0,2.32,1.43,1.76,'#49672f',x)
 }
 const [shop,w]=face(3761,1,0)
 shop.box(w/2,1.46,.06,w,4.38,.19,'#a9a6a2')
 shop.box(w/2,3.59,.31,w+.28,.34,.87,metal)
 pane(shop,2.17,1.65,3.31,1.86,.24)
 pane(shop,5.41,1.34,1.69,2.62,.24)
 for(let j=0;j<2;j++){
  const fence=shop.frame(-1.18-j*2.29,0,-.42)
  fence.box(0,.21,0,2.34,.81,.37,'#858280')
  for(let n=-5;n<=5;n++)fence.box(.21*n,1.39,0,.054,1.65,.06,metal)
  for(const y of [.77,2.04])fence.box(0,y,0,2.31,.09,.08,metal)
 }
 for(const [i,j] of [[2,1],[3,2]]){
  const [f,w]=face(1656,i,j)
  f.box(w/2,1,.09,w,4.15,.21,'#cfb28c')
  for(let row=0;row<5;row++)for(let u=.69;u<w;u+=1.41){
   f.box(u+(row%2)*.28,.09+row*.38,.23,1.37,.35,.13,(row+u)%3<1?'#b29b77':'#c4ad8a')
  }
  for(let u=2;u<w-1;u+=4)pane(f,u,2.78,1.86,1.51,.28)
  if(i===3){
   f.box(w/2,4.35,.22,6.1,.98,.4,'#892d44')
   for(let m=-3;m<=3;m++)f.box(w/2+m*.59,4.38,.45,.44,.21,.03,white)
  }
 }
 art.level('land')
}

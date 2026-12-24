// Широкая у Дзержинского. Фасады привязаны к контурам, отделка приблизительная.
export function shirMid(art,height,r,p,b){
 const {sin,cos,atan2,hypot,PI}=Math,path=r[8][2]
 const white='#fff6df',iron='#272c30',glass='#344956',cream='#e9cb91',brown='#714535'
 function edge(x,d){
  let i=0
  while(i+4<path.length&&path[i+2]<x)i+=2
  const a=atan2(path[i+3]-path[i+1],path[i+2]-path[i])
  const z=path[i+1]+(x-path[i])*Math.tan(a)
  x-=sin(a)*d
  return art.place(x,height(x,z+d*cos(a)),z+d*cos(a),a)
 }
 // Positive local Z faces the street.
 function face(id,i,j){
  const a=b[id][5],x=(a[i]+a[j])/2,z=(a[i+1]+a[j+1])/2
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  return [art.place(x,height(x,z),z,atan2(dz,dx)),hypot(dx,dz)]
 }
 art.level('land',590)
 function windows(f,w,n,rows,y,c){
  f.box(0,y+1.55*(rows-1),.08,w,3.1*rows,.35,c)
  for(let k=0;k<rows;k++)for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5),v=y+k*3.1
   f.box(u,v,.29,1.76,1.78,.13,white)
   f.box(u,v,.38,1.53,1.56,.09,(i+k)%3?glass:'#627984')
   f.box(u+.18,v,.44,.081,1.56,.055,white)
   if(i%5===2&&k){
    f.box(u,v-.87,.8,2.88,.16,1.38,white)
    f.box(u,v-.42,1.45,2.83,.81,.09,'#b7ada1')
    for(const s of [-1,1])f.box(u+s*1.37,v-.42,.88,.09,.81,1.21,white)
   }
  }
 }
 windows(...face(232,0,6),23,5,1.83,'#cfbea4')
 windows(...face(1644,0,6),10,3,1.84,'#ede9dc')
 windows(...face(1654,22,18),6,3,1.82,cream)
 function displays(f,w,n,c,y=1.64){
  f.box(0,y,.18,w,3.36,.48,c)
  for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5)
   f.box(u,y,.47,w/n-.27,2.65,.15,glass)
   f.box(u,y,.57,.079,2.68,.07,white)
   f.box(u,y+.71,.57,w/n-.28,.074,.07,white)
  }
 }
 for(const [i,j,n] of [[4,2,9],[6,4,4]]){
  const [f,w]=face(146,i,j)
  windows(f,w,n,4,5, '#edd6a1')
  displays(f,w,n,'#b9aa93',1.96)
  f.box(0,3.55,1.24,w,.19,2.53,'#de7127',0,0,0,.13)
  f.box(0,3.24,2.47,w,.36,.13,'#f58725')
  for(let k=0;k<3;k++)f.box(0,.17-k*.16,1.34+k*.18,w,.76-k*.08,2.4+k*.36,'#a59c91')
  for(const s of [-1,1]){
   const x=s*2.08
   f.rod(x,1.49,.6,x,1.49,2.5,.07,iron)
   f.rod(x,1.49,2.5,x,.99,3.42,.07,iron)
   for(const z of [.67,2.5,3.4])f.box(x,.64,z,.07,z>3?.78:1.72,.07,iron)
  }
 }
 for(const [start,n,d,h,c] of [[742,13,-10.1,1.06,'#a39382'],[807,12,-10.7,.83,'#d7c8aa'],[978,12,-11.8,2.28,'#eeeae0']]){
  for(let i=0;i<n;i++){
   const f=edge(start+3*i,d)
   f.box(0,h/2-.31,0,3.42,h+.62,.4,c)
   f.box(0,h,0,3.44,.13,.51,start===807?'#994838':white)
   if(start!==742)continue
   f.box(-1.57,.84,0,.36,2.67,.48,c)
   for(const y of [1.19,1.96])f.box(0,y,0,3.22,.055,.055,iron)
   for(let j=-5;j<=5;j++){
    const x=j*.253
    f.box(x,1.64,0,.039,1.06,.039,iron)
    if(j%2===0)for(const s of [-1,1])f.rod(x,1.31,0,x+s*.25,1.77,0,.034,iron)
   }
  }
 }
 const [red,w]=face(1644,0,6)
 red.box(0,10.16,-2.96,w+.79,.23,7.65,'#a74834',0,0,0,.22)
 const [kiosk]=face(3779,6,4)
 displays(kiosk,2.38,1,'#486450')
 kiosk.box(0,3.46,.56,2.68,.23,1.36,'#346454')
 // dzCanopy already dresses both sides of No. 43.
 const [corner,width]=face(4554,6,4)
 for(const s of [-1,1]){
  const f=corner.frame(s*(width/2-.8),0,-.64)
  f.cyl(0,3.43,0,2.27,7.22,white)
  for(const y of [3.17,6.77,7.24])f.cyl(0,y,0,2.57,.19,cream)
  f.part('ringRoof',0,8,0,2.52,1.53,2.52,white)
  f.part('orb',0,8.88,0,.38,.46,.38,cream)
 }
 const [shop,l]=face(11556,0,6)
 displays(shop,l,5,cream)
 displays(shop,l,5,cream,5)
 for(const x of [-4.8,0,4.8])shop.box(x,3.24,.67,4.55,.74,.22,'#b53225')
 for(const [id,i,j] of [[4596,12,10],[4596,8,6],[11555,2,4],[11557,0,8]]){
  const [f,w]=face(id,i,j)
  displays(f,w,2,'#c38756')
  if(id===4596)displays(f,w,2,'#c38756',5)
  else f.box(0,4.1,-.72,w+.23,.21,3.15,brown,0,0,0,.63)
 }
 for(let i=0;i<8;i++){
  const f=edge(929+i*1.9,6.28)
  f.cyl(-1,.44,0,.077,1.36,iron)
  for(const y of [.18,.94])f.box(0,y,0,2.18,.063,.064,iron)
  for(const s of [-1,1])f.rod(-1,.56+s*.36,0,1,.56-s*.36,0,.044,iron)
 }
 const stop=edge(995,-9.62)
 for(const x of [-2.61,2.61])for(const z of [-.94,.94])stop.box(x,1,z,.092,2.83,.092,iron)
 stop.box(0,1.31,-.94,5.18,1.96,.09,'#526065')
 for(let i=0;i<12;i++){
  const a=PI*((i+.5)/12-.5)
  stop.box(0,2.39+.75*cos(a),1.27*sin(a),5.62,.075,.35,iron,0,0,0,atan2(.75*sin(a),1.27*cos(a)))
 }
 for(const x of [-1.71,1.71])stop.box(x,.17,-.47,.12,.68,.47,iron)
 for(let i=0;i<4;i++)stop.box(0,.53,-.69+i*.146,4.23,.078,.128,brown)
}

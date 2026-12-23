// Авиации у санатория «Самара». Размеры оград и деревьев оценены по панорамам.
export function aviaEast(art,height,r,p,b){
 const {PI,sin,cos,hypot,atan2,ceil}=Math
 const a=r[508][2],white='#f1ebdd',iron='#403e39',stone='#ac9a83',glass='#425666',red='#9c4034'
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 // Westbound, positive offsets are on the north side.
 function point(n,d){
  let i=2
  while(-a[i+2]<n)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
  return [-n-d*dz/l,a[i+1]+(-n-a[i])*dz/dx+d*dx/l,atan2(dz,dx)]
 }
 function chain(start,end,d,step,draw){
  const k=ceil((end-start)/step)
  let [x,z]=point(start,d)
  for(let j=0;j<k;j++){
   const [u,v]=point(start+(end-start)*(j+1)/k,d)
   const theta=atan2(v-z,u-x),w=hypot(u-x,v-z)
   draw(at((x+u)/2,(z+v)/2,theta),w,j)
   x=u;z=v
  }
 }
 // Face the street along the actual footprint edge, leaving the spa's
 // existing windows and pediments intact.
 function face(id,i,count,col,baseColor=stone,masonry=false){
  const [,h,levels,,,poly]=b[id],x=poly[i],z=poly[i+1],u=poly[i+2],v=poly[i+3]
  const trim=id===7486?3.65:0,w=hypot(u-x,v-z)-trim,t=atan2(v-z,u-x)+(id===16301?0:PI)
  let y=0
  for(let j=0;j<poly.length-2;j+=2)y+=height(poly[j],poly[j+1])
  const f=art.place((x+u+trim*cos(t))/2,y/(poly.length/2-1),(z+v+trim*sin(t))/2,t)
  if(!count){
   for(const side of [-1,1])for(let j=0;j<16;j++)
    f.box(side*(w/2-.42),.24+j*.46,.11,j%2?.92:.76,.43,.18,white)
   f.box(0,h-.56,.17,w,.11,.42,white)
   return
  }
  f.box(0,h/2-.62,.045,w,h+1.24,.13,col)
  f.box(0,-.54,.13,w,2.5,.15,baseColor)
  f.box(0,h-.2,.2,w+.12,.19,.44,white)
  f.box(0,h+.03,.13,w+.38,.18,.68,red)
  if(masonry){
   for(let j=0;j<10;j++){
    const y=.72+j*.28
    f.box(0,y,.114,w,.018,.02,'#a28e77')
    for(let k=0;k<13;k++)f.box(w*((k+(j%2?.75:.25))/13-.5),y+.14,.114,.021,.28,.02,'#a28e77')
   }
  }
  for(let j=0;j<levels;j++)for(let k=0;k<count;k++){
   const g=f.frame(((k+.5)/count-.5)*w,(j+.55)*h/levels,.16)
   g.box(0,0,0,1.66,1.93,.09,white)
   g.box(0,0,.06,1.43,1.72,.08,glass)
   for(const q of [-.28,.28])g.box(q,0,.112,.051,1.74,.045,white)
   g.box(0,.34,.111,1.45,.06,.048,white)
   g.box(0,-.94,.05,1.87,.12,.37,white)
   g.box(0,1,.05,1.82,.155,.22,white)
  }
  for(const side of [-1,1])f.cyl(side*(w/2-.18),h/2,.24,.105,h,'#68514a')
 }
 art.level('spa',510)
 face(3560,4,0)
 face(3561,4,0)
 art.level('hotel',520)
 face(7482,4,3,white)
 face(7483,4,3,white)
 face(7484,4,5,'#d6c4a7','#916346',true)
 face(7485,8,4,'#d4c3a6','#8e633e',true)
 face(7486,6,6,'#e3d5c2')
 face(16301,6,4,'#c49a6b')
 face(16299,0,4,'#d7aa73')
 face(16297,0,3,white,'#787b79')
 face(7683,0,4,white,'#7d7971')
 art.level('land',450)
 for(const [s,e] of [[689,707],[712,735],[740,758],[764,771],[777,781]]){
  chain(s,e,7.25,2.72,(f,w)=>{
   f.box(0,.04,0,w+.01,.72,.38,stone)
   f.box(-w/2,.89,0,.12,2.1,.12,iron)
   for(const h of [.52,1.46])f.box(0,h,0,w,.054,.055,iron)
   for(let j=-4;j<=4;j++){
    const x=w*j/9
    f.box(x,1,0,.033,1.31,.033,iron)
    f.part('pyr',x,1.69,0,.09,.16,.09,iron)
    if(!(j%2))for(const side of [-1,1]){
     f.rod(x,.75,0,x+side*.17,1.03,0,.026,iron)
     f.rod(x+side*.17,1.03,0,x,1.29,0,.026,iron)
    }
   }
  })
 }
 for(const [s,e,d] of [[688,696,-6.34],[704,718,-6.34],[723,752,-6.34],[755,761,-6.34],[777,785,-6.34],[801,817,-6.34],[821,829,-6.34],[851,860,-6.34],[863,873,-6.34],[881,894,-6.34],[908,916,6.4],[933,944,6.4]]){
  chain(s,e,d,2.64,(f,w,j)=>{
   f.box(0,.6,0,w+.03,2.46,.27,j%3?'#c4b5a3':'#beac94')
   f.box(0,1.85,0,w+.05,.1,.39,'#897766')
   f.box(w/2,.73,0,.33,2.45,.37,stone)
   for(let k=0;k<6;k++)f.box(0,.1+.29*k,0,w,.021,.28,'#9f927e')
  })
 }
 for(const [n,d,color] of [[700,-6.35,'#285b48'],[720,-6.35,'#525c54'],[774,7.4,'#777b78'],[790,6.25,'#656865'],[820,6.55,'#784a3c'],[842,6.15,'#64352d'],[787,-6.5,'#654f40'],[858,-6.46,'#704535'],[898,-6.5,'#86493e']]){
  const f=at(...point(n,d))
  for(const side of [-1,1]){
   const x=side*1.04
   f.box(x*2,1,0,.33,2.72,.38,n===700?'#cb9385':stone)
   f.box(x*2,2.42,0,.43,.13,.49,white)
   if(n!==774&&n!==790)f.box(x,.92,0,2.03,1.92,.123,color)
   for(const y of [.2,1.76])f.box(x,y,0,2.04,.096,.17,iron)
   for(let j=-5;j<=5;j++){
    const y=2.23-.29*(j/5)**2
    f.box(x+j*.18,y/2,0,.047,y,.14,color)
   }
  }
 }
 // Elevated gas line across the two adjoining courtyards.
 chain(812,861,5.95,8,(f,w)=>{
  f.cyl(-w/2,1.46,0,.076,3.42,'#69594b')
  f.rod(-w/2,3.04,0,w/2,3.04,0,.095,'#ad8544')
 })
 art.level('trees',520)
 for(const [d,keys] of [
  [6.08,[693,717,731,742,752,761,783,808,876,910,933,944,954]],
  [-5.89,[711,727,735,743,749,756,781,794,805,813,824,854,868,883,905,919]]
 ]){
  for(const n of keys){
   const f=at(...point(n,d)),h=6.35+sin(n*.74)*1.69
   f.cyl(0,h*.4,0,.36,h*.88,'#625349')
   for(let k=0;k<3;k++){
    const u=cos(n+2.1*k)*1.57,v=sin(n+2.1*k)*1.57
    f.rod(0,2.26,0,u,h-.6,v,.22,'#665244')
    f.part('stone',u,h+k*.71,v,5.62,5.28,5.48,['#517636','#466335','#62833f'][k])
   }
  }
 }
 for(let n=933;n<=960;n+=1.38){
  const f=at(...point(n,7.5))
  f.part('hedge',0,.41,0,2.4,1.87+.46*sin(n),1.89,'#52813f')
 }
 art.level('land')
}

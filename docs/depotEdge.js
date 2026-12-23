// Station square. Shop fittings and masonry sizes estimated from street views.
export function depotEdge(art,height,r,p,b){
 const {atan2,hypot,PI,sin,cos}=Math
 const cream='#f3dfb9',sand='#d3a774',red='#883332',glass='#374653',iron='#453b37',white='#f7efdb'
 art.level('land',535)
 function front(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  const x=a[i]+dx/2,z=a[i+1]+dz/2
  return [art.place(x,height(x,z),z,atan2(dz,dx)),hypot(dx,dz)]
 }
 function pane(f,x,y,w,h,col){
  f.box(x,y,.19,w+.22,h+.22,.28,col)
  f.box(x,y,.35,w,h,.1,glass)
  f.box(x,y,.43,.067,h,.08,col)
  f.box(x,y+h*.21,.43,w,.07,.08,col)
  f.box(x,y-h/2-.08,.28,w+.33,.13,.48,cream)
 }
 // The cylindrical hotel follows the actual polygon, including the recess on the west.
 for(let i=0;i<=20;i+=2){
  const [f,w]=front(1536,i,i+2)
  f.box(0,10.75,0,w+.07,14.6,.22,'#cfab81')
  for(const y of [7.42,10.93,14.3,17.68])f.box(0,y,.12,w+.13,.22,.45,cream)
  f.box(-w/2,11,.16,.26,13.5,.33,sand)
  for(let j=0;j<4;j++)pane(f,0,5.72+j*3.44,Math.min(1.8,w-.74),2.06,white)
  for(const x of [-.62,.62])f.box(x,17.91,.17,.21,.41,.36,cream)
 }
 for(let i=20;i<36;i+=2){
  const [f,w]=front(1776,i,i-2)
  f.box(0,3.54,.02,w+.04,8.14,.28,sand)
  for(const y of [.44,3.96,7.46])f.box(0,y,.23,w+.12,.26,.49,cream)
  const n=Math.max(1,Math.round(w/3.55))
  for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5)
   pane(f,x,1.88,w/n-.48,2.37,iron)
   pane(f,x,5.68,Math.min(1.62,w/n-.45),1.91,white)
   f.box(x,6.93,.24,Math.min(2.08,w/n),.18,.54,cream)
  }
  if(i===24||i===30||i===34){
   f.box(0,3.29,.96,w,.14,1.61,red,0,0,0,.24)
   f.box(0,3.02,1.71,w,.29,.095,red)
  }
 }
 // Additional ironwork on the arched shop already built by semashko.js.
 const arch=art.place(200.22,height(198,-112),-117.05,atan2(-9,6))
 for(const u of [-2.51,2.51]){
  for(let j=0;j<8;j++){
   const point=t=>[u+1.24*cos(t),3.67+1.24*sin(t),.32]
   arch.rod(...point(j*PI/8),...point((j+1)*PI/8),.049,iron)
  }
  arch.box(u,.81,.37,3.74,.21,.5,'#9fae80')
  for(let j=-7;j<=7;j++)arch.box(u+j*.23,.5,.41,.028,.58,.04,iron)
 }
 const [shop,w]=front(2265,18,20)
 shop.box(0,1.99,.12,w,5.42,.36,'#cda57e')
 shop.box(0,4.53,.29,w+.27,.21,.71,cream)
 shop.sign(0,3.75,.36,w-.38,.84,'КОСМЕТИКА И СУВЕНИРЫ',white,'#9a765f')
 pane(shop,0,1.85,2.54,2.17,iron)
 for(const side of [-1,1]){
  shop.box(side*3.65,1.77,.39,4.09,2.36,.14,'#d8ac50')
  for(let j=0;j<16;j++)shop.box(side*3.65,.69+j*.143,.48,4.08,.017,.046,'#9d7432')
 }
 for(let k=0;k<4;k++)shop.box(0,.5-k*.16,.68+k*.32,3.7,.28,.36,red)
 const [cafe,L]=front(2266,2,0)
 cafe.box(0,1.32,.1,L,4.45,.32,'#d9bc88')
 pane(cafe,0,1.52,L-.6,2.38,iron)
 cafe.box(0,3.22,.98,L+.18,.12,1.85,red,0,0,0,.27)
 cafe.sign(0,2.84,1.91,4.71,.45,'ЭКСКУРСИИ',white,'#462927')
 for(const u of [-2.82,2.82])cafe.cyl(u,1.34,1.77,.078,3.26,iron)
 art.level('land')
}

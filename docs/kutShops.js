// Кутузова. Отделка и размеры пристроек приблизительные.
export function kutShops(art,height,r,p,b){
 const white='#faf6e9',glass='#405963',stone='#a99c87',rail='#853e32',green='#167450',red='#d82b2d'
 art.level('land',450)
 function front(id,i,lift,color){
  const [,h,,,,a]=b[id],dx=a[i-2]-a[i],dz=a[i-1]-a[i+1],w=Math.hypot(dx,dz)
  const x=a[i]+dx/2,z=a[i+1]+dz/2,y=height(x,z)+lift
  let sum=0
  for(let j=0;j<a.length-2;j+=2)sum+=height(a[j],a[j+1])
  const top=sum/(a.length/2-1)+h-y,f=art.place(x,y,z,Math.atan2(dz,dx))
  f.box(0,top/2-.8,.05,w,top+1.6,.16,color)
  f.box(0,top-.12,.14,w,.22,.34,white)
  function ground(u,d){
   return height(x+(u*dx-d*dz)/w,z+(u*dz+d*dx)/w)-y
  }
  return {f,w,top,ground}
 }
 function pane(f,x,y,z,w,h,trim=white){
  f.box(x,y,z,w,h,.1,trim)
  f.box(x,y,z+.06,w-.14,h-.14,.05,glass)
  f.box(x,y,z+.1,.065,h,.04,trim)
  f.box(x,y+h*.22,z+.1,w,.06,.04,trim)
 }
 function stairs(f,x,w,d,bottom){
  const n=Math.max(1,Math.ceil(-bottom/.16))
  for(let j=0;j<n;j++)f.box(x,bottom*j/n-.24,d+.31*(j+.5),w,.48,.33,j%2?stone:'#b9ae99')
 }
 const {f,w,top,ground}=front(256,12,.38,'#dfbe89')
 for(let v=3.36;v<top-.25;v+=.19)f.box(0,v,.14,w,.018,.025,'#cba979')
 for(let k=0;k<3;k++){
  const y=3.2+(k+.5)*(top-3.2)/3
  for(let j=0;j<16;j++){
   const u=w*((j+.5)/16-.5)
   pane(f,u,y,.19,1.76,1.72)
   if(j%4===1||j%4===2){
    const closed=(j+k)%3!==0
    f.box(u,y-1.26,.71,3.16,.16,1.32,white)
    f.box(u,y-.72,1.31,3.08,.95,.12,['#bfaa8b','#e8dfce','#a2aca7'][(j+k)%3])
    for(const s of [-1,1])f.box(u+s*1.49,y-.72,.75,.1,.95,1.17,white)
    if(closed){
     pane(f,u,y+.47,1.32,3.08,1.53)
     for(const s of [-1,1])f.box(u+s*1.49,y+.47,.74,.1,1.53,1.16,glass)
    }
   }
  }
 }
 f.box(0,-.9,1.49,w,1.74,3,stone)
 f.box(0,-.07,1.52,w,.14,3.09,'#d6c9b5')
 for(let j=0;j<20;j++){
  const u=w*((j+.5)/20-.5)
  pane(f,u,1.21,.22,w/20-.15,2.38)
  if(j===3||j===13){
   stairs(f,u,2.55,3.06,ground(u,4.25))
   continue
  }
  for(const y of [.41,.93])f.box(u,y,2.91,w/20,.055,.055,rail)
  for(const s of [-1,0,1])f.box(u+s*w/60,.47,2.91,.045,.94,.045,rail)
 }
 f.box(0,2.56,.83,w,.17,1.68,green)
 f.box(0,2.8,1.62,w,.46,.12,green)
 f.sign(-17,2.87,1.71,8,.92,'ТАМАДА',white,'#811b32')
 f.sign(8,2.83,1.71,8,.79,'ПРОДУКТЫ',white,green)
 const {f:g,w:l,top:t,ground:grade}=front(7080,4,1.08,'#ead4b1')
 for(let j=-3;j<=3;j++){
  pane(g,j*2.43,(t+3.34)/2,.2,1.68,t-3.98)
  pane(g,j*2.43,1.32,.19,2.23,2.44)
 }
 g.box(0,2.97,.31,l,.93,.44,red)
 g.sign(-2,2.97,.55,6,.92,'Пятёрочка',white,red)
 g.box(-2,2.45,1.26,4.92,.19,2.62,green)
 pane(g,-2,1.17,2.42,4.65,2.34,green)
 for(const s of [-1,1]){
  pane(g.frame(-2+s*2.28,0,1.29,-s*Math.PI/2),0,1.17,0,2.32,2.34,green)
  g.box(-2+s*1.1,1.16,2.54,.1,2.32,.09,green)
 }
 g.box(-2,-.67,1.98,5,1.34,4,stone)
 stairs(g,-2,3.68,3.98,grade(-2,5))
 const drop=grade(8,3.18)
 g.box(4.25,drop/2-.09,3.18,Math.hypot(7.5,drop),.18,1.6,stone,0,Math.atan2(drop,7.5))
 for(const d of [2.43,3.93]){
  g.rod(.5,.9,d,8,.9+drop,d,.06,'#737878')
  for(let i=0;i<=5;i++)g.box(.5+i*1.5,.45+drop*i/5,d,.05,.9,.05,'#737878')
 }
}

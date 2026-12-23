// Западный ряд Кольцова. Размеры карнизов и рисунок резьбы оценочные.
// Локальная ось X идёт на запад, Z направлена к скверу.
export function kolWest(art,height,r,p,b){
 const {atan2,hypot,sin,cos,PI}=Math
 const white='#f4ebd6',wood='#544039',iron='#393533',glass='#435463'
 art.level('land',520)
 function facade(id,edge,color,base){
  const [,h,,,,a]=b[id],x=a[edge],z=a[edge+1],dx=a[0]-x,dz=a[1]-z,w=hypot(dx,dz)
  const y=height(x,z),f=art.place(x,y,z,atan2(dz,dx))
  let top=h
  for(let j=0;j<a.length-2;j+=2)top+=(height(a[j],a[j+1])-y)/(a.length/2-1)
  f.box(w/2,top/2-.76,.036,w,top+1.52,.14,color)
  f.box(w/2,-.14,.13,w,1.89,.11,base)
  for(const [v,d] of [[.84,.18],[top-.34,.23],[top-.09,.5]])f.box(w/2,v,.16,w,.12,d,white)
  return {f,w,top}
 }
 function arch(f,x,y,z,radius,width,color){
  for(let j=0;j<12;j++){
   const a=PI*j/12,b=PI*(j+1)/12
   f.rod(x+radius*cos(a),y+radius*sin(a),z,x+radius*cos(b),y+radius*sin(b),z,width,color)
  }
 }
 function window(f,x,y,w,h,round=false){
  f.box(x,y,.17,w+.22,h+.16,.16,white)
  f.box(x,y,.28,w,h,.11,glass,0,0,1)
  f.box(x,y,.35,.055,h,.055,white)
  f.box(x,y+h*.23,.35,w,.066,.062,white)
  f.box(x,y-h/2-.09,.29,w+.41,.13,.4,white)
  if(round){
   const v=y+h/2
   for(let k=-5;k<=5;k++){
    const t=k/11,l=w*Math.sqrt(.25-t*t)
    f.box(x+t*w,v+l*.5,.26,w/10,l,.1,glass)
   }
   arch(f,x,v,.31,w*.5+.038,.134,white)
   f.box(x,v,.34,w+.1,.076,.12,white)
  }
 }
 function bay(f,x,y,w,h,n,carved){
  const g=f.frame(x,y,0),frame=carved?wood:'#47483b'
  g.box(0,-.06,.79,w+.18,.18,1.56,iron)
  g.box(0,h,.82,w+.33,.15,1.72,'#5d5047')
  g.box(0,.47,.85,w,1,1.32,frame)
  g.box(0,h*.5+.44,1.39,w,h-.92,.18,glass)
  for(const s of [-1,1]){
   g.box(s*w*.5,h*.5+.44,.8,.076,h-.92,1.2,glass)
   for(const d of [.22,.85,1.48])g.box(s*w*.5,h*.5+.44,d,.115,h-.86,.095,frame)
   for(const v of [.94,h-.47])g.box(s*w*.5,v,.82,.09,.1,1.41,frame)
   g.cyl(s*(w*.5-.13),-y*.5-.26,1.31,.085,y+.75,iron)
  }
  for(const v of [.11,.8,.94,h-.47,h-.13])g.box(0,v,1.52,w+.09,.086,.11,frame)
  for(let k=0;k<=n;k++){
   const u=w*(k/n-.5)
   g.box(u,.5*h,1.52,.098,h,.096,frame)
   if(k===n)break
   const mid=u+w/(2*n)
   if(carved){
    g.box(mid,.45,1.53,w/n-.19,.48,.069,'#70564a')
    for(const s of [-1,1])for(const t of [-1,1])g.rod(mid,.45+s*.2,1.59,mid+t*(w/n-.21)*.5,.45,1.59,.046,frame)
   }else{
    g.box(u,h*.5+.45,1.56,.069,h-.98,.07,white)
    for(const v of [1,h-.52])g.box(mid,v,1.56,w/n,.07,.07,white)
   }
  }
 }
 function portal(f,x,color,arched){
  f.box(x,1.49,.24,3.22,3.67,.12,'#302723')
  for(const s of [-1,1]){
   f.box(x+s*1.67,1.55,.37,.2,3.88,.41,color)
   f.box(x+s*.8,1.18,.33,1.55,2.85,.1,iron)
   for(let k=1;k<10;k++)f.box(x+s*k*.155,1.24,.41,.048,2.78,.066,'#544a42')
   f.box(x+s*.8,2.59,.42,1.58,.095,.088,wood)
  }
  f.box(x,.14,.445,3.17,.29,.085,'#4a3933')
  for(const u of [-1,1]){
   f.box(x+u*.78,.87,.432,1.53,.068,.051,'#625149')
   f.cyl(x+u*.1,1.46,.476,.047,.34,'#b29754')
  }
  if(arched){
   for(let i=-7;i<=7;i++){
    const u=i*.21,h=.74*Math.sqrt(1-(u/1.6)**2)
    f.box(x+u,3.3+h*.5,.25,.216,h,.093,'#302723')
   }
   for(let i=0;i<12;i++){
    const pt=j=>[x+1.67*cos(j*PI/12),3.32+.82*sin(j*PI/12),.34]
    f.rod(...pt(i),...pt(i+1),.22,color)
   }
  }
 }
 const a=facade(3577,4,'#bcb398','#8b7864')
 for(let i=0;i<6;i++)window(a.f,1.61+i*3.16,a.top-1.93,1.41,1.81)
 for(const x of [6.56,9.72,12.88,16.04,18.27])window(a.f,x,1.87,1.1,1.72)
 const yard=a.f
 yard.box(.56,.52,.37,3.32,2.83,.36,'#938e81')
 for(const u of [3.62,-2.87]){
  const red=u<0
  yard.box(u,1.02,.47,3.19,2.5,.14,red?'#994b38':'#583d32')
  for(let i=-9;i<=9;i++)yard.box(u+i*.168,1,.56,.035,2.45,.059,red?'#883e32':wood)
  for(const s of [-1,1])yard.box(u+s*1.69,1.06,.4,.15,3.01,.26,iron)
  for(const dir of [-1,1]){
   const u0=u+dir*.76
   for(const y of [.34,1.89])yard.box(u0,y,.613,1.51,.064,.072,iron)
   yard.rod(u0-dir*.67,1.88,.605,u0+dir*.67,.34,.605,.059,iron)
  }
  if(red){
   yard.box(u,2.74,-1.59,3.98,.19,5.03,'#868476',0,0,0,.09)
   yard.box(u,1.08,-3.69,3.81,3.52,.21,'#b8a68b')
  }
 }
 for(const x of [.24,.98]){
  const g=yard.frame(x,0,1.36)
  g.box(0,.46,0,.56,.92,.58,'#3a5043')
  g.box(0,.96,.02,.64,.12,.67,'#2e4436')
  for(const s of [-1,1])g.part('orb',s*.28,.015,-.21,.11,.22,.22,iron)
 }
 const pole=yard.frame(1.78,0,1.77,.46)
 pole.cyl(0,1.25,0,.077,2.89,iron)
 pole.part('cyl',0,2.49,.08,.72,.064,.72,'#bd342f',0,0,0,PI/2)
 pole.part('cyl',0,2.49,.12,.59,.037,.59,'#24568d',0,0,0,PI/2)
 for(const s of [-1,1])pole.rod(-.22,2.49+s*.22,.15,.22,2.49-s*.22,.15,.062,'#bd342f')
 pole.box(0,1.89,.06,.67,.29,.08,white)
 pole.box(-.11,1.88,.11,.28,.066,.039,iron)
 pole.box(-.1,1.93,.11,.14,.054,.036,iron)
 pole.rod(.03,1.935,.114,.16,1.99,.114,.023,iron)
 pole.box(.177,1.876,.11,.14,.09,.034,iron)
 for(const u of [-.187,-.04,.18])pole.part('orb',u,1.82,.11,.069,.069,.045,iron)
 const d=facade(3575,2,'#d3ab72','#785040')
 portal(d.f,.18,white,true)
 for(const x of [2.74,4.94,7.16,9.34])window(d.f,x,2.04,1.46,2.12)
 for(const x of [1.16,3.04,7.54,9.49])window(d.f,x,d.top-2.04,1.18,1.79,true)
 bay(d.f,5.3,4.06,2.85,d.top-4.24,3,true)
 for(const y of [3.48,3.73])d.f.box(6.36,y,.21,8.92,.107,.25,white)
 const e=facade(3576,2,'#e2c79b','#844535')
 for(const x of [1.12,3.11,5.1,7.09])window(e.f,x,1.83,1.26,1.73)
 bay(e.f,e.w/2,3.26,e.w-.36,e.top-3.41,9,false)
 const g=facade(3574,2,'#e4d7bd','#817567')
 portal(g.f,.32,'#876954',false)
 for(const x of [3.35,5.95,8.66])window(g.f,x,1.94,1.25,1.66)
 const upper=g.f.frame(g.w/2,0,1.05)
 upper.box(0,(g.top+3.58)/2,-.46,g.w,g.top-3.58,1.12,'#e4d7bd')
 upper.box(0,3.56,-.39,g.w+.19,.26,1.66,wood)
 upper.box(0,g.top-.05,-.35,g.w+.4,.29,1.91,wood)
 for(const u of [-4.32,-2.17,0,2.17,4.32])window(upper,u,(g.top+3.6)/2,1.23,1.69)
 for(const u of [2.1,6.96,10.48])g.f.cyl(u,1.49,1.26,.089,4.04,iron)
 art.level('land')
}

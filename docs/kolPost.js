// Кольцова у почты. Глубина эркеров и рисунок ковки приблизительные.
// На фасаде ось U идёт с востока на запад, Z направлена к улице.
const {atan2,PI,sin,cos}=Math
const trim='#f1e5cd',cream='#e6d6b6',red='#884e42',glass='#495356',wood='#6d4035'
function windowAt(g,u,y,w,h,ornate=false){
 g.box(u,y,.21,w+.25,h+.24,.17,trim)
 g.box(u,y,.32,w,h,.1,glass,0,0,1)
 g.box(u,y,.39,.059,h,.06,cream)
 g.box(u,y+h*.24,.39,w,.069,.07,cream)
 g.box(u,y-h/2-.15,.29,w+.49,.14,.46,trim)
 if(!ornate)return
 g.box(u,y+h/2+.14,.26,w+.53,.17,.32,trim)
 g.box(u,y+h/2+.28,.24,.46,.16,.33,cream)
 for(const s of [-1,1]){
  g.box(u+s*w*.43,y-h/2-.3,.25,.16,.18,.32,trim)
  g.rod(u+s*(w/2+.23),y+h/2+.24,.37,u,y+h/2+.5,.37,.085,trim)
 }
}
function balcony(f,w){
 f.box(0,-.11,.87,w+.19,.23,1.58,trim)
 f.box(0,-.24,.87,w+.05,.09,1.42,cream)
 function rail(g,L,n){
  for(const y of [.08,.86,.98])g.box(0,y,0,L,.053,.066,trim)
  for(let i=0;i<=n;i++){
   const u=(i/n-.5)*L
   g.box(u,.49,0,.04,.98,.042,cream)
   if(i===n)continue
   for(const s of [-1,1]){
    g.rod(u,.46,0,u+.5*L/n,.46+s*.39,0,.032,trim)
    g.rod(u+L/n,.46,0,u+.5*L/n,.46+s*.39,0,.032,trim)
   }
  }
 }
 rail(f.frame(0,0,1.58),w,9)
 for(const s of [-1,1]){
  rail(f.frame(s*w/2,0,.91,PI/2),1.34,4)
  f.rod(s*w*.4,-.21,1.32,s*w*.4,-.66,.25,.15,cream)
 }
}
function band(g,l,r,y,h,d,col){
 g.box((l+r)/2,y,d/2-.03,r-l,h,d,col)
}
function wall(g,l,r,h,tone){
 band(g,l,r,h/2-.56,h+1.12,.2,tone)
 band(g,l,r,-.21,1.78,.22,red)
 for(const y of [.76,h-.31,h-.09])band(g,l,r,y,.13,.36,trim)
}
export function kolPost(art,height,r,p,b){
 const at=(x,z,dx,dz)=>art.place(x,height(x,z),z,atan2(dz,dx))
 art.level('land',525)
 // Арка №18 совпадает с осью прохода r1628–1629.
 const a=at(-421,683,-23,-15),west=at(-421,683,-7,-5)
 for(const [l,u] of [[-14.37,-1.92],[1.92,12.43]]){
  const side=l>0?west:a
  wall(side,l,u,7.5,'#d7c5ad')
  for(let k=0;k<7;k++)band(side,l,u,.94+.41*k,.03,.25,'#b6a485')
  for(const x of [l+.16,u-.16]){
   side.box(x,3.93,.23,.29,6.31,.26,cream)
   for(const h of [.76,3.57,6.95])side.box(x,h,.29,.44,.24,.31,trim)
  }
 }
 band(a,-1.92,1.92,5.425,4.15,.21,'#d7c5ad')
 band(a,-1.92,1.92,7.35,.3,.36,trim)
 band(a,-14.37,0,3.6,.18,.34,trim)
 band(west,0,12.43,3.6,.18,.34,trim)
 for(let j=0;j<24;j++){
  const point=i=>[1.88*cos(i*PI/24),2.69+.65*sin(i*PI/24),.29]
  const [x,y,z]=point(j),[u,v,w]=point(j+1)
  a.rod(x,y,z,u,v,w,.19,trim)
  const low=Math.max(y,v)
  a.box((x+u)/2,(low+3.42)/2,.05,x-u+.02,3.42-low,.21,'#d7c5ad')
 }
 for(const x of [-12.46,-9.5,-6.54,-3.58,3.43,6.29,9.15]){
  windowAt(x>0?west:a,x,1.99,1.29,1.87,true)
  windowAt(x>0?west:a,x,5.26,1.36,2.06,true)
 }
 windowAt(a,0,5.19,1.47,2.29,true)
 for(const x of [-9.5,0,9.15])balcony((x>0?west:a).frame(x,3.96,0),3.09)
 a.sign(-2.02,3.27,.48,.52,.32,'18','#ffffff','#2359a1')
 // Почта с розовой штукатуркой нижнего этажа и решётками в витринах.
 const link=at(-405,694,-4,-3)
 link.box(2.5,2.69,-2.65,5.04,8.01,5.33,'#dbcba5')
 link.box(2.5,6.75,-2.65,5.18,.19,5.54,'#8f8071')
 wall(link,0,5,6.8,'#dbcba5')
 band(link,0,5,1.82,2.98,.25,'#bd9084')
 for(const x of [1.22,3.75])for(const y of [1.8,5.03])windowAt(link,x,y,1.68,1.81)
 const post=at(-405,694,-11,-8)
 wall(post,-10.18,0,6.8,'#dbcba5')
 band(post,-10.18,0,1.82,2.98,.25,'#bd9084')
 for(const u of [-8.41,-5.09,-1.77]){
  windowAt(post,u,5.03,1.82,2.04)
  if(u===-1.77)continue
  windowAt(post,u,1.79,2.2,1.45)
  for(let i=-3;i<=3;i++)post.box(u+.29*i,1.79,.45,.034,1.46,.055,'#4b4541')
 }
 post.box(-1.77,1.33,.28,1.92,2.72,.21,'#79767a')
 post.box(-1.77,1.77,.41,1.64,1.44,.085,glass)
 post.box(-1.77,1.36,.46,.072,2.66,.06,trim)
 post.sign(-1.77,2.98,.48,3.16,.58,'ПОЧТА РОССИИ','#ffffff','#21437b')
 post.sign(-3.21,2.25,.46,.57,.44,'20',trim,'#a2332c')
 for(let i=0;i<3;i++)post.box(-1.77,.02+i*.11,.77-i*.15,2.26,.13,1.2-i*.29,'#776c60')
 // Эркер занимает верхнюю часть въезда №22.
 const e=at(-391,703,-12,-9)
 for(const [l,u] of [[-15,-1.94],[1.94,7.1]]){
  wall(e,l,u,6.8,'#dbc09d')
  band(e,l,u,3.23,.19,.34,cream)
 }
 for(const x of [-13.48,-10.98,-8.48,-5.98,-3.48,3.8]){
  windowAt(e,x,1.81,1.1,1.51,true)
  windowAt(e,x,4.94,1.23,1.78,true)
 }
 for(const x of [-8.48,3.8])balcony(e.frame(x,3.63,0),2.36)
 band(e,-1.85,1.85,4.91,3.78,1.32,wood)
 for(const h of [3.13,3.54,6.35,6.69])e.box(0,h,.75,3.96,.15,1.41,'#53352a')
 for(let i=-2;i<=2;i++){
  e.box(i*.72,4.99,1.31,.62,2.34,.095,glass)
  e.box(i*.72,5.54,1.38,.67,.08,.08,wood)
 }
 e.sign(0,4.64,1.43,.54,.35,'22',trim,'#2058a4')
 // Модель закрытых ворот утоплена за внешнюю грань портала.
 for(const s of [-1,1]){
  e.box(s*.88,.99,.07,1.73,2.3,.13,'#44352f')
  e.box(s*1.91,1.48,.13,.18,3.28,.19,cream)
 }
 const f=at(-374,715,-8,-5)
 wall(f,-9.46,0,6.8,'#e6deca')
 band(f,-9.46,0,1.5,3.38,.27,red)
 for(const x of [-7.88,-4.73,-1.58]){
  windowAt(f,x,4.84,1.37,1.89)
  f.box(x,1.36,.31,1.39,1.62,.16,wood)
  f.box(x,1.36,.41,1.22,1.43,.08,glass)
  f.box(x,1.36,.47,.08,1.43,.07,wood)
 }
 f.sign(-8.84,4.72,.37,.47,.33,'24',trim,'#245199')
 const bin=at(-366.4,722.4,-8,-5)
 for(const s of [-1,1]){
  bin.box(s*.43,.52,0,.75,1.04,.76,s<0?'#476445':'#4f5553')
  bin.box(s*.43,1.06,0,.81,.13,.85,'#354137')
 }
 for(let j=0;j<4;j++){
  const shrub=at(-367.2-j*.67,723.4+j*.79,-8,-5)
  shrub.part('hedge',0,.91,0,1.64,2.35,1.47,j%2?'#546f34':'#3e5d31')
 }
}

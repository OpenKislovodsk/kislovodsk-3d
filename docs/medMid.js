// Героев Медиков, от дома 11 до Ленинградской. Малые формы
// привязаны к краям фасадов и переходам, размеры приблизительные.
export function medMid(art,height,r,p,b){
 const {atan2,sin,cos,PI}=Math
 const pale='#e9e6d9',glass='#526676',iron='#353b3d',metal='#888780'
 const place=(x,z,t)=>art.place(x,height(x,z),z,t)
 function facade(id,i,j){
  const a=b[id][5],x=a[i],z=a[i+1],dx=a[j]-x,dz=a[j+1]-z
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  return art.place(x,y/(a.length/2-1),z,atan2(dz,dx))
 }

 art.level('land',385)
 // Narrow raised entrance on the slope, the lowest steps meet the footpath.
 const wall=facade(163,0,6)
 const [sx,,sz]=wall.world(65,0,0)
 const f=place(sx,sz,atan2(-114,-22))
 f.box(0,.01,.12,9.8,1.24,.27,'#988373')
 f.box(0,1.86,.12,9.8,2.57,.27,iron)
 for(let j=-3;j<=3;j++){
  const u=j*1.37
  f.box(u,1.88,.28,1.3,2.41,.068,j?glass:'#28373d')
  f.box(u,2.62,.33,1.31,.052,.064,pale)
  f.box(u,1.89,.33,.05,2.41,.064,pale)
 }
 for(const s of [-1,1])f.box(s*.14,1.64,.37,.047,.43,.06,pale)
 f.box(0,3.22,1,10.13,.14,1.97,'#d3b28d',0,0,0,.09)
 f.box(0,3.02,1.96,10.13,.24,.08,'#cba379')
 for(const s of [-1,1]){
  f.cyl(s*4.78,1.47,1.74,.092,3.2,iron)
  f.rod(s*4.78,2.54,1.74,s*4.78,3.2,1.12,.068,iron)
 }
 f.box(0,-.06,.69,9.82,1.37,1.24,'#9c907f')
 for(let i=0;i<3;i++)f.box(0,.17-.067*i,1.41+.22*i,2.41,.70-.134*i,.23,'#c4b4a3')
 for(const s of [-1,1]){
  f.rod(1.19*s,1.49,1.21,1.19*s,.91,2,.065,iron)
  f.rod(1.19*s,1.49,1.21,4.76*s,1.49,1.21,.065,iron)
  f.cyl(1.19*s,.39,1.91,.052,1.22,iron)
  for(let j=0;j<8;j++)f.cyl(s*(1.19+j*.51),1.05,1.21,.04,.88,iron)
 }

 // Enclosed balconies, following each building's own storey count.
 for(const [id,i,j,starts] of [[217,6,4,[9,13,34,38,58,62,82,86]],[1638,6,4,[7,11,31,35]],[2374,16,18,[12,16,42,46,72,76]]]){
  const g=facade(id,i,j),levels=b[id][2],step=b[id][1]/levels
  for(const u of starts)for(let l=1;l<levels;l++){
   const h=l*step
   g.box(u,h+.11,.43,3.79,.23,1.08,'#c0bdb0')
   g.box(u,h+.63,.43,3.66,.91,.98,(l+u)%5?'#dedcce':'#a38874')
   g.box(u,h+1.99,.43,3.6,1.86,.95,glass)
   for(let k=-2;k<=2;k++)g.box(u+k*.9,h+1.99,.93,.078,1.86,.065,pale)
   g.box(u,h+2.48,.94,3.66,.056,.065,pale)
   g.box(u,h+2.96,.44,3.73,.11,1.05,metal)
  }
 }
 for(const [x,z,t] of [[-838,-1650.48,.39],[-840.95,-1651.59,.34],[-824,-1658,.23]]){
  const g=place(x,z,t)
  g.box(0,.04,0,2.46,.29,1.32,'#67503c')
  for(const s of [-1,1]){
   g.box(0,.05,s*.7,2.62,.47,.14,'#b5afa3')
   g.box(s*1.24,.05,0,.14,.47,1.28,'#b5afa3')
   for(let k=-2;k<=2;k++){
    g.part('stone',k*.44,.37,s*.31,.61,.48,.58,'#50733a',k)
    g.part('orb',k*.44,.57,s*.31,.33,.18,.26,k%2?'#d78540':'#c35153')
   }
  }
 }
 for(const [x,z] of [[-812,-1707],[-799,-1734],[-783,-1767]]){
  const g=place(x,z,-1.08)
  g.cyl(0,3.43,0,.19,7.37,'#8d8e87')
  g.cyl(0,.54,0,.29,1.48,'#77786f')
  g.rod(0,6.85,0,0,7.55,.63,.09,metal)
  g.rod(0,7.55,.63,0,7.77,1.89,.09,metal)
  g.box(0,7.78,2.15,.39,.19,.82,metal)
  g.box(0,7.67,2.15,.34,.06,.71,'#f5f1d9')
 }

 // Faces follow traffic on the approach side of each zebra.
 for(const [x,z,t] of [[-763,-1792,-1.0883],[-765,-1805,.7454],[-753,-1795,.7584],[-685,-1924,-1.0475],[-672,-1931,-2.8753]]){
  for(const s of [-1,1]){
   const d=s*3.9,v=s*(z===-1792?3.85:2.2)
   const g=place(x-d*sin(t)-v*cos(t),z+d*cos(t)-v*sin(t),t+s*PI/2)
   const main=x===-685&&s===1
   g.cyl(0,main?1.6:1.15,0,.077,main?3.74:2.95,metal)
   g.box(0,2.28,0,1.08,1.08,.077,'#d6db46')
   g.box(0,2.28,.05,.87,.87,.037,'#1e549c')
   for(let k=0;k<15;k++)g.box(0,2.64-k*.048,.08,.048+k*.049,.052,.031,'#fffdf2')
   g.part('orb',.042,2.41,.106,.098,.098,.044,iron)
   g.rod(.03,2.35,.108,-.024,2.16,.108,.059,iron)
   for(const j of [-1,1]){
    g.rod(-.024,2.17,.108,j*.13,2.064,.108,.048,iron)
    g.rod(.019,2.29,.108,j*.116,2.22,.108,.039,iron)
   }
   if(main){
    g.box(0,3.47,0,.82,.82,.089,pale,0,PI/4)
    g.box(0,3.47,.054,.65,.65,.035,'#eec131',0,PI/4)
   }
  }
 }
}

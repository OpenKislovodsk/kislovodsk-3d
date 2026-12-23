// Боковые фасады торгового ряда и летняя площадка у восточного проезда.
export function rowShops(art,height,r,p,b){
 const dark='#43352e',cream='#e9d5b0'
 art.level('public',450)
 for(const z of [-349,-354,-359,-364,-369]){
  const f=art.place(-355,height(-355,z),z,-Math.PI/2)
  f.box(0,.37,.09,4.98,1.6,.23,cream)
  f.box(0,1.56,.18,4.66,2.68,.17,'#f4f1e9')
  for(let i=0;i<12;i++)f.box(0,.35+i*.22,.28,4.64,.025,.03,'#bdbcb6')
  f.box(0,3.04,.6,5,.19,1.38,cream,0,0,0,.13)
 }
 const x=-347.4,z=-358
 const f=art.place(x,height(x,z),z,Math.PI/2)
 f.box(0,.03,.69,9,.43,1.55,'#996c50')
 f.box(0,3.12,.79,9,.16,1.78,dark,0,0,0,.18)
 f.box(0,2.83,1.64,9,.31,.08,dark)
 for(const s of [-1,1]){
  f.cyl(s*4.4,1.57,1.41,.083,2.76,dark)
  const g=f.frame(s*2.6,0,1.41)
  for(const y of [.32,1.18])g.box(0,y,0,3.72,.065,.075,dark)
  for(let i=-9;i<=9;i++)g.cyl(i*.2,.75,0,.042,.92,dark)
  g.box(0,.49,-.37,3,.53,.49,'#ae6146')
  for(let i=-4;i<=4;i++){
   g.part('hedge',i*.33,.85,-.37,.53,.42,.48,'#52803d')
   g.part('orb',i*.33,1,-.28,.19,.17,.19,i%2?'#d63347':cream)
  }
 }
 f.box(.44,.27,1.23,.75,.16,.44,dark)
 f.box(.44,.9,1.23,.68,1.34,.09,dark)
 f.sign(.44,1,1.3,.59,.87,'МЕНЮ',cream,'#263734')
 for(const [u,w] of [[-359,7.7],[-368,8.9],[-386,11]]){
  const h=art.place(u,height(u,-341),-340.48)
  const y=i=>3.89-.76*Math.sin(i*Math.PI/14)
  for(let i=0;i<14;i++){
   const a=w*(i/14-.5)
   h.rod(a,y(i),0,a+w/14,y(i+1),0,.025,dark)
   h.part('orb',a,y(i)-.06,0,.11,.15,.11,'#ffe7ad',0,0,1)
  }
 }
}

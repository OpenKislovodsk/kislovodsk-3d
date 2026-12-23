// Чкалова у Авиации и Ласточки. Панорамы 2025, размеры ориентировочные.
export function chkalovMiddle(art,height,roads){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const white='#fff5de',glass='#415662',stone='#b5a58f',pink='#d5998b',green='#35604c',iron='#52433b',pi=Math.PI
 art.level('land',590)
 function arch(p,x,y,z,r,c){
  for(let i=0;i<8;i++){
   const a=i*pi/8,b=a+pi/8
   p.rod(x+r*Math.cos(a),y+r*Math.sin(a),z,x+r*Math.cos(b),y+r*Math.sin(b),z,.15,c)
  }
 }
 function facade(p,w,n,h,color){
  p.box(0,h/2-.35,.05,w,h+.72,.26,color)
  p.box(0,.16,.19,w,.92,.21,stone)
  p.box(0,h,.22,w+.24,.23,.54,white)
  for(let y=1.68;y<h;y+=3.26){
   for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5)
    p.box(x,y,.22,1.57,1.91,.15,white)
    p.box(x,y,.31,1.27,1.66,.1,glass)
    p.box(x,y,.38,.07,1.68,.07,white)
    p.box(x,y+.36,.38,1.3,.07,.07,white)
    p.box(x,y-.98,.33,1.77,.14,.39,white)
    if(h>5)arch(p,x,y+.8,.35,.71,white)
   }
  }
 }
 const wine=at(-676.5,-31,-pi/2+.056)
 facade(wine,18,6,6.8,pink)
 facade(at(-682,-40.5,pi+.083),12,4,6.8,pink)
 wine.sign(0,3.15,.48,7,.64,'ВИНОТЕКА  СТРИЖАМЕНТ',white,'#702d35')
 wine.sign(6,3.13,.47,.53,.43,'41',white,'#33506a')
 const t=at(-676,-40)
 t.cyl(0,5,0,3.43,3.6,'#e2b956')
 for(let i=0;i<12;i++){
  const f=t.frame(0,0,0,i*pi/6)
  f.box(0,5.1,1.7,.74,2,.09,glass)
  f.box(0,5.4,1.76,.77,.085,.06,white)
 }
 for(const y of [3.32,6.8])t.cyl(0,y,0,3.92,.25,white)
 t.part('spire',0,8.66,0,4.18,3.7,4.18,'#98a3ac')
 t.cyl(0,10.52,0,.095,1,iron)
 for(const [x,z,a,c,name] of [[-654,-42,pi/2,'#e39878','ПРОДУКТЫ'],[-672,-6,-pi/2,'#493932','РОБУСТА']]){
  const p=at(x,z,a)
  p.box(0,1.4,0,9,3.94,6,c)
  p.box(0,3.44,0,9.45,.27,6.7,iron)
  for(const u of [-3,0,3]){
   p.box(u,1.33,3.1,2.54,2.41,.23,glass)
   p.box(u,1.33,3.25,.1,2.41,.11,white)
  }
  p.sign(0,2.98,3.17,5,.62,name,white,iron)
 }
 const l=at(-648,48,pi/2+.245)
 facade(l,8.25,3,3.7,'#f4b326')
 l.part('mansard',0,5,-5,8.85,2.8,11.18,green)
 for(const x of [-2.4,2.4]){
  l.box(x,4.4,-.19,1.54,1.5,.94,white)
  l.box(x,4.5,.32,1.21,1.14,.11,glass)
  l.part('pyr',x,5.8,-.6,2.17,1.48,2.47,green)
  l.box(x,2.95,.39,.86,.49,.45,white)
  for(let i=-2;i<=2;i++)l.box(x+i*.12,2.95,.63,.048,.34,.036,stone)
 }
 l.sign(0,3.2,.46,3.4,.61,'ЛАСТОЧКА',green,white)
 for(const [x,z,a,name] of [[-652,32,pi/2,'ЛАСТОЧКА  26'],[-668,39,-pi/2,'КУБАНЬ']]){
  const p=at(x,z,a)
  for(const u of [-2,2]){
   p.box(u,1.3,0,.6,3.45,.78,stone)
   p.box(u,3,0,.85,.25,.95,white)
  }
  arch(p,0,2.75,0,2,iron)
  p.sign(0,3.34,.1,3.33,.62,name,white,green)
  for(let i=0;i<5;i++)p.box(0,.31-i*.115,i*.39,3.36,.76,.42,stone)
 }
 function line(x,z,u,v,type){
  const n=Math.ceil(Math.hypot(u-x,v-z)/2.5),w=Math.hypot(u-x,v-z)/n
  for(let i=0;i<n;i++){
   const k=(i+.5)/n,p=at(x+k*(u-x),z+k*(v-z),Math.atan2(v-z,u-x))
   if(type==='rail'){
    p.box(-w/2,.47,0,.09,1.3,.09,white)
    for(const y of [.2,1]){p.box(0,y,0,w,.075,.08,white);p.rod(-w/2,y,0,w/2,1.2-y,0,.069,white)}
   }else{
    p.box(0,.86,0,w+.06,2.68,.27,type)
    p.box(0,.05,0,w,.94,.38,white)
    p.box(-w/2,1.12,0,.26,2.57,.45,type)
    p.box(0,2.23,0,w,.11,.37,iron)
    if(type===brick&&i%3===0)p.part('hedge',0,2,.21,2.88,1.68,.85,green)
   }
  }
 }
 const brick='#a56851'
 line(-674,-79,-666,-59,brick)
 line(-658,-35,-656,-20,'rail')
 line(-670,-29,-669,-11,stone)
 line(-656,56,-670,105,'#795046')
 line(-670,55,-684,104,brick)
 art.level('trees',640)
 for(const [x,z] of [[-670,-17],[-669,-23],[-653,21],[-653,27],[-655,39],[-672,61],[-677,80],[-681,94],[-663,74],[-668,90]]){
  const slim=x>-670&&z>0,h=slim?11:8
  const p=at(x,z)
  p.cyl(0,h*.29,0,.37,h*.65,iron)
  for(let i=0;i<4;i++)p.part('hedge',Math.cos(i*2),h*(.54+.1*i),Math.sin(i*2),slim?2.7:4.9,slim?6:4,slim?2.75:4.4,['#446637','#618542','#698449','#779449'][i])
 }
 art.level('land')
}

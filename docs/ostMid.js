// Островского от Некрасова к Аликоновской. Положение витрин,
// рисунок лоджий и завершение башни восстановлены приблизительно.
export function ostMid(art,height,r,p,b){
 const {atan2,hypot,ceil,cos,sin,PI}=Math
 const iron='#454440',cream='#f2ead9',pane='#536974',wine='#79392e'
 const place=(x,z,t)=>art.place(x,height(x,z),z,t)
 function face(id,i,j){
  const [,h,n,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  y/=a.length/2-1
  return [art.place(a[i],y,a[i+1],atan2(dz,dx)),hypot(dx,dz),h/n,n]
 }
 function entrance(f,u,clinic){
  const [x,y,z]=f.world(u,0,0),g=f.frame(u,height(x,z)-y,0)
  const stone=clinic?'#cbb5a1':'#999183'
  g.box(0,2.05,.12,2.26,2.8,.31,iron)
  for(const s of [-1,1]){
   g.box(.52*s,2.07,.3,.95,2.52,.061,clinic?pane:'#6f6055')
   g.box(.16*s,2.03,.36,.032,.48,.061,cream)
  }
  for(let i=0;i<5;i++)g.box(0,.26-i*.084,.55+i*.42,3.55,1.07-i*.18,.43,stone)
  g.box(0,3.56,.97,4.73,.17,2.22,clinic?wine:iron)
  for(const s of [-1,1]){
   g.cyl(1.58*s,1.96,1.5,.082,3.2,iron)
   g.cyl(1.58*s,.47,2.42,.06,1.19,iron)
   g.rod(1.58*s,1.76,.45,1.58*s,1.04,2.45,.066,iron)
  }
  if(clinic)g.sign(0,3.83,2.09,5.12,.65,'СТОМАТОЛОГИЯ',cream,wine,true)
 }
 art.level('land',455)
 for(const [id,i,j,us] of [[4277,6,0,[10,23]],[2424,2,0,[4,18]],[3469,2,0,[4.3,19.5]],[3469,0,6,[5.5,18.4]],[3264,6,4,[4,16]]]){
  const [f,w,step,n]=face(id,i,j)
  for(let l=1;l<n;l++){
   const y=l*step
   for(const u of us){
    const glazed=id!==4277||l%2===1
    f.box(u,y, .58,3.88,.15,1.37,'#ab9f91')
    f.box(u,y+.56,1.21,3.74,1,.11,id===3469&&l%3===1?'#d6b784':'#eee7d9')
    for(const s of [-1,1])f.box(u+s*1.82,y+.6,.64,.085,1.04,1.18,cream)
    if(glazed){
     f.box(u,y+step*.5+.45,1.21,3.68,step-1.15,.075,pane)
     for(let k=-2;k<=2;k++)f.box(u+k*.912,y+step*.5+.45,1.28,.065,step-1.07,.069,cream)
     f.box(u,y+step-.12,1.25,3.84,.11,.16,cream)
    }
   }
  }
  if(id===4277)entrance(f,4.6,false)
  if(id===3264){
   const [x,y,z]=f.world(w/2,0,0)
   const g=f.frame(w/2,height(x,z)-y,0)
   for(let j=0;j<12;j++){
    const u=w*((j+.5)/12-.5),[xx,yy,zz]=g.world(u,0,0)
    const low=height(xx,zz)-yy-.55
    g.box(u,(3.41+low)/2,.045,w/12+.01,3.41-low,.142,wine)
   }
   for(const u of [-7,-4,4,7]){
    g.box(u,1.88,.17,2.02,1.92,.18,cream)
    g.box(u,1.88,.29,1.87,1.8,.07,pane)
    g.box(u,1.88,.34,.084,1.81,.05,cream)
   }
   entrance(f,w/2,true)
  }
  if(id===3469&&i===2){
   const g=f.frame(w*.5,n*step,-10.5)
   g.cyl(0,.9,0,8.42,2.25,'#e4dfd2')
   for(let k=0;k<20;k++){
    const a=PI*k/10,t=g.frame(4.22*sin(a),0,4.22*cos(a),-a)
    t.box(0,1.2,0,1.04,1.29,.1,pane)
   }
   g.cyl(0,2.12,0,9.13,.22,iron)
   g.part('cup',0,2.4,0,8.91,.62,8.91,'#6b7078')
  }
 }
 const [kiosk,w]=face(12295,2,0)
 kiosk.box(w/2,.92,.09,w,5.1,.19,'#827f7a')
 for(const u of [2.37,8.63,15.71]){
  kiosk.box(u,2.09,.22,3.77,1.61,.11,cream)
  kiosk.box(u,2.11,.3,3.55,1.39,.091,pane)
  kiosk.box(u,2.11,.36,.071,1.39,.09,cream)
 }
 const [doorX,doorY,doorZ]=kiosk.world(5.52,0,0)
 const door=kiosk.frame(5.52,height(doorX,doorZ)-doorY,0)
 door.box(0,1.22,.22,1.41,2.58,.18,cream)
 door.box(0,1.22,.34,1.24,2.44,.086,iron)
 door.box(.46,1.24,.41,.046,.32,.042,cream)
 kiosk.box(w/2,3.43,.22,w+.32,.22,.83,'#484947')
 function span(x,z,u,v,type){
  const l=hypot(u-x,v-z),n=ceil(l/1.86),step=l/n
  for(let i=0;i<n;i++){
   const q=(i+.5)/n,g=place(x+(u-x)*q,z+(v-z)*q,atan2(v-z,u-x))
   if(type==='hedge'){
    g.part('stone',0,.61,0,2.65,1.96,1.38,i%3?'#516838':'#45683d',i)
    continue
   }
   g.box(0,.76,0,step+.033,2.76,.15,type)
   g.box(0,2.13,0,step+.035,.092,.23,iron)
   g.box(-step/2,.89,0,.154,2.75,.26,'#8e8677')
   if(type===wine)for(let j=-3;j<=3;j++)g.box(j*step/7,1.03,.087,.043,2.12,.023,'#904031')
  }
 }
 span(-1125,-1929,-1114,-1929,'#c3b189')
 span(-1102,-1929,-1095,-1928,wine)
 span(-1095,-1928,-1088,-1927,'#aeab97')
 span(-1074,-1923,-1066,-1922,wine)
 span(-1051,-1921,-1034,-1919,'#bfb699')
 span(-1034,-1919,-1027,-1919,wine)
 span(-1027,-1919,-1009,-1920,'#b8b59e')
 span(-975,-1903,-928,-1906,'hedge')
 span(-906,-1886,-898,-1882,'#bc7549')
 // Low flat-roof garage doors on the south side.
 for(let j=0;j<4;j++){
  const g=place(-1031,-1893+j*3.4,PI/2)
  g.box(0,1.1,0,3.4,3.12,5.5,'#c6c0b5')
  g.box(0,2.71,0,3.42,.18,5.74,'#787268')
  for(const s of [-1,1])g.box(s*.759,1.1,2.78,1.49,2.43,.09,'#deddd3')
 }
}

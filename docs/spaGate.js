// The railings follow the survey axes. All dimensions of the fittings are estimates.
export function spaGate(art,height,r,p,b){
 const {sin,cos,atan2,PI}=Math
 const stone='#c9bca2',white='#f0e7d6',iron='#333536',green='#2e5043',gold='#c8a973'
 art.level('land',495)
 const at=(x,z,a)=>art.place(x,height(x,z),z,a)
 function axis(i,d){
  const [x,z,X,Z]=r[i][2],a=atan2(Z-z,X-x)+(i===3047?PI:0)
  const [u,v]=i===3047?[222,-294]:[x,z]
  return at(u+d*cos(a),v+d*sin(a),a-PI/2)
 }
 function post(f,h){
  f.box(0,h*.43,0,.54,h*1.21,.54,stone)
  f.box(0,.19,0,.68,.62,.68,'#968c75')
  for(const [y,w] of [[h-.15,.59],[h,.71]])f.box(0,y,0,w,.115,w,white)
  f.part('pyr',0,h+.17,0,.64,.29,.64,'#978d75')
 }
 function rail(f,w,h,c,scroll){
  for(const y of [.26,h*.7,h-.13])f.box(0,y,0,w,.068,.081,c)
  const n=Math.ceil(w/.17)
  for(let i=0;i<=n;i++){
   const x=w*(i/n-.5)
   f.box(x,h*.53,0,.038,h-.19,.038,c)
   if(scroll&&i%2===0){
    f.part('spire',x,h+.038,0,.079,.19,.079,c)
    f.rod(x-.14,h*.83,0,x,h*.72,0,.029,c)
    f.rod(x+.14,h*.83,0,x,h*.72,0,.029,c)
   }
  }
 }
 function gate(f,c,opening,count){
  for(const k of [-1,1]){
   post(f.frame(k*2.87,0,0),2.36)
   for(let j=0;j<count;j++){
    const u=k*(4.46+j*3.18),[x,,z]=f.world(u,0,0)
    const q=f.frame(u,height(x,z)-f.world(0,0,0)[1],0)
    rail(q,2.76,2,c,true)
    q.box(0,.02,0,3.23,.59,.39,stone)
    post(q.frame(k*1.59,0,0),2.13)
   }
   const leaf=f.frame(k*2.6,0,0,-k*opening).frame(-k*1.28,0,0)
   rail(leaf,2.55,2.26,c,true)
   leaf.rod(-1.26*k,.28,0,1.26*k,1.54,0,.046,c)
   for(let j=0;j<12;j++){
    const ring=t=>[.31*cos(t),1.09+.31*sin(t),.047]
    leaf.rod(...ring(PI*j/6),...ring(PI*(j+1)/6),.043,gold)
   }
  }
 }
 gate(axis(3047,10),iron,1.42,3)
 const entry=axis(3052,5.93)
 gate(entry,green,1.28,1)
 const bar=entry.frame(-2.16,0,-.95)
 bar.box(0,.5,0,.28,1.21,.33,green)
 bar.box(2.18,.87,0,4.38,.095,.115,iron)
 for(let j=0;j<5;j++)bar.box(.49+j*.85,.87,0,.31,.099,.119,white)
 // Dress the north return of the existing gatehouse.
 const a=b[5298][5],hut=at((a[0]+a[2])/2,(a[1]+a[3])/2,atan2(a[1]-a[3],a[0]-a[2]))
 hut.box(0,1.38,.042,4.47,4.35,.24,'#dab379')
 for(let j=0;j<16;j++)hut.box(0,.04+.219*j,.167,4.44,.013,.017,'#b79562')
 hut.box(0,3.58,-1.16,4.96,.16,3.46,'#595856',0,0,0,.24)
 for(let i=-12;i<=12;i++)hut.box(.19*i,3.66,-1.16,.069,.055,3.46,'#797674',0,0,0,.24)
 hut.box(-.91,1.78,.21,1.72,1.55,.12,'#674731')
 hut.box(-.91,1.77,.27,1.55,1.38,.09,'#4a6268')
 hut.box(-.91,1.77,.33,.068,1.39,.056,white)
 hut.box(-.91,1,.39,1.92,.11,.48,white)
 hut.box(.98,1.12,.2,1.22,2.46,.22,'#553826')
 hut.box(.98,1.65,.33,.99,1.12,.09,'#47636b')
 for(const k of [-1,1])hut.cyl(.98+.87*k,1.16,1.82,.072,2.72,iron)
 for(let j=0;j<16;j++){
  const t=PI*(j+.5)/16
  hut.box(.98+.9*cos(t),2.48+.58*sin(t),1.04,.19,.064,1.97,'#ce6b32',0,atan2(.58*cos(t),-.9*sin(t)))
 }
 const lane=axis(3048,6)
 for(const k of [-1,1]){
  const side=lane.frame(k*2.19,0,0,PI/2)
  side.box(0,0,0,5.41,.55,.31,white)
  rail(side,5.4,1.03,iron,false)
  for(const u of [-2.62,2.62])side.box(u,.36,0,.33,1.55,.37,white)
 }
 for(const [x,z] of [[278,-215],[277,-212],[241,-150],[245,-147],[259,-181],[260,-180],[262,-181]]){
  const f=at(x,z,0)
  if(x>270)for(let j=0;j<3;j++)f.part('spire',0,1.28+.71*j,0,1.54-.28*j,2.91,1.62-.27*j,green)
  else f.part('hedge',0,.72,0,2.14,1.88,1.77,'#507339',x)
 }
 // Garden directory and a short stair to the north facade.
 const board=axis(3050,5.25).frame(3.18,0,0)
 board.box(0,1.3,0,1.08,2.87,.21,green)
 board.box(0,1.72,-.12,.94,1.66,.04,white)
 for(let i=0;i<4;i++)board.box(-.23+.13*(i%2),2.25-i*.32,-.157,.31,.22,.03,'#93ac75')
 for(let i=0;i<5;i++)board.box(.26,2.23-.12*i,-.158,.24,.035,.03,green)
 const front=at(262,-161.5,atan2(-13,-24))
 for(let j=0;j<9;j++)front.box(0,.54-.11*j,.56+j*.32,3.48,1.68-.13*j,.35,white)
 for(const k of [-1,1]){
  front.rod(k*1.63,2.26,.56,k*1.63,.86,3.16,.085,iron)
  for(let i=0;i<9;i++)front.cyl(k*1.63,1.78-.17*i,.56+.32*i,.057,1,iron)
 }
 art.level('land')
}

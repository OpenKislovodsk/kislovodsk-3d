// Mira 11. Low sandstone ranges and round exhibition tower are set out
// on the existing survey contour. The historic gate faces the museum square.
const mortar='#ab967a',sand='#c7af8d',cap='#dfc9a7',iron='#373833',metalRoof='#637071'
const stoneShades=['#c5a986','#bb9e7d','#cfb697','#cbb392','#b89f81','#d2bb9b']
const gate=[-289.8,584.6,.41]
const {cos,sin,hypot,PI}=Math

export function museumGatePassage(x,z){
 const dx=x-gate[0],dz=z-gate[1],a=gate[2]
 return Math.abs(dx*cos(a)+dz*sin(a))<1.12&&Math.abs(-dx*sin(a)+dz*cos(a))<2.55
}

function masonry(f,x,z,w,h,d){
 f.box(x,h/2-1.25,z,w,h+2.5,d,mortar)
 const rows=Math.ceil(h/.37),n=Math.ceil(w/.91),course=h/rows,block=w/n
 for(let j=0;j<rows;j++)for(let i=-1;i<n;i++){
  const start=Math.max(0,(i+(j%2)*.5)*block),end=Math.min(w,(i+1+(j%2)*.5)*block)
  if(end-start<.07)continue
  const col=stoneShades[(i+2+(j*11+i*i)%17)%stoneShades.length]
  f.box(x-w/2+(start+end)/2,(j+.5)*course,z+d/2+.012,end-start-.028,course-.029,.075,col)
 }
}

function roundTower(art,height){
 const x=-318.4,z=572.4,d=16.7
 const f=art.place(x,height(x,z),z)
 f.cyl(0,2.65,0,d,8.4,sand)
 f.cyl(0,6.87,0,d+.42,.43,cap)
 const r=d/2
 for(let i=0;i<32;i++){
  const t=i*PI/16,q=f.frame(r*sin(t),0,r*cos(t),-t)
  if(i%5===1){
   q.box(0,5.2,.12,.21,1.29,.11,iron)
   q.box(0,4.48,.08,.44,.125,.24,cap)
  }
  for(let row=0;row<9;row++){
   q.box(row%2?.33:-.33,.45+row*.67,-.014,.71,.048,.085,mortar)
  }
 }
 f.part('ringRoof',0,8.07,0,d+.19,2.02,d+.19,metalRoof)
 f.part('spire',0,9.27,0,d*.36,1.04,d*.36,metalRoof)
 for(let i=0;i<16;i++){
  const t=i*PI/8
  f.rod((r+.05)*sin(t),7.12,(r+.05)*cos(t),r*.33*sin(t),9.07,r*.33*cos(t),.042,'#747e7f')
 }
}

function museumWing(art,height,x,z,X,Z,width,wallHeight,doubleFront=false){
 const u=(x+X)/2,v=(z+Z)/2,a=Math.atan2(Z-z,X-x),length=hypot(X-x,Z-z)
 const f=art.place(u,height(u,v),v,a)
 f.box(0,wallHeight/2-1,0,length,wallHeight+2,width,sand)
 f.part('mansard',0,wallHeight+.96,0,length+.45,2.05,width+.51,metalRoof)
 for(const side of doubleFront?[0,1]:[0]){
  const face=f.frame(0,0,0,side*PI)
  face.box(0,wallHeight-.17,width/2+.06,length,.27,.23,cap)
  for(let i=0;i<Math.floor(length/3.25);i++){
   const x=-length/2+1.7+i*3.25
   face.box(x,wallHeight*.59,width/2+.075,.23,1.18,.105,iron)
   face.box(x,wallHeight*.59-.64,width/2+.11,.49,.135,.32,cap)
  }
  for(let row=1;row<15;row++)face.box(0,row*wallHeight/15,width/2+.016,length,.026,.061,mortar)
 }
 return f
}

export function krepostMuseum(art,height,name){
 art.level('public',1080)
 art.identify(name)
 roundTower(art,height)
 // Two ranges flank the passage from the arch to the open courtyard.
 museumWing(art,height,-309,570,-295.9,576.45,8.6,5.45,true)
 museumWing(art,height,-282.5,583.04,-246,601,8.6,5.45,true)
 museumWing(art,height,-245,601,-214,575,9.1,5.7,true)
 const inner=museumWing(art,height,-300,543,-305,560,11.8,4.55,true)
 const office=inner.frame(0,0,0,PI)
 office.box(-3.2,1.3,6.02,1.55,2.6,.18,'#59432f')
 office.box(-3.2,2.65,6.4,2.41,.13,1.15,metalRoof)

 const [x,z,angle]=gate,g=art.place(x,height(x,z),z,angle)
 for(const side of [-1,1]){
  masonry(g,side*7.92,0,12,3.7,1.54)
  g.box(side*7.92,3.77,0,12.18,.26,1.72,cap)
  masonry(g,side*2.3,0,1.38,4.77,2.4)
  g.box(side*2.3,4.84,0,1.63,.21,2.62,cap)
  for(let i=0;i<6;i++)g.box(side*(3.12+i*1.76),4.03,0,.69,.56,1.46,cap)
  g.box(side*4.01,2.37,.82,.58,.98,.13,'#574635')
  g.box(side*5.1,2.52,.82,.61,.77,.13,'#645847')
  g.box(side*8.93,2.23,.8,.15,.93,.09,iron)
  const door=g.frame(side*1.57,0,-.28,side*1.04)
  door.box(side*.57,1.13,0,1.24,2.54,.14,'#59412e')
  for(let j=0;j<7;j++)door.box(side*(.11+j*.16),1.11,.085,.035,2.43,.052,'#836245')
  for(const h of [.48,1.95])door.box(side*.6,h,.105,1.12,.08,.05,iron)
 }
 // Radial voussoirs leave a real opening in the gate.
 const n=21
 for(let i=0;i<n;i++){
  const t=(i+.5)*PI/n
  const x=1.73*cos(t),y=2.52+1.73*sin(t)
  g.box(x,y,0,.286,.39,2.44,stoneShades[i%stoneShades.length],0,t-PI/2)
 }
 g.box(0,4.66,0,3.25,.73,2.36,sand)
 g.box(0,5.07,0,4.7,.24,2.59,cap)
 for(let j=-2;j<=2;j++)g.box(j*.97,5.47,0,.61,.66,2.35,cap)
 g.sign(0,4.64,1.2,2.4,.42,'МУЗЕЙ «КРЕПОСТЬ»','#524232',cap,true)
 const stone=art.place(-287.1,height(-287.1,596),596,.44)
 stone.part('stone',0,.62,0,2.57,1.35,1.68,'#b7a184')
 stone.box(0,.64,.67,1.65,.7,.13,'#645846')
 stone.sign(0,.66,.75,1.54,.54,'Кисловодск · 1803','#f0e5d0','#645846',true)
 for(const [x,z,n] of [[-300,578,.72],[-305,578,1.05],[-298,581,.62],[-294,580,.92],[-292,578,.63],[-303,581,.77]]){
  const f=art.place(x,height(x,z),z,0)
  f.box(0,.095,0,1.31,.19,1.18,'#b7a48b')
  f.part('stone',0,.41,0,n,.86,.72,stoneShades[Math.round(n*10)%stoneShades.length])
 }
 art.identify(null)
 art.level('land')
}

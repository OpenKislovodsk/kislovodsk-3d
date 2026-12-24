// Klubnaya. Facade elevations and boundary offsets are visual estimates.
export function dekClub(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,PI,hypot}=Math
 const a=r[928][2],t=atan2(a[3]-a[1],a[2]-a[0])
 const white='#f6efe4',iron='#393936',brick='#bb7448',cream='#e6d7b2',rose='#ad766b'
 function edge(x,d){
  const z=a[1]+(x-a[0])*Math.tan(t)+d*cos(t)
  x-=d*sin(t)
  return art.place(x,height(x,z),z,t)
 }
 art.level('land',410)
 for(let x=1209;x<1379;x+=2.45){
  if(x>1355&&x<1368)continue
  const q=edge(x,-3.61)
  if(x<1345){
   q.box(-1.29,.72,0,.079,1.98,.094,iron)
   for(const y of [.28,1.44])q.box(0,y,0,2.68,.064,.068,iron)
   for(let i=-4;i<=4;i++)q.box(.28*i,.85,0,.039,1.55,.043,iron)
   if(x<1249||x>1279)q.part('hedge',0,.81,-1.28,3.11,2.17,2.24,'#476432',x)
  }else{
   q.box(0,.81,0,2.72,2.65,.34,'#e2c98a')
   q.box(-1.29,.92,.12,.39,2.84,.36,'#edd69c')
   q.box(0,2.14,0,2.72,.14,.52,'#876c52')
  }
 }
 for(let x=1212;x<1377;x+=6.34){
  if(x>1352&&x<1370)continue
  const q=edge(x,-6.61+.4*sin(x)),h=7.7+1.41*cos(x)
  q.cyl(0,h*.34,0,.34,h*.8,'#67523e')
  if(x>1335){
   for(let j=0;j<5;j++)q.part('spire',0,2.65+j*1.19,0,5.9-j,4.3,5.9-j,'#325a48')
  }else for(let j=-1;j<=1;j++){
   q.rod(0,1.93,0,j*1.62,h*.82,cos(x+j),.15,'#634e3c')
   q.part('stone',j*1.62,h-j*j,cos(x+j),5.72,6.27,5.8,j?'#4e7035':'#698a40',x+j)
  }
 }
 for(const x of [1215,1231,1248]){
  const q=edge(x,-4.12)
  q.cyl(0,1.36,0,.096,3.36,iron)
  q.part('orb',0,3.24,0,.54,.54,.54,'#fff1c7',0,0,1)
 }
 art.level('public',340)
 for(const [id,i,n] of [[2862,2,11],[4511,0,3],[4512,0,5],[4513,0,4]]){
  const ring=b[id][5],dx=ring[i+2]-ring[i],dz=ring[i+3]-ring[i+1],w=hypot(dx,dz)
  let y=0
  for(let k=0;k<ring.length-2;k+=2)y+=height(ring[k],ring[k+1])/(ring.length/2-1)
  const x=ring[i]+dx/2,z=ring[i+1]+dz/2,base=height(x,z)
  const q=art.place(x,base,z,atan2(dz,dx))
  const main=id===2862,H=b[id][1]+y-base
  q.box(0,H/2-.84,-.13,w,H+1.62,.36,main?cream:'#c2855d')
  q.box(0,.14,-.32,w,1.88,.29,main?rose:'#8e5540')
  q.box(0,H-.16,-.28,w,.21,.62,main?'#964532':'#704f41')
  for(let j=0;j<n;j++)for(let k=0;k<b[id][2];k++){
   const u=(j+.5-n*.5)*w/n,v=1.92+3.12*k
   q.box(u,v,-.39,1.79,1.87,.2,white)
   for(const s of [-1,1])q.box(u+.416*s,v,-.507,.76,1.68,.06,'#536575')
   q.box(u,v+.45,-.56,1.74,.071,.066,white)
   q.box(u,v-.96,-.51,1.92,.13,.49,main?rose:cream)
  }
  for(let j=0;j<n;j++){
   const u=(j+.5-n*.5)*w/n
   q.box(u,H-1.55,-.38,1.63,1.62,.16,white)
   q.box(u,H-1.55,-.48,1.48,1.47,.08,'#536575')
   q.box(u,H-1.55,-.54,.065,1.5,.054,white)
  }
  if(!main)continue
  for(let j=0;j<5;j++)q.box(0,.71-.175*j,-1.08-.38*j,2.84,1.03,.81,rose)
  q.box(0,2.23,-.69,2.47,2.59,.23,white)
  q.box(0,2.28,-.85,1.92,2.44,.18,'#665047')
  for(const s of [-1,1]){
   q.box(s*.94,3.88,-1.45,2.05,.15,2.82,'#a34d37',0,-s*.29)
   q.cyl(s*1.69,2.1,-2.32,.12,3.06,iron)
  }
  for(const x of [-13,-10,-7,6,9,12]){
   q.cyl(x,1.11,-.99,.32,.72,white)
   q.part('cup',x,1.51,-.99,.82,.4,.82,white)
  }
 }
 art.level('land',305)
 for(let x=1288;x<1379;x+=2.45){
  if(x>1352&&x<1361||x>1367&&x<1376)continue
  const q=edge(x,3.69)
  q.box(0,.86,0,2.71,2.83,.37,'#d8c599')
  q.box(-1.29,1.08,0,.41,3.19,.54,brick)
  q.box(0,2.31,0,2.77,.14,.53,'#825b4c')
  for(let j=0;j<5;j++)q.box(0,.39+j*.34,-.19,2.33,.024,.035,'#b9a573')
 }
 const g=edge(1356.5,3.72)
 for(const s of [-1,1]){
  g.box(s*2.51,1.36,0,.6,3.85,.71,brick)
  g.box(s*1.1,.93,0,2.16,2.23,.18,iron)
 }
 for(let j=-10;j<=10;j++){
  const y=2.94-.0067*j*j
  g.box(.22*j,y,0,.25,.41,.41,cream)
  g.box(.22*j,2.25,0,.054,(y-1.83)*1.51,.081,iron)
 }
 const garage=edge(1370.8,5.45)
 garage.box(0,1.19,0,6.76,3.55,4.29,brick)
 garage.box(0,1.16,-2.21,5.57,2.65,.18,'#523c32')
 garage.box(0,3,0,7.04,.25,4.65,'#64534f')
 const bar=edge(1381,0)
 bar.cyl(0,.38,1.98,.14,1.47,'#b33228')
 for(let i=0;i<8;i++)bar.box(0,1,1.75-i*.44,.116,.164,.45,i%2?white:'#be3326')
 bar.rod(0,.24,1.98,0,.96,.35,.066,'#be3326')
 art.level('land')
}

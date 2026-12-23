// Eastern block between the courtyard drive and Sanatornaya.
// Frontages follow the north edges of existing buildings 1559 and 1556.
const {PI,sin,cos,atan2,hypot,ceil}=Math
const iron='#263335',cream='#f3e0b8',brick='#b06a54',gold='#d1ac72',slate='#68625e'
function rail(p,width,stone,gate){
 const n=ceil(width/3.55),w=width/n
 for(let i=0;i<=n;i++){
  const u=i*w-width/2
  if(!gate||!i||i===n){
   p.box(u,.91,0,.43,2.73,.43,stone)
   p.box(u,2.28,0,.55,.14,.55,cream)
   p.part('pyr',u,2.45,0,.52,.23,.52,slate)
  }
  if(i===n)continue
  const mid=u+w/2
  if(!gate)p.box(mid,-.07,0,w,1,.32,slate)
  for(const y of [gate?.18:.48,1.64,1.91])p.box(mid,y,0,w,.055,.052,iron)
  for(let k=1;k<10;k++){
   const x=u+w*k/10
   p.box(x,1.14,0,.043,gate?2.13:1.64,.043,iron)
   if(k%2)p.part('spire',x,gate?2.21:2.04,0,.1,.24,.1,iron)
  }
  if(gate){
   p.box(mid,.44,0,w,.52,.1,'#593d34')
   p.box(u,1.16,0,.08,2.17,.09,iron)
  }
 }
}
function lantern(p){
 p.cyl(0,1.9,0,.115,4.04,iron)
 p.cyl(0,.28,0,.29,.76,iron)
 for(const dx of [-.67,0,.67]){
  const y=dx?3.51:3.96
  if(dx){
   p.rod(0,2.86,0,dx,3.27,0,.072,iron)
   p.cyl(dx,3.38,0,.076,.3,iron)
  }
  p.part('cup',dx,y+.24,0,.43,.47,.43,'#fff2cd',0,0,1)
  p.part('spire',dx,y+.59,0,.57,.24,.57,iron)
  p.part('orb',dx,y+.74,0,.105,.12,.105,iron)
 }
}
function canopy(p,i){
 const bark='#514035',h=7.2+sin(i)*1.24
 p.cyl(0,2.28,0,.56,5.08,bark)
 for(let j=0;j<5;j++){
  const x=cos(1.26*j+i)*2.38,z=sin(1.26*j+i)*2.38
  p.rod(0,2.85+j*.24,0,x,h+.43*j,z,.28,bark)
  p.part('hedge',x,h+.49*j,z,6.7,6.6,6.5,['#467039','#638945','#567c3d'][j%3])
 }
}
function facade(p,n,arch){
 const w=n*3.1
 p.box(0,3,0,w,9.2,.9,brick)
 p.box(0,.45,.5,w,1.5,.23,slate)
 for(let i=0;i<n;i++){
  const x=3.1*(i-(n-1)/2)
  for(let k=0;k<2;k++){
   const y=2.72+k*3.18
   p.box(x,y,.51,1.76,2.46,.18,cream)
   p.box(x,y,.65,1.39,2.07,.14,'#475469',0,0,1)
   p.box(x,y,.73,.075,2.1,.05,'#8e6142')
   p.box(x,y+.49,.73,1.38,.069,.06,'#8e6142')
   p.box(x,y-1.11,.68,1.93,.16,.36,cream)
  }
 }
 for(let i=0;i<=n;i++)p.box(i*3.1-w/2,4.32,.62,.52,6.86,.38,cream)
 for(const y of [1.17,7.39,7.72])p.box(0,y,.49,w+.68,.21,.83,cream)
 if(arch){
  for(const x of [-6.2,0,6.2]){
   const r=x?1.64:2.03
   for(let j=0;j<17;j++){
    const a=(j+.5)*PI/17
    p.box(x+r*cos(a),7.63+r*sin(a)*.76,.15,r*.22,.42,1.45,cream,0,a-PI/2)
    p.box(x+r*cos(a)*.93,7.53+.35*r*sin(a),.15,r*.2,.77*r*sin(a),1.04,brick)
   }
  }
 }
}
export function herzenEast(art,height,roads){
 const [X,Z,x0,z0]=roads[782][2],a=atan2(Z-z0,X-x0)
 function at(x,z,b){return art.place(x,height(x,z),z,b)}
 function edge(x,d){return at(x,z0+(x-x0)*(Z-z0)/(X-x0)+d/cos(a),a)}
 art.level('land',650)
 for(const [from,to,d,gate] of [[824,842,-9.34],[847,882,-9.34],[882,890,-9.34,true],[890,949,-9.34],
  [824,831,9],[831,839,9,true],[839,872,9],[899,905,9,true]]){
  const n=gate?1:ceil((to-from)/9.8)
  for(let i=0;i<n;i++){
   const w=(to-from)/n
   rail(edge(from+(i+.5)*w,d),w/cos(a),d<0?gold:cream,gate)
  }
 }
 for(const x of [831,856,876,902,924,944])lantern(edge(x,-8.51))
 art.level('trees',950)
 for(const x of [825,834,844,852,862,870,879,893,901,911,919,929,940,948])canopy(edge(x,-5.48),x)
 for(const x of [825,844,852,861,870,907,946])canopy(edge(x,4.42),x)
 art.level('spa',850)
 facade(at(889,-36,atan2(4,16)+PI),5,true)
 facade(at(921.5,-22.5,atan2(7,31)+PI),10,false)
 const stair=edge(926,4.63)
 for(let i=0;i<9;i++)stair.box(0,-.48+i*.085,.42*i,13.5,1.14+i*.17,.44,'#a69f91')
 stair.box(0,.29,5.45,13.5,2.31,3.79,'#bcb6a9')
 for(const u of [-6.64,0,6.64])stair.rod(u,.32,-.1,u,1.79,3.74,.35,slate)
 for(const x of [911,916,936,941]){
  const p=edge(x,8.52)
  p.box(0,.08,0,5.24,1.72,3.94,slate)
  p.box(0,.97,0,5.24,.15,4.02,'#749144')
  p.part('hedge',0,1.4,.74,4.1,1.33,1.96,'#426038')
 }
 art.level('land')
}

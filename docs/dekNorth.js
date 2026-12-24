// Dekabristov above the switchbacks. Fence bays and planting are visual estimates.
export function dekNorth(art,height,r,p,b,lamps=[]){
 const {atan2,cos,sin,PI,hypot}=Math
 const iron='#252e2e',sand='#c9ad85',white='#faf5e3',green='#2a574c'
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const road=r[48][2]
 function edge(z,d){
  let i=64
  while(i+4<road.length&&road[i+3]>z)i+=2
  const t=atan2(road[i+3]-road[i+1],road[i+2]-road[i])
  const x=road[i]+(z-road[i+1])/Math.tan(t)
  return at(x-d*sin(t),z+d*cos(t),t)
 }
 art.level('land',335)
 // Curved bend below the lodge.
 for(let i=0;i<24;i++){
  const x=1396+i*1.24,z=-432-(x-1392)*12/37+4.72
  const q=at(x,z,-.314)
  q.part('hedge',0,.38,0,2.27,1.36,1.36,'#385930',i)
  for(let j=0;j<4;j++)q.part('hedge',j*.33-.5,.75+.1*sin(i+j),-.32,.164,.148,.18,white,j)
 }
 const hut=at(1433,-457,-.86)
 hut.box(0,1.18,0,5.14,3.82,3.42,'#d5b169')
 hut.box(0,3.14,0,5.82,.29,4.14,iron)
 hut.box(-1.4,1.23,1.74,1.22,2.6,.13,'#654335')
 hut.box(.89,1.72,1.74,2.05,1.26,.15,'#465967')
 for(let j=0;j<8;j++)hut.box(.02+j*.25,1.72,1.85,.036,1.28,.046,iron)
 hut.box(.88,1.03,1.86,2.24,.12,.36,sand)
 const gate=at(1454,-463,.39)
 for(const s of [-1,1]){
  gate.box(1.41*s,1,0,2.79,2.6,.17,green)
  for(let n=1;n<9;n++)gate.box(.31*n*s,1,.123,.064,2.4,.058,'#3c6b5b')
  gate.box(2.93*s,.94,0,.37,3.31,.35,iron)
  gate.part('orb',2.93*s,2.84,0,.56,.56,.56,white)
 }
 // Railings on the stone plinth and lighter mesh on the opposite slope.
 function bay(q,mesh){
  const dark=mesh?'#405749':iron
  q.box(-1.25,1,0,.101,3.24,.104,dark)
  if(!mesh){
   q.box(0,.01,0,2.62,1.36,.48,sand)
   q.box(0,.68,0,2.62,.108,.57,'#a18969')
   q.box(0,.37,-.25,2.62,.035,.03,'#997e5e')
  }
  for(const y of [mesh?.22:.77,2.34])q.box(0,y,0,2.55,.063,.073,dark)
  if(mesh){
   for(let i=-2;i<=2;i++)q.box(i*.48,1.27,0,.028,2.17,.03,dark)
   for(let i=1;i<5;i++)q.box(0,.2+i*.43,0,2.54,.028,.03,dark)
  }else{
   for(let i=-4;i<=4;i++)q.box(i*.267,1.6,0,.044,1.86,.05,dark)
   for(const s of [-1,1]){
    q.rod(0,1.15,0,.53*s,1.59,0,.055,dark)
    q.rod(0,2.02,0,.53*s,1.59,0,.055,dark)
   }
  }
 }
 // Follow the inner footpath around the bend. Leave the access gap at the top.
 for(const [x,z,u,v,n] of [[1439,-470,1452,-488,9],[1452,-488,1461,-497,5],[1461,-497,1466,-514,7]]){
  for(let j=0;j<n;j++){
   const t=(j+.5)/n
   bay(at(x+(u-x)*t,z+(v-z)*t,atan2(v-z,u-x)),false)
  }
 }
 for(let j=0;j<58;j++){
  const z=-523-j*2.5
  bay(edge(z,-Math.min(5.8,4.41+Math.abs(z+641)*.025)),false)
 }
 for(let j=0;j<40;j++)bay(edge(-561-j*2.5,6.89),true)
 const post=edge(-665,4.16).frame(0,0,0,PI/2)
 post.cyl(0,1.38,0,.083,3.5,'#777b7c')
 for(let i=0;i<7;i++)post.box(0,2.48+i*.068,.08,.14+i*.13,.076,.048,white)
 for(const s of [-1,1])post.rod(0,2.41,.115,s*.52,3.23,.115,.083,'#c03733')
 post.box(0,3.23,.115,1.08,.085,.085,'#c03733')
 art.level('land',485)
 function tree(q,n){
  const [x,,z]=q.world(0,0,0)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.69))return
  const h=8.68+1.3*sin(n),wood='#665142'
  q.cyl(0,2.18,0,.397,5.62,wood)
  for(let j=0;j<3;j++){
   const u=1.82*sin(n+j*2.09),v=1.82*cos(n+j*2.09)
   q.rod(0,2.41,0,u,h*.83,v,.154,wood)
   q.part('stone',u,h-j*.55,v,6.63,7.73,6.28,j?'#466637':'#65883e',n+j)
  }
 }
 for(let i=0;i<6;i++)tree(at(1396+i*5.34,-424-i*1.72),i)
 for(let i=0;i<6;i++)tree(at(1398+i*5.26,-414-i*1.57),i+1)
 for(const [a,end,d,step] of [[-471,-517,8.8,6.28],[-549,-663,8.65,6.1],[-483,-523,-11.52,6.1],[-526,-660,-10.82,6.64],[-564,-661,15.3,9]]){
  for(let z=a;z>end;z-=step)tree(edge(z,d+.31*sin(z)),z)
 }
 for(let z=-563;z>-655;z-=2.28)edge(z,9.24).part('hedge',0,.62,0,3.62,2.24,2.53,'#44653a',z)
 art.level('land')
}

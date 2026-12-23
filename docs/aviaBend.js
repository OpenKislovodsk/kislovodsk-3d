// Авиации между Тебердинской и развилкой у Луначарского.
// Dimensions are approximate. Positive offsets are north of the road.
export function aviaBend(art,height,r,p,b){
 const {hypot,atan2,cos,sin,PI,ceil,min,max}=Math
 const a=r[508][2],white='#eee9d9',stone='#b2a58d',brick='#a5553d',iron='#4c504d',green='#356355',glass='#354b52'
 function locate(n,d){
  let i=0
  while(a[i+2]>-n)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
  return [-n-d*dz/l,a[i+1]-(n+a[i])*dz/dx+d*dx/l,atan2(dz,dx)]
 }
 const site=([x,z,t])=>art.place(x,height(x,z),z,t)
 function span(start,end,d,size,build){
  const n=ceil((end-start)/size)
  let [x,z]=locate(start,d)
  for(let i=1;i<=n;i++){
   const [u,v]=locate(start+(end-start)*i/n,d),t=atan2(v-z,u-x)
   build(site([(x+u)/2,(z+v)/2,t]),hypot(u-x,v-z),height(u,v)-height(x,z),i)
   x=u;z=v
  }
 }
 art.level('land',485)
 // Garden gates and waist-high rough masonry with staggered joints.
 function wall(s,e,d,color,boards=false){
  span(s,e,d,2.62,(q,l,dy,i)=>{
   q.box(0,.4,0,l+.03,2.6,.24,color)
   q.box(0,1.73,0,l+.05,.1,.36,stone)
   q.box(-l/2,.51,0,.3,2.83,.34,boards?brick:stone)
   const face=d>0?-.128:.128
   if(boards)for(let j=0;j<14;j++)q.box((j-6.5)*l/14,.92,face,.019,1.49,.04,'#582f28')
   else for(let j=0;j<6;j++){
    q.box(0,.3+j*.23,face,l,.017,.025,'#887e70')
    for(let k=0;k<3;k++)q.box((k-1+(j%2)*.42)*l/3,.42+j*.23,face,.014,.22,.02,'#887e70')
   }
   if(!boards&&i%3===1)q.part('hedge',.3,1.6,face,1.9,1.14,.77,'#507039')
  })
 }
 function gate(n,d,c){
  const f=site(locate(n,d)),q=f.frame(0,0,0,d>0?PI:0)
  for(const s of [-1,1]){
   const leaf=q.frame(s*1.08,0,0)
   leaf.box(0,1.04,0,2.13,2.58,.14,c)
   leaf.box(0,1.13,.09,1.83,1.66,.07,'#343b39')
   leaf.box(0,1.13,.133,1.75,1.57,.047,c)
   leaf.box(-s*.83,1.02,.18,.055,.26,.076,white)
   q.box(s*2.29,.71,0,.37,3.57,.39,brick)
   q.box(s*2.29,2.49,0,.51,.14,.51,stone)
   for(let k=0;k<13;k++)q.box(s*2.29,.13+k*.18,.201,.37,.013,.01,'#d09b7b')
  }
  q.box(0,2.35,0,4.63,.15,.36,c)
 }
 wall(963,985,8.6,stone)
 wall(962,977,-8.5,'#af7762',true)
 wall(981,1006,-9.12,'#8f6249',true)
 wall(1006,1013,8.82,stone)
 gate(1015,8.68,green)
 gate(1025,7.43,'#57443a')
 wall(1028,1039,7.42,stone)
 wall(1049,1062,-7.82,'#ac6553',true)
 gate(1064,-7.82,'#774334')
 wall(1066,1087,-7.82,'#ac6553',true)
 wall(1056,1082,7.7,stone)
 gate(1085,7.69,'#493831')
 wall(1088,1115,7.69,'#988c79')
 gate(1117,7.69,'#524340')
 wall(1091,1108,-8.4,'#91644d',true)
 for(const n of [1111,1116,1121])gate(n,-8.4,iron)
 // Concrete retaining wall between the upper and lower carriageways.
 span(1172,1203,-3.13,2.3,(q,l,dy)=>{
  q.box(0,.54,0,l+.03,2.75,.36,'#968f83')
  q.box(0,1.92,0,l+.03,.12,.47,'#ada697')
  q.cyl(-l/2,2.4,0,.076,1.12,'#797e7b')
  for(const y of [2.36,2.91])q.rod(-l/2,y,0,l/2,y+dy,0,.061,'#868a89')
 })
 for(const d of [-3.22,3.22]){
  const q=site(locate(d<0?1066:1070,d))
  q.part('cup',0,.51,0,.73,.99,.69,d>0?'#3e4b46':'#36443c')
  q.box(0,1,0,.75,.13,.71,'#28302e')
  for(const s of [-1,1])q.cyl(.28*s,.06,0,.13,.18,iron)
 }
 art.level('hotel',480)
 // The local +z axis points out of the clockwise frontage.
 function facade(id,j,count,col){
  const poly=b[id][5],x=poly[j],z=poly[j+1],u=poly[j+2],v=poly[j+3]
  const h=b[id][1],stories=b[id][2],l=hypot(u-x,v-z)
  const f=art.place((x+u)/2,(height(x,z)+height(u,v))/2,(z+v)/2,atan2(v-z,u-x)+PI)
  f.box(0,h/2-.64,.034,l,h+1.28,.17,col)
  f.box(0,-.38,.12,l,1.99,.17,'#827c74')
  f.box(0,h-.21,.12,l+.13,.19,.51,white)
  for(let floor=0;floor<stories;floor++)for(let i=0;i<count;i++){
   const q=f.frame((i+.5)*l/count-l/2,1.79+floor*h/stories,.19)
   q.box(0,0,0,1.53,1.77,.16,white)
   q.box(0,0,.09,1.3,1.56,.08,glass)
   q.box(0,0,.14,.07,1.6,.05,white)
   q.box(0,.36,.14,1.38,.06,.05,white)
   q.box(0,-.9,.14,1.71,.11,.41,white)
  }
 }
 facade(5397,0,3,'#99b8bf')
 facade(5401,0,4,'#a4bcc1')
 facade(7612,2,3,'#b3ac96')
 facade(7614,2,4,'#a9a087')
 // The narrow mapped shed is incorporated into the stepped brick garages.
 span(1128,1165,5.74,4.3,(q,l,dy,i)=>{
  const c=i%2?'#a7543e':'#ae6049'
  q.box(0,.86,2.52,l+.015,3.62,5.06,c)
  q.box(0,2.67,2.5,l+.1,.17,5.61,'#73625a',0,0,0,.07)
  q.box(0,2.89,-.27,l+.07,.17,.12,'#68514a')
  for(let k=0;k<15;k++){
   q.box(0,.14*k+.31,-.023,l,.014,.033,'#cf8f72')
   for(let j=0;j<5;j++)q.box((j-2+(k%2)*.4)*l/5,.14*k+.38,-.023,.016,.135,.033,'#cc896e')
  }
  q.box(l/2,1.12,-.052,.26,2.93,.26,c)
 })
 art.level('trees',490)
 const edges=[],walls=[]
 for(const [w,,path] of [...r,...p])for(let i=0;i+3<path.length;i+=2){
  const x=path[i],z=path[i+1],u=path[i+2],v=path[i+3]
  if(min(x,u)>-912||max(x,u)<-1235||max(z,v)<-191||min(z,v)>8)continue
  edges.push([x,z,u-x,v-z,w/2+.65])
 }
 for(const [,,,,,path] of b){
  if(!path.some((x,i)=>!(i%2)&&x<-920&&x>-1240&&path[i+1]<10&&path[i+1]>-193))continue
  const xs=path.filter((_,i)=>!(i%2)),zs=path.filter((_,i)=>i%2)
  walls.push([min(...xs),max(...xs),min(...zs),max(...zs)])
 }
 function plant(n,d){
  const [x,z,a]=locate(n,d)
  if(walls.some(([l,u,t,v])=>x>l-.8&&x<u+.8&&z>t-.8&&z<v+.8))return
  if(edges.some(([u,v,dx,dz,m])=>{
   const t=min(1,max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   return hypot(x-u-dx*t,z-v-dz*t)<m
  }))return
  const q=site([x,z,a]),h=6.65+1.15*sin(n)+(n===1048?3:0)
  q.cyl(0,h*.39,0,.41,h*.88,'#685745')
  for(let i=0;i<4;i++){
   const u=1.68*cos(i*1.66+n),v=1.61*sin(i*1.66+n)
   q.rod(0,h*.46,0,u,h*.87,v,.2,'#574e41')
   q.part('stone',u,h+i*.42,v,5.22,5.12,5.08,['#4a713e','#53723e','#647f41','#416336'][i])
  }
  if(n%3===0)q.part('hedge',1,.42,0,2.68,1.43,1.41,'#487035')
 }
 for(const n of [966,972,983,994,1002,1018,1048,1053,1060,1074,1080,1092,1099,1105,1113,1125,1171,1178,1186])plant(n,6.26)
 for(const n of [966,973,1021,1051,1059,1073,1084,1093,1102,1126,1133,1142,1151])plant(n,-6.22)
 art.level('land')
}

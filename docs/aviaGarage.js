// The western, unpaved branch of Aviatsii. Approximate wall heights and
// garage widths follow the hill. Positive local Z faces the street.
export function aviaGarage(art,height,r,p,b){
 const {atan2,hypot,sin,cos,ceil,PI}=Math
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const brick='#a65d44',mortar='#957c69',slab='#a6a39b',iron='#474948',dark='#282b2a'
 const doors=['#863d31','#747c7c','#576d65','#8f8779','#684139','#485a6a']
 // Align the frontage to the corrected footprint rather than the old
 // polygon which intruded into the lane at the western corner.
 function front(id,i){
  const a=b[id][5],x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z
  const base=a.slice(0,-2).reduce((sum,v,k)=>sum+(k%2?0:height(v,a[k+1])),0)/(a.length/2-1)
  return [art.place(x+dx/2,base,z+dz/2,atan2(dz,dx)+PI),hypot(dx,dz)]
 }
 function gates(q,w,h,index){
  q.box(0,h*.5,0,w+.12,h+.14,.16,iron)
  for(const side of [-1,1]){
   const u=side*w*.25
   q.box(u,h*.5,.09,w/2-.03,h,.08,doors[index%doors.length])
   for(const y of [.34,h-.34])q.box(side*(w*.5-.11),y,.14,.25,.07,.045,iron)
   q.box(.084*side,h*.45,.156,.045,.27,.08,iron)
   q.box(u,h-.1,.14,w/2-.24,.034,.04,iron)
  }
  q.box(0,h*.47,.2,.28,.052,.05,'#353737')
 }
 art.level('public',590)
 const [shell,w]=front(7633,2)
 shell.box(0,3.77,.06,w,12.08,.2,'#77746c')
 for(let j=0;j<3;j++){
  const floor=shell.frame(0,3.26*j,0)
  floor.box(0,.02,.47,w+.23,.22,1.16,slab)
  for(let k=0;k<9;k++){
   const l=w/9,f=floor.frame(l*(k-4),0,.18),c=j?(k%2?brick:'#ab6048'):'#bbb6a5'
   f.box(0,1.64,.03,l-.034,3.06,.16,c)
   for(let t=1;t<=9;t++)f.box(0,t*.31,.115,l-.08,.018,.016,j?mortar:'#8a887c')
   f.box(-l/2,1.64,.095,.26,3.07,.27,'#8b8880')
   const width=k%3===2?1.45:2.13
   f.box(0,1.74,.147,width,1.87,.055,dark)
   for(const s of [-1,1])f.box(s*width/2,1.74,.272,.12,1.91,.31,c)
   f.box(0,2.72,.236,width+.36,.18,.33,slab)
   f.box(0,.77,.237,width+.1,.1,.34,'#807d76')
  }
 }
 shell.box(0,9.8,.41,w+.23,.23,1.18,slab)
 for(let i=-4;i<=4;i++)shell.cyl(i*4,10.2,.22,.043,.74,iron)
 const [side,l]=front(5377,0)
 side.box(0,2.76,.06,l,8.05,.18,'#8e8878')
 side.box(0,6.77,.24,l+.25,.23,.63,iron)
 for(let i=-2;i<=2;i++){
  const f=side.frame(i*l/5,0,.15)
  gates(f.frame(0,-.2,.06),2.9,2.85,i+3)
  f.box(0,4.85,.045,1.54,1.52,.1,'#654738')
  for(const s of [-1,1])f.box(s*.34,4.85,.14,.59,1.31,.12,'#39414a')
  f.box(0,4.03,.165,1.74,.13,.36,slab)
 }
 const [red,L]=front(1507,0)
 red.box(0,2.52,.05,L,8.53,.22,brick)
 red.box(0,.23,.15,L,3.82,.2,'#898375')
 red.box(0,6.8,.26,L+.66,.23,.85,iron)
 for(let i=0;i<7;i++){
  const f=red.frame((i-3)*L/7,0,.24)
  for(const y of [1.12,4.78]){
   f.box(0,y,0,1.28,1.41,.09,dark)
   f.box(0,y+.78,.09,1.6,.15,.27,slab)
   f.box(0,y-.74,.06,1.38,.12,.24,'#775341')
  }
 }
 function garage(x,z,a,k,metal=false){
  const q=at(x,z,a)
  q.box(0,.69,-2.63,3.88,4.15,5.25,metal?'#949997':k%2?brick:'#b48a66')
  q.box(0,2.84,-2.55,3.96,.21,5.73,metal?'#5b696c':iron,0,0,0,-.046)
  q.box(0,2.65,.105,3.8,.14,.21,slab)
  gates(q.frame(0,-.14,.086),3.21,2.6,k)
 }
 for(let i=0;i<4;i++)garage(-1314-i*4.02,-49.8+i*.85,-.208,i+1,true)
 for(let i=0;i<3;i++)garage(-1431-i*4.08,-43.1-i*.33,.08,i+3,true)
 for(let i=0;i<5;i++)garage(-1483-i*3.86,-54.5-i*1.45,.36,i)
 for(let i=1;i<3;i++)garage(-1512-i*3.6,-59.74-i*1.98,-2.64,i+1)
 art.level('land',460)
 function stone(x,z,X,Z,h){
  const n=ceil(hypot(X-x,Z-z)/2.4),a=atan2(Z-z,X-x),w=hypot(X-x,Z-z)/n
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,f=at(x+(X-x)*t,z+(Z-z)*t,a)
   f.box(0,h/2-.45,0,w+.03,h+.9,.38,'#7e7463')
   f.box(0,h,.01,w+.035,.13,.48,slab)
   for(let k=0;k<h/.33;k++)for(let m=-1;m<=1;m++){
    f.box(m*w/3,k*.33,.2,w/3-.024,.297,.084,[mortar,'#aa967c','#a68c6c'][(j+k+m+1)%3])
   }
  }
 }
 stone(-1229,-43.65,-1193,-41.6,1.7)
 stone(-1397,-32.8,-1363,-35.2,1.34)
 stone(-1400,-40.4,-1353,-44.2,1.45)
 // Keep trunks and undergrowth out of both branches and the side paths.
 const edges=[]
 for(const [width,,a] of [...r,...p])for(let i=0;i+3<a.length;i+=2){
  const x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z
  if(x>-1130||x<-1560||z>25||z< -120)continue
  edges.push([x,z,dx,dz,a===r[508][2]?1.8:width/2])
 }
 function free(x,z,d){
  return !edges.some(([u,v,dx,dz,w])=>{
   const s=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   return hypot(x-u-s*dx,z-v-s*dz)<d+w
  })
 }
 art.level('trees',520)
 for(const [x,z,X,Z] of [[-1220,-35,-1285,-41],[-1279,-53,-1293,-55],[-1351,-45,-1386,-42],[-1364,-34,-1395,-30],[-1405,-41,-1426,-42],[-1413,-33,-1458,-36],[-1468,-49,-1476,-52]]){
  const n=ceil(hypot(X-x,Z-z)/1.65)
  for(let i=0;i<n;i++){
   const u=x+i*(X-x)/n,v=z+i*(Z-z)/n+.53*sin(i*3.75)
   if(!free(u,v,1.1))continue
   const f=at(u,v,i),t=sin(i+u)
   f.part('hedge',0,.84,0,2.87,2.8+t*.58,2.24,i%2?'#4d7537':'#426236')
   if(i%4===1&&free(u,v,2.12)){
    f.cyl(0,2.49,0,.38,5.92,'#604f3d')
    for(let j=-1;j<=1;j++)f.part('stone',j*1.77,6.27+t+cos(j),j*.38,5.3,5.66,5.2,j?'#486933':'#557d3c')
   }
  }
 }
 art.level('land')
}

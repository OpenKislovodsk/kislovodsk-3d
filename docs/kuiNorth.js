// Kuibysheva, northern bend. Sizes and setbacks are visual estimates.
export function kuiNorth(art,height,r,p,b,lamps=[]){
 const {sin,cos,hypot,atan2,PI}=Math
 const a=r[19][2],iron='#565e60',cream='#ead7ad'
 function edge(s,d){
  for(let i=0;i+3<a.length;i+=2){
   const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
   if(s>l){s-=l;continue}
   const x=a[i]+(s*dx-d*dz)/l,z=a[i+1]+(s*dz+d*dx)/l
   return art.place(x,height(x,z),z,atan2(dz,dx))
  }
 }
 art.level('public',480)
 // The bench faces the carriageway. Keep the footway clear in front.
 const bus=edge(33,10.15)
 for(const x of [-2.7,0,2.7]){
  for(const z of [-1,1])bus.cyl(x,1.19,z,.09,3.27,'#25473b')
  for(const s of [-1,1])bus.rod(x,2.65,s*1.29,x,3,0,.08,iron)
 }
 for(const s of [-1,1]){
  bus.box(0,2.85,s*.68,5.94,.095,1.46,'#207153',0,0,0,s*.255)
  bus.box(s*1.35,1.39,1,2.61,2.48,.11,'#658282')
  bus.box(s*1.35,.26,.61,.1,.92,.53,iron)
 }
 for(let j=0;j<3;j++)bus.box(0,.65,.43+j*.17,4.63,.09,.155,'#9a693c')
 bus.box(2.71,2.45,-1.05,.65,.86,.09,'#164899')
 bus.box(2.71,2.53,-1.11,.53,.57,.04,'#f5f3e7')
 bus.box(2.71,2.49,-1.15,.42,.2,.06,'#282e32')
 for(const s of [17,19,21,23,25,39,41,43,45,47,49,51,53,55]){
  const q=edge(s,5.16)
  q.box(-1,.36,0,.09,1.27,.09,iron)
  for(const v of [-1,1]){
   q.box(0,.58+v*.36,0,2,.052,.052,iron)
   q.rod(-1,.58+v*.36,0,1,.58-v*.36,0,.047,iron)
  }
 }
 for(const [start,d,n] of [[17,-9.65,7],[45,-10.35,9],[103,-11.4,7],[131,-11.67,2],[149,-11.3,1]]){
  for(let i=0;i<n;i++){
   const q=edge(start+i*4,d)
   q.box(-2,.87,0,.29,2.9,.36,'#c0ae94')
   if(i%3===1){
    for(const k of [-1,1]){
     q.box(k*.96,.97,0,1.88,2.47,.13,'#6a352b')
     q.box(k*.11,1,.12,.05,.25,.1,iron)
     for(let j=1;j<=6;j++)q.box(k*j*.29,1,.08,.045,2.39,.04,'#814635')
    }
   }else q.box(0,.75,0,4,2.64,.19,i%2?'#884b38':'#b5a18d')
   q.box(0,2.17,0,4.02,.11,.33,iron)
  }
 }
 const home=edge(173,-15.9)
 home.box(0,1.5,0,17,5.16,9,cream)
 home.box(0,.15,0,17.14,1.34,9.15,'#ad9d86')
 home.part('mansard',0,5,0,18,2,10,'#83715f')
 home.box(-7.08,3.21,4.57,.86,.45,.09,'#23588f')
 home.box(2,1.54,4.62,6.3,3.44,.23,'#bda88a')
 const post=edge(231,5.48)
 post.cyl(0,1.18,0,.073,3.35,iron)
 for(const [x,w,col] of [[0,.73,iron],[-.04,.69,'#faf8ed'],[-.07,.53,'#ffc334']])
  post.box(x,2.74,0,w,w,.05,col,PI/2,PI/4)
 // Window bays on the long north face of no. 81.
 const line=b[2405][5],angle=atan2(line[31]-line[1],line[30]-line[0])
 let base=0
 for(let i=0;i<line.length-2;i+=2)base+=height(line[i],line[i+1])
 base/=line.length/2-1
 for(const u of [6,17,31,42]){
  const x=line[0]+u*cos(angle),z=line[1]+u*sin(angle)
  const q=art.place(x,base,z,angle)
  for(let j=0;j<5;j++){
   const y=1.68+3*j
   if(base+y-1.1<height(x,z))continue
   q.box(0,y-.98,-.63,3.47,.19,1.41,'#b5aa90')
   q.box(0,y-.46,-1.24,3.35,.92,.13,cream)
   for(const side of [-1,1])q.box(1.59*side,y-.46,-.62,.12,.92,1.23,cream)
   if(j!==0){
    q.box(0,y+.73,-1.21,3.24,1.41,.12,'#526670')
    for(const side of [-1,0,1])q.box(1.54*side,y+.73,-1.29,.09,1.55,.08,'#eee6da')
   }
  }
 }
 art.level('land',500)
 for(const [start,end,d,step] of [[19,66,15,8],[69,101,10.6,7],[104,187,11.85,7],[204,281,11.9,8.3],[147,186,6.7,9],[206,220,6.64,8],[238,262,6.69,8],[186,228,-6.57,7]]){
  for(let s=start;s<end;s+=step){
   const q=edge(s,d),[x,,z]=q.world(0,0,0)
   if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.37))continue
   const h=9+1.53*sin(s)
   q.cyl(0,h*.35,0,.37,h*.8,'#69503c')
   for(let j=0;j<3;j++){
    const u=cos(j*2.1+s)*1.48,v=sin(j*2.1+s)*1.48
    q.rod(0,h*.34,0,u,h*.79,v,.16,'#634c3e')
    q.part('stone',u,h*.8+j*.66,v,5.45,d<0?3.36:7.6,5.21,d<0?'#44633f':j===1?'#6f873e':'#4c7037',s)
   }
  }
 }
 art.level('land')
}

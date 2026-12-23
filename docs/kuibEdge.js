// Estimated frontages and bus shelters along Kuibysheva, north of Gorkogo.
export function kuibEdge(art,height,r,p,b){
 const {PI,hypot,atan2,sin,cos}=Math
 const iron='#3c4042',milk='#faf4e8',glass='#415864',wood='#815138',gold='#e3af45'
 function kerb(z,d){
  const a=r[626][2]
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
  const x=a[i]+(z-a[i+1])*dx/dz-d*sin(t),v=z+d*cos(t)
  return art.place(x,height(x,v),v,t+(d>0?PI:0))
 }
 art.level('land',540)
 function shelter(z,d,tone,curved=false){
  const f=kerb(z,d)
  f.box(0,-.18,0,5.84,.61,2.35,'#ada89f')
  f.box(0,1.27,-.93,5.52,2.34,.12,tone)
  for(const s of [-1,1]){
   f.box(2.71*s,1.35,-.14,.12,2.58,1.75,tone)
   f.box(2.69*s,1.42,.69,.16,2.66,.16,iron)
   f.box(s*1.34,.34,-.4,.12,.52,.46,iron)
  }
  for(let j=0;j<4;j++)f.box(0,.61,-.66+.14*j,3.69,.08,.125,wood)
  for(let j=0;j<3;j++)f.box(0,.8+.14*j,-.805,3.69,.12,.07,wood)
  f.box(-1.97,1.75,-.838,.65,.88,.05,milk)
  for(let j=0;j<7;j++)f.box(-1.97,2.04-j*.093,-.803,.52,.024,.03,j===0?'#23548f':'#999c9e')
  if(curved){
   for(let j=-8;j<=8;j++){
    const u=j*.37,v=2.71+.52*(j/8)**4
    f.box(u,v,0,.44,.18,2.67,gold,0,.7*(j/8)**3)
    f.box(u,v-.085,1.29,.44,.13,.11,'#af7e36',0,.7*(j/8)**3)
   }
  }else{
   f.box(0,2.68,0,6.09,.24,2.65,'#717677')
   f.box(0,2.55,1.24,6.04,.09,.1,'#b9bdbc')
  }
  // Blue bus stop sign with a pictogram on its white inset.
  const q=f.frame(2.76,0,.87,PI/2)
  q.box(0,2.15,0,.69,.97,.078,'#1f508f')
  q.box(0,2.22,.05,.56,.64,.026,milk)
  q.box(0,2.21,.08,.45,.25,.035,iron)
  for(const s of [-1,1]){
   q.box(s*.102,2.25,.101,.17,.107,.018,milk)
   q.part('orb',s*.13,2.065,.079,.086,.095,.054,iron)
  }
 }
 shelter(-1173,-6.7,'#808888')
 shelter(-869,8.5,'#977e56',true)
 shelter(-869,-6.5,'#d09054')
 function wall(lo,hi,d,tone,rail=false){
  const n=Math.ceil((hi-lo)/2.47),step=(hi-lo)/n
  for(let j=0;j<n;j++){
   const f=kerb(lo+step*(j+.5),d),w=step*1.027+.045
   f.box(0,.13,0,w,1.34,.35,tone)
   if(rail){
    f.box(-w*.48,1.29,0,.088,1.13,.1,iron)
    for(const y of [.91,1.74])f.box(0,y,0,w,.061,.076,iron)
    for(let k=-4;k<=4;k++)f.box(k*w/10,1.33,0,.035,.81,.035,iron)
   }else{
    f.box(0,1.24,0,w,1,.3,tone)
    f.box(-w*.48,.71,0,.25,2.31,.41,'#9f9687')
    f.box(0,1.81,0,w,.13,.45,'#bcb4a8')
   }
  }
 }
 wall(-1181,-1163,10.57,'#aaa390')
 wall(-1131,-1100,11.1,'#c7a667')
 wall(-1060,-1027,10.6,'#97836f')
 wall(-976,-950,11.4,'#d9d4c9',true)
 wall(-943,-911,11.4,'#d9d4c9',true)
 wall(-974,-958,-7.1,'#ac9980')
 wall(-935,-905,-7.1,'#aa9a83')
 // Short covered terrace with open timber bays.
 for(let j=0;j<5;j++){
  const f=kerb(-1057+2.73*j,-12.6)
  f.box(0,.18,0,2.84,.89,3.8,'#91694b')
  f.box(0,1.11,1.82,2.84,.93,.13,wood)
  f.box(-1.34,2,1.77,.147,3.17,.15,'#643e2d')
  f.part('box',0,3.48,0,2.84,.16,4.3,'#8a4634',0,0,0,.105)
  f.box(0,3.21,2.08,2.84,.2,.16,wood)
 }
 function facade(id,i,j,levels,count,modern){
  const a=b[id][5],x=a[i],z=a[i+1],dx=a[j]-x,dz=a[j+1]-z,L=hypot(dx,dz)
  const pitch=L/count,H=b[id][1],step=H/levels,t=atan2(dz,dx)
  const u=x+dx/2,v=z+dz/2,f=art.place(u,height(u,v),v,t)
  f.box(0,H*.49,0,L,H,.26,modern?'#eceae3':'#cebda4')
  f.box(0,.32,0,L,1.83,.39,modern?iron:'#aa9b84')
  for(let level=0;level<levels;level++){
   const y=(level+.51)*step
   f.box(0,(level+1)*step-.14,0,L,.2,.58,milk)
   for(let k=0;k<count;k++){
    const x=(k+.5)*pitch-L/2,shop=modern&&level===0
    const w=shop?pitch-.11:1.95,h=shop?step-.2:1.93
    f.box(x,y,.19,w,h,.17,shop?iron:milk)
    f.box(x,y,.292,w-.22,h-.24,.072,glass)
    f.box(x,y,.345,.081,h-.22,.058,shop?iron:milk)
    if(modern&&level>0&&k%3!==1){
     const width=pitch*.92,base=y-step*.46
     f.box(x,base,.69,width,.185,1.07,milk)
     f.box(x,base+.91,1.18,width,.066,.061,iron)
     for(let n=-4;n<=4;n++)f.box(x+n*width/9,base+.49,1.18,.038,.87,.047,iron)
     for(const s of [-1,1])f.box(x+s*width*.49,base+.91,.69,.066,.066,1,iron)
    }
   }
  }
 }
 facade(3210,2,0,3,12,false)
 facade(15187,6,4,10,21,true)
 art.level('land')
}

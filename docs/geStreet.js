// Distances along the survey streets use Z for southbound and X for eastbound.
const {PI,sin,cos,atan2,hypot}=Math
function site(r,id,n,d){
 const a=r[id][2],east=id===445||id===1610
 let i=0
 while(i+4<a.length&&(east?a[i+2]<n:a[i+3]<n))i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 const k=east?(n-a[i])/dx:(n-a[i+1])/dz
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
export function geBays(r){
 const list=[]
 for(const [id,d,...ns] of [[294,4.2,232,240,247],[2962,4.3,299,307,339],[290,4.32,311,318,325],[290,-4.26,434],[445,-4.16,-762],[445,4.21,-752,-728]]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   list.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 list.push([-708,268.46,1.466,0,'hillside'])
 return list
}
export function paintGe(c,r,real,fine){
 function stroke(a,w,color,dash=[]){
  c.lineWidth=w;c.strokeStyle=color;c.setLineDash(dash);c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 c.save();c.lineJoin='round';c.lineCap='butt'
 const gravel=real?'#9e9080':'#bfaf98'
 stroke([-725,271.42,-672,277,-668,277.5],5.62,gravel)
 for(const d of [-1.17,1.17])stroke([-725,271.42+d,-668,277.5+d],.67,'#72686057')
 if(fine)for(let j=0;j<27;j++){
  const d=j*.2-2.6
  stroke([-725,271.42+d,-668,277.5+d],.096,j%2?'#69605248':'#f1e5c44e',[.09,.23+(j%9)*.046])
 }
 for(const [x,z,a] of geBays(r)){
  const u=3.48*sin(a),v=3.48*cos(a)
  stroke([x-u,z-v,x+u,z+v],2.82,x===-708?gravel:real?'#676868':'#858989')
 }
 c.restore()
}
export function geStreet(art,h,r,p,b,lights=[]){
 const bays=geBays(r)
 function at(x,z,t){return art.place(x,h(x,z),z,t)}
 art.level('land',440)
 // The service lane rises to the west. Follow the grade in short courses.
 const lane=(x,d)=>at(x,277+(x+672)*6/57+d,.105)
 for(let x=-721;x<-690;x+=1.5){
  const f=lane(x,-6.62)
  f.box(0,.36,0,1.52,1.83,.38,'#918474')
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)f.box(.75*j-.36+(i%2)*.14,.13+i*.31,.18,.73,.29,.1,(i+j)%2?'#aea08a':'#a39583')
  f.box(0,1.34,0,1.52,.13,.5,'#b9b5a8')
 }
 for(const [x,d,col] of [[-710,4.12,'#456955'],[-680,5,'#7e8489']]){
  const f=lane(x,d)
  for(const s of [-1,1]){
   f.box(s*2,.89,0,.33,2.65,.4,'#ac997f')
   f.box(s*.95,.91,0,1.87,2.11,.13,col)
   for(let j=0;j<9;j++)f.box(s*(.12+j*.205),.95,-.078,.044,1.97,.046,col)
  }
 }
 for(const x of [-722,-695,-675]){
  const f=lane(x,-3.94)
  f.cyl(0,3.38,0,.24,7.36,'#928e83')
  f.box(0,6.72,0,.12,.1,1.64,'#585752')
  for(const d of [-.61,0,.61])f.cyl(0,6.87,d,.105,.24,'#463b31')
 }
 // Street-facing plaster and casings over the existing footprints.
 for(const [x,z,w,t,colour] of [[-719,276,12.16,.165,'#ede7d8'],[-698.5,280.5,7.04,.142,'#e9c579'],[-678,295,12.5,.158,'#ebcc8e']]){
  const f=at(x,z,t),floors=x===-678?2:1
  f.box(0,1.48*floors,0,w,3.12*floors,.2,colour)
  f.box(0,.1,0,w,1.13,.26,'#969080')
  f.box(0,3.03*floors,0,w+.18,.2,.36,'#fbf4d9')
  for(let i=0;i<floors;i++)for(let j=1;j<w/2.36;j++){
   const u=j*2.36-w/2,y=1.74+3*i
   f.box(u,y,-.12,1.48,1.82,.13,'#fff7dc')
   f.box(u,y,-.19,1.23,1.56,.04,'#4c6568')
   f.box(u,y,-.22,.07,1.56,.06,'#faf6ec')
   f.box(u,y+.36,-.22,1.24,.07,.06,'#faf6ec')
  }
 }
 // Yield on the eastern approach from Suvorova, beside the crossing.
 const [sx,sz,st]=site(r,445,-714,4.1),sign=at(sx,sz,st+PI/2)
 sign.cyl(0,1.28,0,.075,2.85,'#797d7d')
 for(let i=1;i<=21;i++){
  sign.box(0,2.08+i*.039,.06,i*.045,.042,.056,'#be3426')
  if(i>4&&i<19)sign.box(0,2.08+i*.039,.095,(i-4)*.045,.042,.025,'#fff9ed')
 }
 art.level('trees',650)
 for(const [id,d,...ns] of [
  [294,-5.35,221,231,245,257],[294,5.5,180,257],
  [2962,-5.72,286,315,329,347,382,413,433,466,493],[2962,5.46,320,353,421,451,478,504],
  [290,-5.3,301,320,343,393,448,476,513,571,611,627],[290,5.63,336,354,364,376,388,452,489,507,581,593,603,615,631],
  [445,5.2,-740,-716],[445,-5.15,-729]]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   if(lights.some(([u,v])=>hypot(x-u,z-v)<1.38)||bays.some(([u,v])=>hypot(x-u,z-v)<3.54))continue
   const f=at(x,z,t),tall=n%3===1,H=tall?11.4:7.17+sin(n)
   f.cyl(0,H*.36,0,.29,H*.86,'#695340')
   for(let j=0;j<4;j++){
    const a=n+2.07*j,u=cos(a)*(tall?.7:1.49),v=sin(a)*(tall?.69:1.42)
    f.rod(0,2.8,0,u,H*.78,v,.14,'#665343')
    f.part('stone',u,H*.78+j*.55,v,tall?2.66:4.37,tall?7.89:4.53,tall?2.72:4.47,j%2?'#517337':'#62833a',a)
   }
  }
 }
 for(const [id,d,start] of [[294,-4.38,228],[2962,-4.56,294],[290,-4.52,304],[290,4.7,358],[290,4.81,589]]){
  for(let n=start;n<start+16;n+=1.1)at(...site(r,id,n,d)).part('hedge',0,.6,0,1.97,1.57+.32*sin(n),1.44,n%2>1?'#6b853a':'#527638')
 }
 art.level('land')
}

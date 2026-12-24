// Central Profinterna. Street-level finishes and planting positions are estimates.
export function profMid(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,hypot,ceil}=Math
 const a=r[350][2],white='#f7f4e7',dark='#373433',glass='#475866'
 function at(n,d){
  let i=0
  while(a[i+2]<n)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i]),x=n-d*sin(t),z=a[i+1]+(n-a[i])*Math.tan(t)+d*cos(t)
  return art.place(x,height(x,z),z,t)
 }
 function window(f,x,y,w,h,d){
  f.box(x,y,d,w+.16,h+.16,.16,white)
  f.box(x,y,d+.094,w,h,.06,glass)
  f.box(x,y,d+.15,.064,h,.061,white)
  f.box(x,y+h*.19,d+.15,w,.064,.061,white)
  f.box(x,y-h/2-.1,d+.14,w+.28,.095,.26,'#dfdbce')
 }
 art.level('land',365)
 for(const [id,i,j,n] of [[15465,4,2,5],[8841,6,4,5],[15077,6,4,3],[15189,4,2,6],[15190,6,4,6]]){
  const v=b[id][5],dx=v[j]-v[i],dz=v[j+1]-v[i+1],w=hypot(dx,dz)
  const x=(v[i]+v[j])/2,z=(v[i+1]+v[j+1])/2,f=art.place(x,height(x,z),z,atan2(dz,dx))
  const hall=id===15189||id===15190,shop=id===15077,h=hall?6.5:shop?3.6:6.1
  f.box(0,h/2-.94,.025,w,h+1.88,.19,hall?'#dcd8c9':shop?white:'#d2bc95')
  f.box(0,-.44,.16,w,2.14,.23,'#a39881')
  f.box(0,h,.15,w+.14,.26,.41,shop?'#824039':'#efe3d2')
  for(let k=0;k<n;k++){
   const u=w*((k+.5)/n-.5)
   if(!shop)window(f,u,hall?4.62:4.56,hall?2.65:1.63,hall?2.14:1.64,.18)
   if(id===15465&&k<=1)continue
   window(f,u,hall?1.99:1.79,hall?2.65:1.77,hall?2.19:1.73,.18)
  }
  if(id===15465){
   const s=-w*.3
   f.box(s,1.19,.23,w*.36,2.99,.19,'#947e5e')
   for(let k=0;k<16;k++)f.box(s,.008+.161*k,.35,w*.35,.147,.064,'#e8d6ab')
  }
 }
 // Two low pavilions. Keep the driveway between the gatehouse and gate clear.
 for(const [n,d,w,depth] of [[108,-12,12,7],[302,-10.92,5.8,3.9]]){
  const f=at(n,d)
  f.box(0,1,0,w,4.56,depth,white)
  f.box(0,-.32,0,w+.04,1.41,depth+.07,'#b7a082')
  for(const side of [-1,1])f.part('box',0,3.34+depth*.079,side*depth*.25,w+.81,.22,depth*.54+.48,'#933f35',0,0,0,side*.31)
  f.box(0,3.3,0,w+.61,.39,depth+.55,'#903931')
  for(let k=0;k<6;k++)f.box(0,3.39+depth*.025*k,0,w,depth*.027,depth*(1-k/6),white)
  f.box(0,3.39+depth*.157,0,w+.85,.136,.19,'#813932')
  for(let j=-1;j<=1;j++)window(f,j*w*.293,1.77,1.33,1.65,depth*.5+.04)
 }
 for(const [start,end,d,type] of [[102,115,-5.1,'iron'],[120,129,-5.2,'iron'],[235,245,-5,'gate'],[245,252,-5,'iron'],[268,274,-5,'iron'],[306,315,-11,'iron'],[316,337,-10,'white'],[256,291,7,'brick'],[310,327,6.84,'brick'],[331,396,8.12,'dark'],[403,449,7.26,'brick'],[465,487,-4,'stone'],[492,505,-4,'stone'],[460,486,4.93,'rust'],[493,504,5.14,'rust']]){
  const count=ceil((end-start)/2.08),step=(end-start)/count
  for(let j=0;j<count;j++){
   const n=start+step*(j+.5),f=at(n,d),w=step*(n>489?1.33:n>397&&n<422?1.13:1.06)
   const metal=type==='iron',high=type==='stone',col={brick:'#ac7551',gate:'#949897',white:'#e7dfcd',dark:'#513e36',stone:'#b7ac99',rust:'#985939'}[type]
   f.box(0,-.18,0,w,1.45,.36,'#b69c7b')
   if(metal){
    for(let k=-4;k<=4;k++)f.box(k*w/9,1.17,0,.048,1.4,.055,dark)
    for(const y of [.69,1.57])f.box(0,y,0,w,.067,.059,dark)
   }else{
    const h=high?3.83:2.15
    f.box(0,h*.5,0,w,h,.21,col)
    f.box(-w/2,h*.5,0,.15,h+.21,.32,high?'#a39886':col)
    f.box(0,h,0,w,.115,.32,type==='white'?'#943f37':dark)
    if(type==='rust'||type==='dark')for(let k=-4;k<=4;k++)f.box(k*w/9,1.28,-.11,.051,1.56,.042,type==='rust'?'#aa6c4b':'#644f42')
    if(n>=408&&n<445)f.part('hedge',0,1.46,-.28,w*1.52,2.92+sin(n),.98,'#526637')
   }
  }
 }
 for(const [start,end,d] of [[106,120,5.7],[126,152,7.52],[236,250,-6.8],[232,253,4.03],[256,294,4.71],[311,325,4.75],[469,485,3.97],[495,504,4.12]]){
  for(let x=start;x<end;x+=1.59){
   const f=at(x,d),h=.76+.18*sin(x*3)
   f.part('hedge',0,h,0,2.7,2*h+.4,1.81,sin(x)>0?'#637e37':'#486638',x)
   if(x>229&&x<326&&d>0)for(let j=-2;j<=2;j++)f.part('stone',j*.38,h*1.63+.1*cos(j+x),-.41+.17*sin(x*j),.49,.43,.54,j%2?'#ffffee':'#eeebd8',x+j)
  }
 }
 for(const [d,xs] of [[6.54,[158,166,173,181,194,202]],[-5.32,[405,413,421,453,463]],[-20.3,[353,366,380,392]],[-10.3,[404,421,450,463,478,492,502]],[6.46,[352,364,374,384,393,404,412,423,431]]]){
  for(const x of xs){
   const f=at(x,d),[u,,v]=f.world(0,0,0)
   if(lamps.some(([i,j])=>hypot(i-u,j-v)<1.29))continue
   const tall=x<210
   f.cyl(0,2.3,0,.39,5.74,'#5b4e3f')
   for(let j=-1;j<=1;j++){
    const dx=j*(tall?.73:1.84),h=(tall?10:7)+sin(x+j)-.8*j*j
    f.rod(0,2.77,0,dx,h*.8,j,.162,'#554837')
    f.part('stone',dx,h,j,tall?3.56:6.16,tall?12:6.58,tall?3.58:6.12,j?'#4e7038':'#648642',x+j)
   }
  }
 }
 art.level('land')
}

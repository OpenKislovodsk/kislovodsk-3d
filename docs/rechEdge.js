// Rechnoi Lane. Estimated finishes on mapped buildings. The glazed
// congress centre across the river is already modelled in civic.js.
export function rechEdge(art,height,r,p,b){
 const a=r[421][2],white='#f2f0e6',iron='#384044',gas='#ebbc33'
 const {atan2,hypot,cos,sin}=Math
 function at(i,u,d){
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  const x=a[i]+u*cos(t)-d*sin(t),z=a[i+1]+u*sin(t)+d*cos(t)
  return art.place(x,height(x,z),z,t)
 }
 art.level('land',420)
 const stack=at(14,3,-5.4)
 for(let j=0;j<3;j++)for(let k=0;k<3-j;k++){
  const x=(k-1+j*.5)*2.44
  stack.box(x,.26+j*.61,0,2.39,.59,.83,k===1?'#a19f98':'#bab7ac')
  for(const u of [-.75,.75])stack.box(x+u,.565+j*.61,0,.12,.05,.24,iron)
 }
 const pipe=at(14,29,0)
 pipe.rod(0,5.65,-5,0,5.65,5,.19,gas)
 for(const d of [-5,5]){
  pipe.rod(0,-.85,d,0,5.65,d,.19,gas)
  pipe.cyl(0,.24,d,.32,1.48,iron)
  pipe.cyl(0,5.2,d,.27,.1,gas)
 }
 function wall(i,start,end,d,n,brick=false){
  const w=(end-start)/n,h=brick?2.05:2.74
  for(let j=0;j<n;j++){
   const f=at(i,start+w*(j+.5),d)
   f.box(0,h/2-.39,0,w+.04,h+.78,.27,brick?'#d9c39c':'#aaa9a3')
   f.box(0,h,0,w+.04,.12,.39,brick?'#ac8d70':'#858681')
   f.box(-w/2,h/2-.25,0,.39,h+.86,.43,brick?'#eddaba':'#94958f')
   if(brick){
    f.box(-w/2,h+.23,0,.48,.1,.53,'#8f7162')
    for(let k=1;k<10;k++)f.box(0,k*.2,-.14,w-.4,.018,.02,'#b7a383')
   }else for(const y of [.66,1.34,2.02])f.box(0,y,.14,w-.36,.036,.03,'#858681')
  }
 }
 wall(16,19,34.7,4.4,5,true)
 wall(18,0,17,4.4,6,true)
 wall(20,-1.55,23.6,-4.9,9)
 wall(22,-1.1,20.6,-4.9,8)
 wall(24,-.4,6,-4.9,2)
 wall(24,12.6,18,-4.9,2)
 const gate=at(24,9.3,-4.9)
 for(const x of [-3.3,3.3])gate.box(x,1,0,.47,3.72,.47,'#aba89b')
 for(const y of [.26,1.75,2.04])gate.box(0,y,0,6.48,.08,.09,iron)
 for(let j=-16;j<=16;j++){
  const h=2.3+.36*cos(j*.196)
  gate.box(j*.19,h/2,0,.046,h,.055,iron)
 }
 function face(id,i,j,old=false){
  const q=b[id][5],h=b[id][1],dx=q[j]-q[i],dz=q[j+1]-q[i+1]
  const x=q[i]+dx/2,z=q[i+1]+dz/2,w=hypot(dx,dz)
  const f=art.place(x,height(x,z),z,atan2(dz,dx))
  f.box(0,h/2-.49,.06,w,h+.95,.22,old?'#c5ab89':'#ede0ac')
  f.box(0,h-.14,.17,w,.26,.47,white)
  f.box(0,.04,.16,w,1.26,.19,'#90867b')
  const n=Math.round(w/3)
  for(let k=0;k<n;k++)for(const upper of [false,true]){
   const u=w*((k+.5)/n-.5),y=h*(upper ? .72 : .27)
   const l=old?1.3:upper?w/n:2.12,v=old?1.66:upper?3.28:2.16
   f.box(u,y,.21,l,v,.14,white)
   f.box(u,y,.3,l-.18,v-.2,.06,old?'#59666a':'#76939f')
   f.box(u,y,.35,.085,v,.07,white)
   f.box(u,y+v*.21,.35,l,.08,.07,white)
   f.box(u,y-v/2,.31,l+.1,.1,.43,old?'#78654e':white)
  }
 }
 face(14824,2,4)
 face(14824,4,6)
 face(14824,8,10)
 face(3178,2,0,true)
 art.level('land')
}

// Sofyi Perovskoy. Approximate frontage dimensions from street views.
// Keep the access gaps and use the mapped walls for both sanatorium wings.
export function perEast(art,height,r,p,b){
 const {hypot,atan2,ceil,PI}=Math,a=r[763][2]
 const white='#f4efdf',cream='#decaa2',stone='#b6997c',iron='#483e34',red='#8f4336',green='#30806b'
 function edge(x,d){
  let i=0
  while(i+4<a.length&&a[i+2]<x)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],k=d/hypot(dx,dz)
  return [x-dz*k,a[i+1]+(x-a[i])*dz/dx+dx*k,atan2(dz,dx)]
 }
 const at=(x,d)=>{
  const [u,v,t]=edge(x,d)
  return art.place(u,height(u,v),v,t)
 }
 function facade(id,i,turn){
  const wall=b[id][5],dx=wall[i+2]-wall[i],dz=wall[i+3]-wall[i+1]
  const x=wall[i]+dx/2,z=wall[i+1]+dz/2
  // Match the mean ground elevation used by the building mesh.
  let base=0
  for(let j=0;j<wall.length-2;j+=2)base+=height(wall[j],wall[j+1])
  return [art.place(x,base/(wall.length/2-1),z,atan2(dz,dx)+turn),hypot(dx,dz)]
 }
 art.level('land',510)
 const [gallery,w]=facade(1632,6,PI)
 gallery.box(0,-2.85,1,w,5.97,2.04,'#c8ad87')
 for(let j=0;j<21;j++)gallery.box(w*((j+.5)/21-.5),-2.79,2.06,.34,5.94,.31,cream)
 for(let floor=0;floor<4;floor++){
  const f=gallery.frame(0,.22+floor*3.37,0)
  f.box(0,0,1.07,w,.24,2.24,white)
  f.box(0,1.04,2.08,w,.13,.19,white)
  for(let j=0;j<21;j++){
   const u=w*((j+.5)/21-.5)
   f.box(u,1.68,2,.27,3.34,.28,white)
   f.box(u,3.06,2,.43,.27,.41,cream)
   for(let k=-4;k<=4;k++)if(k)f.cyl(u+k*.378,.56,2.08,.109,.91,white)
  }
 }
 gallery.box(0,13.75,1.1,w+.4,.35,2.71,white)
 for(let x=839;x<860;x+=2.8){
  const q=at(x,4.33)
  q.box(0,.25,0,2.69,1.26,.88,white)
  q.box(0,.91,0,2.7,.09,.95,'#a49c89')
 }
 function fence(start,end,d,style){
  const n=ceil((end-start)/2.9)
  for(let j=0;j<n;j++){
   const [x,z]=edge(start+j*(end-start)/n,d),[u,v]=edge(start+(j+1)*(end-start)/n,d)
   const y=height(x,z),dy=height(u,v)-y,L=hypot(u-x,v-z)
   const f=art.place(x,y,z,atan2(v-z,u-x))
   const bar=(h,t,depth,col)=>f.box(L/2,h+dy/2,0,hypot(L,dy)+.025,t,depth,col,0,atan2(dy,L))
   if(style==='mesh'){
    f.cyl(0,.74,0,.084,2.17,green)
    for(const h of [.16,1.52])bar(h,.068,.063,green)
    for(let k=0;k<4;k++)for(const s of [-1,1]){
     const x0=k/4,x1=(k+1)/4
     f.rod(x0*L,.84+.67*s+x0*dy,0,x1*L,.84-.67*s+x1*dy,0,.019,green)
    }
   }else if(style==='rail'){
    f.cyl(0,.38,0,.071,1.24,red)
    for(const h of [.28,.64,.97])bar(h,.046,.047,red)
   }else if(style==='wall'){
    bar(.19,2.1,.4,'#9c978d')
    bar(1.28,.13,.52,'#bdb9af')
    f.box(0,.35,0,.33,2.23,.52,'#aaa79c')
   }else{
    const high=style==='cream',h=high?1.7:.64
    bar(h/2-.35,h+.7,.36,high?cream:stone)
    bar(h,.14,.45,white)
    f.box(0,.9,0,.44,3.34,.53,high?cream:stone)
    f.box(0,2.59,0,.58,.14,.62,white)
    for(const v of [h+.13,2.26])bar(v,.059,.06,high?red:iron)
    for(let k=1;k<10;k++)f.cyl(k*L/10,(h+2.46)/2+dy*k/10,0,.036,2.46-h,high?red:iron)
   }
  }
 }
 fence(874,894,-6.14,'cream')
 fence(910,923,-6.23,'cream')
 const gates=at(917,-5.94)
 for(const s of [-1,1]){
  gates.box(1.11*s,1.03,0,2.2,2.79,.16,'#803833')
  gates.box(1.11*s,1.05,.095,1.79,1.94,.04,'#993f39')
  gates.box(2.36*s,1.02,.06,.41,3.45,.53,cream)
 }
 fence(950,982,-3.18,'rail')
 const entry=at(990,-8.65)
 for(let j=0;j<4;j++)entry.box(0,.1-j*.14,1.22+j*.39,8.34,.94,.46,'#afa693')
 entry.box(0,.04,0,8.32,1.14,2.31,'#c2baa6')
 entry.box(0,1.88,0,8.23,2.82,1.38,'#435054')
 for(let i=-2;i<=2;i++)entry.box(i*1.89,1.88,.77,.1,2.92,.12,'#b7b4a4')
 for(const s of [-1,1])entry.box(s*4,1.79,.46,.48,3.44,1.31,white)
 entry.box(0,3.48,.27,8.49,.94,2.42,white)
 entry.box(0,4,.27,8.8,.14,2.58,cream)
 entry.sign(0,3.49,1.497,7.72,.82,'КИСЛОВОДСК','#194890',white)
 fence(1016,1105,-7.72,'iron')
 fence(1116,1130,-6.34,'mesh')
 // The booth is already present as a small mapped structure.
 const [booth]=facade(3831,4,PI)
 booth.box(0,2,.12,2.6,1.21,.18,'#52616a')
 booth.box(0,2,.24,.08,1.28,.09,white)
 booth.sign(0,2.93,.18,2.32,.5,'ОХРАНА','#785431',cream)
 fence(1219,1240,-5.32,'wall')
 for(const i of [2,6,10]){
  const [wing,len]=facade(1534,i,PI)
  wing.box(0,6.19,.15,len,15.42,.41,'#baaf97')
  for(let floor=0;floor<4;floor++){
   const f=wing.frame(0,floor*3.38,0)
   f.box(0,.41,.42,len,.53,.27,'#994735')
   const windows=Math.floor(len/3.05)
   for(let j=0;j<windows;j++){
    const x=len*((j+.5)/windows-.5)
    f.box(x,1.98,.46,2.22,2.08,.2,white)
    f.box(x,1.98,.59,2.01,1.88,.1,'#48565d')
    f.box(x,1.98,.68,.082,1.93,.06,white)
    f.box(x,2.4,.68,2.08,.069,.05,white)
   }
  }
  for(const s of [-1,1])wing.box(s*(len/2-.18),6.4,.47,.34,14.49,.22,'#934638')
 }
 art.level('land')
}

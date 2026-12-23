// Gagarina. Estimated masonry and ironwork dimensions on the street-facing edges.
export function gagFront(art,height,r,p,b){
 const stone='#958575',ivory='#f7efda',sienna='#985139',glass='#42545a',wood='#604036'
 art.level('land',460)
 function facade(id,i,j,n,color){
  const [,h,levels,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=Math.hypot(dx,dz)
  let ground=0
  for(let k=0;k<a.length-2;k+=2)ground+=height(a[k],a[k+1])
  const g=art.place(a[i]+dx/2,ground/(a.length/2-1),a[i+1]+dz/2,Math.atan2(dz,dx))
  const brick=id===15450,ornate=id===15457,shop=id===16507
  const trim=brick?sienna:ivory,base=brick?1.06:.65
  g.box(0,h*.5,.02,w,h,.17,color)
  g.box(0,base/2-.33,.08,w,base+.66,.24,stone)
  for(let l=1;l<=levels;l++)g.box(0,l*h/levels-.13,.15,w,.19,.36,trim)
  if(brick){
   for(let t=0;t<3;t++)g.box(0,.12+.31*t,.21,w,.029,.05,'#715d51')
   for(let t=0;t<27;t++)g.box(0,1.19+t*.19,.12,w,.025,.04,'#c59c6b')
   for(let t=0;t<22;t++){
    const x=(t+.5)*w/22-w/2
    g.box(x,6.25,.16,.33,.33,.11,sienna,0,Math.PI/4)
    g.box(x,6.25,.23,.15,.15,.06,ivory,0,Math.PI/4)
   }
  }
  for(let k=0;k<=n;k++){
   const u=w*(k/n-.5)
   if(ornate||brick){
    g.box(u,h/2,.155,.28,h,.21,trim)
    for(let l=0;l<levels;l++)for(const y of [.83,h/levels-.38])
     g.box(u,y+l*h/levels,.21,.48,.22,.32,trim)
   }
   if(k===n)break
   const x=u+w/(2*n)
   for(let l=0;l<levels;l++){
    const door=shop&&k===1,arch=brick&&l===1
    const y=h*l/levels+(door?1.26:1.91),sh=door?2.62:arch?1.27:1.65
    g.box(x,y,.17,1.72,sh+.21,.19,trim)
    g.box(x,y,.28,1.46,sh,.06,door?wood:glass)
    if(!door){
     g.box(x,y,.33,.07,sh,.07,brick?wood:ivory)
     g.box(x,y+sh*.24,.33,1.47,.07,.07,brick?wood:ivory)
     g.box(x,y-sh/2-.09,.25,1.91,.14,.48,trim)
    }
    if(arch){
     const v=y+sh/2
     for(let t=0;t<10;t++){
      const angle=Math.PI*(t+.5)/10
      g.box(x+.792*Math.cos(angle),v+.792*Math.sin(angle),.2,.17,.26,.17,sienna,0,angle)
      const q=(t+.5)*.07
      g.box(x,v+q,.25,2*Math.sqrt(.73**2-q*q),.074,.08,glass)
     }
     for(const d of [-.75,0,.75])g.rod(x,v,.32,x+.72*Math.sin(d),v+.72*Math.cos(d),.32,.061,wood)
    }else if(ornate){
     g.box(x,y+1,.27,2,.14,.46,ivory)
     for(const s of [-1,1])g.rod(x+s,y+1.08,.28,x,y+1.33,.28,.14,ivory)
    }
   }
  }
  if(shop){
   g.box(0,2.91,.73,w-.2,.12,1.45,'#30836b',0,0,0,.24)
   g.box(0,2.61,1.41,w-.2,.29,.08,'#236352')
   for(let m=0;m<34;m++)g.box((m+.5)*(w-.2)/34-(w-.2)/2,2.48,1.41,.26,.06,.1,ivory)
  }
  if(id===12534){
   g.box(0,3.66,.2,w+.4,.28,.8,'#b3593c')
   for(let m=0;m<38;m++)g.rod((m+.5)*w/38-w/2,3.78,0,(m+.5)*w/38-w/2,3.62,.66,.14,'#c3714b')
  }
 }
 facade(15450,0,6,5,'#eac484')
 facade(15452,2,0,6,'#e8dece')
 facade(15457,0,2,4,'#d9ae6a')
 facade(12534,6,4,4,'#eee5d5')
 facade(16507,4,2,4,'#f2ecde')
 const axis=r[511][2]
 function verge(z,d){
  let i=0
  while(i+4<axis.length&&axis[i+3]<z)i+=2
  const dx=axis[i+2]-axis[i],dz=axis[i+3]-axis[i+1]
  const x=axis[i]+(z-axis[i+1])*dx/dz+d
  return art.place(x,height(x,z),z,Math.atan2(dz,dx)-Math.PI)
 }
 for(const [z,d,tone] of [[796,-7.13,'#696564'],[846,-7.27,'#81382e'],[975,-7.32,'#702e32']]){
  const g=verge(z,d)
  for(const s of [-1,1]){
   g.box(2.31*s,.85,0,.42,2.97,.45,stone)
   g.box(2.31*s,2.37,0,.53,.16,.55,ivory)
   g.box(1.05*s,.97,0,2.08,2.42,.14,tone)
   for(let i=0;i<11;i++)g.box((i+.5)*s*.19,1.04,.08,.049,2.21,.055,tone)
  }
  if(z===796)g.box(0,2.55,.24,5.24,.16,1.16,'#3f3b38',0,0,0,.2)
 }
 for(const [d,start,n,h,col] of [[-7.14,800,4,1.94,'#9d9c96'],[7.63,967,5,1.23,'#d4b587']]){
  for(let i=0;i<n;i++){
   const g=verge(start+i*2.34,d)
   g.box(0,h/2-.27,0,2.41,h+.54,.28,col)
   g.box(0,h+.04,0,2.43,.12,.4,stone)
   g.box(-1.15,h/2,0,.32,h+.29,.4,col)
  }
 }
 art.level('land')
}

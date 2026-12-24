// Hotel at the western end of Koltsova.
export function kolFront(art,height,r,p,b){
 const white='#fcf1dc',iron='#26282b',cream='#e6d5b4'
 art.level('land',505)
 function balcony(g,u,y){
  g.box(u,y,.69,2.66,.16,1.15,white)
  for(const v of [.18,1]){
   g.box(u,y+v,1.21,2.57,.06,.06,iron)
   for(const s of [-1,1])g.box(u+s*1.25,y+v,.72,.05,.06,1.03,iron)
  }
  for(let i=-4;i<=4;i++){
   const x=u+i*.31
   g.box(x,y+.59,1.21,.033,.88,.035,iron)
   if(i%2)for(const s of [-1,1]){
    g.rod(x+s*.28,y+.59,1.21,x,y+.2,1.21,.033,iron)
    g.rod(x+s*.28,y+.59,1.21,x,y+.98,1.21,.033,iron)
   }
  }
  for(const s of [-1,1])for(let i=1;i<=3;i++)g.box(u+s*1.25,y+.59,.22+i*.24,.035,.88,.035,iron)
 }
 function front(id,i,j,tone){
  const [,h,f,,,a]=b[id]
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  base/=a.length/2-1
  const dx=a[i]-a[j],dz=a[i+1]-a[j+1],w=Math.hypot(dx,dz)
  const g=art.place(a[j]+dx/2,base,a[j+1]+dz/2,Math.atan2(dz,dx))
  const n=Math.max(1,Math.round(w/4.26))
  g.box(0,h/2-.8,.047,w,h+1.6,.146,tone)
  g.box(0,-.35,.116,w,2.07,.17,'#68554b')
  g.box(0,h-.13,.19,w+.21,.25,.46,white)
  g.box(0,h-.42,.16,w,.09,.27,cream)
  for(let l=0;l<f;l++){
   const y=(l+.5)*h/f
   if(l)g.box(0,l*h/f,.15,w,.14,.25,white)
   for(let k=0;k<n;k++){
    const u=w*((k+.5)/n-.5)
    const width=2.39
    g.box(u,y,.175,width,2.03,.145,white)
    g.box(u,y,.27,width-.24,1.75,.06,'#36537a')
    g.box(u,y,.32,.068,1.81,.06,white)
    g.box(u,y+.43,.32,width-.18,.07,.06,white)
    g.box(u,y-.97,.28,width+.21,.14,.41,white)
    if(l>0)balcony(g,u,y-1.25)
   }
  }
 }
 front(3430,0,2,cream)
 front(3430,4,6,cream)
 art.level('land')
}

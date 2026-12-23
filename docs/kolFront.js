// South side of Koltsova. Project the estimated finishes onto the street edges.
export function kolFront(art,height,r,p,b){
 const white='#fcf1dc',iron='#26282b',wood='#954b38',glass='#455b65',cream='#e6d5b4'
 art.level('land',505)
 function balcony(g,u,y,flowers){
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
  if(flowers){
   g.box(u,y+.92,1.34,1.52,.23,.28,'#804537')
   for(let i=-3;i<=3;i++){
    g.part('hedge',u+i*.21,y+1.12,1.35,.37,.26,.3,'#486830')
    g.part('orb',u+i*.21,y+1.21,1.47,.17,.15,.14,i%2?'#db4d4e':'#e89ba4')
   }
  }
 }
 function bay(g,w,y,veranda){
  const tone=veranda?'#51463f':wood,n=Math.round(w/1.08)
  g.box(0,y,.8,w,2.88,1.35,tone)
  g.box(0,y+1.45,.83,w+.33,.21,1.65,'#534743')
  g.box(0,y-1.36,.81,w+.16,.16,1.52,tone)
  for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5)
   g.box(x,y+.19,1.49,w/n-.12,1.86,.08,veranda?'#97958a':cream)
   g.box(x,y+.19,1.54,w/n-.21,1.73,.044,glass)
   g.box(x,y+.61,1.58,w/n-.2,.057,.044,white)
   g.box(x,y-1.02,1.49,w/n-.18,.42,.08,veranda?'#443d36':'#793f31')
  }
  for(const s of [-1,1]){
   g.box(s*w/2,y+.19,.87,.1,1.78,.91,glass)
   g.rod(s*w*.38,y-1.4,1.31,s*w*.38,y-2.16,.22,.14,iron)
  }
 }
 function front(id,i,j,tone,style){
  const [,h,f,,,a]=b[id]
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  base/=a.length/2-1
  const dx=a[i]-a[j],dz=a[i+1]-a[j+1],w=Math.hypot(dx,dz)
  const g=art.place(a[j]+dx/2,base,a[j+1]+dz/2,Math.atan2(dz,dx))
  const hotel=style==='hotel',n=Math.max(1,Math.round(w/(hotel?4.26:3.36)))
  g.box(0,h/2-.8,.047,w,h+1.6,.146,tone)
  g.box(0,-.35,.116,w,2.07,.17,hotel?'#68554b':'#82463b')
  g.box(0,h-.13,.19,w+.21,.25,.46,white)
  g.box(0,h-.42,.16,w,.09,.27,cream)
  for(let l=0;l<f;l++){
   const y=(l+.5)*h/f
   if(l)g.box(0,l*h/f,.15,w,.14,.25,white)
   if(l===1&&(style==='bay'||style==='veranda')){
    bay(g,w*.86,y,style==='veranda')
    continue
   }
   for(let k=0;k<n;k++){
    const u=w*((k+.5)/n-.5),ironwork=l>0&&(hotel||style==='flowers'&&k%2===0)
    const width=hotel?2.39:1.5
    g.box(u,y,.175,width,2.03,.145,white)
    g.box(u,y,.27,width-.24,1.75,.06,hotel?'#36537a':glass)
    g.box(u,y,.32,.068,1.81,.06,white)
    g.box(u,y+.43,.32,width-.18,.07,.06,white)
    g.box(u,y-.97,.28,width+.21,.14,.41,white)
    if(!hotel){
     g.box(u,y+1.03,.25,width+.31,.16,.32,white)
     g.box(u,y+1.14,.26,.32,.26,.34,cream)
    }
    if(ironwork)balcony(g,u,y-1.25,!hotel)
   }
  }
 }
 front(3430,0,2,cream,'hotel')
 front(3430,4,6,cream,'hotel')
 front(3577,0,4,'#ddc28a','veranda')
 front(3575,0,2,cream,'flowers')
 front(3576,0,2,'#dbc18e','veranda')
 front(3574,0,2,'#dfc389','veranda')
 front(3572,2,8,'#d7c5ad','flowers')
 front(3573,8,10,'#dfc6aa','flowers')
 front(17584,2,4,cream,'bay')
 front(3571,0,4,white,'bay')
 front(3569,0,2,white)
 front(3569,4,6,wood)
 front(3569,8,10,white)
 front(3568,0,2,white)
 front(3568,4,6,wood)
 front(3568,8,10,white)
 front(3564,0,4,'#a4513d')
 front(3570,0,2,'#ab5440')
 art.level('land')
}

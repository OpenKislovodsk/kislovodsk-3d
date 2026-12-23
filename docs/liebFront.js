// Estimated finishes along Karl Liebknecht and the upper block of Gubina.
// Each facing uses a directed edge of the existing footprint.
export function liebFront(art,height,r,p,b){
 const {atan2,hypot}=Math
 const ivory='#f8f1df',pane='#425968',iron='#383d3d',slate='#787675'
 art.level('land',530)
 function facade(id,i,j,tone,mode='plain'){
  const [,H,N,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],L=hypot(dx,dz)
  const x=a[i]+dx/2,z=a[i+1]+dz/2
  const f=art.place(x,height(x,z),z,atan2(dz,dx))
  const h=H/N,n=Math.max(2,Math.round(L/3.23)),w=L/n
  f.box(0,H/2-.42,0,L,H+1,.3,tone)
  f.box(0,.04,.06,L,1.33,.32,'#948779')
  f.box(0,H-.14,.16,L+.23,.22,.44,ivory)
  if(mode==='brick'){
   for(let k=.69;k<H-.32;k+=.23)f.box(0,k,.15,L,.016,.025,'#ddb29a')
  }
  for(let l=0;l<N;l++){
   f.box(0,l*h+.49,.16,L,.14,.19,ivory)
   for(let m=0;m<n;m++){
    const u=w*(m+.5)-L/2,shop=mode==='shop'&&l===0
    const door=shop&&m===Math.floor(n/2)
    const y=h*l+(door?1.26:h*.54),W=door?1.44:shop?w*.84:1.54,Hd=door?2.48:shop?1.97:1.64
    f.box(u,y,.23,W+.18,Hd+.2,.17,ivory)
    f.box(u,y,.33,W,Hd,.08,pane)
    f.box(u,y,.39,.06,Hd,.051,ivory)
    f.box(u,y+Hd*.21,.39,W,.065,.051,ivory)
    f.box(u,y-Hd*.5,.37,W+.3,.086,.33,slate)
    if(door)for(let k=0;k<3;k++)f.box(u,.12-k*.11,.67+.34*k,2.41,.39,.38,slate)
    if(mode==='balcony'&&l>0&&m%2===0){
     const Y=l*h+.19
     f.box(u,Y,.76,w,.22,1.46,ivory)
     f.box(u,Y+.62,1.42,w,1.07,.13,'#d7d9ce')
     f.box(u,Y+1.88,1.42,w,1.52,.1,'#55717e')
     for(let k=-2;k<=2;k++)f.box(u+w*k/4,Y+1.88,1.49,.072,1.62,.072,ivory)
     f.box(u,Y+2.72,.76,w+.14,.13,1.56,ivory)
     for(const s of [-1,1])f.box(u+s*w/2,Y+.59,.79,.08,1.08,1.31,ivory)
    }
   }
  }
  if(mode==='shop'){
   f.box(0,3.03,.76,L,.17,1.49,'#9c5640')
   for(const s of [-1,1])f.rod(s*(L/2-.39),3.57,.17,s*(L/2-.39),3.03,1.38,.05,iron)
  }
  return [f,L]
 }
 facade(4667,2,0,'#ad6751','shop')
 facade(4666,2,0,'#b67559','brick')
 facade(1601,2,0,'#e3ddd2','balcony')
 facade(1602,2,0,'#d6cdbe','balcony')
 facade(113,6,4,'#d8bc73','balcony')
 facade(12018,2,0,'#e5c786')
 facade(13884,6,0,'#d6c2a2')
 facade(12014,6,0,'#b6664d','brick')
 facade(4267,6,0,'#ad5842','brick')
 facade(12017,6,0,'#c77852','brick')
 facade(3472,6,0,'#eee7d9','shop')
 const [porch,L]=facade(4266,6,0,'#f5efe3','shop')
 porch.box(0,.05,1.85,L+.12,.54,3.72,'#9f9586')
 porch.box(0,3.23,1.91,L+.46,.17,3.92,'#d8c9b2')
 for(let i=0;i<=5;i++){
  const x=L*(i/5-.5)
  porch.box(x,1.72,3.61,.095,3.12,.11,iron)
  if(i!==5)porch.rod(x,2.63,3.61,x+.53,3.13,3.61,.06,iron)
 }
 function fence(x,z,X,Z,col,kind){
  const dx=X-x,dz=Z-z,L=hypot(dx,dz),n=Math.ceil(L/2.4),w=L/n
  for(let i=0;i<n;i++){
   const u=x+dx*(i+.5)/n,v=z+dz*(i+.5)/n
   const f=art.place(u,height(u,v),v,atan2(dz,dx))
   f.box(0,.02,0,w+.04,.79,.34,slate)
   f.box(-w/2,.87,0,.21,2.38,.28,col)
   f.box(0,1.98,0,w+.06,.095,.28,slate)
   if(kind==='rail'){
    f.box(0,.55,0,w,.066,.07,col)
    for(let j=-4;j<=4;j++)f.box(j*w/10,1.24,0,.048,1.51,.046,col)
   }else{
    f.box(0,1.16,0,w+.016,1.61,.16,col)
    if(kind==='gate')for(let j=-6;j<=6;j++)f.box(j*w/14,1.17,0,.033,1.53,.22,col)
   }
  }
 }
 fence(-385,-1226,-352,-1216,iron,'rail')
 fence(-498,-1259,-466,-1249,'#8b453d','gate')
 fence(-548,-1256,-534,-1252,'#a59d91')
 fence(-533,-1252,-527,-1250,'#7c8586','gate')
 fence(-527,-1250,-515,-1246,'#a59d91')
 fence(-595,-1259,-598,-1247,'#b7aa94')
 fence(-601,-1235,-603,-1228,'#aba395')
 art.level('land')
}

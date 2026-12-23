// Sapyorny. Approximate trim on the mapped street-facing edges.
export function sapFront(art,height,r,p,b){
 const white='#fff4df',iron='#302e2d',wood='#6d4030',glass='#445865',ochre='#dec392'
 art.level('land',465)
 function balcony(g){
  g.box(0,-.09,.53,2.94,.18,1.21,white)
  for(const s of [-1,1]){
   g.rod(s*1.12,-.84,0,s*1.12,-.13,.97,.089,iron)
   g.box(s*1.36,1,.57,.074,.072,1.12,iron)
   for(let j=0;j<6;j++)g.cyl(s*1.36,.5,.14+j*.18,.036,1,iron)
  }
  for(const y of [.09,.83,1])g.box(0,y,1.09,2.79,.058,.065,iron)
  for(let j=-4;j<=4;j++){
   const x=.3*j
   g.cyl(x,.51,1.09,.035,1,iron)
   for(const u of [-.15,.15])for(const v of [-.35,.35])
    g.rod(x,.46+v,1.09,x+u,.46,1.09,.031,iron)
  }
 }
 function front(id,i,j,n,color,door=-1){
  const [,h,f,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=Math.hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const g=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,Math.atan2(dz,dx))
  g.box(0,h/2,.025,w,h,.12,color)
  g.box(0,-.28,.054,w,1.68,.16,'#988164')
  for(let k=1;k<=f;k++)g.box(0,k*h/f-.16,.094,w,.25,.25,white)
  if(id===7951)for(let k=0;k<30;k++)g.box(0,.64+k*.2,.093,w,.026,.022,'#b4976f')
  if(id===3596)for(let k=0;k<16;k++){
   g.box(0,.23+k*.411,.092,w,.031,.026,'#c7a878')
   for(const s of [-1,1])g.box(s*(w/2-.23),.23+k*.411,.125,k%2?.36:.51,.382,.15,white)
  }
  for(let k=0;k<n;k++){
   const x=w*((k+.5)/n-.5)
   for(let t=0;t<f;t++){
    const entry=t===0&&k===door,deck=t===1&&id===3596&&(k===door||n>=6&&k===n-2)
    const hh=entry||deck?2.59:1.81,v=2.63+t*h/f-hh/2
    g.box(x,v,.13,1.77,hh+.22,.165,white)
    g.box(x,v,.235,1.46,hh,.071,entry?wood:glass)
    g.box(x,v,.29,.08,hh,.064,entry?iron:white)
    g.box(x,v+hh/2-.49,.29,1.48,.066,.06,white)
    g.box(x,v+hh/2+.11,.17,1.94,.148,.4,white)
    if(entry){
     for(const s of [-1,1]){
      for(const yy of [.51,1.51])g.box(x+s*.365,yy,.284,.52,.78,.048,'#87563e')
      g.cyl(x+s*.13,1.13,.337,.05,.32,'#c09b54')
     }
     g.box(x,.04,.33,1.94,.15,.74,'#b6a993')
    }else g.box(x,v-hh/2-.08,.21,1.9,.136,.36,white)
    if(deck)balcony(g.frame(x,h/f,.18))
   }
   if(id===7995&&k%2){
    const dormer=g.frame(x,h,-.98)
    dormer.box(0,.57,0,1.83,1.68,1.66,'#aa7961')
    dormer.box(0,.68,.85,1.28,1.22,.11,white)
    dormer.box(0,.68,.93,1.08,1.05,.08,glass)
    dormer.part('pyr',0,1.66,0,2.23,.72,2.14,'#764837')
   }
  }
 }
 front(7951,10,8,8,'#d6b477')
 front(7995,2,0,5,'#d89b83',2)
 front(7995,4,2,4,'#d89b83')
 front(7988,2,0,3,'#dcb6a1',0)
 front(14566,4,2,4,ochre)
 front(3596,2,0,3,ochre)
 front(3596,4,2,7,ochre,1)
 front(3596,6,4,3,ochre,1)
 const a=r[500][2],angle=Math.atan2(a[5]-a[3],a[4]-a[2])
 function roadside(x,d){
  const u=x-d*Math.sin(angle),z=a[3]+(x-a[2])*Math.tan(angle)+d*Math.cos(angle)
  return [u,height(u,z),z]
 }
 for(let j=0;j<17;j++){
  const f=art.place(...roadside(-501+j*1.94,-6.33),angle)
  f.box(0,.1,0,2.64,1.59,.45,'#ab967a')
  f.box(0,.92,0,2.65,.14,.53,'#d4c0a2')
  f.box(-1.29,1.84,0,.103,1.92,.12,'#626260')
  for(const v of [1.13,2.56])f.box(0,v,0,2.64,.071,.077,'#636968')
  for(let k=0;k<13;k++)f.cyl(k*.2-1.2,1.83,0,.064,1.81,'#888989')
 }
 const line=art.place(0,0,0)
 let last
 for(const n of [-525,-504,-485]){
  const [x,y,z]=roadside(n,5.89)
  line.cyl(x,y+3.3,z,.2,7.31,'#928b7a')
  line.box(x,y+6.61,z,1.38,.12,.09,iron)
  if(last)for(const d of [-.55,0,.55]){
   const [u,v,w]=last,m=(x+u)/2+d,k=(z+w)/2,h=(y+v)/2+6.04
   line.rod(u+d,v+6.66,w,m,h,k,.031,iron)
   line.rod(m,h,k,x+d,y+6.66,z,.031,iron)
  }
  last=[x,y,z]
 }
 art.level('land')
}

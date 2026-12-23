// Kurgannaya, between the two bends. Approximate finishes and offsets.
export function kurgMid(art,height,r,p,b){
 const {hypot,atan2,ceil}=Math
 const white='#e9e5d7',grey='#99968e',rust='#994b3a',iron='#494948',glass='#53636c'
 art.level('land',480)
 function front(id,i,j,color,kind){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const x=a[i]+dx/2,z=a[i+1]+dz/2,f=art.place(x,height(x,z),z,atan2(dz,dx))
  const raw=kind==='frame',h=raw?6.9:b[id][1],n=Math.max(2,Math.round(w/3.39))
  if(raw){
   f.box(0,5,-5.22,w,3.83,10.54,color)
   f.box(0,h,-5.22,w+.44,.22,10.94,iron)
   for(const y of [4.65,5.06,5.47,5.88,6.29])f.box(0,y,.21,w,.024,.03,'#666665')
  }
  f.box(0,h*.45,.05,w,h*1.12,.26,color)
  f.box(0,.16,.13,w,1.59,.21,kind==='garage'?'#996555':'#867967')
  f.box(0,h-.12,.16,w+.22,.21,.49,kind==='low'?grey:iron)
  for(let k=0;k<n;k++){
   const u=(k+.5)*w/n-w/2
   if(kind==='low'){
    f.box(u,.26,.28,1.52,.68,.16,'#5c5043')
    f.box(u,.26,.37,1.36,.54,.1,glass)
   }
   for(let floor=0;floor<(h>5?2:1);floor++){
    const y=floor?4.92:2.07
    if(!floor&&kind==='garage'&&!k){
     f.box(u,1.17,.23,3.46,2.61,.17,iron)
     for(const d of [-.84,.84])f.box(u+d,1.17,.34,1.65,2.46,.16,'#8f3832')
     for(let l=-7;l<=7;l++)f.box(u+l*.21,1.17,.43,.022,2.38,.036,'#68312e')
     continue
    }
    if(raw){
     f.box(u,y,.22,1.79,1.79,.12,'#222629')
     f.box(u,y-.94,.28,1.98,.12,.18,grey)
     continue
    }
    const bay=floor&&kind==='bay'&&k===1
    const balcony=floor&&(kind==='garage'||kind==='loggia')
    const span=balcony?w/n-.02:bay?2.67:1.79,depth=bay?1:balcony? .65:.15
    f.box(u,y,.19+depth/2,span,2.02,depth,white)
    f.box(u,y+.11,.21+depth,span-.17,1.59,.09,glass)
    const panes=balcony||bay?4:2
    for(let l=1;l<panes;l++)f.box(u+span*(l/panes-.5),y+.11,.28+depth,.063,1.64,.06,white)
    f.box(u,y+.53,.28+depth,span,.063,.06,white)
    f.box(u,y-.94,.22+depth,span+.07,.13,.27,'#c7bda8')
    if(bay||balcony){
     f.box(u,y+1.07,.17+depth/2,span+.13,.13,depth+.32,iron)
     for(const d of [-1,1])f.box(u+d*span/2,y+.11,.19+depth/2,.055,1.59,depth*.84,glass)
    }
   }
  }
  if(kind==='gable'){
   for(let t=0;t<12;t++)f.box(0,h+t*.15,.14,w*(1-t/12),.18,.22,white)
   for(const side of [-1,1])f.rod(side*w/2,h,.29,0,h+1.86,.29,.15,grey)
  }
 }
 front(8045,0,6,'#ceba94','low')
 front(7356,4,2,'#d9d6c7','plain')
 front(7192,4,2,white,'garage')
 front(7193,4,2,white,'gable')
 front(7197,4,2,'#e1ded2','plain')
 front(7563,0,6,'#898984','frame')
 front(7198,4,2,'#e6d9c2','bay')
 front(7200,4,2,'#cdba94','loggia')
 const axis=r[744][2]
 function point(x,d){
  let i=2
  while(axis[i]<x)i+=2
  const slope=(axis[i+1]-axis[i-1])/(axis[i]-axis[i-2])
  return axis[i-1]+(x-axis[i-2])*slope+d*hypot(1,slope)
 }
 // Open breaks at Uchitelskaya, Basseynaya and driveway aprons.
 function wall(lo,hi,d,c,gate){
  const n=ceil((hi-lo)/3.68)
  for(let k=0;k<n;k++){
   const x=lo+(hi-lo)*k/n,X=lo+(hi-lo)*(k+1)/n,z=point(x,d),Z=point(X,d)
   const L=hypot(X-x,Z-z),f=art.place((x+X)/2,height((x+X)/2,(z+Z)/2),(z+Z)/2,atan2(Z-z,X-x))
   f.box(-L/2,.91,0,.31,2.73,.4,c)
   f.box(-L/2,2.29,0,.41,.1,.47,iron)
   if(gate&&k===Math.floor(n/2)){
    for(const side of [-1,1])f.box(side*L/4,.97,0,L/2-.08,2.33,.18,gate)
    for(let l=-7;l<=7;l++)f.box(l*L/17,.97,0,.039,2.3,.22,iron)
   }else{
    f.box(0,.77,0,L,2.59,.26,c)
    f.box(0,2.09,0,L,.11,.35,'#6c6963')
    for(let t=0;t<7;t++){
     const v=.27+t*.27
     f.box(0,v,0,L,.016,.274,'#857e73')
     if(c!==grey)for(let s=-2;s<=2;s++)f.box((s+(t%2)*.44)*L/5,v+.135,0,.014,.27,.274,'#918981')
    }
   }
  }
 }
 wall(-1408,-1372,-6.38,white,grey)
 wall(-1350,-1333,-6.12,white)
 wall(-1306,-1298,6.18,'#bcbab1')
 wall(-1280,-1262,6.36,grey,'#85837d')
 wall(-1277,-1254,-6.15,rust,iron)
 wall(-1234,-1206,-6.35,grey,'#77746e')
 wall(-1215,-1180,6.15,'#d8d1c5')
 wall(-1179,-1159,-6.14,'#a1937b','#684936')
 wall(-1174,-1141,6.38,rust,'#6e4332')
 wall(-1158,-1138,-6.24,'#ba9a76','#73503b')
 art.level('land')
}

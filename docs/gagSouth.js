// Gagarina and Kabardinskaya. Finishes are approximate. Retain the surveyed
// footprints and existing storey counts, including the tall corner block.
export function gagSouth(art,height,r,p,b){
 const ivory='#f4eada',glass='#435360',iron='#343034',stone='#998373'
 art.level('land',460)
 function balcony(f,x,y){
  f.box(x,y,.84,3.27,.17,1.48,'#b7a794')
  for(const v of [y+.18,y+1.06]){
   f.box(x,v,1.52,3.12,.06,.065,iron)
   for(const s of [-1,1])f.box(x+s*1.54,v,.86,.06,.06,1.36,iron)
  }
  for(let k=-5;k<=5;k++){
   const u=x+k*.294
   f.box(u,y+.61,1.52,.038,.89,.046,iron)
   if(k%2)for(const s of [-1,1]){
    f.rod(u,y+.22,1.52,u+s*.27,y+.61,1.52,.029,iron)
    f.rod(u,y+1,1.52,u+s*.27,y+.61,1.52,.029,iron)
   }
  }
  for(const s of [-1,1]){
   for(let k=1;k<6;k++)f.box(x+s*1.54,y+.62,.19+.23*k,.04,.91,.04,iron)
   f.rod(x+s*1.21,y-.68,.21,x+s*1.21,y-.09,1.31,.086,iron)
  }
 }
 function face(id,i,j,tone,base=stone,bal=false){
  const [,h,levels,,,a]=b[id]
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=Math.hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const f=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,Math.atan2(dz,dx))
  const n=Math.max(2,Math.round(w/3.3)),dh=h/levels
  f.box(0,h/2,.025,w,h,.19,tone)
  f.box(0,.04,.092,w,1.69,.25,base)
  f.box(0,h-.09,.15,w+.19,.19,.51,ivory)
  if(id===3624||id===6279){
   for(let v=.98;v<h-.2;v+=.18)f.box(0,v,.125,w,.019,.029,id===3624?'#dab098':'#777474')
  }
  for(let l=0;l<levels;l++){
   if(l)f.box(0,l*dh,.15,w,.18,.39,ivory)
   for(let k=0;k<n;k++){
    const x=w*((k+.5)/n-.5),door=l===1&&bal&&k===Math.floor(n/2)
    const cy=l*dh+(door?1.24:1.87),sh=door?2.44:1.68
    f.box(x,cy,.19,1.64,sh+.21,.22,ivory)
    f.box(x,cy,.32,1.37,sh,.059,glass)
    f.box(x,cy,.37,.064,sh,.057,ivory)
    f.box(x,cy+sh*.23,.37,1.38,.072,.06,ivory)
    if(door)balcony(f,x,l*dh+.07)
    else f.box(x,cy-sh*.5-.1,.31,1.89,.125,.44,ivory)
   }
  }
  if(id===8541){
   f.box(0,h-.18,.31,w+.32,.18,.85,'#974b35')
   for(let u=-w/2;u<=w/2;u+=.28)f.rod(u,h+.03,0,u,h-.18,.75,.175,'#b45f41')
  }
 }
 face(8547,0,10,'#f2ecdf',stone,true)
 face(8541,0,6,'#d8bf99')
 face(3620,6,4,'#e2c481')
 face(16561,4,2,'#d4ab9b','#993f36')
 face(8527,0,6,'#b5b2ab','#568c89')
 face(3627,0,6,'#efe5cf')
 face(6308,0,6,'#eee2cb')
 face(6279,4,2,'#b3aeaa')
 face(3624,2,0,'#9e5544','#d28f89')
 face(8548,6,4,'#d8a69d')
 face(3620,2,0,'#dbbd7a',stone,true)
 function wall(x,z,u,v,col,gate=false){
  const a=Math.atan2(v-z,u-x),L=Math.hypot(u-x,v-z),n=gate?1:Math.ceil(L/2.57)
  const w=L/n
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,X=x+(u-x)*t,Z=z+(v-z)*t
   const f=art.place(X,height(X,Z),Z,a)
   if(gate){
    for(const s of [-1,1]){
     f.box(s*w*.25,1.04,0,w*.5-.03,2.44,.123,col)
     f.box(s*w*.5,1.02,0,.31,2.82,.39,stone)
     f.box(s*w*.5,2.48,0,.42,.16,.51,ivory)
     for(let j=1;j<11;j++)f.box(s*w*j/22,1.04,0,.04,2.4,.165,col)
    }
   }else{
    f.box(0,.1,0,w+.04,1.23,.39,stone)
    f.box(0,1.24,0,w+.04,1.51,.3,col)
    f.box(0,2.03,0,w+.07,.13,.45,'#b7a695')
    if(col===stone)for(let j=0;j<5;j++)f.box(0,.27+j*.34,0,w,.029,.413,'#bfb29b')
   }
  }
 }
 wall(-302.7,1099,-303.6,1103.6,'#693e36',true)
 wall(-313.6,1137,-315.6,1147,stone)
 wall(-332.2,1145,-333.7,1152,'#9d9c9b')
 wall(-333.7,1152,-334.6,1157,'#416b94',true)
 wall(-395.2,1322,-397.1,1327,'#555a5b',true)
 wall(-366,1193,-355,1196,'#aaa49e')
 wall(-421,1177,-414,1179,stone)
 wall(-414,1179,-410,1180,'#855d42',true)
 wall(-410,1180,-398,1183.4,stone)
 wall(-422,1190,-417,1191.4,stone)
 wall(-417,1191.4,-413,1192.5,'#855d42',true)
 wall(-413,1192.5,-407,1194.2,stone)
 art.level('land')
}

// Upper Lomonosova, east of the hairpin. Heights, planting and wall runs
// are estimates. Negative offsets are on the uphill side of the road.
export function lomEast(art,height,r,p,b){
 const {atan2,hypot,sin,cos,PI,ceil}=Math
 const road=r[362][2],chalk='#e7deca',wood='#756653',iron='#59584e'
 function at(x,d){
  let i=road.length-4
  while(road[i-2]>x)i-=2
  const dx=road[i]-road[i-2],dz=road[i+1]-road[i-1],t=atan2(dz,dx)
  const u=x-sin(t)*d,v=road[i+1]+(x-road[i])*dz/dx+cos(t)*d
  return art.place(u,height(u,v),v,t+(d>0?PI:0))
 }
 art.level('land',385)
 const stones=['#86604c','#a67b5e','#91715a','#ac9072','#b5896c']
 function masonry(f,w,rows){
  for(let j=0;j<rows;j++){
   const s=w/Math.ceil(w/.83)
   for(let u=-w/2-(j%2)*s*.5;u<w/2-.01;u+=s){
    const l=Math.max(u,-w/2),h=Math.min(u+s,w/2),v=sin(u*17+6*j)
    f.box((l+h)/2,.33*j+.13,.155,h-l-.025,.312+.013*v,.105+.049*v,stones[Math.floor((v+1)*2.49)],0,.025*v)
   }
  }
 }
 for(const [id,i,j,n,col] of [[7826,0,6,4,'#d39f90'],[7826,6,4,2,'#d39f90'],[1495,2,0,4,'#d8cdb2'],[7829,2,0,4,'#a8a291']]){
  const [,h,count,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const f=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,atan2(dz,dx))
  f.box(0,h/2-.4,.044,w,h+.8,.085,col)
  f.box(0,-.42,.077,w,2.13,.125,id===7826?'#936f5c':'#756d62')
  if(id===7826)masonry(f.frame(0,-.97,0),w,5)
  f.box(0,h-.13,.126,w+.12,.2,.32,wood)
  f.box(0,h-.31,.17,w,.12,.4,iron)
  f.cyl(w/2-.2,h/2-.3,.26,.126,h+.14,iron)
  for(let k=0;k<n;k++)for(let t=0;t<count;t++){
   const u=w*((k+.5)/n-.5),v=h*(t+.54)/count
   f.box(u,v,.122,1.4,1.69,.085,id===1495?wood:chalk)
   f.box(u,v,.168,1.17,1.46,.052,'#43515a')
   f.box(u,v,.207,.056,1.49,.044,chalk)
   f.box(u,v+.36,.207,1.2,.055,.044,chalk)
   if(id!==7829)f.box(u,v-.87,.211,1.54,.103,.34,'#b2a99c')
  }
 }
 for(const [lo,hi,d,h,col] of [[-1088,-1062,-6.24,2.1,'#725a48'],[-1109,-1092,-5.48,1.49,'#725a48'],
  [-1088,-1069,4.16,2.73,'#948e84'],[-1094,-1088,4.16,2.73,iron],[-1129,-1115,4.68,2.15,'#cfcab8'],
  [-1154,-1134,4.23,2.24,'#dfdbcc'],[-1171,-1167,4.42,1.32,'#897d67']]){
  const n=ceil((hi-lo)/2)
  for(let j=0;j<n;j++){
   const step=(hi-lo)/n,x=lo+(j+.5)*step,f=at(x,d),w=step*(x>-1087?1.321:1.13)
   f.box(0,(h-.9)/2,0,w,h+.9,.28,col)
   f.box(0,h,.015,w+.035,.105,.39,d<0?'#9f8974':iron)
   if(d<0)masonry(f,w,Math.floor(h/.33))
   if(col===iron)for(let k=-4;k<=4;k++)f.box(k*w/9,1,.149,.038,2.1,.039,'#454944')
  }
 }
 // Low garage between the side lane and house 5A.
 const g=at(-1162.7,7.62)
 g.box(0,.7,0,5.13,3.4,5.18,'#a89e86')
 for(const s of [-1,1]){
  g.box(s*1.04,1.04,2.62,2.06,2.12,.093,'#666b64')
  for(let j=0;j<11;j++)g.box(s*(.09+j*.19),1.04,2.68,.046,2.1,.05,'#535a56')
  for(const v of [.38,1.79])g.box(s*1.78,v,2.713,.49,.078,.043,iron)
  const side=g.frame(s*1.39,2.86,0)
  side.box(0,0,0,2.94,.125,5.87,'#787973',0,-s*.289)
  for(let j=-13;j<=13;j++)side.box(0,.082,j*.215,2.95,.044,.083,'#92928b',0,-s*.289)
 }
 g.box(0,3.29,0,.22,.15,5.95,iron)
 g.box(0,2.71,2.51,2.84,.66,.132,wood)
 for(const [lo,hi,d] of [[-1210,-1184,-5.8],[-1171,-1134,-5.38],[-1128,-1096,-7.36],[-1160,-1155,5.21],[-1173,-1168,5.27]]){
  for(let x=lo;x<hi;x+=1.37){
   const flowers=d>0,clearPost=Math.abs(x+1151)<1.45||Math.abs(x+1187)<1.45
   const f=at(x,d+.41*sin(x)-(clearPost?1.28:0))
   f.part('hedge',0,.45,0,2.15,1.34+.39*sin(x),1.56,flowers?'#587037':'#416334',x)
   for(let k=0;k<4;k++){
    const u=k*.29-.48,y=.58+.23*cos(x*k)
    f.part('spire',u,y/2,.95,.37,y,.38,k%2?'#7c8b3e':'#617e38',x,.16*cos(k+x))
    if(flowers)f.part('orb',u,y,.95,.168,.136,.161,'#edbe44')
   }
  }
 }
 for(const x of [-1209,-1203,-1198,-1191,-1186,-1171,-1166,-1159,-1151,-1145,-1137,-1118,-1112,-1094,-1088,-1066]){
  const f=at(x,x>-1135?-7.77:-6.48),h=6.72+1.49*cos(x)
  f.cyl(0,h*.32-.21,0,.34,h*.64+1,wood)
  for(let j=-1;j<=1;j++){
   const y=h+.7*cos(x*j)
   f.rod(0,h*.34,0,j*1.6,y-.5,j*.62,.147,wood)
   f.part('stone',j*1.6,y,j*.62,5.15,5.8,4.78,['#38542d','#597535','#49632d'][j+1],x)
  }
 }
}

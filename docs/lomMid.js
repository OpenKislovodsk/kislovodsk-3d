// Средний участок Ломоносова. Пролёты и размеры декора приблизительные.
export function lomMid(art,height,r,p,b){
 const {atan2,sin,cos,PI,hypot,ceil}=Math
 const road=r[362][2],cream='#e7d4aa',wine='#733b35',ash='#897b6a'
 function at(n,d){
  const j=n<0?0:1
  let k=j?34:36
  while(j?road[k-1]<n:road[k]<n)k+=j?-2:2
  const a=atan2(road[k+1]-road[k-1],road[k]-road[k-2])+(j?PI:0)
  const t=(n-road[k+j])/(j?sin(a):cos(a))
  const x=road[k]+t*cos(a)-d*sin(a),z=road[k+1]+t*sin(a)+d*cos(a)
  return art.place(x,height(x,z),z,a+(d>0?PI:0))
 }
 art.level('land',395)
 // Плоскости фасадов совпадают с рёбрами контура дома.
 for(const [id,i,j,col,windows] of [
  [16355,6,4,'#c1d8af',0],[1475,2,0,'#ac573f',3],[1432,2,0,'#c58b4f',5],
  [1441,2,0,'#948c81',3],[1480,0,6,'#eee8dd',2],[1480,2,0,'#eee8dd',4]
 ]){
  const [,h,f,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let base=0
  for(let m=0;m<8;m+=2)base+=height(a[m],a[m+1])/4
  const face=art.place(a[i]+dx*.5,base,a[i+1]+dz*.5,atan2(dz,dx))
  face.box(0,h/2-.4,.045,w,h+.8,.08,col)
  face.box(0,.025,.086,w,1.14,.11,'#857662')
  face.box(0,h-.08,.148,w+.07,.135,.28,id===1475?'#ae715b':'#605246')
  if(!windows){
   for(const s of [-1,1]){
    face.box(1.46*s,1.09,.108,2.88,3.59,.078,wine)
    face.box(.118*s,1.42,.183,.063,.37,.082,'#302b29')
    for(let u=0;u<6;u++)face.box(s*(.18+u*.49),1.08,.16,.048,3.58,.048,'#60302e')
   }
   face.box(0,2.97,.148,6.01,.14,.2,ash)
   continue
  }
  if(id===1475)for(let row=1;row<20;row++)face.box(0,.38+row*.16,.096,w,.018,.032,'#d69978')
  if(id===1432)for(let y of [2.95,3.21,6.38])face.box(0,y,.104,w,.118,.16,'#995544')
  for(let l=0;l<f;l++)for(let m=0;m<windows;m++){
   const u=w*((m+.5)/windows-.5),y=h*(l+.55)/f,voidBay=id===1475
   face.box(u,y,.124,1.49,1.84,.13,voidBay?'#844430':id===1432?'#78432b':'#ece3ce')
   face.box(u,y,.202,1.31,1.65,.052,voidBay?'#302c27':'#4f6572')
   if(voidBay)continue
   face.box(u,y,.246,.053,1.69,.046,'#e0d4c1')
   face.box(u,y+.42,.246,1.34,.053,.05,'#e0d4c1')
   face.box(u,y-.94,.18,1.64,.08,.35,'#a39888')
  }
 }
 // Пролёты поднимаются ступенями вслед за уклоном.
 for(const [lo,hi,d,style] of [
  [-1230,-1222,-6.5,0],[-1222,-1215,-6.5,0],
  [-1262,-1246,5.44,1],[-1326,-1306,-4.61,2],[-1299,-1292,-3.88,2],
  [-1325,-1301,5.45,0],[744,761,-4.53,3],[770,793,-4.71,3],[795,818,-4.59,3],
  [826,841,-4.16,4],[855,869,-5.63,4],[881,888,-4.84,5],[905,917,-5.81,5],[950,962,-6.05,5]
 ]){
  const count=ceil((hi-lo)/2.8)
  for(let k=0;k<count;k++){
   const u=lo+k*(hi-lo)/count,v=lo+(k+1)*(hi-lo)/count
   const [x,,z]=at(u,d).world(0,0,0),[X,,Z]=at(v,d).world(0,0,0)
   const w=hypot(X-x,Z-z)+.015,t=atan2(Z-z,X-x)+(d>0?PI:0)
   const a=art.place((x+X)/2,height((x+X)/2,(z+Z)/2),(z+Z)/2,t)
   const col=[cream,'#d2cebc','#51413b','#e4e2d7','#be8154','#964736'][style]
   a.box(0,.04,0,w,1.36,.285,style===2?'#baa06c':ash)
   a.box(0,1.26,0,w,1.39,.145,col)
   a.box(-w/2,1,0,.2,2.28,.24,style===0?'#e4c88c':col)
   a.box(0,1.98,0,w,.08,.23,style===0?'#ae9d71':'#6b6258')
   if(style===2||style===4){
    for(let row=0;row<(style===4?7:3);row++)for(let t=0;t<4;t++)
     a.box((t-1.5)*w*.25,row*.25+.09,.157,w*.25-.027,.223,.055,
      (k+t+row)%3===0?style===2?'#bea567':'#aa724b':style===2?'#d6b87c':'#c48e5f')
   }
   if(style===5||style===1)for(let t=-4;t<=4;t++)a.box(t*w/9,1.23,.075,.058,1.41,.045,col)
  }
 }
 const greens=['#466630','#587734','#36552b','#68803b']
 for(const [lo,hi,d] of [[-1289,-1250,-6.04],[-1346,-1330,-5.9],[742,965,5.78],[751,795,-6.04]]){
  for(let n=lo;n<hi;n+=2.06){
   const a=at(n,d+.54*sin(n*4))
   a.part('hedge',0,.75,0,3.33,2.77+cos(n),2.56,greens[Math.floor(Math.abs(n))%4],n)
  }
  for(let n=lo+1;n<hi;n+=6.51){
   const a=at(n,d+Math.sign(d)*(1.95+sin(n))),h=6.69+1.27*cos(n)
   a.cyl(0,h*.27-.26,0,.28,h*.54+1,'#604d39')
   for(let j=-1;j<=1;j++){
    a.rod(0,h*.34,0,j*1.6,h*.69,sin(j+n),.16,'#594738')
    a.part('stone',j*1.62,h*.77+cos(j+n),sin(j+n),4.66,5.07,4.27,greens[j+1],n+j)
   }
   a.part('stone',0,h+.62,0,4.39,3.73,4.3,greens[1],n)
  }
 }
 for(const [n,d] of [[-1320,-5.6],[-1316,-5.6],[-1296,-5.5],[-1293,-5.5],[908,-7.1],[912,-7.1],[916,-7.1],[920,-7.1],[924,-7.1]]){
  const a=at(n,d),h=4.35+.61*cos(n)
  a.cyl(0,.35,0,.17,1.19,'#654e3a')
  for(let j=0;j<3;j++)a.part('hedge',0,h*(.26+j*.26),0,1.74-j*.34,h*.65,1.74-j*.34,greens[j],n+j)
 }
}

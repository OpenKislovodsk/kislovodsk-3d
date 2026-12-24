// Ограды у «Зари». Высота, шаг секций и длина открытого заезда приблизительны.
export function zaryaEdge(art,height,r,p,b,trees){
 const {atan2,cos,sin,hypot,ceil,PI}=Math
 const stone='#a29e8e',iron='#bbbdb1',light='#dadbd0',steel='#91999b',dark='#424943'
 function strip(path,start,end,d,step,draw){
  const points=[]
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],X=path[i],Z=path[i+1]
   if(X<=start||x>=end||X<=x)continue
   const a=atan2(Z-z,X-x),lo=Math.max(start,x),hi=Math.min(end,X)
   const pos=u=>[u-d*sin(a),z+(u-x)*(Z-z)/(X-x)+d*cos(a)]
   const A=pos(lo)
   if(points.length){
    const last=points.at(-1)
    for(let j=0;j<2;j++)last[j]=(last[j]+A[j])/2
   }else points.push(A)
   points.push(pos(hi))
  }
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[X,Z]=points[i]
   const n=ceil(hypot(X-x,Z-z)/step)
   for(let j=0;j<n;j++){
    const u=(X-x)/n,v=(Z-z)/n
    segment(x+u*j,z+v*j,x+u*(j+1),z+v*(j+1),draw)
   }
  }
 }
 function segment(x,z,X,Z,draw){
  const a=atan2(Z-z,X-x),l=hypot(X-x,Z-z),h=height(x,z)
  draw(art.place(x,h,z,a),l,height(X,Z)-h,x,z,X,Z)
 }
 function fence(q,l,dy){
  const t=atan2(dy,l),len=hypot(l,dy)+.018
  art.level('land',490)
  q.box(l/2,.03+dy/2,0,len,.83,.34,stone,0,t)
  q.box(l/2,.46+dy/2,0,len,.091,.39,'#cbc5ae',0,t)
  q.box(0,.76,0,.244,2.34,.25,stone)
  q.box(0,1.94,0,.31,.13,.31,light)
  for(const y of [.57,1.69,1.86])q.rod(0,y,0,l,y+dy,0,.068,iron)
  art.level('land',230)
  const n=ceil(l/.205)
  for(let i=1;i<n;i++){
   const x=l*i/n,y=dy*i/n
   q.box(x,1.28+y,0,.035,1.55,.035,iron)
   if(i%2)q.part('pyr',x,2.1+y,0,.101,.145,.081,light)
  }
  for(const side of [-1,1]){
   q.rod(l/2,dy/2+.66,0,l/2+side*.38,dy/2+1.14,0,.039,light)
   q.rod(l/2,dy/2+1.61,0,l/2+side*.38,dy/2+1.14,0,.039,light)
  }
 }
 strip(p[213][2],1534,1659,2.05,3.42,fence)
 art.level('land',630)
 strip(r[69][2],1645,1934,-3.73,3.65,(q,l,dy,x)=>{
  q.box(0,.27,0,.13,.97,.16,steel)
  for(const y of [.57,.695])q.rod(0,y,0,l,y+dy,0,.151,y<.6?'#848b8a':'#bcbeb8')
  if(Math.floor(x/4)%3===0)q.box(0,.66,.088,.16,.079,.04,'#edebdc')
 })
 const trail=p[213][2]
 function clear(x,z){
  for(let i=2;i<trail.length;i+=2){
   const dx=trail[i]-trail[i-2],dz=trail[i+1]-trail[i-1],u=x-trail[i-2],v=z-trail[i-1]
   const f=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
   if(hypot(u-f*dx,v-f*dz)<1.61)return false
  }
  return true
 }
 art.level('trees',520)
 function hedge(q,l,dy,x,z,X,Z){
  if(!clear(x,z)||!clear(X,Z))return
  q.box(l/2,.23+dy/2,0,l+.032,.77,.67,'#415f2c',0,atan2(dy,l))
  q.part('hedge',l/2,.56+dy/2,0,l*1.54,.49,.86,Math.floor(x)%2?'#5c782e':'#5b7238')
 }
 for(const [lo,hi] of [[1750,1791],[1802,1940]])strip(r[69][2],lo,hi,4.04,1.32,hedge)
 // Above the bend the trail hugs the kerb. Keep the shrubs outside it.
 strip(trail,1939,1990,1.91,1.32,hedge)
 // East side of the driveway, with the gate leaves folded against the fence.
 const a=r[2285][2],angle=atan2(a[1]-a[3],a[0]-a[2])
 const pos=(u,d)=>[a[2]+u*cos(angle)-d*sin(angle),a[3]+u*sin(angle)+d*cos(angle)]
 const place=(u,d,t=angle)=>{
  const [x,z]=pos(u,d)
  return art.place(x,height(x,z),z,t)
 }
 for(let j=0;j<7;j++)segment(...pos(9+j*3,-3.42),...pos(12+j*3,-3.42),fence)
 art.level('land',520)
 for(const side of [-1,1]){
  const q=place(30,side*2.88)
  q.box(0,1.01,0,.54,2.86,.51,stone)
  q.box(0,2.46,0,.63,.21,.62,light)
  for(const h of [.41,2.11])q.box(1.5,h,0,3,.092,.084,dark)
  for(let i=1;i<=16;i++)q.box(i*.18,1.29,0,.058,1.94,.052,dark)
 }
 const sign=place(4.3,-2.98,angle+PI/2)
 sign.cyl(0,1.33,0,.073,2.91,steel)
 for(const [d,z,c] of [[.902,0,iron],[.87,.03,'#bf302c'],[.72,.057,'#26508c']])
  sign.part('cyl',0,2.37,z,d,.044,d,c,0,0,0,PI/2)
 for(const s of [-1,1])sign.box(0,2.37,.088,.078,.754,.024,'#bf302c',0,s*PI/4)
 sign.box(0,1.67,0,.86,.394,.055,dark)
 sign.box(0,1.67,.035,.832,.368,.026,'#f4f4eb')
 sign.box(-.13,1.62,.061,.39,.081,.018,dark)
 sign.box(-.259,1.703,.061,.128,.099,.018,dark)
 sign.rod(-.125,1.678,.061,.184,1.796,.061,.035,dark)
 sign.rod(.184,1.796,.061,.184,1.667,.061,.024,dark)
 sign.box(.226,1.645,.061,.252,.074,.018,dark,0,-.22)
 for(const u of [-.245,-.025,.296])sign.part('cyl',u,1.562,.061,.077,.022,.077,dark,0,0,0,PI/2)
 art.level('land')
}

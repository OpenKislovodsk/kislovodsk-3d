// Southern part of Andreya Gubina. Planting and balcony dimensions are estimates.
export function gubSouth(art,height,r,p,b,lamps=[]){
 const {atan2,cos,sin,tan,hypot,PI}=Math
 const a=r[33][2],ivory='#ede8da',wood='#665344',glass='#4a616c'
 function at(z,d){
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  const x=a[i]+(z-a[i+1])/tan(t)-d*sin(t),v=z+d*cos(t)
  return art.place(x,height(x,v),v,t)
 }
 art.level('land',510)
 // Preserve driveways and the two footpaths between rows of trees.
 for(const [d,start,end,step] of [
  [5.9,-1551,-1405,7.7],[5.9,-1391,-1366,7.5],[5.9,-1353,-1300,7.4],
  [15.7,-1546,-1410,11.6],[15.7,-1393,-1367,8],[15.7,-1354,-1301,9.7],
  [-5.45,-1518,-1486,8],[-5.45,-1472,-1393,7.1],[-5.45,-1364,-1301,7.9],
  [-13.2,-1540,-1487,9.7],[-13.2,-1472,-1394,9.2],[-13.2,-1375,-1344,8.7],
  [-13.2,-1328,-1301,8.8]
 ]){
  for(let z=start;z<end;z+=step){
   const f=at(z,d),[x,,v]=f.world(0,0,0)
   if(lamps.some(([u,w])=>hypot(x-u,v-w)<1.65))continue
   const h=8.3+1.5*sin(z*4.7),s=6.4+cos(z)
   f.cyl(0,2.4,0,.38,5.7,wood)
   for(let j=0;j<3;j++){
    const t=z+j*2.094,u=cos(t)*1.86,w=sin(t)*1.86
    f.rod(0,3.3,0,u,h-1,w,.18,wood)
    f.part('stone',u,h-.95*j,w,s,s+1,s+.3,['#6a893d','#517737','#466932'][j],t)
   }
  }
 }
 for(const [lo,hi] of [[-1549,-1524],[-1514,-1493],[-1468,-1446],[-1435,-1411],[-1386,-1370],[-1348,-1320]]){
  for(let z=lo;z<hi;z+=2.2){
   const f=at(z,7.22)
   f.part('hedge',0,.08,0,3.85,1.09,3.39,'#77924a',z)
   if(sin(z)>.06)f.part('hedge',0,.7,0,2.86,2.31,2.48,'#53713c',z)
  }
 }
 art.level('land',300)
 for(const id of [179,124]){
  const ring=b[id][5],[x,z,,,,,u,v]=ring,L=hypot(u-x,v-z)
  const y=(height(x,z)+height(u,v))/2
  const f=art.place((x+u)/2,y,(z+v)/2,atan2(v-z,u-x))
  const n=id===179?6:10,span=(L-1)/n
  for(let j=0;j<n;j++){
   const t=span*(j+.5-n/2),base=id===179?'#c3ad8d':'#a46046'
   f.box(t,.89,.14,span,3.66,.38,base)
   f.box(t,2.83,.36,span,.23,.56,ivory)
   f.box(t,1.45,.36,span-.81,1.73,.15,glass)
   for(let i=-1;i<=1;i++)f.box(t+i*span*.22,1.45,.46,.075,1.75,.09,ivory)
   if(id===179){
    f.box(t,2.54,.48,span-.25,.41,.34,j%2?'#7e3d33':'#49735d')
    const [sx,,sz]=f.world(t-2.2,0,.96),rise=height(sx,sz)-y
    f.box(t-2.2,1.12+rise*.5,.53,1.23,2.24-rise,.2,'#36454b')
    f.box(t-2.2,rise-.13,.96,1.76,.52,1.05,'#ada698')
    for(let k=0;k<4;k++){
     const y=3.29+k*3.04
     f.box(t,y+.42,.68,span,.88,1.47,ivory)
     f.box(t,y+1.71,1.19,span-.2,1.74,.16,glass)
     f.box(t,y+2.63,.78,span,.14,1.37,ivory)
     for(let i=-3;i<=3;i++)f.box(t+i*span/7,y+1.72,1.31,.075,1.77,.1,ivory)
    }
   }
  }
 }
 // Two direction arrows and the priority triangle share the crossing post.
 const a0=1.767
 const x=-598-2.18*cos(a0)-3.58*sin(a0),z=-1295+3.58*cos(a0)-2.18*sin(a0)
 const sign=art.place(x,height(x,z),z,a0+PI/2)
 sign.cyl(0,3.43,0,.085,1.6,'#848786')
 for(let i=0;i<7;i++)sign.box(0,3.62+i*.069,.08,.14+i*.13,.077,.045,ivory)
 for(const s of [-1,1])sign.rod(0,3.55,.12,s*.53,4.4,.12,.085,'#bf3124')
 sign.box(0,4.4,.12,1.08,.085,.085,'#bf3124')
 sign.box(0,3.26,.08,1,.51,.054,'#245695')
 for(const side of [-1,1]){
  const y=3.26-side*.112
  sign.box(0,y,.12,.8,.045,.03,ivory)
  for(const s of [-1,1])sign.rod(side*.4,y,.12,side*.29,y+s*.07,.12,.036,ivory)
 }
 art.level('land')
}

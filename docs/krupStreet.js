const {PI,sin,cos,hypot,atan2}=Math
function site(r,n,d){
 const a=r[595][2]
 let i=0
 while(i+4<a.length&&a[i+2]<n)i+=2
 const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
 return [n-d*sin(t),a[i+1]+(n-a[i])*Math.tan(t)+d*cos(t),t]
}
function trace(r,lo,hi,d){
 const a=[]
 // The fronts at 53, 43 and 41 project toward the carriageway.
 for(let n=lo;n<hi;n+=1.3){
  const gap=Math.min(Math.abs(n+1513),Math.abs(n+1432),Math.abs(n+1415))
  const pinch=Math.max(0,Math.min(1,(10-gap)/4))
  a.push(...site(r,n,d-1.12*pinch).slice(0,2))
 }
 return [...a,...site(r,hi,d).slice(0,2)]
}
// Mosaic paving along the downhill edge, interrupted at the two side roads.
const paths=[[-1660,-1261,3.68],[-1251,-1193,3.57],[-1180,-1094,3.52],[-1084,-965,3.61]]
export function krupWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[595]=[r[595][0],'',r[595][2]]
 for(const args of paths)p.push([1.52,'',trace(r,...args)])
 return {...map,r,p}
}
export function krupBays(r){
 const out=[]
 for(const [d,...ns] of [
  [-4.22,-1489,-1483,-1453,-1447,-1411,-1291,-1284,-1277,-1175,-1169,-1125,-982,-976],
  [5.86,-1059]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 // Angle-in spaces below the junction with Rozy Lyuksemburg.
 for(const n of [-984,-981,-978]){
  const [x,z,t]=site(r,n,8.43)
  out.push([x,z,-t+PI,0,'hillside'])
 }
 return out
}
export function paintKrup(c,r,real,fine){
 const tar=real?'#827c76':'#989186'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }

 line(r[595][2],5.98,'#bbb4a5')
 line(r[595][2],5.5,tar)
 line(trace(r,-986,-976,8.16),7.6,'#aeaa9f')
 for(const [x,z,t] of krupBays(r)){
  const u=3.29*sin(t),v=3.29*cos(t)
  line([x-u,z-v,x+u,z+v],2.86,'#a99f90')
 }
 for(const [lo,hi,d] of paths){
  const a=trace(r,lo,hi,d)
  line(a,1.94,'#756e64')
  line(a,1.78,'#c3b9a4')
  if(fine){
   for(let j=-2;j<=2;j++){
    const row=trace(r,lo,hi,d+j*.305)
    line(row,.287,j%2?'#e1d9c6':'#a39c8c',j%2?[.5,.53,1.01,.54]:[.99,.51,.53,1.02,.51,.5])
    line(row,.28,'#f1ecdc',[.027,.488])
   }
  }
 }
 c.restore()
}
export function krupStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const bays=krupBays(r)
 art.level('land',430)
 function tree(x,z,n){
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z)
  const h=6.1+1.42*sin(n)
  f.cyl(0,1.87,0,.27,4.36,'#69513e')
  for(let i=0;i<3;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   f.rod(0,1.9,0,u*1.2,h*.8,v*1.2,.14,'#695341')
   f.part('stone',u*1.2,h*.81+i*.61,v*1.2,4.23,4.59,4.11,i%2?'#507035':'#65833b',i)
  }
 }

 for(const [d,...ns] of [
  [-4.32,-1644,-1633,-1602,-1595,-1568,-1557,-1548,-1532,-1510,-1496,-1441,-1434,-1384,-1304,-1210,-1195,-1183,-1160,-1081,-1058,-1031],
  [5.17,-1650,-1611,-1591,-1449,-1424,-1399,-1374,-1285,-1205,-1171,-1109,-1099,-1076,-1044,-1034]
 ])for(const n of ns){
  const [x,z]=site(r,n,d)
  tree(x,z,n)
 }
 for(const [a,end,d] of [[-1654,-1634,-4.41],[-1570,-1535,-4.13],[-1527,-1502,-4.06],[-1456,-1438,5.21],[-1384,-1372,-4.23],[-1198,-1179,-4.33],[-1118,-1097,5.08],[-1075,-1067,5.24]]){
  for(let n=a;n<end;n+=1.16){
   const [x,z,t]=site(r,n,d)
   at(x,z,t).part('hedge',0,.62,0,2.35,1.62+.28*sin(n),1.51,'#4c6b35',n)
  }
 }
 art.level('land')
}

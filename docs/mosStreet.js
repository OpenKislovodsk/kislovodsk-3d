const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===421?0:1
 const step=id===421?2:-2
 let i=id===421?a.indexOf(-69):a.length-2
 while(i+2*step>=0&&i+2*step<a.length&&a[i+step+j]<n)i+=step
 const dx=a[i+step]-a[i],dz=a[i+step+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,id,n,d).slice(0,2))
 return [...a,...site(r,id,hi,d).slice(0,2)]
}
// Gravel shoulders, with gaps beside access points and parked cars.
const paths=[
 [876,-1888,-1823,3.58],[876,-1801,-1724,3.53],[876,-1661,-1642,3.46],
 [876,-1618,-1571,3.49],[876,-1538,-1490,3.49],[876,-1438,-1388,3.55],
 [421,-54,-21,3.47],[421,-9,10,3.45],[421,17,48,3.56]
]
export function mosWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 // Retain the default walks outside the surveyed segments.
 for(const [id,end] of [[876,-1333],[421,-1230]]){
  const [w,name,a]=r[id]
  const i=a.findIndex((z,i)=>i%2===1&&z===end)
  r[id]=[w,name,a.slice(0,i+1)]
 }
 for(const args of paths)p.push([1.08,'',trace(map.r,...args)])
 return {...map,r,p}
}
export function mosBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [876,4.28,-1445,-1480,-1628,-1635],
  [876,-4.23,-1456,-1551],
  [876,6.35,-1674,-1678,-1682,-1693,-1697],
  [421,-4.26,-49,-42,-15,-8,-1],[421,4.5,-60]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d),cross=d>5
   out.push([x,z,cross?PI/7-t:(d>0?PI/2:-PI/2)-t,cross?2:0,'hillside'])
  }
 }
 return out
}
export function paintMos(c,r,real,fine){
 const gravel=real?'#9f917d':'#b8a990',tar=real?'#837d73':'#a7a096'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 for(const [id,lo,hi,w] of [[876,-1896,-1670,3.86],[876,-1670,-1395,5.01],[876,-1395,-1334,3.75],[421,-68,71,4.17]]){
  const a=trace(r,id,lo,hi,0)
  line(a,6.57,gravel)
  line(a,w,tar)
  if(fine){
   for(let j=-9;j<=9;j++){
    const b=trace(r,id,lo,hi,j*w/21)
    line(b,.099,j%2?'#52473551':'#efdfc948',[.07,.39+.18*sin(j)])
   }
   for(const d of [-1,1])line(trace(r,id,lo,hi,d*w*.23),.45,'#574b401a')
  }
 }
 // Tie the two narrow approaches together on the worn apron.
 c.lineCap='round'
 line(trace(r,876,-1342,-1326,0),5.58,tar)
 line(trace(r,421,65,74,0),4.64,tar)
 c.lineCap='butt'
 for(const args of paths)line(trace(r,...args),1.16,gravel)
 for(const [x,z,t] of mosBays(r)){
  const u=3.35*sin(t),v=3.35*cos(t)
  line([x-u,z-v,x+u,z+v],2.89,gravel)
 }
 c.restore()
}
export function mosStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const place=(...args)=>at(...site(r,...args))
 art.level('land',490)
 for(let n=-1598;n<=-1566;n+=2.8){
  const f=place(876,n,-3.88)
  f.box(0,.26,0,.23,1.1,.24,'#dfd8c6')
  f.box(0,.76,0,.24,.15,.25,'#f2ebd7')
 }
 for(let n=-1436;n< -1389;n+=1.5)place(876,n,-3.29).box(0,.014,0,1.57,.36,.22,'#e0dbcd')
 for(let n=-1872;n<=-1868;n+=2.5)place(876,n,-3.62).cyl(0,.25,0,.46,1.21,'#8f877b')
 const bays=mosBays(r)
 function tree(id,n,d,poplar=false){
  const [x,z,t]=site(r,id,n,d)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z,t)
  if(id===421)f.cyl(0,.46,0,.38,1.31,'#e2dfce')
  const h=7.24+1.15*sin(n)
  f.cyl(0,2.55,0,.36,5.79,'#675136')
  for(let i=0;i<4;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   if(poplar)f.part('stone',u*.27,4.52+2.53*i,v*.26,4.2-.41*i,7.3,4.21-.37*i,'#4e7034',i)
   else{
    f.rod(0,2.5,0,u*1.76,h*.81,v*1.76,.18,'#695341')
    f.part('stone',u*1.76,h*.81+i*.57,v*1.76,5.21,5.82,5.37,i%2?'#507035':'#65833b',i)
   }
  }
 }
 for(const [id,a,b,d,step] of [
  [876,-1890,-1821,5.37,6.84],[876,-1801,-1716,5.6,7.22],[876,-1666,-1640,5.76,7.76],
  [876,-1537,-1500,5.76,11.6],[876,-1440,-1419,5.9,8.22],[876,-1382,-1336,-4.06,5.6],
  [421,-63,-18,-6.18,6.35],[421,-54,-21,4.66,7.3],[421,-9,7,-5.78,6.4],[421,9,68,5.43,6.1]
 ])for(let n=a;n<b;n+=step)tree(id,n,d,id===876&&(n< -1834||n> -1740&&n< -1716))
 for(const [id,a,b,d] of [[876,-1889,-1856,3.94],[876,-1797,-1773,4.73],[876,-1375,-1334,-3.66],
 [421,-54,-21,4.77],[421,-61,-21,-5.86],[421,22,65,4.47]]){
  for(let n=a;n<b;n+=1.54){
   const f=place(id,n,d)
   f.part('hedge',0,.72,0,2.65,2.16+.53*sin(n),1.88,'#506f35',n)
   if(n< -1856)for(let j=0;j<5;j++)f.part('orb',.7*cos(j+n),1.36+.31*sin(j+n),-.64,.24,.22,.26,'#eee6d5')
  }
 }
 // Low grasses along the ballast edge.
 for(let n=-1890;n< -1439;n+=2.39){
  if(Math.abs(n+1456)<5||Math.abs(n+1551)<5)continue
  const f=place(876,n,-4.97-.67*sin(n))
  for(let j=0;j<3;j++)f.part('hedge',j*.54,.12,.29*cos(j+n),.86,.36+.16*sin(j+n),.74,j%2?'#768239':'#69783a',n)
 }
 art.level('land')
}

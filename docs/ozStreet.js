const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2]
 let i=0
 while(i+4<a.length&&a[i+2]<n)i+=2
 const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
 return [n-d*sin(t),a[i+1]+(n-a[i])*Math.tan(t)+d*cos(t),t]
}
function trace(r,id,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,id,n,d).slice(0,2))
 return [...a,...site(r,id,hi,d).slice(0,2)]
}


const paths=[[380,-1498,-1250,-3.38],[380,-1233,-1172,-3.64],[379,-1661,-1463,3.24],[379,-1661,-1463,-3.19],[585,-1450,-1418,3.18],[585,-1408,-1381,-3.16]]
export function ozWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[380]=[r[380][0],r[380][1],r[380][2].slice(30)]
 r[379]=[r[379][0],'',r[379][2]]
 for(const args of paths)p.push([1.1,'',trace(map.r,...args)])
 return {...map,r,p}
}
export function ozBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [380,4.6,-1432,-1424,-1360],[380,-4.64,-1351,-1344,-1249],
  [379,4.14,-1645,-1638,-1560,-1509,-1482,-1476],[585,4.3,-1430,-1394]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintOz(c,r,real,fine){
 const tar=real?'#807970':'#999083'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }

 for(const id of [380,379,585]){
  const a=id===380?r[id][2].slice(0,32):r[id][2]
  line(a,id===380?6.55:5.85,'#a69e8d')
  line(a,id===380?4.76:5.18,tar)
 }
 line(trace(r,380,-1258,-1239,-5.42),3.12,'#cfad96')
 line(trace(r,380,-1258,-1239,-5.42),1.89,'#d9d1bd')
 for(const [x,z,t] of ozBays(r)){
  const u=3.25*sin(t),v=3.25*cos(t)
  line([x-u,z-v,x+u,z+v],2.75,'#a99d89')
 }
 c.restore()
}
export function ozStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const bays=ozBays(r)
 art.level('land',430)
 function tree(x,z,n){
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z)
  const h=7.7+1.45*sin(n)
  f.cyl(0,1.87,0,.27,4.36,'#69513e')
  for(let i=0;i<3;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   f.rod(0,1.9,0,u*1.2,h*.8,v*1.2,.14,'#695341')
   f.part('stone',u*1.2,h*.81+i*.61,v*1.2,5.42,6.12,5.64,i%2?'#507035':'#65833b',i)
  }
 }

 for(const [id,start,end,d,step] of [
  [380,-1500,-1256,-5.64,6.1],[380,-1498,-1275,-10.2,9.1],[380,-1248,-1190,-7.7,7.1],
  [380,-1335,-1255,4.84,6.7],[380,-1122,-1110,-5.8,6],[379,-1661,-1622,-4.56,7.8],
  [379,-1607,-1591,-4.68,7.1],[379,-1563,-1532,4.55,8],[379,-1496,-1468,4.41,7],
  [585,-1451,-1423,-4.63,6],[585,-1407,-1382,5.04,5.5]
 ])for(let n=start;n<end;n+=step){
  const [x,z]=site(r,id,n,d)
  tree(x,z,n)
 }
 for(const [id,a,end,d] of [[380,-1505,-1374,-4.81],[380,-1336,-1263,4.64],[380,-1335,-1270,-4.42],[379,-1661,-1628,-4.6],[585,-1447,-1420,-4.28]]){
  for(let n=a;n<end;n+=1.7){
   const [x,z,t]=site(r,id,n,d)
   at(x,z,t).part('hedge',0,.78,0,2.73,1.96+.36*sin(n),1.65,'#486932',n)
  }
 }
 for(const [lo,hi,off] of [[-1385,-1356,-4.2],[-1257,-1239,-7.3]]){
  for(let n=lo;n<hi;n+=1.65){
   const f=at(...site(r,380,n,off))
   f.box(0,.16,0,1.83,1.37,.43,'#a6937a')
   f.box(0,.89,0,1.84,.13,.57,'#d1c3a9')
  }
 }
 // Side of the shop facing the approach from Lineynaya.
 const a=b[7080][5],t=atan2(a[7]-a[5],a[6]-a[4])
 const f=at((a[4]+a[6])/2,(a[5]+a[7])/2,t+PI)
 f.box(0,3.16,.25,23.4,.77,.46,'#bf302d')
 for(let j=-2;j<=2;j++){
  f.box(j*2.2,1.15,.46,2.1,1.36,.88,'#a5a6a5')
  f.part('cyl',j*2.2,1.16,.95,1,.13,1,'#343a3e',0,0,0,PI/2)
  f.part('cyl',j*2.2,1.16,1.04,.27,.12,.27,'#777674',0,0,0,PI/2)
 }
 art.level('land')
}

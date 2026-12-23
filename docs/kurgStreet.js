// Kurgannaya runs east, then bends south into a narrow lane.
// Offsets are perpendicular to the original axis, in metres.
const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===606?1:0
 let i=j?a.length-4:0
 while(i+4<a.length&&a[i+j+2]<n)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,start,end,d){
 const a=[]
 for(let n=start;n<end;n+=2)a.push(...site(r,id,n,d).slice(0,2))
 return [...a,...site(r,id,end,d).slice(0,2)]
}
const paths=[
 [-1703,-1630,5.01],[-1618,-1554,4.3],[-1546,-1491,4.11],
 [-1487,-1381,5.02],[-1350,-1258,-5.07],[-1238,-1154,-5.05],
 [-1142,-1053,-5.05],[-1036,-934,-5.08]
]
export function kurgWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[744]=[r[744][0],'',r[744][2]]
 for(const args of paths)p.push([1.54,'',trace(r,744,...args)])
 return {...map,r,p}
}
export function kurgBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [744,-4.21,-1691,-1684,-1677,-1669,-1458,-1450,-1437,-1429,-1389],
  [744,4.21,-1693,-1579,-1571,-1477,-1469,-1444,-1394,-1386],
  [744,-4.21,-1336,-1329,-1321,-1298,-1267,-1217,-1209,-1193,-1156,-1148],
  [744,4.21,-1178,-1171,-1164,-1109,-1102,-1067,-1060],
  [744,-4.21,-1115,-1080,-1058,-1031,-1023,-1009,-982,-957,-949],
  [744,4.21,-1026,-1003,-995,-979,-970,-947],
  [606,-4.05,-180]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintKurg(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 const tar=real?'#706e6b':'#94918d',dust=real?'#a39783':'#c3b39b'
 for(const [a,b,d] of [[-1694,-1632,-4.1],[-1554,-1490,-4.18],[-1444,-1380,-4.3],[-1340,-1257,4.24],[-1237,-1182,4.16],[-1036,-948,4.22]]){
  line(trace(r,744,a,b,d),2.42,real?'#80834d':'#a3a76c')
 }
 for(const [x,z,t] of kurgBays(r)){
  const u=3.44*sin(t),v=3.44*cos(t)
  line([x-u,z-v,x+u,z+v],2.61,z>-200?dust:tar)
 }
 for(const args of paths){
  const a=trace(r,744,...args)
  line(a,1.76,'#c7bcaa')
  line(a,1.5,'#a19b92')
  if(fine)line(a,1.49,'#71685d66',[.048,1.36])
 }
 const curve=r[744][2].slice(-16)
 line(curve,7.53,'#968a79')
 line(curve,4.9,dust)
 const slope=trace(r,606,-190,-115,0)
 line(slope,7.54,dust)
 line(slope,5.43,'#8e877b')
 if(fine){
  for(let j=-10;j<=10;j++){
   const offset=.217*j
   const dash=[.125,.32+.15*cos(j)]
   line(trace(r,606,-190,-115,offset),.135,j%2?'#67574155':'#f1e5ca60',dash)
   const a=[]
   for(let i=0;i<curve.length;i+=2){
    const k=Math.min(i,curve.length-4),ang=atan2(curve[k+3]-curve[k+1],curve[k+2]-curve[k])
    a.push(curve[i]-offset*sin(ang),curve[i+1]+offset*cos(ang))
   }
   line(a,.13,j%2?'#695a484d':'#f7edd14d',dash)
  }
  // Short faded paint still visible at the two side-street approaches.
  for(const [a,b] of [[-1701,-1652],[-1396,-1379],[-1064,-1051]]){
   line(trace(r,744,a,b,0),.13,'#f5f2da9c')
  }
 }
 c.restore()
}
export function kurgStreet(art,height,r,p,b,lamps=[]){
 const bays=kurgBays(r)
 const lot=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const at=(id,n,d)=>site(r,id,n,d)
 art.level('land',475)
 function clear(x,z){
  return !bays.some(([u,v])=>hypot(x-u,z-v)<3.71)&&!lamps.some(([u,v])=>hypot(x-u,z-v)<1.44)
 }
 function tree(x,z,j,type){
  if(!clear(x,z))return
  const f=lot(x,z,j),h=6.8+1.25*cos(j)
  f.cyl(0,h*.35,0,.35,h*.84,'#65503a')
  if(type==='poplar'){
   for(let k=0;k<4;k++)f.part('stone',.32*sin(k),5+k*2.42,.3*cos(k),4.52-.43*k,7.51,4.37-.4*k,k%2?'#526e31':'#61843a',k)
   return
  }
  for(let i=0;i<5;i++){
   const a=i*2.38,u=1.45*sin(a),v=1.45*cos(a),y=h*.77+i*.52
   f.rod(0,2.16,0,u,y,v,.125,'#654d34')
   if(type==='pine'){
    f.part('stone',u,y,v,5.72,2.96,4.91,i%2?'#354e2e':'#47653f',a)
   }else f.part('stone',u,y,v,4.92,5.68,4.88,i%2?'#527336':'#63873e',a)
  }
 }
 for(const [x,z] of [[-1726,-270],[-1727,-264],[-1727,-298],[-1729,-305],[-1694,-290],[-1681,-295]])tree(x,z,x,'poplar')
 for(const [d,...ns] of [
  [-4.43,-1653,-1642,-1601,-1542,-1527,-1513,-1498,-1468,-1418,-1409],
  [4.73,-1605,-1590,-1563,-1547,-1535,-1523,-1505,-1430,-1413],
  [4.17,-1197,-1185,-1154,-1146,-1122,-1035,-1014,-962,-937]
 ])for(const n of ns){
  const [x,z]=at(744,n,d)
  tree(x,z,n)
 }
 tree(...at(744,-1381,-5.4).slice(0,2),1,'pine')
 for(const n of [-179,-165,-149,-135]){
  const [x,z]=at(606,n,5.15)
  tree(x,z,n)
 }
 for(const [a,end,d] of [[-1641,-1617,-4.8],[-1594,-1548,5.19],[-1541,-1502,-4.49],[-1485,-1469,6.5],[-1435,-1416,6.21],[-1240,-1204,4.66],[-1188,-1146,5.14],[-1037,-1016,4.62]]){
  for(let n=a;n<end;n+=1.58){
   const [x,z,t]=at(744,n,d)
   if(!clear(x,z))continue
   const f=lot(x,z,t)
   f.part('hedge',0,.65,0,2.36,1.98+.38*sin(n),1.43,'#49642f',n*.05)
   if(a===-1435||a===-1037)for(let j=0;j<6;j++)f.part('orb',.64*cos(j),1.22+.28*sin(j),.52*sin(j),.19,.16,.19,j%2?'#bd5464':'#d87675')
  }
 }
 for(let n=-1318;n<=-1305;n+=2.21){
  const [x,z,t]=at(744,n,-6.28)
  const f=lot(x,z,t)
  f.cyl(0,.68,0,.14,1.55,'#674d35')
  for(let j=0;j<3;j++)f.part('spire',0,1.32+j*.81,0,1.8-.32*j,2.72,1.78-.32*j,j%2?'#355732':'#496e3c')
 }
 // Mature growth on the shaded side of the bend and the lower lane.
 for(const [x,z] of [[-922,-460],[-919,-449],[-916,-441],[-1048,-170],[-1038,-156],[-1026,-143],[-1016,-129]]){
  tree(x,z,z)
  for(let i=0;i<5;i++){
   const X=x+1.12*cos(i),Z=z+i-2
   if(clear(X,Z))lot(X,Z).part('hedge',0,.85,0,2.14,2.4,2.27,i%2?'#46662f':'#68823a',i)
  }
 }
 // Short utility runs with ceramic insulators and sagging service lines.
 for(const [a,end,d] of [[-1664,-1494,-4.95],[-1452,-1384,-4.72],[-1337,-1292,4.86],[-1235,-1151,4.82],[-1139,-1061,4.86],[-1037,-944,4.81]]){
  let last
  for(let n=a;n<=end;n+=24.38){
   const [x,z,t]=at(744,n,d)
   if(!clear(x,z))continue
   const f=lot(x,z,t)
   f.cyl(0,3.4,0,.21,7.77,'#938e81')
   f.box(0,6.89,0,.13,.1,1.45,'#554e46')
   for(const u of [-.51,0,.51])f.cyl(0,7.05,u,.115,.25,'#e3dfcf')
   const y=height(x,z)
   if(last&&x-last[0]<40){
    const [X,Z,H,T]=last,g=lot(X,Z)
    for(const u of [-.51,0,.51])for(let j=0;j<5;j++){
     const point=q=>[(x-X)*q-u*((1-q)*sin(T)+q*sin(t)),
      7.11+(y-H)*q-2.69*q*(1-q),(z-Z)*q+u*((1-q)*cos(T)+q*cos(t))]
     g.rod(...point(j/5),...point((j+1)/5),.022,'#45433d')
    }
   }
   last=[x,z,y,t]
  }
 }
 art.level('land')
}

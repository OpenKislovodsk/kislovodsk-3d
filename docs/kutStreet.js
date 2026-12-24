const {PI,sin,cos,hypot,atan2}=Math
function site(r,n,d){
 const a=r[374][2]
 let i=32
 while(i+4<a.length&&a[i+2]<n)i+=2
 const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
 return [n-d*sin(t),a[i+1]+(n-a[i])*Math.tan(t)+d*cos(t),t]
}
function trace(r,lo,hi,d){
 const a=[]

 for(let n=lo;n<hi;n+=1.25)a.push(...site(r,n,d).slice(0,2))
 return [...a,...site(r,hi,d).slice(0,2)]
}
// Paths 815, 826, 829 and 830 already carry the mapped sidewalks.
// Supply only the missing link east of Ozyornaya.
const paths=[[-1091,-1021,-5.74]]
export function kutWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[374]=[r[374][0],r[374][1],r[374][2].slice(0,34)]
 for(const args of paths)p.push([1.5,'',trace(map.r,...args)])
 return {...map,r,p}
}
export function kutBays(r){
 const out=[]
 for(const [d,...ns] of [
  [-4.12,-1640,-1623,-1618,-1553,-1547,-1541,-1394,-1388,-1362,-1356,-1323,-1316,-1250,-1243,-1039],
  [4.12,-1636,-1631,-1596,-1456,-1450,-1264,-1257,-1048,-1041,-1034]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintKut(c,r,real,fine){
 const tar=real?'#827c76':'#989186'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 line(r[374][2].slice(32),5.52,tar)
 for(const [x,z,t] of kutBays(r)){
  const u=3.14*sin(t),v=3.14*cos(t)
  line([x-u,z-v,x+u,z+v],2.59,'#a09990')
 }
 for(const [lo,hi,d] of paths){
  const a=trace(r,lo,hi,d)
  line(a,1.9,'#a7a093');line(a,1.63,'#bdb2a3')
  if(fine)line(a,1.6,'#61544455',[.04,1.81])
 }
 for(const [lo,hi,solid] of [[-1681,-1668,1],[-1660,-1640,1],[-1640,-1581],[-1560,-1477],[-1468,-1379],[-1369,-1300,1],[-1281,-1155],[-1155,-1114,1],[-1093,-1072],[-1072,-1023,1]])
  line(trace(r,lo,hi,0),.143,'#f5f0de',solid?[]:[3.32,4.87])
 for(const d of [-1.38,1.38]){
  const xy=offset=>site(r,-1087,offset).slice(0,2)
  const a=[...xy(d-1.26),...xy(d+1.26)]
  line(a,.52,'#393939');line(a,.35,'#d8a843',[.23,.22])
 }
 c.restore()
}
export function kutStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const bays=kutBays(r)
 art.level('land',430)
 function tree(x,z,n){
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z)
  const h=7.4+1.52*sin(n),scale=.96+.19*cos(n*2.34)
  f.cyl(0,1.87,0,.27,4.36,'#69513e')
  for(let i=0;i<3;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   f.rod(0,1.9,0,u*1.2,h*.8,v*1.2,.14,'#695341')
   f.part('stone',u*1.2,h*.81+i*.61,v*1.2,5.53*scale,6.03*scale,5.37*scale,i%2?'#507035':sin(n)>.4?'#597d42':'#65833b',i)
  }
 }
 for(const [low,high,d,step] of [
  [-1659,-1648,-3.96,7],[-1615,-1581,-4.1,6],[-1519,-1435,-4.04,6.1],[-1421,-1416,-4,6.6],[-1402,-1380,-4,6.6],
  [-1325,-1304,-4.1,6.4],[-1284,-1119,-4.16,7.1],[-1057,-1027,-4.07,7.4],
  [-1662,-1585,4.13,6.9],[-1558,-1479,4.06,7.3],[-1463,-1417,4.19,6.7],[-1402,-1342,4.11,6.6],[-1330,-1295,4.11,6.6],
  [-1279,-1114,4.08,7.6],[-1087,-1025,4.21,6.5]
 ]){
  for(let n=low;n<high;n+=step){
   // Leave the shelter entrance and the approach to the hump unobstructed.
   if(d>0&&(Math.abs(n+1161)<7||Math.abs(n+1091)<5||Math.abs(n+1178)<3))continue
   const [x,z]=site(r,n,d)
   tree(x,z,n)
  }
 }
 for(const [lo,hi,d] of [[-1516,-1484,-7.2],[-1460,-1438,-7.24],[-1418,-1406,-7.31],[-1259,-1233,7.15],[-1088,-1062,-6.95]]){
  for(let n=lo;n<hi;n+=1.83){
   const [x,z,t]=site(r,n,d)
   at(x,z,t).part('hedge',0,.64,0,2.67,1.71+.25*sin(n),1.49,'#496b33',n)
  }
 }
 for(const n of [-1365,-1360,-1355,-1350]){
  const f=at(...site(r,n,5.34))
  f.cyl(0,3.8,0,.36,8.1,'#674e39')
  for(let j=0;j<8;j++)f.part('stone',0,2.6+j*1.17,0,5.13-j*.53,4.31,5.13-j*.53,j%2?'#335844':'#406658',j)
 }
 for(const [n,kind] of [[-1178,'hump'],[-1160,'bus'],[-1091,'speed']]){
  const f=at(...site(r,n,3.37)).frame(0,0,0,PI/2)
  f.cyl(0,1.58,0,.086,3.41,'#646467')
  if(kind==='bus'){
   f.box(0,2.55,0,.8,1.14,.09,'#2262a7')
   f.box(0,2.63,.052,.65,.75,.02,'#f7f7ef')
   f.box(0,2.63,.072,.52,.31,.02,'#222328')
   for(const x of [-.15,0,.15])f.box(x,2.68,.091,.11,.13,.02,'#ecebe3')
   for(const x of [-.16,.16])f.part('cyl',x,2.44,.087,.11,.04,.11,'#222328',0,0,0,PI/2)
  }else{
   for(const [w,c,v] of [[.79,'#c03429',0],[.64,'#faf7ed',.05]])f.part('cyl',0,2.41,v,w,.06,w,c,0,0,0,PI/2)
   f.sign(0,2.41,.09,.49,.32,'40','#1e2429','#faf7ed')
   if(kind==='hump'){
    for(let i=0;i<24;i++){
     const w=.92-i*.037
     f.box(0,2.91+i*.032,0,w,.036,.072,'#bc392b')
     if(i>1&&w>.2)f.box(0,2.91+i*.032,.048,w-.19,.036,.033,'#fcf8ef')
    }
    f.part('orb',0,3.09,.077,.39,.14,.03,'#222527')
   }
  }
 }
 // Blue panel cladding and recessed glazing on the Ozyornaya corner.
 const outline=b[13846][5],x=outline[6],z=outline[7]
 const t=atan2(outline[5]-z,outline[4]-x),w=hypot(outline[5]-z,outline[4]-x)
 let base=0
 for(let j=0;j<outline.length-2;j+=2)base+=height(outline[j],outline[j+1])/(outline.length/2-1)
 const wall=art.place(x,base,z,t)
 for(let i=0;i<24;i++){
  const u=(i+.5)*w/24
  wall.box(u,3,.24,w/24-.03,8,.37,'#334852')
  wall.box(u,3,.45,.105,8,.17,'#9c9b91')
  wall.box(u,8.58,.52,w/24-.035,5.5,.71,i%3?'#42798c':'#457f93')

 }
 for(const u of [14,42,65]){
  wall.box(u,5,.86,3.2,13.1,1.75,'#b0a691')
  for(let j=0;j<3;j++)wall.box(u,2.4+j*3.14,1.77,.96,1.1,.11,'#32404c')
 }
 for(let n=-1092;n<-1059;n+=2.39){
  const g=at(...site(r,n,-8.44))
  g.box(0,.8,0,2.55,2.68,.16,'#9eabae')
  for(let i=-6;i<=6;i++)g.box(i*.18,.8,.086,.057,2.61,.065,'#858d8d')
 }
 art.level('land')
}

const {PI,sin,cos,hypot,atan2}=Math
// Chainage follows the eastbound centreline, positive offset to the south.
function site(r,n,d){
 const a=r[8][2]
 let i=0
 while(i+4<a.length&&a[i+2]<n)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i])/dx
 return [n-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,n,d).slice(0,2))
 return [...a,...site(r,hi,d).slice(0,2)]
}
const paths=[
 [219,302,-6.43],[219,302,4.19],[317,451,-6.55],[317,398,6.49],
 [410,435,5.87],[448,535,8.23],[462,481,-5.89],[493,668,-6.82],[555,599,6.64],[617,668,6.43],
 [682,892,-6.9],[682,796,6.79],[810,892,6.12],[909,946,5.75],[909,985,-5.81],[986,1005,-7.41],
 [1006,1103,-5.74],[960,1102,6.15],[1103,1137,5.38],[1149,1261,6.08],[1104,1298,-6.33],
 [1318,1470,-6.02],[1318,1432,5.95],[1446,1470,5.84]
]
export function shirWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[8]=[r[8][0],'',r[8][2]]
 for(const args of paths)p.push([1.53,'',trace(r,...args)])
 return {...map,r,p}
}
export function shirBays(r){
 const out=[]
 for(const [d,...ns] of [
  [-4.3,353,378,389,398,433,465,473],
  [4.24,395,420,427,434,451,458],
  [5.72,465,469,473,485,489,493,497,501,528,532],
  [4.24,556,563,591,598,617,645],
  [4.25,713,721,737,746,778,785,792,861],
  [-5.89,760,764,768,772,776,780,784,788,829,833,837,841],
  [-4.24,924,931,938,945,1260,1267,1274,1281,1288],
  [4.24,930,937,944,969,981,990,1001,1010,1022,1049,1074],
  [-4.26,1324,1331,1338,1345,1352,1359,1366,1373,1380,1387,1394,1401,1408,1415,1422,1429,1436,1443,1450,1457],
  [4.28,1323,1342,1351]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,n,d),turned=Math.abs(d)>5
   out.push([x,z,(d>0?PI/2:-PI/2)-t-(turned?PI/2:0),turned?2:0,'hillside'])
  }
 }
 return out
}
export function paintShir(c,r,real,fine){
 const tar=real?'#73716e':'#95918c'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 for(const args of paths){
  const a=trace(r,...args)
  line(a,1.87,'#c2b7a6');line(a,1.54,'#988e82')
  if(fine)line(a,1.56,'#776d634f',[.056,1.27])
 }
 line(trace(r,1103,1138,5.34),3.72,'#be816b')
 if(fine){
  for(let j=-4;j<=4;j++)line(trace(r,1103,1138,5.34+.4*j),.38,'#96594571',[.036,.39])
 }
 // Paved forecourt spanning both vehicle openings at the Rossiya gate.
 line([1306,-738,1315,-716],19.6,real?'#a59987':'#c0b39c')
 line([1291,-744,1307,-739],6.25,'#b0a28f')
 line(trace(r,990,1001,-8.7),4.01,'#b5a997')
 line(r[8][2],6.35,'#c5baaa')
 line(r[8][2],5.85,tar)
 for(const [x,z,t] of shirBays(r)){
  const u=3.53*sin(t),v=3.53*cos(t)
  line([x-u,z-v,x+u,z+v],2.84,tar)
 }
 c.restore()
}
export function shirStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const place=(...args)=>at(...site(r,...args))
 const blue='#296085',ivory='#ece8d8',steel='#797a76',dark='#303d43'
 art.level('land',500)
 const sign=(n,d)=>{
  const f=place(n,d).frame(0,0,0,d<0?-PI/2:PI/2)
  f.cyl(0,1.34,0,.079,3.15,steel)
  return f
 }
 for(const [n,d] of [[302,3.66],[665,3.72],[959,3.67]]){
  const f=sign(n,d)
  f.box(0,3.26,0,.79,.79,.074,ivory,0,PI/4)
  f.box(0,3.26,.051,.65,.65,.038,'#e6b139',0,PI/4)
 }
 for(const n of [349,817,950]){
  const f=sign(n,-3.72)
  f.box(0,2.51,0,.75,.75,.069,blue)
  f.sign(0,2.51,.05,.51,.58,'P',ivory,blue)
 }
 const stop=sign(1004,-4.02)
 stop.box(0,2.49,0,.68,.92,.071,blue)
 stop.box(0,2.58,.05,.56,.59,.04,ivory)
 stop.box(0,2.55,.09,.46,.22,.05,dark)
 for(let k=-1;k<=1;k++)stop.box(k*.14,2.6,.12,.106,.075,.04,ivory)
 for(const u of [-.13,.13])stop.part('orb',u,2.43,.1,.08,.08,.056,dark)
 const ban=sign(772,-9.04)
 for(const [d,c,z] of [[.75,'#b93429',0],[.62,blue,.04]])ban.part('cyl',0,2.58,z,d,.06,d,c,0,0,0,PI/2)
 for(const a of [-1,1])ban.box(0,2.58,.09,.69,.07,.04,'#bd3023',0,a*PI/4)
 const warning=sign(1334,3.68)
 for(let j=0;j<19;j++){
  warning.box(0,3.49-.04*j,0,.046+j*.047,.043,.05,'#bd3526')
  if(j>=4&&j<17)warning.box(0,3.49-.04*j,.044,.052+(j-4)*.047,.043,.04,ivory)
 }
 warning.part('orb',0,2.91,.083,.42,.18,.08,dark)
 warning.sign(0,2.56,.06,.76,.3,'500 м',dark,ivory)
 for(const [d,c,z] of [[.77,'#bd3526',0],[.62,ivory,.045]])warning.part('cyl',0,1.97,z,d,.062,d,c,0,0,0,PI/2)
 warning.sign(0,1.97,.094,.47,.31,'40',dark,ivory)
 // Low divider on the triangular island, outside both traffic lanes.
 for(let x=1287;x<1296;x+=2.16){
  const f=at(x,-744.47+.13*(x-1290),.12)
  f.box(0,.09,0,1.68,.34,.39,'#898684')
  for(const u of [-.62,-.21,.21,.62])f.cyl(u,.49,0,.042,.72,dark)
  f.box(0,.83,0,1.28,.044,.049,dark)
 }
 const board=place(443,-4.65).frame(0,0,0,-PI/2)
 for(const u of [-1.27,1.27])board.cyl(u,1.82,0,.092,4.1,steel)
 board.box(0,3.53,0,3.75,1.51,.12,ivory)
 board.box(0,3.53,.08,3.65,1.42,.06,blue)
 for(const u of [-1.24,1.24])board.sign(u,3.49,.127,.54,.66,'P',ivory,blue)
 board.rod(-.92,3.31,.12,.94,3.31,.12,.063,ivory)
 board.rod(0,3.31,.12,0,4.07,.12,.06,ivory)
 for(const d of [-1,1])board.rod(.94*d,3.31,.12,.75*d,3.46,.12,.059,ivory)
 const bays=shirBays(r)
 function tree(n,d,poplar=false){
  const [x,z,t]=site(r,n,d)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z,t)
  if(n>=1145)f.cyl(0,.61,0,.38,n<1258?5.49:1.63,'#e2dfce')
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
 for(const [lo,hi,d,step] of [
  [224,291,-4.8,9.3],[230,293,6.28,8.4],[328,390,4.65,6.7],[335,394,-5.2,7.9],
  [411,435,7.45,9.1],[506,535,10.21,9.7],[558,600,8.23,9.1],[617,658,7.7,8.5],
  [627,646,-4.42,7.6],[684,749,-5.01,7.46],[687,736,4.6,7.25],[758,798,5.47,8.32],
  [807,863,-4.3,8.12],[927,950,-6.62,7.2],[1008,1100,-4.05,9.71],[1024,1082,6.84,10],
  [1112,1254,-4.53,7.15],[1150,1211,4.37,7.4],[1321,1460,4.18,7.6],[1344,1463,-6.96,8.23]
 ])for(let n=lo;n<hi;n+=step)tree(n,d,n<250)
 for(const [a,b,d] of [[364,438,-4.81],[495,613,-4.59],[711,799,6.03],[831,878,4.75],[1319,1338,6.34]]){
  for(let n=a;n<b;n+=8.4){
   if(bays.some(([x,z])=>{const [u,v]=site(r,n,d);return hypot(x-u,z-v)<3.68}))continue
   const f=place(n,d),pine=n<820
   f.cyl(0,4.13,0,.34,8.94,pine?'#8c5b41':'#64523a')
   for(let j=0;j<7;j++){
    const width=pine?4.42+.84*sin(j+n):5.82-.68*j
    f.part('stone',pine?cos(n+j)*1.44:0,pine?7+j*.64:2.19+j*1.43,pine?sin(n+j)*1.44:0,width,3.91,width,j%2?'#355734':'#42663e',j)
   }
  }
 }
 for(let n=1215;n<1259;n+=4.42){
  const f=place(n,4.29)
  f.cyl(0,.64,0,.24,1.69,'#665037')
  for(let j=0;j<4;j++)f.part('hedge',0,2+j*1.47,0,2.99-j*.3,3.44,2.89-j*.3,j%2?'#47612b':'#395628',j)
 }
 for(const [a,b,d] of [[268,298,5.93],[1160,1189,-3.82],[222,239,-4.61]]){
  for(let n=a;n<b;n+=1.58){
   const f=place(n,d)
   f.part('hedge',0,.62,0,2.27,1.51,1.6,'#547536',n)
   if(n>1150)for(let j=0;j<6;j++)f.part('orb',.79*cos(n+j),1.04+.2*sin(j+n),.48,.26,.22,.26,'#f8efd7')
  }
 }
 art.level('land')
}

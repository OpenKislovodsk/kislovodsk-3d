// 40 Let Oktyabrya. Use z for the long section and x on the southern bend.
const {atan2,cos,sin,PI}=Math
function at(r,id,n,d){
 const k=id===31&&n>-1140?0:1,a=r[id][2]
 let i=2
 while(i<a.length-2&&a[i+k]<n)i+=2
 const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
 const u=(n-a[i+k])/(k?dz:dx)
 return [a[i]+u*dx-d*sin(t),a[i+1]+u*dz+d*cos(t),t]
}
export const octWall={115:'#e0d4bd',2392:'#d9d1bd',2391:'#d8c7ae',3487:'#c77c51',15587:'#c77c51',17341:'#a75740',5455:'#42474a',5454:'#865639',5453:'#ebca84',3492:'#909698',15594:'#d9bb80',2390:'#d9bb80',2384:'#d5c4a9',2385:'#d5c4a9',2388:'#d5c4a9',2389:'#d5c4a9'}
export const octRoof=Object.fromEntries([2384,2385,2388,2389,2391].map(i=>[i,'#797770']))
export function octBays(r){
 return [-993,-1000,-1078,-1496,-1500,-1515,-1519,-1523,-1539,-1548,-1552].map(n=>{
  const side=n<-1400,[x,z,t]=at(r,31,n,side?6.6:4.94)
  return [x,z,(side?0:PI/2)-t,0,'hillside']
 })
}
function strip(r,a,b,d){
 const p=[]
 for(let n=a;n<=b;n++)p.push(...at(r,31,n,d).slice(0,2))
 return p
}
const walks=r=>[strip(r,-1618,-1584,5.25),strip(r,-1460,-1420,5.38)]
export function octWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of [31,1988,1994,1968])r[i]=[r[i][0],'',r[i][2]]
 for(const a of walks(r))p.push([1.47,'',a])
 return {...map,r,p}
}
export function paintOct(c,r,real,fine,p){
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const path=p[836][2].slice(8)
 line(path,2.24,'#ccc2af');line(path,1.94,'#a56752')
 for(const a of walks(r))line(a,1.68,'#bbb5a7')
 for(const [a,b] of [[-1005,-987],[-1090,-1066]])line(strip(r,a,b,4.68),3.21,'#95918a')
 line(strip(r,-1556,-1492,6.23),6.12,'#928e84')
 line(strip(r,-1616,-1603,6.26),5.4,'#bcb6a6')
 if(fine)for(const n of [-1494,-1498,-1502,-1506,-1513,-1517,-1521,-1525,-1542,-1546,-1550,-1554])
  line([3.9,9].flatMap(d=>at(r,31,n,d).slice(0,2)),.1,'#dddace')
 c.restore()
}
export function octStreet(art,height,r){
 art.level('land',345)
 function site(i,n,d,angle=0){
  const [x,z,t]=at(r,i,n,d)
  return art.place(x,height(x,z),z,t+angle)
 }
 function post(i,n,d){
  const f=site(i,n,d,d>0?-PI/2:PI/2)
  f.cyl(0,1.16,0,.072,2.97,'#817f78')
  return f
 }
 for(const s of [-1,1]){
  const f=post(31,-1632+s*2.15,s>0?5.7:-3.72)
  f.box(0,2.21,0,1.02,1.02,.075,'#d5db48')
  f.box(0,2.21,.047,.82,.82,.049,'#245292')
  for(let j=0;j<=14;j++)f.box(0,2.54-.046*j,.078,.057+.045*j,.05,.029,'#fffdf6')
  f.part('orb',.05,2.33,.107,.094,.094,.052,'#1e2527')
  f.rod(.042,2.27,.106,-.018,2.106,.106,.057,'#1e2527')
  for(const s of [-1,1]){
   f.rod(-.018,2.11,.107,s*.113,1.984,.107,.042,'#1e2527')
   f.rod(.018,2.2,.107,s*.102,2.14,.107,.035,'#1e2527')
  }
 }
 const h=site(31,-1610,7.2)
 for(const x of [-2,0,2])h.box(x,1.13,0,.086,2.88,.086,'#353b3b')
 for(const x of [-1,1])h.box(x,1.36,0,1.91,2.18,.05,'#8ca6aa')
 h.box(0,2.59,-.67,4.41,.16,1.86,'#434846')
 for(const z of [-.56,-.36])h.box(0,.52,z,3.64,.12,.17,'#946748')
 for(const x of [-1.55,1.55])h.box(x,.18,-.46,.1,.66,.33,'#333834')
 for(const f of [post(31,-1614,4.14),post(1968,-1935,-4.32)]){
  f.box(0,2.38,0,.73,1.02,.08,'#255994')
  f.box(0,2.45,.05,.59,.66,.03,'#fffdfa')
  f.box(0,2.45,.08,.49,.23,.03,'#222828')
  for(let j=-2;j<=2;j++)f.box(j*.091,2.49,.1,.073,.082,.02,'#fefefe')
  for(const s of [-1,1])f.part('orb',s*.14,2.33,.1,.09,.09,.04,'#222828')
 }
 const f=post(31,-1546,-4.19)
 for(let j=0;j<20;j++){
  f.box(0,3.31-.045*j,.06,.065+.052*j,.05,.055,'#b3382b')
  if(j>3&&j<18)f.box(0,3.31-.045*j,.1,.052*(j-3),.05,.032,'#fffdf6')
 }
 for(const u of [-.1,.1]){
  const y=u>0?2.77:2.72
  f.part('orb',u+.04,y,.14,.09,.09,.04,'#222222')
  f.rod(u+.03,y-.05,.14,u-.025,2.61,.14,.055,'#222222')
  for(const s of [-1,1]){
   f.rod(u-.025,2.61,.14,u+.09*s,2.52,.14,.038,'#222222')
   f.rod(u,2.67,.14,u+.1*s,2.63,.14,.032,'#222222')
  }
 }
 f.sign(0,2.13,.07,.86,.35,'150 м','#222222','#ffffff')
 f.part('orb',0,1.51,.08,.75,.75,.09,'#ba2824')
 f.part('orb',0,1.51,.13,.62,.62,.06,'#ffffff')
 f.sign(0,1.51,.17,.43,.38,'40','#222222','#ffffff')
 const g=post(1988,-1780,-4.2)
 for(let j=-10;j<=10;j++){
  const w=1.05-.1*Math.abs(j)
  g.box(0,2.35+j*.05,0,w,.055,.08,'#fffdf5')
  if(w>.25)g.box(0,2.35+j*.05,.05,w-.24,.055,.035,'#e4ae20')
 }
}

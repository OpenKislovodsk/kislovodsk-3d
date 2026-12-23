// Sidewalks follow the local axes. Widths and spacing are estimates.
const {PI,atan2,sin,cos,hypot}=Math
function along(a,x,d=0){
 let i=0
 while(i+4<a.length&&a[i+2]<x)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 return [x-sin(t)*d,a[i+1]+(x-a[i])*dz/dx+cos(t)*d,t]
}
function streets(r){
 const a=[...r[3095][2],...r[3096][2].slice(2),...r[763][2].slice(2)]
 return (x,d)=>along(a,x,d)
}
const mall=(x,d)=>along([640,-211,821,-162,838,-157,850,-154,946,-128,970,-121],x,d)
function path(site,lo,hi,d){
 const a=[]
 for(let x=lo;x<hi;x+=2)a.push(...site(x,d).slice(0,2))
 return [...a,...site(hi,d).slice(0,2)]
}
const parallel=[[906,927],[945,977],[1016,1042],[1054,1087],[1175,1192],[1223,1237]]
export function perBays(r){
 const site=streets(r),bays=[]
 for(const [lo,hi] of parallel)for(let x=lo;x<=hi;x+=6.66){
  const [u,v,t]=site(x,4.42)
  bays.push([u,v,PI/2-t,0,'hillside'])
 }
 for(const x of [670,673,676,679,682,685]){
  const [u,v,t]=site(x,-5.94)
  bays.push([u,v,-t,2,'hillside'])
 }
 return bays
}
export function preparePer({r,p}){
 p[2699][2]=[772,-271,...path(streets(r),775,809,-5.58),828,-256]
 p[2700][2]=[828,-256,...path(streets(r),830,982,-4.56)]
}
export function perWalks(map){
 const r=map.r.slice(),p=map.p.slice(),site=streets(r)
 for(const id of [3095,3096,763,1685])r[id]=[r[id][0],'',r[id][2]]
 const i=p.findIndex(([, ,a])=>a[0]===976&&a[1]===-120)
 // Split the axial path around the fountain, the planting and the spring.
 if(i>=0)p[i]=[1.85,'',path(mall,643,901,-2.41)]
 p.push([1.85,'',path(mall,643,901,2.41)])
 for(const s of [-1,1]){
  const a=[]
  for(let x=901;x<969;x+=2)a.push(...mall(x,s*(2.41+3.8*Math.min(1,Math.max(0,(26-Math.abs(x-923))/15)))).slice(0,2))
  p.push([1.85,'',a])
 }
 for(const [lo,hi,d] of [[651,699,4.63],[1016,1105,-4.9],[1144,1253,-3.89]]){
  p.push([1.7,'',path(site,lo,hi,d)])
 }
 return {...map,r,p}
}
export function addLenin(add,r){
 add(r[1685][2].slice(6),'#cead8c',4.93)
 add(path(mall,645,961,0),'#d2b694',11.91)
 add(path(mall,906,945,0),'#d2b694',28.4)
}
export function perPaint(c,r,real,fine){
 const site=streets(r),rose=real?'#b88373':'#cc9281',tile=real?'#bda68e':'#d4ba9e'
 function line(a,w,t,dash=[]){
  c.lineWidth=w;c.strokeStyle=t;c.setLineDash(dash);c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 c.save();c.lineJoin='round';c.lineCap='butt'
 for(const [start,end,d] of [[650,666,-6],[648,696,4.67],[765,982,-4.56],[1016,1110,-4.82],[1143,1252,-3.98]]){
  const walk=path(site,start,end,d)
  line(walk,2.47,start>1120?'#b7b0a3':rose)
  if(fine)line(walk,2.4,'#efe7d977',[.064,.77])
 }
 line(path(site,666,688,-5.72),6.6,'#767371')
 for(const [start,end] of parallel)line(path(site,start-3,end+3,4.11),3.51,real?'#6c6965':'#8b8b8a')
 for(const x of [668.5,671.5,674.5,677.5,680.5,683.5,686.5])
  line([...site(x,-3.7).slice(0,2),...site(x,-8.46).slice(0,2)],.1,'#eeeada')
 line(path(site,982,997,-5.05),3.86,tile)
 line(path(mall,649,963,0),11.7,tile)
 line(path(mall,816,841,5.54),5.55,tile)
 if(fine)line(path(mall,650,960,0),11.68,'#92715433',[.04,1.24])
 for(const x of [705,758,817,836,884,946]){
  line([...mall(x,5).slice(0,2),...mall(x,14).slice(0,2)],2.6,tile)
 }
 c.restore()
}
export function perStreet(art,h,r,p,b,lights=[]){
 const site=streets(r),bays=perBays(r)
 const at=([x,z,t],turn=0)=>art.place(x,h(x,z),z,t+turn)
 art.level('land',480)
 for(const side of [-1,1]){
  const f=at(site(649,side*3.73),PI/2)
  f.cyl(0,1.49,0,.078,3.18,'#8d9694')
  for(const [size,col,d] of [[.8,'#ba3932',.052],[.66,'#1c5191',.086]])
   f.part('cyl',0,2.68,d,size,.053,size,col,0,0,0,PI/2)
  for(const s of [-1,1])f.box(0,2.68,.124,.69,.062,.03,'#c63732',0,s*PI/4)
  f.box(0,2.04,.082,.82,.36,.06,'#faf7ed')
  f.box(0,2.05,.13,.57,.08,.03,'#323235',0,-.22)
  for(const s of [-1,1])f.part('orb',s*.19,1.96,.14,.08,.08,.04,'#363635')
 }
 // Open side pavilions frame the existing central drinking fountain.
 for(const side of [-1,1]){
  const f=at(mall(926,side*10.64))
  for(let j=0;j<3;j++)f.cyl(0,-.42+j*.27,0,6.35-j*.42,.91-j*.15,'#c6b294')
  for(let j=0;j<8;j++){
   const q=f.frame(0,0,0,j*PI/4)
   q.cyl(0,2.06,2.31,.36,3.6,'#efe0be')
   for(const y of [.58,.78,3.52,3.71])q.cyl(0,y,2.31,.54,.17,'#d1bc9a')
   q.box(0,3.92,2.27,2.09,.48,.48,'#e3cca8')
  }
  f.cyl(0,4.17,0,5.67,.24,'#e4d3af')
  f.part('orb',0,4.21,0,5.6,2.41,5.6,'#615b52')
  f.cyl(0,5.46,0,.13,.42,'#937e55')
 }
 art.level('trees',670)
 for(const side of [-1,1]){
  for(let x=658;x<1252;x+=7.8+sin(x)){
   if(side>0&&x>975&&x<1010||side<0&&x>943&&x<1017)continue
   if([675,689,723,733,758,767,793,832,867,895,940,987,1002,1111,1132,1187].some(n=>Math.abs(x-n)<5))continue
   const d=side*(side<0&&x<699?11.5:x>1108?5.4:6.76)
   const [u,v,t]=site(x,d)
   if(bays.some(([a,b])=>hypot(a-u,b-v)<2.48)||lights.some(([a,b])=>hypot(a-u,b-v)<1.48))continue
   const f=at([u,v,t]),height=7.3+sin(x*3)*2
   f.cyl(0,height*.4,0,.34,height*.94,'#654f3b')
   if(x>798&&x<880&&side>0){
    for(let k=0;k<5;k++)f.part('spire',0,4.6+k*1.3,0,6.6-k,5.22,6.6-k,k%2?'#436344':'#32553b')
   }else for(let k=0;k<4;k++){
    const u=1.79*cos(k*2),v=1.89*sin(k*2)
    f.rod(0,height*.4,0,u,height*.89,v,.14,'#5e4934')
    f.part('stone',u,height*.9+(k===3?1.97:0),v,5.97,6.53,5.24,k%2?'#51753b':'#416231',k)
   }
  }
  for(let x=656;x<903;x+=10.42){
   if(Math.abs(x-830)<10||Math.abs(x-817)<4||Math.abs(x-847)<4)continue
   const f=at(mall(x,side*8.44))
   f.cyl(0,3.55,0,.46,8.01,'#645043')
   for(let j=0;j<3;j++)f.part('stone',2*sin(j*2),8+sin(x+j),2*cos(j*2),6.41,7.69,6.52,j?'#4d7436':'#5d8032',x)
  }
 }
 for(let x=940;x<=962;x+=4.7){
  const f=at(mall(x,6.5))
  f.cyl(0,.44,0,.16,1.27,'#735b3c')
  f.part('spire',0,1.41,0,1.54,2.92,1.54,'#34643b')
 }
 art.level('land')
}

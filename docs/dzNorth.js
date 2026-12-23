// Approximate cross sections of Dzerzhinskogo north of the resort promenade.
// n is minus the local Z coordinate on the axis, d positive to the east.
const {hypot,sin,cos,PI,atan2}=Math
function axis(r){
 const a=r[182][2]
 return (n,d=0)=>{
  let i=0
  while(i+4<a.length&&-a[i+3]<n)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
  return [a[i]-(n+a[i+1])*dx/dz-d*dz/l,-n+d*dx/l,atan2(dz,dx)]
 }
}
function trace(site,start,end,d){
 const path=[]
 const step=end<start?-2:2
 for(let n=start;(end-n)*step>0;n+=step)path.push(...site(n,d).slice(0,2))
 return [...path,...site(end,d).slice(0,2)]
}
const parking=[
 [520,558,-4.8],[524,562,4.8],[588,610,-4.8],[712,727,4.9],
 [754,761,-4.9],[787,804,4.78],[839,851,4.8],[867,902,4.8],
 [971,1017,-4.8],[1062,1087,-4.8],[1117,1124,-4.75],[1142,1150,-4.75]
]
export function dzBays(r){
 const site=axis(r),bays=[]
 for(const [start,end,d] of parking){
  for(let n=start;n<=end;n+=7.15){
   const [x,z,t]=site(n,d)
   bays.push([x,z,(d<0?-PI/2:PI/2)-t,0,'hillside'])
  }
 }
 return bays
}
const gaps=[387,498,510,577,639,645,695,700,734,739,747,768,783,810,828,859,916,932,942,1037,1050,1107,1132,1226]
const pavements=[
 [392,505,-7.3],[515,568,-7.5],[586,628,-7.5],[649,690,-7.6],
 [706,819,-7.83],[838,908,-7.62],[949,1028,-7.37],[1056,1100,-7.42],
 [1115,1127,-7.28],[1139,1155,-7.25],[1161,1221,-4.63],
 [397,506,7.13],[516,612,7.58],[616,691,7.58],[704,911,7.85],
 [949,1027,7.6],[1056,1092,7.6],[1101,1220,5.3]
]
export function paintDz(c,r,real,fine){
 const site=axis(r)
 function stroke(a,w,color,dash=[]){
  c.lineWidth=w;c.strokeStyle=color;c.setLineDash(dash);c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 c.save();c.lineJoin='round';c.lineCap='butt'
 const tile=real?'#ba9d80':'#dec3a5',asphalt=real?'#606267':'#878b90'
 for(const [start,end,d] of pavements){
  const path=trace(site,start,end,d)
  stroke(path,2.45,start<610?'#bc8d75':tile)
  if(fine)stroke(path,2.42,'#79563e40',[.047,.86])
  if(Math.abs(d)<6)continue
  let from=start
  for(const n of [...gaps,end+6]){
   const to=Math.min(n-4.7,end)
   if(to>from)stroke(trace(site,from,to,Math.sign(d)*5.29),2.23,'#849051')
   from=Math.max(from,n+4.7)
  }
 }
 for(const [start,end,d] of parking){
  stroke(trace(site,start-2.9,end+2.9,d*.94),3.3,asphalt)
 }
 for(const [start,end,d] of [[620,633,5.57],[965,1024,6.45],[1057,1084,5.52],[1096,1153,3.77],[1160,1221,-3.51],[1160,1221,3.77]]){
  stroke(trace(site,start,end,d*.72),Math.abs(d)*.77,asphalt)
 }
 for(const [start,end] of [[620,632],[970,1019],[1058,1082]])stroke(trace(site,start,end,3.1),.14,'#fbf4dd',[1,1.1])
 // Paved waiting areas and access to the kiosks, behind the bus bays.
 for(const [from,to,d,width] of [[617,631,10.2,9.54],[649,664,10.1,6.23],
  [945,960,10.85,8.24],[980,1010,-7.81,3.8],[1054,1076,8.32,7.5],[1054,1063,12.44,4.77]]){
  stroke(trace(site,from,to,d),width,tile)
  if(fine)stroke(trace(site,from,to,d),width,'#93786370',[.066,.85])
 }
 // Two staggered checkerboard stripes at the raised table.
 for(const n of [1053,1054]){
  const [x,z,t]=site(n)
  c.save();c.translate(x,z);c.rotate(t);c.fillStyle='#ede9da'
  for(let j=0;j<14;j++)c.fillRect((j%2)*.38,-3.08+j*.44,.38,.44)
  c.restore()
 }
 c.restore()
}
export function dzNorth(art,h,r,p,b,lights=[]){
 const site=axis(r),bays=dzBays(r)
 function at(n,d,turn=0){
  const [x,z,t]=site(n,d)
  return art.place(x,h(x,z),z,t+turn)
 }
 art.level('land',510)
 // Terraced retaining walls on the final climb.
 function wall(start,end,d,height,stone){
  const step=end<start?-2:2
 for(let n=start;(end-n)*step>0;n+=step){
   const [x,z]=site(n,d),[u,v]=site(n+2,d)
   const y=h(x,z),top=h(u,v),L=hypot(u-x,v-z),a=atan2(v-z,u-x)
   const f=art.place((x+u)/2,(y+top)/2,(z+v)/2,a)
   const slope=atan2(top-y,L)
   f.box(0,height/2-.39,0,L+.14,height+.78,.45,stone,0,slope)
   f.box(0,height+.04,0,L+.13,.14,.55,'#aba185',0,slope)
   if(d<0){
    f.cyl(-L/2,height+.49,0,.068,1.3,'#384b3b')
    for(const y of [.3,1])f.box(0,height+y,0,L+.06,.055,.07,'#36473c',0,slope)
    for(let i=-3;i<=3;i++)f.cyl(i*L/7,height+.56+i*(top-y)/7,0,.025,.98,'#425445')
   }else{
    for(const dy of [.29,.78,1.24])if(dy<height)f.box(0,dy,-.232,L,.023,.018,'#897b65',0,slope)
    f.box(.4,height/2,-.233,.024,height,.021,'#90816c')
   }
  }
 }
 wall(1102,1160,6.86,2.24,'#c6b699')
 wall(1160,1214,6.86,1.39,'#bab197')
 wall(1160,1216,-5.96,2.16,'#c5a77b')
 function sign(n,d){
  const f=at(n,d,PI/2)
  f.cyl(0,1.42,0,.08,3.14,'#8c8d87')
  return f
 }
 for(const n of [831,873])sign(n,6.3).sign(0,2.48,.08,.69,.79,'P','#fffef4','#205ca0',true)
 const forty=sign(1004,7.48)
 for(const [w,col,z] of [[.79,'#bf3427',.08],[.65,'#f9f6eb',.12]])
  forty.part('cyl',0,2.51,z,w,.045,w,col,0,0,0,PI/2)
 forty.sign(0,2.51,.16,.46,.29,'40','#222522','#f9f6eb',true)
 for(let n=583;n<614;n+=2){
  const f=at(n,3.99)
  f.box(0,.11,0,2.5,.94,.46,'#aaa8a0')
 }
 art.level('trees',720)
 for(const s of [-1,1])for(let n=396+(s+1)*2;n<1232;n+=7.8+.78*sin(n)){
  if(gaps.some(g=>Math.abs(g-n)<5)||n>1155&&s<0||s>0&&n>610&&n<661||n>962&&n<1095&&s>0)continue
  let d=s*(5.43+.33*cos(n))
  if(s>0&&n>942&&n<964||s<0&&n>979&&n<1014)continue
  if(s>0&&n>1097)d=9.65
  if(s>0&&n<505)d=9.85
  if(parking.some(([a,b,v])=>v*s>0&&a-4<n&&n<b+4))d=s*(n<565?9.4:8.92)
  const [x,z]=site(n,d)
  if(lights.some(([u,v])=>hypot(x-u,z-v)<1.42)||bays.some(([u,v])=>hypot(x-u,z-v)<3.44))continue
  const f=at(n,d),height=8.2+1.86*sin(n*.69)
  f.cyl(0,height*.42,0,.37,height*.96,'#63513f')
  if(n>=700&&n<=815)f.cyl(0,.43,0,.39,1.32,'#d1cbb8')
  for(let i=0;i<4;i++){
   const u=sin(n+i*2.1)*1.88,v=cos(n+i*2.1)*1.88
   f.rod(0,height*.41,0,u,height*.81,v,.16,'#694f3d')
   f.part('stone',u,height*.87+(i===3?2.24:0),v,5.48,5.68,5.32,i%2?'#496b31':'#56733a',i)
  }
 }
 art.level('land')
}

// Keep each path between the parked cars and the lot frontage. Preserve
// connections to the crossings and to the side streets by their endpoints.
export function prepareDz({r,p}){
 const site=axis(r)
 p[892][2]=[712,-609,...trace(site,606,396,7.3),682,-393,687,-389]
 p[1031][2]=[897,-946,...trace(site,952,1026,-6.64),936,-1030,928,-1033]
 p[1032][2]=[941,-1054,...trace(site,1059,1151,-7.38),...trace(site,1160,1221,-4.6),1029,-1230,1032,-1237]
 p.push([1.95,'',[910,-940,...trace(site,949,1028,7.65),958,-1032]],
  [1.85,'',[959,-1047,...trace(site,1055,1076,9.43),...trace(site,1097,1219,5.29),1039,-1223]])
}

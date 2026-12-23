// Терренкур № 2Б. Размеры поста, уклон примыканий и интервалы
// между опорами оценены по уличным видам, оси дорог сохранены.
import {parallel} from './parkLane.js?v=2'
import {busSign} from './stops45.js?v=2'
const {sin,cos,PI,hypot,atan2}=Math
const ids=[2129,266,267,2128,268]
export const parkClimbLane=i=>ids.includes(i)
function reversed(a){
 const out=[]
 for(let i=a.length-2;i>=0;i-=2)out.push(a[i],a[i+1])
 return out
}
function axis(r){
 return [...reversed(r[2129][2]),...r[266][2].slice(2),...reversed(r[267][2]).slice(2)]
}
function verge(r){
 return parallel([...reversed(r[2129][2]),1395,947],6.3)
}
export function prepareClimb(map){
 // There is no exposed channel or bridge railing on this section.
 const crossing=map.w.findIndex(([,a])=>a.length===4&&a[0]===1404&&a[1]===867)
 if(crossing>=0){
  map.w.splice(crossing,1)
  for(const stream of map.w){
   const a=stream[1]
   if(a[0]===1392&&a[1]===866){a[0]=1387;stream[2]=.38}
   if(a.at(-2)===1404&&a.at(-1)===867){a.splice(-2,2,1410,870);stream[2]=.38}
  }
 }
 const path=map.p[61][2],pos=path.indexOf(1470)
 if(pos>=0&&path[pos+2]===1493)path.splice(pos+2,2,1493,1643,1500,1640,1518,1636)
}
export function climbWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of ids)r[i]=[0,'',r[i][2]]
 p.push([2.56,'',parallel(axis(r),-.65)],[2,'',verge(r)],[1.5,'',r[2128][2]],[1.45,'',r[268][2]])
 return {...map,r,p}
}
export function climbBays(){
 return [1509,1512.4,1515.8].map(x=>[x,1641.68-(x-1509)*.2,.197,2,'hillside'])
}
function sample(a,dist){
 for(let j=2;j<a.length;j+=2){
  const x=a[j-2],z=a[j-1],dx=a[j]-x,dz=a[j+1]-z,l=hypot(dx,dz)
  if(dist<=l)return [x+dx*dist/l,z+dz*dist/l,atan2(dz,dx)]
  dist-=l
 }
}
export function paintClimb(c,r,real,fine){
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='butt'
 const lane=axis(r),grey=real?'#818184':'#999896'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 line(verge(r),2.22,'#976848')
 line(verge(r),1.94,'#b88a65')
 line(r[2004][2],7.01,'#b1a99b')
 line(r[2004][2],6.47,grey)
 line([1481,1653,1490,1649,1505,1646,1521,1643],8.44,grey)
 line([1451,1653,1470,1651,1493,1643,1500,1640,1518,1636,1526,1640],2.34,'#bba994')
 line([1499,1644,1518,1640.2],7.4,grey)
 line([1490,1647,1499,1644],5.6,grey)
 line([1499,1642.86,1506,1641.5],3.46,'#b5ada1')
 for(const i of [268,2128])line(r[i][2],5.72,'#9a958b')
 line([1370,1586,1383,1572],6.07,grey)
 line(lane,5.04,'#b0a898');line(lane,4.81,grey)
 const stripe=parallel(lane,.69)
 line(stripe.slice(0,-2).concat([1382.35,1571.34]),fine?.114:.17,'#f4f2ea')
 if(fine){
  for(let s=58;s<850;s+=106){
   const pos=sample(lane,s)
   if(!pos)break
   const [x,z,t]=pos
   c.save();c.translate(x,z);c.rotate(t);c.translate(0,1.55)
   for(const n of [-.5,.5]){
    c.beginPath();c.arc(n,0,.218,0,2*PI);c.lineWidth=.052;c.strokeStyle='#ebe8da';c.stroke()
   }
   line([-.5,0,-.12,-.23,.35,-.2,0,0,-.5,0],.05,'#ebe8da')
   line([0,0,-.18,-.35],.04,'#ebe8da')
   line([.5,0,.26,-.35],.04,'#ebe8da')
   c.restore()
  }
  line([1376,1574.7,1379.5,1577.8],.3,'#efe8db')
 }
 c.restore()
}
export function parkClimb(art,h,r,p){
 const metal='#818682',iron='#353a39',white='#f8f5ea',red='#c7472c',wood='#874927',glass='#445e65'
 const at=(x,z,t=0)=>art.place(x,h(x,z),z,t)
 const lane=axis(r)
 art.level('land',770)
 // The lamp arms bend inwards over the asphalt.
 for(let s=22;s<900;s+=35.7){
  const pos=sample(lane,s)
  if(!pos)break
  const [x,z,t]=pos,u=x+sin(t)*3.95,v=z-cos(t)*3.95
  if(v>1561||v>1185&&v<1199)continue
  const f=at(u,v,t)
  f.cyl(0,3.1,0,.122,6.83,metal)
  f.cyl(0,.16,0,.24,.63,'#88877f')
  let y=6.5,w=0
  for(let i=1;i<=6;i++){
   const a=i*PI/12,Y=6.5+1.25*sin(a),W=1.25*(1-cos(a))
   f.rod(0,y,w,0,Y,W,.079,metal);y=Y;w=W
  }
  f.box(0,7.74,1.56,.242,.12,.77,'#575e61')
  f.box(0,7.675,1.56,.222,.045,.69,'#fff3c7',0,0,1)
 }
 const post=at(1383.45,1580.97,-.855)
 post.box(0,-.13,0,4.05,.72,3.48,'#8b8277')
 post.box(0,1.46,0,3.74,2.75,3.12,wood)
 for(const side of [-1,1]){
  for(let i=-12;i<=12;i++)post.box(i*.148,1.5,side*1.57,.137,2.64,.063,i%2?'#ad6336':'#9a5632')
  post.box(0,1.89,side*1.628,2.99,1.49,.064,iron)
  for(const x of [-.95,0,.95])post.box(x,1.89,side*1.676,.886,1.32,.048,glass)
  post.box(1.894*side,1.88,0,.078,1.46,2.2,iron)
  post.box(1.947*side,1.88,0,.037,1.32,2.04,glass)
  post.box(1.967*side,1.88,0,.055,1.32,.06,iron)
 }
 post.box(0,2.96,0,4.39,.36,3.82,'#713d25')
 post.box(0,3.18,0,4.54,.12,3.91,'#4a4139')
 // Leave the arm raised for the walkers.
 const gate=at(1380.22,1580.61,-.855)
 gate.box(0,.54,0,.44,1.39,.42,red)
 gate.box(0,1.23,0,.48,.115,.46,iron)
 for(let i=0;i<12;i++)gate.box(0,1.45+i*.336,0,.103,.346,.133,i%2?red:white)
 const board=at(1364.8,1584.73,-.53)
 for(const u of [-1.24,1.24])board.box(u,1.17,0,.19,2.95,.18,wood)
 board.box(0,1.7,0,2.34,1.64,.11,'#e9e4cb')
 for(let j=0;j<4;j++)board.part('orb',-.64+.42*j,1.45+.11*(j%2),.065,.63,.57,.018,'#91b766')
 board.sign(0,2.22,.079,1.94,.25,'ТЕРРЕНКУР № 2Б',iron,'#efe7d2',true)
 for(let i=0;i<6;i++)board.rod(-.96+i*.31,1.5+.32*sin(i),.087,-.65+i*.31,1.5+.32*sin(i+1),.087,.042,red)
 function barrier(f){
  for(const s of [-1,1]){
   f.cyl(.87*s,.45,0,.05,1.13,metal)
   f.box(.87*s,.05,0,.055,.081,.62,iron)
  }
  for(const y of [.19,.96])f.box(0,y,0,1.78,.061,.062,metal)
  for(let i=-4;i<=4;i++)f.cyl(i*.175,.54,0,.026,.78,metal)
  f.box(0,.84,.04,.46,.19,.036,white)
 }
 for(const [id,n] of [[2128,6],[268,5]]){
  for(let j=0;j<n;j++){
   const [x,z,t]=sample(r[id][2],(id===2128?17:9)+j*8.4)
   const d=id===2128?3.08:(j%2===0?3.14:-3.14)
   barrier(at(x-sin(t)*d,z+cos(t)*d,t))
   const q=at(x-sin(t)*(d+.1)+cos(t)*2.4,z+cos(t)*(d+.1)+sin(t)*2.4,t)
   q.cyl(0,.29,0,.124,.84,white)
   q.cyl(0,.52,0,.138,.141,iron)
  }
 }
 const shelter=at(1501.55,1643.38,-.2)
 shelter.box(0,.01,0,6.84,.43,2.72,'#a7a296')
 for(let i=-2;i<=2;i++){
  shelter.box(i*1.51,1.51,-.91,.073,2.81,.084,metal)
  shelter.rod(i*1.51,2.24,-.89,i*1.51,2.91,1.03,.076,metal)
  if(i<2)shelter.box(i*1.51+.755,1.54,-.91,1.424,2.4,.035,'#839491')
 }
 shelter.box(0,2.92,0,6.52,.13,2.43,'#d8d2be')
 for(const u of [-2.93,2.93]){
  shelter.box(u,1.5,0,.066,2.68,1.83,'#94a9aa')
  shelter.box(u,1.55,.895,.078,2.72,.078,metal)
 }
 for(const u of [-2.1,0,2.1])shelter.box(u,.43,-.5,.097,.51,.45,iron)
 for(let i=0;i<4;i++)shelter.box(0,.699,-.73+i*.14,5.5,.065,.133,'#b26a39')
 busSign(at(1519.4,1639.76,-.21))
 // Under the pines the two access lanes diverge around a wooded island.
 art.level('land',570)
 for(const x of [1291,1317,1341,1372,1405,1430]){
  const a=r[2004][2]
  let k=0
  while(a[k+2]<x)k+=2
  const t=atan2(a[k+3]-a[k+1],a[k+2]-a[k])
  const z=a[k+1]+(x-a[k])*Math.tan(t)+4.24
  const f=at(x,z,t)
  f.cyl(0,2.72,0,.104,5.98,iron)
  f.cyl(0,.21,0,.21,.76,iron)
  f.rod(0,4.99,0,0,5.69,-.87,.066,iron)
  f.rod(0,5.69,0,0,5.69,-1.18,.068,iron)
  f.cyl(0,5.51,-1.12,.063,.36,iron)
  f.part('ringRoof',0,5.27,-1.12,.56,.24,.56,iron)
  f.part('orb',0,5.11,-1.12,.33,.29,.33,'#f6e7bb',0,0,1)
 }
 art.level('trees',650)
 const edges=[r[2128],r[268],r[2004],r[267],p[61],p[105]]
 function clear(x,z){
  for(const [w,,a] of edges)for(let i=2;i<a.length;i+=2){
   const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],u=x-a[i-2],v=z-a[i-1]
   const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz)))
   if(hypot(u-t*dx,v-t*dz)<Math.max(2.9,w/2)+2.25)return false
  }
  return hypot(x-1382,z-1580)>8&&hypot(x-1365,z-1585)>5
 }
 for(let j=0;j<12;j++)for(let i=0;i<21;i++){
  const k=i*17+j*31,x=1297+i*6.29+sin(k)*2,z=1577+j*5.9+cos(k*3)*1.55
  if(x<1360&&z<1619-(x-1297)*.31||z>1622+(x-1286)*.29||!clear(x,z))continue
  const f=at(x,z),y=8.9+2.7*sin(k*.42)
  f.cyl(0,y*.46,0,.34,y+.98,'#70513c')
  for(let l=0;l<3;l++){
   const angle=k+l*2.094,u=1.92*cos(angle),v=1.92*sin(angle)
   f.rod(0,y-2.9,0,u,y,v,.138,'#684631')
   f.part('stone',u,y+.62*l,v,4.72,3.6,4.72,l===2?'#4f703d':'#345639')
  }
 }
 for(let i=0;i<43;i++){
  const pos=sample(lane,684+4.17*i)
  if(!pos)break
  const [x,z,t]=pos,d=i%2?-8:7
  const u=x-sin(t)*d,v=z+cos(t)*d
  if(v<1452||v>1543)continue
  const f=at(u,v)
  f.cyl(0,3,0,.36,6.7,'#5c4631')
  for(let j=0;j<3;j++)f.part('stone',1.9*cos(i+j*2.1),6.3+j*.88,1.9*sin(i+j*2.1),5.98,6.16,5.98,j%2?'#345637':'#476b38')
  f.part('hedge',sin(t)*d*.16,.72,-cos(t)*d*.16,3.22,1.95,3.2,'#4e7231')
 }
 art.level('land')
}

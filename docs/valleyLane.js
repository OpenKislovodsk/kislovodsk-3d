// Долина роз. Привязка рядов и ширина троп оценены с аллеи.
import {parallel} from './parkLane.js?v=2'
import {valleySouthPath} from './valleySouth.js?v=1'
const ids=[2724,70,416,925,394,2968]
export const valleyLane=id=>ids.includes(id)
const west=[1278,507.7,1322,540,1355,568,1365,572,1368,574]
function walks(r){
 const a=r[70][2]
 return [parallel(west,5.37),parallel([...west,...a.slice(2,6)],-6.6)]
}
export function valleyWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of ids)r[i]=[0,'',r[i][2]]
 p.push([2.4,'',parallel([...west,...r[70][2].slice(2)],-.69)],
  [2.9,'',r[416][2]],[2.3,'',parallel([...r[2968][2],...r[394][2].slice(2),...r[925][2].slice(2)],.62)],
  [1.95,'',valleySouthPath(r)])
 for(const a of walks(r))p.push([2.15,'',a])
 return {...map,r,p}
}
export function prepareValley(map){
 // Align the south half of the central path with the two rows of thuja.
 const center=map.p[150][2]
 if(center[0]===1463&&center[2]===1440)center.splice(2,2,1429,561,1426,571)
 // The stream is not exposed on the avenue or its verge. Retain the
 // visible reaches on either side, leaving a buried crossing below.
 const k=map.w.findIndex(([,a])=>a[0]===1593&&a[1]===580&&a.at(-2)===1388)
 if(k>=0){
  map.w[k]=['',[1593,580,1568,597,1487,680,1434,731],.31]
  map.w.push(['',[1390,774,1388,776],.31])
 }
 const creek=map.w.find(([n])=>n==='Посейдон')
 if(creek&&creek[1].at(-2)===1593){
  const a=creek[1],i=a.indexOf(2091)
  if(i>0){
   const reach=a.slice(i)
   // Leave room for the end of the footbridge beside the asphalt.
   const turn=reach.indexOf(1725)
   if(turn>=0)reach[turn+1]=535
   map.w.push([creek[0],reach,.33])
   creek[1]=a.slice(0,i+2)
  }
 }
}
export function paintValley(c,r,p,real,fine){
 c.save();c.lineJoin='round';c.lineCap='round';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const grey=real?'#68686b':'#858487'
 // Гравийные проходы между прямоугольными клумбами и лучи
 // вокруг центрального круга лежат на том же рельефе, что аллея.
 const bed=(u,v)=>[1464+u*67-v*19,443+u*10+v*103]
 for(let j=0;j<=9;j++)line([...bed(j/9,0),...bed(j/9,1)],1.05,'#eee3ca')
 for(let j=0;j<=10;j++)line([...bed(0,j/10),...bed(1,j/10)],1.12,'#eee3ca')
 for(let j=370;j<=377;j++)line(p[j][2],2.1,'#e3d9c3')
 c.beginPath()
 for(const [x,z] of [[1502,254],[1518,258],[1506,319],[1489,315],[1502,254]])c.lineTo(x,z)
 c.fillStyle='#ede9df';c.fill()
 // Paint on the triangulated ground instead of stepped horizontal slabs.
 c.lineCap='butt'
 line([1493.15,312.1,1425.25,575.95],8.52,'#bead93')
 line([1493.15,312.1,1425.25,575.95],8.09,'#e1ceb0')
 if(fine)for(let i=-131;i<=137;i+=2){
  const x=1460-i*.24934,z=441+i*.96842
  line([x-3.91,z-1.01,x+3.91,z+1.01],.043,'#bea88e')
 }
 c.lineCap='round'
 line([1425,576,1436,576],5.8,'#d8c39e')
 for(const a of walks(r)){
  line(a,2.63,'#945438');line(a,2.45,'#bd7653');line(a,1.8,'#cf8054')
 }
 line(p[217][2],2.31,real?'#a88164':'#c08966')
 line([1520,569.4,1529,571],2.36,'#c18362')
 // Slabs across the lawn and narrow gravel trail under the birches.
 line([1436,583,1447,592,1493,624,1514,637],2.25,'#7f9d58')
 line([1436,583,1447,592,1493,624,1514,637],1.31,'#cfb998')
 if(fine)for(let i=0;i<45;i++){
  const x=1447+i,z=592+i*32/46
  line([x-.37,z+.54,x+.37,z-.54],.051,'#84765e')
 }
 line(r[416][2],3.98,'#928779')
 line(r[416][2],3.73,real?'#817a70':'#99938b')
 const main=[...west,...r[70][2].slice(2)]
 line(main,5.03,'#aea79c');line(main,4.68,grey)
 line(parallel(main.slice(0,-2),.61),fine?.11:.16,'#faf4df')
 const x=1368,z=574
 for(const dir of [-1,1]){
  c.save();c.translate(x,z);c.rotate(dir<0?.64:.074)
  c.fillStyle='#f2ebdc'
  for(let j=0;j<7;j++)c.fillRect(dir*6.2-.39,-2.15+j*.64,.78,.28)
  c.restore()
 }
 c.restore()
}
export function valleyLaneTrees(art,h,r,p,b,trees){
 const {hypot,atan2,cos,sin}=Math
 const paths=[...p,...r].filter(([,,a])=>a.some((x,i)=>!(i%2)&&x>1250&&x<1390&&a[i+1]>465&&a[i+1]<600))
 for(const a of walks(r))paths.push([2.65,'',a])
 function free(x,z){
  for(const [w,,a] of paths)for(let j=2;j<a.length;j+=2){
   const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],u=x-a[j-2],v=z-a[j-1]
   const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
   if(hypot(u-t*dx,v-t*dz)<w/2+.53)return false
  }
  return true
 }
 art.level('trees',700)
 for(let i=0;i<13;i++){
  const x=1283+i*6.06,z=x<1322?482+(x-1243)*58/79:540+(x-1322)*28/33
  const t=x<1322?.633:.704
  for(const d of [3.29,-3.72]){
   const u=x-d*sin(t),v=z+d*cos(t)
   if(!free(u,v))continue
   const f=art.place(u,h(u,v),v,t)
   f.cyl(0,2.71,0,.31,5.97,'#554536')
   for(let j=0;j<3;j++){
    const a=j*2.094+i,y=5.6+sin(i+j)
    f.rod(0,3.12,0,cos(a)*1.6,y,sin(a)*1.6,.16,'#554536')
    f.part('stone',cos(a)*1.62,y+1.86,sin(a)*1.62,5.16,6.1,5.41,['#466239','#567744','#365932'][j])
   }
  }
 }
 art.level('land',560)
 for(const [x,z] of [[1300,534],[1319,548]]){
  if(!free(x,z))continue
  const q=art.place(x,h(x,z),z,.633+Math.PI)
  for(const u of [-.87,.87])q.box(u,.22,0,.09,.6,.55,'#333635')
  for(let j=0;j<4;j++){
   q.box(0,.49,j*.135-.21,2.28,.06,.11,'#86613e')
   q.box(0,.57+j*.113,-.24-j*.022,2.28,.098,.07,'#876949')
  }
  for(const u of [-.87,.87])q.rod(u,.39,-.21,u,1,-.34,.07,'#333635')
 }
 art.level('land')
}

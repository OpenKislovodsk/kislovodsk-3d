// От остановки у «Зари» до поворота на Прудную. Шаг фонарей,
// границы отсыпки и размеры деталей оценены по уличным видам.
import {parallel} from './parkLane.js?v=2'
const {cos,sin,atan2,hypot,PI}=Math
function distance(x,z,a){
 let best=Infinity
 for(let j=2;j<a.length;j+=2){
  const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],u=x-a[j-2],v=z-a[j-1]
  const t=Math.min(1,Math.max(0,(dx*u+dz*v)/(dx*dx+dz*dz||1)))
  best=Math.min(best,hypot(u-dx*t,v-dz*t))
 }
 return best
}
// Sample by easting on the ascent and by southing after the sharp bend.
function site(r,id,n,d){
 const a=r[id][2],k=id===69?0:1
 let i=0
 while(i+4<a.length&&a[i+2+k]<n)i+=2
 const u=(n-a[i+k])/(a[i+k+2]-a[i+k]),dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 return [a[i]+u*dx-d*sin(t),a[i+1]+u*dz+d*cos(t),t]
}
function lamps(r){
 const out=[]
 for(const x of [1536,1564,1592,1621,1648,1675,1699,1722,1747,1773,1805,1831,1857,1882,1908,1935,1963,1991,2011])
  out.push(site(r,69,x,x>=1882?7.24:4.06))
 for(const z of [1618,1642,1666,1690,1714,1738,1763,1789,1815,1841,1865])
  out.push(site(r,417,z,-4.1))
 return out
}
export function zaryaLights(list,r){
 const keep=list.filter(([x,z])=>x<1529||x>2214||z<1580||z>1870||
  Math.min(distance(x,z,r[69][2]),distance(x,z,r[417][2]))>6)
 for(const [x,z,t] of lamps(r)){
  const sign=x<2020?1:-1
  keep.push([x,z,sign*cos(t),sign*sin(t),false,true])
 }
 return keep
}
export function zaryaRoad(art,height,r){
 const iron='#2b3534',trim='#555f56'
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 art.level('lamps',625)
 for(const [x,z,t] of lamps(r)){
  const q=at(x,z,t+(x<2020?-PI/2:PI/2))
  q.cyl(0,2.51,0,.123,5.5,iron)
  q.cyl(0,.4,0,.261,1.21,iron)
  q.cyl(0,.12,0,.4,.36,iron)
  for(const y of [.36,.86,1,1.1,4.4,5.1])q.cyl(0,y,0,.211,.079,trim)
  for(let j=0;j<12;j++){
   const arc=k=>[.71*(1-cos(k*PI/12)),5.2+.73*sin(k*PI/12),0]
   q.rod(...arc(j),...arc(j+1),.069,iron)
  }
  q.rod(0,4.54,0,.52,5.86,0,.046,iron)
  q.part('spire',1.42,5.11,0,.6,.39,.6,iron)
  q.part('cup',1.42,4.74,0,.46,.41,.46,'#f5ebc7',0,0,1)
  q.cyl(1.42,4.54,0,.34,.059,iron)
 }
 art.level('land',465)
 // Red and white turn boards visible from either approach.
 for(const [id,n] of [[69,2005],[69,2010],[417,1605],[417,1612]]){
  const [x,z,t]=site(r,id,n,-4.29)
  const q=at(x,z,t+1.02)
  q.cyl(0,1,0,.064,2.29,'#afaea4')
  q.box(0,2.11,0,.76,.65,.061,'#f9f4e1')
  for(const s of [-1,1])for(const j of [-1,1])
   q.box(.021,j*.144+2.11,s*.041,.463,.164,.026,'#bd382a',0,-j*.72)
 }
 const [x,z,t]=site(r,69,1786,4.1)
 const sign=at(x,z,t+PI/2)
 sign.cyl(0,1.24,0,.067,2.78,'#949792')
 for(const [size,depth,col] of [[.746,0,'#737873'],[.716,.036,'#faf6ec'],[.531,.066,'#eeb02e']])
  sign.box(0,2.49,depth,size,size,.043,col,0,PI/4)
 art.level('land')
}

export function paintZarya(c,r,p,real,fine){
 c.save()
 c.lineCap='round'
 function stroke(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const sand=real?'#b18061':'#cf9568',walk=p[213][2].slice(p[213][2].indexOf(1529),-2)
 stroke(walk,2.05,sand)
 const gravel=p[1476][2].slice(0,-2)
 stroke(gravel,1.81,real?'#b8aa91':'#d6c6aa')
 if(fine){
  c.setLineDash([.24,.7,.13,.52,.26,1.61])
  for(const line of [walk,gravel])for(const offset of [-.51,.12,.46])
   stroke(parallel(line,offset),.13,'#654d322d')
  c.setLineDash([])
 }
 // At the two driveways the path meets the apron flush.
 for(const id of [2285,1093]){
  const a=r[id][2],v=id===2285?a.slice(-6,-2):a.slice(2,6)
  stroke(v,r[id][0],real?'#66666a':'#878b90')
 }
 c.restore()
}

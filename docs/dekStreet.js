// Offsets follow increasing X on Dekabristov and Klubnaya, increasing Z on the descent.
const {PI,atan2,sin,cos}=Math
function at(r,id,n,d){
 const a=r[id][2],j=id===48?1:0,s=id===928?2:-2
 let i=s===2?0:a.length-2
 while(i+2*s>=0&&i+2*s<a.length&&a[i+s+j]<n)i+=s
 const dx=a[i+s]-a[i],dz=a[i+s+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+k*dx-d*sin(t),a[i+1]+k*dz+d*cos(t),t]
}
function trace(r,id,a,b,d){
 const out=[]
 for(let n=a;n<b;n+=1.6)out.push(...at(r,id,n,d).slice(0,2))
 return [...out,...at(r,id,b,d).slice(0,2)]
}
export function dekBays(r){
 const arr=[]
 for(const [id,d,...ns] of [
  [48,4.31,-476],[48,-4.55,-554,-547,-525,-518,-511,-491,-484],
  [37,-4.6,1512,1519,1526,1592,1599,1638,1645,1818,1825,1841,1848,1911],
  [37,4.65,1800,1807,1814,1821,1834,1841,1853,1860,1949,1956,1963]
 ])for(const n of ns){
  const [x,z,t]=at(r,id,n,d)
  arr.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
 }
 for(const [a,count,d] of [[1558,4,-6.42],[1661,7,-6.47],[1870,10,6.23]]){
  for(let j=0;j<count;j++){
   const [x,z,t]=at(r,37,a+j*3.12,d)
   arr.push([x,z,-t+(j%3?PI:0),2,'hillside'])
  }
 }
 return arr
}
const paths=[[928,1206,1385,-2.19],[37,1487,1756,3.76],[37,1774,1916,10.58],[37,1779,1916,-6.69],[37,1945,1990,-5.95]]
export function dekWalks(map){
 const p=map.p.slice(),r=map.r.slice()
 r[928]=[2.8,'',r[928][2]]
 r[37]=[r[37][0],r[37][1],r[37][2].slice(0,14)]
 r[48]=[r[48][0],r[48][1],r[48][2].slice(0,62)]
 for(const args of paths)p.push([1.38,'',trace(map.r,...args)])
 return {...map,r,p}
}
export function paintDek(c,r,real,fine){
 const tar=real?'#7c7771':'#99938b'
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const strip=(id,a,b,d,w,col)=>line(trace(r,id,a,b,d),w,col)
 line(r[928][2],7.8,'#868756')
 line(r[928][2],3.48,'#aba295')
 strip(48,-671,-469,0,5.69,tar)
 strip(37,1484,1998,0,5.89,tar)
 strip(37,1777,1918,6.15,7.21,'#968e83')
 strip(37,1658,1695,-6.51,8.29,'#ada498')
 strip(37,1555,1585,-6.5,8.17,'#b9a995')
 for(const [id,a,b,d] of paths)if(id===37)strip(id,a,b,d,d>8?4.6:1.85,d>8?'#c9a692':'#c5bdac')
 for(const [x,z,t,type] of dekBays(r)){
  const u=sin(t),v=cos(t)
  line([x-u*3.47,z-v*3.47,x+u*3.47,z+v*3.47],type?3.23:3.49,'#9a9185')
 }
 line(r[2957][2],6.12,'#b4aba1')
 line([1448,-455,1478,-442],1.73,'#bfad99')
 c.restore()
}
export function dekTrees(art,height,r,p,b,lamps=[]){
 art.level('land',450)
 const place=(x,z,t)=>art.place(x,height(x,z),z,t)
 for(let n=1487;n<1759;n+=2.54){
  const f=place(...at(r,37,n,5.17))
  f.cyl(0,.94,0,.073,2.57,'#284134')
  for(const y of [.3,1.93])f.box(0,y,0,2.62,.055,.062,'#405348')
  for(let i=-3;i<=3;i++)f.box(i*.34,1.07,0,.026,1.7,.027,'#344f40')
 }
 for(let n=1491;n<1751;n+=8.1){
  const [x,z,t]=at(r,37,n,7.14)
  if(lamps.some(([u,v])=>Math.hypot(u-x,v-z)<1.6))continue
  const f=place(x,z,t),pop=n>1514&&n<1542||n>1652&&n<1676,h=pop?14:7.3+1.42*sin(n)
  f.cyl(0,2.2,0,.34,5.33,'#61513f')
  for(let i=-1;i<=1;i++){
   const d=i*(pop?.46:1.56)
   f.rod(0,2.5,0,d,h*.69,sin(n+i),.146,'#574c3b')
   f.part('stone',d,h*.88-i*i,sin(n+i),pop?3.11:5.74,pop?12:6.25,pop?3.14:5.4,i?'#537333':'#668947',n+i)
  }
 }
 for(let i=0;i<6;i++){
  const f=place(1464+1.73*i,-441+.74*i,.39)
  f.part('spire',0,1.74,0,1.76,4.8,1.64,'#315734')
 }
 art.level('land')
}

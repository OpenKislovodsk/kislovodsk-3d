// Ozyornaya, east of the turnaround. Offsets are positive on the park side.
const {sin,cos,atan2,hypot,PI}=Math
function at(r,x,d=0){
 const a=r[384][2]
 let i=2
 while(i<a.length-2&&a[i]<x)i+=2
 const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
 return [x-d*sin(t),a[i+1]+(x-a[i])*dz/dx+d*cos(t),t]
}
const point=(...args)=>at(...args).slice(0,2)
function strip(r,u,v,d){
 const a=[]
 for(let x=u;x<v;x++)a.push(...point(r,x,d))
 return a.concat(point(r,v,d))
}
export const lakeWall=Object.fromEntries([15587,15588,15589,15590,15591].map(i=>[i,'#ac513f']))
export function prepareLake(city){
 for(const i of [15587,15589]){const a=city.b[i][5];a[5]-=3.8;a[7]-=3.8}
 for(let i=15587;i<=15591;i++){city.b[i][1]=19.2;city.b[i][2]=6}
}
export const lakeRoof=Object.fromEntries([...Object.keys(lakeWall),15584,15585,15586].map(i=>[i,'#58453e']))
const redBays=[-1900,-1893,-1829,-1822,-1797,-1760,-1749,-1696,-1689,-1640,-1633,-1626,-1603]
const shopBays=[-1273,-1269.6,-1266.2,-1262.8,-1259.4,-1256,-1252.6,-1249.2,
 -1240,-1236.6,-1233.2,-1229.8,-1226.4,-1223,-1219.6,-1216.2,-1212.8,-1209.4,
 -1201,-1197.6,-1194.2,-1190.8,-1187.4,-1184,-1180.6,-1177.2,-1173.8]
export function lakeBays(r){
 const out=[]
 for(const n of redBays){
  const [x,z,t]=at(r,n,4.64)
  out.push([x,z,PI/2-t,0,'hillside'])
 }
 for(const n of shopBays){
  const [x,z,t]=at(r,n,-6.42)
  out.push([x,z,PI-t,0,'hillside'])
 }
 return out
}
function onPath(a,x){
 let j=2
 while(j<a.length-2&&a[j]<x)j+=2
 return [x,a[j+1]+(a[j+1]-a[j-1])*(x-a[j])/(a[j]-a[j-2])]
}
const links=[-1910,-1850,-1780,-1720,-1650,-1585]
function walks(r,p){
 const paths=links.map(n=>{
  const [x,z,t]=at(r,n,6.24)
  const target=onPath(p[2157][2],x)
  const k=target[1]-z
  return [x,z,x-.25*k*sin(t),z+.45*k,...target]
 })
 paths.push(strip(r,-1928,-1541,6.8))
 paths.push([...point(r,-1305,-4.4),...onPath(p[1227][2],-1305)])
 paths.push([...point(r,-1305,4.4),...onPath(p[2157][2],-1305)])
 paths.push(strip(r,-1280,-1171,-9.72))
 paths.push(strip(r,-1152,-1083,-4.51))
 return paths
}
export function lakeWalks(map){
 const p=map.p.slice(),r=map.r.slice()
 r[384]=[r[384][0],'',r[384][2]]
 for(const a of walks(r,p))p.push([1.48,'',a])
 return {...map,r,p}
}
export function paintLake(c,r,real,fine,p){
 c.save();c.lineCap='butt';c.lineJoin='round'
 function line(a,w,col,dash=[]){
  c.beginPath();c.setLineDash(dash)
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const red='#9f6654',kerb='#c8baa4',road=real?'#837e79':'#918f89'
 const trail=p[2157][2].slice(0,52)
 for(const a of [trail,p[2000][2]]){
  line(a,2.62,kerb);line(a,2.29,red)
 }
 line(p[1227][2],1.94,'#a7a297')
 line(strip(r,-1928,-1541,4.64),3.4,kerb)
 line(strip(r,-1928,-1541,4.64),2.89,'#935e50')
 line(strip(r,-1277,-1169,-6.1),6.56,'#aaa397')
 for(const [i,a] of walks(r,p).entries()){
  line(a,1.65,kerb)
  line(a,1.41,i<=6||i===8?red:'#afa492')
 }
 line(r[384][2],6.89,'#bbb2a4')
 line(r[384][2],6.45,road)
 if(fine){
  for(const [u,v,d] of [[-1964,-1920,[]],[-1920,-1552,[3.2,5.73]],[-1552,-1500,[]],[-1500,-1405,[3,5.6]],[-1405,-1310,[]],[-1300,-1213,[]],[-1213,-1083,[3,5.6]]]){
   line(strip(r,u,v,0),.14,'#eae5d8',d)
  }
  const cross=(n,d,u)=>[...point(r,n,d),...point(r,n,u)]
  for(const n of [-1524,-1523.69])line(cross(n,-3.19,3.19),.34,'#48484a')
  for(let j=-3.15;j<3.17;j+=.16)line(cross(-1523.84,j,j+.052),.54,'#8e9091')
  line(cross(-1943,-2.86,-2.03),1.18,'#4f4c48')
  for(let j=-.4;j<.5;j+=.17)line(cross(-1943+j,-2.8,-2.12),.05,'#99918b')
 }
 c.restore()
}

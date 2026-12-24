// Heroes of Medicine. Station by northing, positive offset east.
const {cos,sin,atan2,hypot,PI}=Math
const roads=[2000,623,1966,1730]
function at(r,n,d){
 const a=r[n>=-1438?2000:n>=-1800?623:n>=-1933?1966:1730][2]
 let i=2
 while(i<a.length-2&&a[i+1]>n)i+=2
 const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
 return [a[i]+(n-a[i+1])*dx/dz-d*sin(t),n+d*cos(t),t]
}
export const medWall={
 4669:'#c6b8a3',141:'#d4c1af',110:'#c2b8a7',163:'#cec8b8',1634:'#ece7d7',4650:'#ddd1bb',
 118:'#e7e3da',16002:'#d8d6cf',16001:'#e0dace',12280:'#e7e2d7',15999:'#d6b27f',16000:'#c6ae8a',15996:'#dfc58f',12270:'#be956d',
 1638:'#ece1c8',217:'#ebe6d8',3246:'#dec8a6',3247:'#e4ceab',3248:'#efdec1',2374:'#d1c6b8'
}
export const medRoof={
 4669:'#756c61',141:'#7b6557',110:'#737774',163:'#80827e',1634:'#7b7871',
 118:'#80736b',16002:'#757779',16001:'#777977',12280:'#707373',15999:'#65483f',16000:'#66534d',
 1638:'#9d513f',217:'#844b38',3246:'#79453a',3247:'#834837',3248:'#934d39'
}
const east=[1360,1367,1387,1394,1401,1408,1415,1493,1500,1507,1514,1521,1542,1549,1564,1624,1631,1640,1695,1827,1855,1893,1901,1963,1970,1977,1984,1999,2006,2013,2020,2036,2043,2071,2078,2085]
const west=[1365,1388,1395,1402,1517,1524,1560,1580,1587,1594,1601,1608,1615,1622,1637,1679,1705,1712,1719,1726,1733,1740,1747,1754,1761,1768,1814,1821,1828,1835,1842,1867,1874,1888,1895,1902,2058,2065]
function sites(){
 return [east,west].flatMap((a,i)=>a.map(n=>[-n,(i?-1:1)*(n>1933?4.54:4.27)]))
}
export function medBays(r){
 return sites().map(([n,d])=>{
  const [x,z,t]=at(r,n,d)
  return [x,z,(d>0?PI/2:-PI/2)-t,0,'hillside']
 })
}
function strip(r,start,end,d){
 const p=[]
 for(let n=start;n>=end;n--)p.push(...at(r,n,d).slice(0,2))
 return p
}
const walks=r=>[[-806,-1681,...strip(r,-1684,-1732,9),-784,-1734]]
export function medWalks(map){
 const p=map.p.slice(),r=map.r.slice()
 for(const i of roads)r[i]=[r[i][0],'',r[i][2]]
 for(const path of walks(r))p.push([1.4,'',path])
 return {...map,p,r}
}
export function paintMed(c,r,real,fine){
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 for(const a of walks(r))line(a,1.5,'#b4ab97')
 for(const [n,d] of sites())line(strip(r,n+3.5,n-3.5,d),2.99,n<-1933?'#a39580':'#8d8b83')
 for(const i of [2000,623,1966]){
  const a=r[i][2]
  line(a,6.7,'#a09d91')
  line(a,6.21,real?'#7e7c76':'#93918b')
 }
 line(strip(r,-1348,-1433,0),.105,'#ccc9b9')
 // From the last cross street the surfaced boulevard becomes an uneven lane.
 const a=strip(r,-1940,-2261,0)
 line(a,7.48,'#a39785')
 line(a,6.77,'#978b78')
 if(fine){
  for(const d of [-1.1,1.1])line(strip(r,-1942,-2260,d),.58,'#8e826f')
  for(let n=-1944;n>-2261;n-=2){
   const d=2.85*sin(147*n)
   line(strip(r,n,n-1,d),.45+.29*cos(n*5),n%6?'#82776470':'#c3b39691')
  }
  for(const [n,d] of [[-1768,.6],[-1774,-1.2],[-1774,1.15],[-1863,1.1],[-1866,-.4],[-1534,1.2]])
   line(strip(r,n,n-3,d),.78,'#575854')
 }
 c.restore()
}
export function prepareMed(city){
 const block=city.b[118]
 block[1]=12.9
 block[2]=4
}
export function medStreet(art,height,r,p,b){
 // Test each tree against footways, kerbs, side streets and building footprints.
 const edges=[],homes=[]
 function add(a,w){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
   if(Math.max(z,v)<-2280||Math.min(z,v)>-1320||Math.max(x,u)<-854||Math.min(x,u)>-565)continue
   edges.push([x,z,u-x,v-z,w])
  }
 }
 for(const [w,,a] of [...r,...p])add(a,w/2)
 for(const a of walks(r))add(a,.7)
 for(const h of b){
  const a=h[5]
  if(a[0]<-965||a[0]>-456||a[1]<-2380||a[1]>-1210)continue
  homes.push(a);add(a,1.55)
 }
 const bays=medBays(r),plants=[[-824,-1658],[-812,-1707],[-799,-1734],[-783,-1767]]
 function clear(x,z,gap){
  for(const [u,v,dx,dz,w] of edges){
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   if(hypot(x-u-t*dx,z-v-t*dz)<w+gap)return false
  }
  for(const [u,v] of bays)if(hypot(x-u,z-v)<3.25+gap)return false
  for(const [u,v] of plants)if(hypot(x-u,z-v)<gap+1.38)return false
  for(const a of homes){
   let inside=false
   for(let i=2;i<a.length;i+=2){
    if((a[i-1]>z)!=(a[i+1]>z)&&x<a[i]+(a[i-2]-a[i])*(z-a[i+1])/(a[i-1]-a[i+1]))inside=!inside
   }
   if(inside)return false
  }
  plants.push([x,z])
  return true
 }
 art.level('trees',565)
 const colors=['#567639','#385e30','#668540','#456833','#728b45','#43663a']
 for(const s of [-1,1])for(let n=-1348;n>=-2180;n-=2){
  if(s<0&&(n>=-1358||n<-2110))continue
  if(n<-1933&&s<0&&n>-2090||n<-2120&&s>0)continue
  if(Math.abs(n+1440)<16||Math.abs(n+1933)<12||Math.abs(n+1800)<13)continue
  const tree=(n+2*s)%8===0
  const d=tree?[7.2,9.3,11.8,13.6,5.4]:[7.6,11.9]
  for(const dist of d){
   const [x,z,t]=at(r,n,s*(dist+.53*sin(n*27)))
   if(!clear(x,z,tree?.72:1))continue
   const f=art.place(x,height(x,z),z,t),k=(-n/2)%6
   if(!tree){
    f.part('stone',0,.56,0,2.53,1.72+.34*sin(n),1.61,colors[k],n)
    break
   }
   const tall=n===-1474||n===-1918||n===-1910||n===-1746
   const h=(tall?9.4:6.3)+1.38*cos(n*7)
   f.cyl(0,h*.34,0,.4,h*.78,'#61503e')
   for(let i=0;i<4;i++){
    const a=i*1.57+n,u=cos(a)*(tall?.43:1.61),v=sin(a)*(tall?.43:1.61)
    f.rod(0,h*.39,0,u,h-.76,v,.17,'#625344')
    const w=tall?2.66:4.59+.52*sin(i+n)
    f.part('stone',u,h+.79*sin(a*3),v,w,tall?10.8:5.69,w,colors[(k+i%2)%6],a)
   }
   break
  }
 }
}

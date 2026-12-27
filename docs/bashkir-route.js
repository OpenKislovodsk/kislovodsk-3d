// The long loop is registered to the Kotovskogo street junctions in the
// reference map. X points east and Z points south.
export const bashkirName='Башкирский круг'
export const gymSite=[1961,-1476]
export const kozlikha=[2084,-1359]
const points=[
 [1742,-1641],[1748,-1643],[1773,-1634],[1796,-1617],[1809,-1603],
 [1840,-1585],[1882,-1565],[1925,-1537],[1970,-1506],[2020,-1469],
 [2060,-1448],[2076,-1435],[2103,-1401],[2111,-1379],[2117,-1355],
 [2116,-1339],[2111,-1317],[2105,-1305],[2094,-1298],[2085,-1299],
 [2076,-1306],[2068,-1323],[2060,-1343],[2030,-1384],[2009,-1414],
 [1985,-1437],[1962,-1457],[1939,-1473],[1912,-1488],[1892,-1496],
 [1877,-1514],[1842,-1538],[1814,-1563],[1787,-1589],[1764,-1613],
 [1752,-1625],[1742,-1636]
]
// Short quadratic fillets keep the mapped bends and give a continuous
// running line through the two narrow turnarounds.
const loop=[]
for(let i=points.length-1;i>=0;i--){
 const [x,z]=points[i],a=points[(i+1)%points.length],b=points[(i+points.length-1)%points.length]
 const blend=([u,v])=>{
  const f=Math.min(.33,3/Math.hypot(u-x,v-z))
  return [x+f*(u-x),z+f*(v-z)]
 }
 const [ax,az]=blend(a),[bx,bz]=blend(b)
 for(let j=0;j<=4;j++){
  const t=j/4,s=1-t
  loop.push([s*s*ax+2*s*t*x+t*t*bx,s*s*az+2*s*t*z+t*t*bz])
 }
}
let length=0
const edges=loop.map(([x,z],i)=>{
 const [u,v]=loop[(i+1)%loop.length],dx=u-x,dz=v-z,m=Math.hypot(dx,dz)
 const edge={x,z,dx,dz,m,start:length}
 length+=m
 return edge
})
export const bashkirLength=length
export const bashkirPath=[3.35,bashkirName,[...loop,loop[0]].flat()]

export function runningPosition(distance,lane=0){
 const s=((distance%length)+length)%length
 let lo=0,hi=edges.length
 while(lo+1<hi){
  const mid=(lo+hi)>>1
  if(edges[mid].start<=s)lo=mid
  else hi=mid
 }
 const {x,z,dx,dz,m,start}=edges[lo],t=(s-start)/m
 // Average the tangent across vertices so the body turns smoothly.
 const next=edges[(lo+1)%edges.length],prev=edges[(lo+edges.length-1)%edges.length]
 const u=(dx/m+(1-t)*prev.dx/prev.m+t*next.dx/next.m)*.5
 const v=(dz/m+(1-t)*prev.dz/prev.m+t*next.dz/next.m)*.5
 return [x+dx*t-v*lane,z+dz*t+u*lane,Math.atan2(u,v)]
}

function inset(x,z){
 let inside=false,best=Infinity
 for(const {x:a,z:b,dx,dz,m} of edges){
  if((b>z)!==(b+dz>z)&&x<a+dx*(z-b)/dz)inside=!inside
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(m*m)))
  best=Math.min(best,(x-a-t*dx)**2+(z-b-t*dz)**2)
 }
 return (inside?1:-1)*Math.sqrt(best)
}
function smooth(a,b,n){
 const t=Math.max(0,Math.min(1,(n-a)/(b-a)))
 return t*t*(3-2*t)
}
function gymDistance(x,z){
 return Math.hypot((x-gymSite[0])*.8,(z-gymSite[1])*1.15)
}
export const gymGround=[
 [1949,-1479],[1953,-1485],[1963,-1486],[1971,-1481],
 [1973,-1473],[1966,-1468],[1954,-1468],[1949,-1473]
].flat()

export function bashkirGrade(x,z,y){
 if(x<1680||x>2180||z< -1710||z> -1230)return y
 const edge=inset(x,z)
 if(edge<=-44)return y
 // Keep the hill's gradual rise and let the measured slopes take over
 // outside the route. The remaining DEM component preserves broad undulation.
 const distance=(x-1742)*.73+(z+1641)*.68
 const ridge=28.6+.044*distance+1.35*Math.sin(distance/150)
 const blend=.9*smooth(-44,-16,edge)
 const surface=y+(ridge-y)*blend
 return surface+(43.1+(x-gymSite[0])*.04-surface)*.83*(1-smooth(8,19,gymDistance(x,z)))
}

function openView(x,z){
 // Keep the crest open toward the city on the west side of Kozlikha.
 return Math.hypot((x-2076)*.68,(z+1355))<17
}
export function bashkirTreeClear(x,z){
 if(x<1734||x>2123||z< -1650||z> -1288)return false
 return openView(x,z)||inset(x,z)>-3
}

export const bashkirPines=[]
let seed=51761
function sample(){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 return seed/4294967296
}
for(let row=-4;row<=7;row++)for(let n=0;n<65;n++){
 const u=n*8.15+sample()*1.8,v=row*5.25+sample()*1.05
 const x=1742+u*.73-v*.68,z=-1641+u*.68+v*.73
 if(inset(x,z)<3.15||gymDistance(x,z)<12||openView(x,z)||sample()<.13)continue
 bashkirPines.push([x,z,15.2+sample()*6.8,Math.floor(sample()*997)])
}

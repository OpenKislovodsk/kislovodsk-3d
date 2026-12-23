// Sidewalks and frontages on eastern Vashkevicha, observed in 2025.
const southwestTrees=[1434,1452,1472,1499,1520,1546,1560,1600,1620,1642,1660,1697,1710,1738,1807,1818,1831,1851,1865,1903,1918,1931,1958]
const northeastTrees=[1437,1455,1474,1513,1534,1550,1570,1598,1626,1647,1693,1728,1740,1788,1802,1822,1835,1854,1868,1890,1909,1921,1932]
const sidewalkRuns=[[1420,1478],[1484,1536],[1544,1576],[1591,1637],[1643,1698],[1703,1747]]
const apronSites=[[1458,5.65,3.65,4.4],[1538,5.5,4.3,4.1],[1629,5.67,4.2,4.35],
 [1686,6.37,6.75,5.8],[1706,5.55,3.5,4.1]]
const easternAprons=[
 [1790,6.05,5.75,6.46,'brick'],
 [1841,5.25,4.8,4.75,'rough'],
 [1880,-5.63,4.5,5.45,'rough'],
 [1959,-6.08,7.65,6.5,'concrete']
]

function along(roads,x,offset=0){
 const path=roads[187][2]
 let i=0
 while(i+4<path.length&&x>path[i+2])i+=2
 const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],angle=Math.atan2(dz,dx)
 return [x-offset*Math.sin(angle),path[i+1]+(x-path[i])*dz/dx+offset*Math.cos(angle),angle]
}

export function vashEast(art,height,roads){
 function at(x,offset,rotation=0){
  const [u,z,angle]=along(roads,x,offset)
  return art.place(u,height(u,z),z,angle+rotation)
 }
 art.level('trees',600)
 for(const [side,sites] of [[1,southwestTrees],[-1,northeastTrees]]){
  for(const [i,x] of sites.entries()){
   const p=at(x,side*(x===1437?9.6:5.45+(i%3)*.45),i*.89)
   const h=6.9+(i*13%8)*.52,bark=i%4===2?'#827665':'#605447'
   p.cyl(0,h*.38,0,.38,h*.76,bark)
   for(const s of [-1,1]){
    p.rod(0,h*.37,0,s*1.05,h*.66,s*.35,.17,bark)
    p.part('hedge',s*1.2,h*.71,s*.47,3.63,h*.47,4.16,s<0?'#496a3e':'#567947')
   }
   p.part('stone',.1,h*.86,-.04,4.54,h*.39,4.62,'#55763e')
  }
 }
 for(const [i,x] of [1443,1462,1479,1490,1510,1526,1555,1609,1638,1652,1695,1722].entries()){
  const p=at(x,4.92+(i%3)*.42,i*.66)
  p.part('hedge',0,.43,0,1.77,1.12,1.67,i%2?'#53723f':'#466438')
 }

 for(const [i,[x,offset]] of [[1811,-4.8],[1812,4.93],[1825,5.22],[1849,-5.02],
  [1858,5.15],[1875,5.22],[1895,-5.05],[1901,5.32],[1917,-4.83],[1927,4.95],
  [1958,6.95]].entries()){
  const p=at(x,offset,i*.82)
  p.part('hedge',0,.43,0,1.77,1.12,1.64,i%2?'#53723f':'#466438')
  p.part('hedge',.55,.32,.23,1.15,.85,1.28,'#597448')
 }

 art.level('public',270)
 // The priority-road sign is on the northwest approach to Krasnogvardeyskaya.
 const sign=at(1570.5,4.65,Math.PI/2)
 sign.cyl(0,1.34,0,.072,2.68,'#777b70')
 sign.part('box',0,2.56,.01,.51,.51,.047,'#dadbd3',0,Math.PI/4)
 sign.part('box',0,2.56,.037,.442,.442,.012,'#efefe0',0,Math.PI/4)
 sign.part('box',0,2.56,.045,.323,.323,.01,'#e4b939',0,Math.PI/4)

 const lip=at(1691.8,7.12,Math.PI/2)
 lip.box(0,.16,0,3.64,.45,.23,'#a6a397')
 lip.box(0,.393,0,3.68,.07,.31,'#c2bdae')
 const bed=at(1717.2,6.1)
 for(const s of [-1,1]){
  bed.box(0,.102,s*.77,3.65,.29,.18,'#a39c8b')
  bed.box(s*1.77,.102,0,.18,.29,1.43,'#a39c8b')
  bed.part('hedge',s*.76,.29,.06,1.48,.62,1.02,'#466840')
 }
 // Frontage panels follow each surveyed lot rather than crossing a driveway.
 function edge(x,u,offset,high,wide,color,cap,railing=false){
  const [a,b]=along(roads,x,offset),[c,d]=along(roads,u,offset)
  const low=height(a,b),rise=height(c,d)-low,run=Math.hypot(c-a,d-b)
  const span=Math.hypot(run,rise),tilt=Math.atan2(rise,run)
  const p=art.place((a+c)/2,low+rise/2,(b+d)/2,Math.atan2(d-b,c-a))
  p.part('box',0,high*.5-.055,0,span+.025,high+.13,wide,color,0,tilt)
  p.part('box',0,high+.035,0,span+.04,.105,wide+.13,cap,0,tilt)
  if(railing){
   for(const h of [high+.19,high+.83]){
    p.rod(-run/2,h-rise/2,0,run/2,h+rise/2,0,.045,'#48463d')
   }
   const count=Math.ceil(run/.24)
   for(let j=0;j<=count;j++){
    const t=j/count-.5
    p.box(t*run,high+.48+t*rise,0,.035,.73,.035,'#4e4a40')
   }
  }
 }
 edge(1884,1894,6.48,.63,.29,'#a7a295','#b8b4a5',true)
 edge(1934,1939.6,-8.15,1.74,.38,'#ba9d76','#c2b08c')
 edge(1953.8,1955.3,-8.1,1.79,.41,'#ba9d76','#c2b08c')
 edge(1963.8,1967.5,-8.1,1.78,.38,'#ba9d76','#c2b08c')
 edge(1953,1962,5.75,.37,.24,'#9e9482','#b3a797',true)
 art.level('land')
}

// Use terrain paint to keep the footway and apron surfaces flush on slopes.
export function paintVashEast(c,roads,real){
 c.save()
 c.strokeStyle=real?'#a5a197':'#b6b1a4'
 c.lineWidth=1.22
 c.lineJoin='round'
 for(const [start,end] of sidewalkRuns){
  c.beginPath()
  for(let x=start;x<end;x+=4){
   const [u,z]=along(roads,x,3.4)
   if(x===start)c.moveTo(u,z)
   else c.lineTo(u,z)
  }
  const [u,z]=along(roads,end,3.4)
  c.lineTo(u,z)
  c.stroke()
 }
 for(const [i,[x,offset,w,l]] of apronSites.entries()){
  const [u,z,a]=along(roads,x,offset)
  c.save()
  c.translate(u,z)
  c.rotate(a)
  c.fillStyle=i===3?'#bebbb0':'#aba397'
  c.fillRect(-w/2,-l/2,w,l)
  c.fillStyle=i===3?'#aaa89d':'#989388'
  for(let v=-l/2+1.18;v<l/2;v+=1.67)c.fillRect(-w/2,v,w,.04)
  c.restore()
 }
 for(const [x,offset,w,l,finish] of easternAprons){
  const [u,v,angle]=along(roads,x,offset)
  c.save()
  c.translate(u,v)
  c.rotate(angle)
  c.fillStyle=finish==='brick'?'#a3897b':finish==='rough'?'#a8a49a':'#c2bdaf'
  c.fillRect(-w/2,-l/2,w,l)
  if(finish==='brick'){
   const tiles=['#a38d7e','#b19884','#987e71','#b8a28e']
   for(let row=0;row<16;row++){
    for(let col=0;col<14;col++){
     c.fillStyle=tiles[(row*7+col*11)%tiles.length]
     c.fillRect(-2.83+col*.399+(row%2)*.06,-3.19+row*.397,.376,.374)
    }
   }
  }else{
   c.fillStyle=finish==='rough'?'#97938a':'#a8a398'
   c.fillRect(-.023,-l/2,.046,l)
  }
  c.restore()
 }
 // A short unpaved edge before the eastern intersection, without widening the road.
 const [x,z,a]=along(roads,1730,-4.05)
 c.translate(x,z)
 c.rotate(a)
 c.fillStyle='#8d826d'
 c.fillRect(-6.3,-.68,12.6,1.36)
 c.restore()
}

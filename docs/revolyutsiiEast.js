// Verge details and repaired asphalt on Revolyutsii, from the 2025 survey.
const stretches=[[1425,1466],[1488,1645],[1668,1765]]
const trees=[
 [1434,-6.1],[1449,6.4],[1462,-6.4],[1495,-6.2],[1506,6.5],
 [1517,-6],[1528,6.2],[1541,-7],[1553,6.3],[1570,-6.2],
 [1588,-6.2,'poplar'],[1600,6.5],[1616,-6.6],[1622,6.1],[1637,7.2],
 [1678,-6.3],[1688,6.6],[1705,6.4],[1723,6.8],[1730,-7.6],
 [1741,6.1],[1758,-6.5],[1761,6.6]
]
const aprons=[[1445,-5.2,3.8,4.7],[1515,5.4,4.1,5.2],[1545,-5.2,4.5,4.7],
 [1678,5.5,3.9,5.2],[1721,-5.6,3.6,5.4],[1749,5.55,4.2,5.3]]

function point(roads,x,offset=0){
 const path=roads[2319][2]
 let i=0
 while(i+4<path.length&&x>path[i+2])i+=2
 const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],a=Math.atan2(dz,dx)
 return [x-offset*Math.sin(a),path[i+1]+(x-path[i])*dz/dx+offset*Math.cos(a),a]
}

export function revolyutsiiEast(art,height,roads){
 function at(x,offset,rotation=0){
  const [u,z,a]=point(roads,x,offset)
  return art.place(u,height(u,z),z,a+rotation)
 }
 art.level('trees',570)
 for(const [i,[x,offset,kind]] of trees.entries()){
  const p=at(x,offset,i*.91)
  const poplar=kind==='poplar',h=poplar?13.7:7.2+(i*7%9)*.48,bark='#6b5847'
  p.cyl(0,h*.359,0,poplar?.29:.38,h*.718,bark)
  if(poplar){
   for(let j=0;j<3;j++)p.part('hedge',0,6.2+j*2.15,0,2.45-j*.24,5.2,2.25-j*.19,j%2?'#59793f':'#4e713d')
  }else{
   for(const s of [-1,1]){
    p.rod(0,h*.33,0,s*.94,h*.68,s*.37,.145,bark)
    p.part('hedge',s*1.13,h*.72,s*.4,3.72,h*.47,4.03,s<0?'#496b3d':'#5d7b43')
   }
   p.part('stone',.06,h*.86,-.11,4.47,h*.38,4.59,'#527845')
  }
 }
 for(const [i,x] of [1438,1459,1492,1517,1532,1560,1577,1607,1631,1679,1707,1719,1743,1757].entries()){
  const p=at(x,(i%3?1:-1)*(5.02+i%4*.38),i*.72)
  p.part('hedge',0,.44,0,1.79,1.07,1.55,i%2?'#54733e':'#45623b')
 }

 art.level('public',245)
 function panel(x,u,offset,drawing){
  const [a,b]=point(roads,x,offset),[c,d]=point(roads,u,offset)
  const low=height(a,b),rise=height(c,d)-low,run=Math.hypot(c-a,d-b)
  const p=art.place((a+c)/2,low+rise/2,(b+d)/2,Math.atan2(d-b,c-a))
  drawing(p,run,rise,Math.hypot(run,rise),Math.atan2(rise,run))
 }
 for(let i=0;i<8;i++){
  panel(1697.8+i*1.43,1697.8+(i+1)*1.43,-5.46,(p,w,rise,span,tilt)=>{
   p.part('box',0,.17,0,span+.021,.48,.42,'#a29781',0,tilt)
   for(let j=0;j<3;j++){
    const t=(j+.5)/3-.5
    p.part('stone',w*t,.405+(j%2)*.026+t*rise,.018,w*.34,.17,.45,j%2?'#b2a893':'#a9a18d',0,tilt)
   }
  })
 }
 for(const [start,end] of [[1733,1744],[1750,1761]]){
  const sections=Math.ceil((end-start)/2)
  for(let i=0;i<sections;i++){
   panel(start+(end-start)*i/sections,start+(end-start)*(i+1)/sections,-5.35,(p,w,rise,span,tilt)=>{
    p.box(-w/2,.62-rise/2,0,.075,1.38,.07,'#526347')
    p.part('box',0,.67,0,span-.025,1.19,.065,i%2?'#5a6f4d':'#556d49',0,tilt)
    p.part('box',0,1.25,0,span-.025,.065,.092,'#71855e',0,tilt)
   })
  }
 }
 art.level('land')
}

export function paintRevolyutsiiEast(c,roads,real,fine){
 c.save()
 c.lineWidth=.31
 c.strokeStyle=real?'rgba(132,117,93,.44)':'rgba(147,132,110,.48)'
 for(const [start,end] of stretches){
  for(const offset of [-2.46,2.46]){
   c.beginPath()
   const [x,z]=point(roads,start,offset)
   c.moveTo(x,z)
   for(let u=start+4;u<end;u+=4)c.lineTo(...point(roads,u,offset).slice(0,2))
   c.lineTo(...point(roads,end,offset).slice(0,2))
   c.stroke()
  }
 }
 for(const [i,[x,offset,w,l]] of aprons.entries()){
  const [u,z,a]=point(roads,x,offset)
  c.save()
  c.translate(u,z)
  c.rotate(a)
  c.fillStyle=i%2?'#aca99d':'#a49f94'
  c.fillRect(-w/2,-l/2,w,l)
  c.restore()
 }
 if(fine){
  for(const [i,x] of [1431,1454,1502,1526,1548,1565,1581,1604,1629,1679,1702,1727,1749].entries()){
   const [u,z,a]=point(roads,x,(i%3-1)*.69)
   c.save()
   c.translate(u,z)
   c.rotate(a)
   c.fillStyle=i%2?'rgba(66,64,61,.38)':'rgba(80,76,71,.4)'
   c.fillRect(-1.4,-.63,2.8+i%3*.44,1.26)
   c.restore()
  }
 }
 c.restore()
}

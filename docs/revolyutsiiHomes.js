// Retaining gardens, roadside vegetation and repairs on Revolyutsii Street.
function point(roads,x,offset=0){
 const path=roads[x<=2038?2317:2623][2]
 let i=0
 while(i+4<path.length&&x>path[i+2])i+=2
 const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],a=Math.atan2(dz,dx)
 return [x-offset*Math.sin(a),path[i+1]+(x-path[i])*dz/dx+offset*Math.cos(a),a]
}

export function revolyutsiiHomes(art,height,roads){
 function at(x,offset,rotation=0){
  const [u,z,a]=point(roads,x,offset)
  return art.place(u,height(u,z),z,a+rotation)
 }
 function panel(x,end,offset,draw){
  const [u,z]=point(roads,x,offset),[v,w]=point(roads,end,offset)
  const h=height(u,z),top=height(v,w),run=Math.hypot(u-v,z-w),rise=top-h
  const o=art.place((u+v)/2,(h+top)/2,(z+w)/2,Math.atan2(w-z,v-u))
  draw(o,run,rise,Math.hypot(run,rise),Math.atan2(rise,run))
 }
 art.level('trees',595)
 for(const [i,[x,side]] of [[1857,6.2],[1861,-6.4],[1876,6.9],[1895,-6.6],[1911,-5.3],[1924,-5.9],
  [1940,6.3],[1964,-6.1],[1980,6.3],[2006,-6.8],[2016,5.55],[2027,-6.3],[2057,6.3],[2066,5.85],[2073,6.3],[2116,6.65],[2124,6.95],[2136,6.8]].entries()){
  const p=at(x,side,i*.89),h=x===1924?12.6:7.05+(i*7%11)*.43,bark='#64513f'
  p.cyl(0,h*.34,0,x===1924?.63:.34,h*.71,bark)
  for(const s of [-1,1]){
   p.rod(0,h*.30,0,s*1.1,h*.67,.28*s,.14,bark)
   p.part('hedge',s*1.28,h*.73,s*.33,4.1,h*.44,4.36,s<0?'#52723e':'#608044')
  }
  p.part('stone',.1,h*.87,-.14,4.5,h*.35,4.3,'#58783f')
 }
 for(const [i,[x,side]] of [[1860,-6],[1868,-6.1],[1883,-6.6],[1915,-6.5],[1922,-6.4],[1928,-6.5],
  [1968,-6.2],[1997,5.8],[2012,-6.1],[2021,-6.25],[2025,-6.4],[2056,4.9],[2061,5],[2064,5.3],[2070,5.25],[2074,5.8],
  [2115,-5.3],[2119,-6.95],[2126,-5.45],[2132,-7.2],[2136,-5.2]].entries()){
  const p=at(x,side,i)
  p.part('hedge',0,.54,0,2.05,1.35,1.88,i%2?'#547743':'#48683b')
 }
 for(const [i,x] of [2117.2,2123.2,2129.5,2135.3].entries()){
  const p=at(x,-6.5-i%2*.7,i*.88),h=3.4+i%3*.39
  p.cyl(0,h*.34,0,.18,h*.71,'#73634b')
  p.part('hedge',-.21,h*.76,0,2.15,h*.74,1.91,'#627b45')
  p.part('stone',.51,h*.75,.23,1.45,h*.53,1.43,'#537348')
 }
 art.level('public',315)
 // Courtyard garden terraces and the low gates between their driveway openings.
 for(const [start,end,h,stone] of [[1858.2,1867.4,.65,true],[1874.2,1880.1,.62,true],
  [1909.6,1928.5,1.52,false],[2010.5,2014.8,1.38,true],[2015.2,2020.0,2.01,true],
  [2020.0,2026.3,2.45,true],[2026.3,2030.6,1.89,true]]){
  const parts=Math.ceil((end-start)/2.65)
  for(let i=0;i<parts;i++){
   const a=start+(end-start)*i/parts,b=start+(end-start)*(i+1)/parts
   panel(a,b,-4.45,(p,w,rise,span,slope)=>{
    const color=stone?'#aa977a':'#9c968a'
    p.part('box',0,h/2-.12,0,span+.045,h+.30,.46,color,0,slope)
    p.part('box',0,h+.035,0,span+.045,.135,.56,stone?'#b7a78c':'#aba69a',0,slope)
    if(stone){
     const rows=Math.ceil(h/.38)
     for(let r=0;r<rows;r++)for(let k=0;k<3;k++){
      const t=(k+.48)/3-.5
      const y=(r+.48)*h/rows+t*rise,z=.235+(k%2)*.015
      p.part('stone',w*t,y,z,w*.339,.83*h/rows,.115,(r+k+i)%3===0?'#b4a489':'#9f8f76',0,slope)
     }
    }else{
     for(let k=0;k<4;k++){
      const t=(k+.5)/4-.5
      p.part('stone',w*t,h+.25+t*rise,-.18,w*.27,.44,.57,k%2?'#aea28b':'#9b937f',0,slope)
     }
    }
   })
  }
 }
 for(const [x,end,side] of [[1860,1864.2,-5.08],[1876,1880,-4.97],[1931,1934.5,-5.05]]){
  panel(x,end,side,(p,w,rise,span,slope)=>{
   p.part('box',0,.91,0,span-.07,1.61,.081,'#596b4b',0,slope)
   for(const s of [-1,1])p.box(s*w*.49,.94+s*rise/2,0,.139,1.94,.15,'#52634b')
   p.box(0,.98,.047,.092,.135,.075,'#807c63')
  })
 }
 for(const [x,side] of [[1954,4.9],[1971,-4.95],[1994,4.9]]){
  const p=at(x,side)
  p.cyl(0,3.55,0,.18,7.25,'#8a8171')
  p.box(0,6.73,0,.96,.062,.079,'#5f5d51')
  for(const s of [-1,1])p.cyl(s*.34,6.82,0,.115,.14,'#786950')
 }
 // Sandstone exposed in the grassy bank beyond the junction.
 for(const [i,[x,o,w,h,d]] of [[2062,-6.4,2.4,1.05,1.58],[2064,-5.82,2.4,1.34,1.48],
  [2066,-5.65,2.55,1.08,1.45],[2068,-5.55,2.65,1.61,1.5],[2070,-5.65,2.4,1.48,1.44],
  [2072,-6.3,2.5,1.12,1.56],[2069,-7.24,2.9,1.61,1.53]].entries()){
  const p=at(x,o,(i%3-1)*.17)
  p.part('stone',0,h*.29,0,w,h,d,['#b6a07c','#bca887','#a89272'][i%3],0,(i%4-1)*.16)
  p.part('hedge',.31,h*.54,-.59,.96,.35,.51,'#647e48')
 }
 art.level('land')
}

export function paintRevolyutsiiHomes(c,roads,real,fine){
 c.save()
 // Bare edge paint is broken at gates and junctions.
 for(const [a,b,offset] of [[1854,1867,-2.57],[1873,1890,-2.59],[1907,1932,-2.57],[1926,1946,2.62],
  [1953,1980,-2.57],[1985,2008,2.58],[2010,2014.7,-2.63],[2015.2,2030.4,-2.59],[2054,2075,2.62],[2111,2135,-2.64]]){
  c.lineWidth=.73
  c.strokeStyle=real?'rgba(124,109,85,.41)':'rgba(140,125,100,.47)'
  c.beginPath()
  c.moveTo(...point(roads,a,offset).slice(0,2))
  for(let x=a+2;x<b;x+=2)c.lineTo(...point(roads,x,offset+.115*Math.sin(x*2.1)).slice(0,2))
  c.lineTo(...point(roads,b,offset).slice(0,2))
  c.stroke()
 }
 for(const [x,w,depth,offset] of [[1862,3.85,2.9,-4.17],[1869.9,4.1,3.25,-4.17],[1878,4.01,3.05,-4.17],[2129.8,4.18,4.05,4.83]]){
  const [u,z,a]=point(roads,x,offset)
  c.save();c.translate(u,z);c.rotate(a)
  c.fillStyle='#aaa596';c.fillRect(-w/2,-depth/2,w,depth)
  c.restore()
 }
 if(fine)for(const [i,x] of [1855,1862,1877,1904,1917,1923,1933,1947,1968,1977,1997,2005,2018,2025,2057,2065,2074].entries()){
  const [u,z,a]=point(roads,x,(i%3-1)*.84)
  c.save();c.translate(u,z);c.rotate(a+(i%5-2)*.065)
  c.fillStyle=i%2?'rgba(71,67,63,.43)':'rgba(84,79,73,.43)'
  const w=1.35+i%5*.36,d=.42+i%3*.21
  c.beginPath();c.moveTo(-w,-d*.7);c.lineTo(w*.53,-d);c.lineTo(w,-d*.31)
  c.lineTo(w*.92,d*.7);c.lineTo(-w*.13,d);c.lineTo(-w,d*.58);c.closePath();c.fill()
  c.restore()
 }
 c.restore()
}

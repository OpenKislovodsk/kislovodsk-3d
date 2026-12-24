// Frontages between the Vinogradnaya junction and the Dzhinal entrance.
// Distances from the street and heights are estimated from the 2025 panorama.
export function pyatEntry(art,height,roads){
 const {atan2,ceil,cos,hypot,sin}=Math
 const road=roads[264][2]
 const cream='#d4c2a0',cap='#e4d5ba',base='#858682',iron='#292e29'
 const pale='#a8ada8',wire='#795244'
 function curb(x,offset){
  let i=0
  while(i+4<road.length&&x<road[i+2])i+=2
  const dx=road[i]-road[i+2],dz=road[i+1]-road[i+3]
  const a=atan2(dz,dx),z=road[i+1]+((x-road[i])*dz)/dx
  return [x-sin(a)*offset,z+cos(a)*offset,a]
 }
 function at(x,offset){
  const [u,z,a]=curb(x,offset)
  return art.place(u,height(u,z),z,a)
 }
 function segment(x0,o0,x1,o1,draw){
  const [x,z]=curb(x0,o0),[u,v]=curb(x1,o1)
  const y=height(x,z),rise=height(u,v)-y,w=hypot(u-x,v-z)
  draw(art.place((x+u)/2,y+rise/2,(z+v)/2,atan2(v-z,u-x)),w,rise)
 }
 function strip(x0,x1,o,spacing,draw){
  const n=ceil((x1-x0)/spacing)
  for(let i=0;i<n;i++)segment(x0+(x1-x0)*i/n,o,x0+(x1-x0)*(i+1)/n,o,draw)
 }
 function masonry(p,w,rise){
  const span=hypot(w,rise),slope=atan2(rise,w)
  p.part('box',0,.15,0,span+.03,.46,.33,base,0,slope)
  p.part('box',0,1.04,0,span+.02,1.54,.25,cream,0,slope)
  p.part('box',0,1.82,0,span+.04,.11,.34,cap,0,slope)
  p.box(-w/2,.91-rise/2,0,.35,1.98,.4,cream)
  p.box(-w/2,1.92-rise/2,0,.46,.14,.49,cap)
 }
 function rails(p,w,rise,bottom,top,color){
  for(const h of [bottom,top])p.rod(-w/2,h-rise/2,0,w/2,h+rise/2,0,.043,color)
  const n=ceil(w/.16)
  for(let i=0;i<=n;i++){
   const t=i/n-.5,y=rise*t
   p.box(w*t,y+(bottom+top)/2,0,.028,top-bottom+.075,.035,color)
  }
 }
 function lowWall(p,w,rise){
  const span=hypot(w,rise),slope=atan2(rise,w)
  p.part('box',0,.24,0,span+.04,.57,.45,cream,0,slope)
  p.part('box',0,.53,0,span+.04,.095,.52,cap,0,slope)
  rails(p,w,rise,.59,1.47,iron)
 }
 art.level('public',330)

 // Short galvanized boundary and open wire frontage before the junction.
 strip(1811,1829,5.8,2.1,(p,w,rise)=>{
  p.part('box',0,.77,0,hypot(w,rise)+.025,1.57,.08,pale,0,atan2(rise,w))
  const n=ceil(w/.17)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n-.5
   p.box(w*t,.77+rise*t,-.045,.042,1.5,.038,'#979d99')
  }
 })
 const wireRun=[[1803,-6.4],[1808,-5.55],[1828,-5.55],[1833,-6.7]]
 for(let j=1;j<wireRun.length;j++){
  const [x,a]=wireRun[j-1],[u,b]=wireRun[j],n=ceil((u-x)/2)
  for(let i=0;i<n;i++)segment(x+(u-x)*i/n,a+(b-a)*i/n,x+(u-x)*(i+1)/n,a+(b-a)*(i+1)/n,(p,w,rise)=>{
   p.box(-w/2,.53-rise/2,0,.071,1.14,.071,wire)
   for(let h=.19;h<1.07;h+=.14)p.rod(-w/2,h-rise/2,0,w/2,h+rise/2,0,.018,wire)
   for(let k=1;k<10;k++){
    const t=k/10-.5
    p.box(w*t,.59+rise*t,0,.01,.91,.011,wire)
   }
  })
 }

 // Preserve the side-street and driveway openings between these runs.
 strip(1744,1768,6.1,3.1,masonry)
 strip(1693,1737,6.4,3.8,masonry)
 const frontage=at(1690,-11.8)
 frontage.box(0,.83,-1.09,9.8,1.75,.22,'#c5b492')
 for(let h=.17;h<1.69;h+=.18)frontage.box(0,h,-.97,9.84,.035,.035,'#a89776')
 frontage.box(-3.58,1.43,-.948,.76,.86,.065,'#5f5c4d')
 frontage.box(-3.58,1.43,-.903,.51,.64,.065,'#464b48')
 frontage.part('box',0,2.45,.36,10.1,.13,3.45,'#567365',0,0,0,-.12)
 for(let i=0;i<10;i++)frontage.part('box',i-4.5,2.52,.36,.035,.027,3.43,'#496358',0,0,0,-.12)
 for(const x of [-4.72,-1.58,1.58,4.72])frontage.box(x,1.1,1.91,.105,2.23,.105,'#716d59')
 rails(frontage.frame(.45,0,1.89),8.18,0,.18,.94,iron)

 // The short entrance is kept open. Decorative gate leaves stay alongside it.
 const wings=[
  [[1609,8.8],[1618,7.4],[1622,7.4],[1624,9.3],[1624,11.7]],
  [[1636,11],[1637,8.5],[1640,6.5],[1650,6.3],[1656,6.4]]
 ]
 for(const wing of wings)for(let i=1;i<wing.length;i++)segment(...wing[i-1],...wing[i],lowWall)
 for(const [x,o] of [[1624,11.7],[1636,11],[1652,6.35]]){
  const p=at(x,o)
  p.box(0,.79,0,.41,1.68,.41,cream)
  p.box(0,1.69,0,.49,.16,.49,cap)
  p.cyl(0,2.2,0,.078,1.06,iron)
  p.part('orb',0,2.8,0,.28,.28,.28,'#f4ebd3',0,0,22)
 }
 for(const [x,o] of [[1622,12.1],[1638,11.5]]){
  const gate=at(x,o)
  gate.box(0,.11,0,3.4,.17,.078,iron)
  rails(gate,3.4,0,.13,1.37,iron)
  gate.rod(-1.7,1.35,0,0,1.68,0,.058,iron)
  gate.rod(0,1.68,0,1.7,1.35,0,.058,iron)
 }
 const stop=at(1639,-4.32)
 stop.cyl(0,1.34,0,.065,2.68,'#70766e')
 stop.box(0,2.71,0,.54,.55,.065,'#23598d')
 stop.box(0,2.71,.037,.37,.36,.022,'#f3f1df')
 stop.box(0,2.72,.053,.227,.125,.018,'#34424b')
 for(const x of [-.072,.072])stop.box(x,2.632,.053,.047,.044,.018,'#34424b')
 const yardGate=at(1658,-7.15)
 yardGate.box(0,.82,0,3.28,1.64,.13,'#574236')
 yardGate.box(0,.82,.074,.04,1.62,.025,'#3c312a')
 for(const x of [-1.68,1.68])yardGate.box(x,.91,0,.2,1.82,.2,'#766458')
 art.level('land')
}

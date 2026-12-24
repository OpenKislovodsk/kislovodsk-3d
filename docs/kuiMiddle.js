// Approximate elevations and setbacks along the middle section of Kuibysheva.
export function kuiMiddle(art,height,r,p,b,lamps=[]){
 const {atan2,hypot,sin,cos,PI}=Math
 const iron='#353638',glass='#425868',milk='#f4ecda',ash='#b2a18b'
 const a=r[19][2]
 function edge(z,d){
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  const x=a[i]+(z-a[i+1])/Math.tan(t)+d*sin(t),v=z-d*cos(t)
  return art.place(x,height(x,v),v,t+(d<0?PI:0))
 }
 art.level('land',490)
 for(const [start,end,d] of [[-1845,-1826,20],[-1807,-1770,12.6]]){
  for(let z=start;z+2.4<end;z+=2.5){
   const f=edge(z+1.25,d)
   f.box(0,.03,0,2.64,.57,.4,ash)
   f.box(-1.22,1,0,.22,2.12,.25,iron)
   for(const y of [.48,1.76])f.box(0,y,0,2.61,.083,.11,iron)
   for(let n=-4;n<=4;n++)f.box(n*.25,1.12,0,.051,1.57,.065,iron)
  }
 }
 for(const [lo,hi,d] of [[-1830,-1805,-12.4],[-1796,-1791,-12.4],[-1785,-1757,-12.4],[-1744,-1710,-8.2]]){
  for(let z=lo+1;z<hi;z+=2){
   const f=edge(z,d)
   f.box(0,.28,0,2.13,1.33,.55,ash)
   f.box(0,.98,0,2.14,.15,.72,milk)
   f.part('stone',0,1.35,-.74,2.58,1.74,1.89,'#567229',z*.1)
  }
 }
 for(const [lo,hi,d,step] of [
  [-1841,-1822,17,7],[-1807,-1766,6,7],[-1733,-1700,6.4,6],
  [-1687,-1627,5.8,7],[-1581,-1512,5.56,7],[-1576,-1512,13.1,9],
  [-1661,-1629,-6.8,6],[-1607,-1597,-7.2,7],[-1582,-1519,-7.4,6],
  [-1666,-1630,-16,7],[-1604,-1516,-17.5,7],[-1518,-1517,-7,7]
 ])for(let z=lo;z<hi;z+=step){
  const f=edge(z,d+.36*cos(z)),[x,,v]=f.world(0,0,0)
  if(lamps.some(([u,w])=>hypot(x-u,v-w)<2))continue
  const narrow=z===-1518,h=narrow?18:8.9+1.75*sin(z)
  f.cyl(0,h*.24,0,.36,h*.55,'#624c3b')
  for(let j=0;j<3;j++){
   const t=z+2.09*j,u=cos(t)*(narrow?.52:1.54),w=sin(t)*(narrow?.52:1.54)
   f.rod(0,2.22,0,u,h*.61,w,.18,'#6c5644')
   f.part('stone',u,h*(.62+.07*j),w,narrow?3:6.36,h*.77,narrow?3:6.28,['#526e34','#64813c','#46602f'][j],t)
  }
 }
 // Recessed shopfronts beyond the existing resort gate, then the apartment block.
 function shop(f,n,shade){
  f.box(0,1.48,-.4,n*2.58,3.55,1.1,shade)
  for(let j=0;j<n;j++){
   const u=(j-(n-1)/2)*2.58
   f.box(u,1.46,.2,2.37,2.52,.14,iron)
   f.box(u,1.49,.28,2.2,2.31,.056,glass)
   f.box(u,1.5,.32,.08,2.37,.07,milk)
   f.box(u,2.29,.32,2.21,.08,.09,milk)
  }
  f.box(0,3.17,.51,n*2.58+.26,.19,1.28,shade)
  f.box(0,.03,.83,n*2.58,.38,1.72,ash)
 }
 const row=edge(-1747,19)
 row.box(0,1.42,-3.26,10.4,3.62,5.33,'#c3a37e')
 row.box(0,3.24,-3.26,10.65,.22,5.45,'#784738')
 shop(row,4,'#a66749')
 for(const [id,z,n] of [[1583,-1682,5],[3503,-1601,4]]){
  const [x,v,,,,,u,w]=b[id][5],t=atan2(w-v,u-x),s=x+(z-v)/Math.tan(t)
  const f=art.place(s,height(s,z),z,t)
  shop(f,n,id===3503?'#bd9878':'#9c6853')
  if(id===3503){
   f.box(-2.55,2.82,.49,3.64,.67,.37,'#153970')
   f.sign(-2.55,2.82,.69,3.51,.6,'OZON',milk,'#1953bb')
   for(let j=0;j<2;j++){
    const q=f.frame(j*5-2.5,4.05,0)
    q.box(0,0,.51,2.97,.17,1.15,ash)
    q.box(0,1.04,1.04,2.91,.08,.07,iron)
    for(let k=-6;k<=6;k++)q.box(k*.233,.53,1.04,.05,1.01,.05,iron)
    for(const u of [-1.43,1.43])q.box(u,1.04,.55,.07,.08,1,iron)
   }
  }
 }
 const f=edge(-1590,-6.94)
 f.box(0,-.1,0,6.94,.52,2.62,ash)
 f.box(0,1.39,-1,6.34,2.46,.13,glass)
 f.box(0,2.76,0,6.86,.23,2.81,'#ce6324')
 f.box(0,2.59,1.34,6.86,.22,.1,'#e78c35')
 for(const s of [-1,1]){
  f.box(3.12*s,1.41,0,.14,2.53,2,glass)
  f.box(3.11*s,1.4,1,.15,2.64,.15,iron)
  f.box(1.61*s,.39,-.4,.14,.53,.43,iron)
 }
 for(let j=0;j<4;j++)f.box(0,.64,-.59+j*.14,4.8,.1,.12,'#9c5e36')
 for(const z of [-1668,-1595]){
  const q=edge(z,-4.95).frame(0,0,0,-PI/2)
  q.cyl(0,1.34,0,.086,2.96,iron)
  q.box(0,2.41,0,.76,1.03,.09,'#274a8a')
  q.box(0,2.47,.06,.6,.7,.04,milk)
  q.box(0,2.47,.09,.51,.28,.035,iron)
  for(const s of [-1,1]){
   q.box(s*.117,2.52,.12,.19,.1,.02,milk)
   q.part('orb',s*.142,2.32,.09,.09,.09,.06,iron)
  }
 }
 const q=edge(-1545,-5.53).frame(0,0,0,-PI/2)
 q.box(0,1,0,.14,2.16,.14,iron)
 q.box(0,1.49,0,1.37,1.94,.2,iron)
 q.box(0,1.49,.11,1.21,1.76,.04,'#37817a')
 for(let j=0;j<3;j++)q.box(0,2.13-j*.17,.14,.88-j*.13,.068,.03,milk)
 art.level('land')
}

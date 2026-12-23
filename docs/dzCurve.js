// Approximate street furniture and wall profiles along the bend by Rodina.
export function dzCurve(art,height,r,p,b){
 const a=r[182][2],{atan2,hypot,ceil,sin}=Math
 const iron='#373933',stone='#bca586',green='#174b40'
 function edge(n,d){
  let i=0
  while(i+4<a.length&&-a[i+3]<n)i+=2
  const k=(a[i+2]-a[i])/(a[i+1]-a[i+3])
  const x=a[i]+(a[i+1]+n)*k+d*hypot(k,1)
  return [x,height(x,-n),-n]
 }
 // Follow the slope on the capstones and rails, keep the uprights vertical.
 function row(lo,hi,d,step,build){
  const count=ceil((hi-lo)/step)
  let prev=edge(lo,d)
  for(let j=1;j<=count;j++){
   const next=edge(lo+(hi-lo)*j/count,d)
   const [x,y,z]=prev,dx=next[0]-x,dz=next[2]-z,dy=next[1]-y
   const w=hypot(dx,dz),s=atan2(dy,w)
   const f=art.place(x,y,z,atan2(dz,dx))
   const band=(h,t,depth,color,offset=0)=>f.box(w/2,h+dy/2,offset,hypot(w,dy)+.036,t,depth,color,0,s)
   build(f,w,dy,band,j,j===count)
   prev=next
  }
 }
 art.level('land',530)
 row(395,441,-4.6,2.1,(f,w,y,band,i)=>{
  band(.01,.96,.39,i%2?'#bab6ab':'#c2beb3')
  band(.52,.095,.46,'#dcdacc')
  band(.38,.22,1.42,'#728b41',-.92)
 })
 row(392,484,4.61,2.3,(f,w,y,band,i)=>{
  band(.1,1.14,.49,i%2?'#999895':'#91918d')
  band(.72,.11,.55,'#c2c3bd')
  band(.36,.56,1.32,stone,.87)
 })
 // The park path widens towards the side entrance and branches again at the crossing.
 for(const [lo,hi,d] of [[419,435,-10.14],[445,499,-16.8],[522,529,-14.1],[539,563,-12.6]]){
  row(lo,hi,d,3.05,(f,w,dy,band,i,last)=>{
   band(.11,1.32,.46,stone)
   band(.8,.13,.53,'#dfc9a6')
   for(const y of [1.04,1.94])band(y,.061,.074,iron)
   for(let j=1;j<=11;j++){
    const x=w*j/12,y=dy*j/12
    f.box(x,1.49+y,0,.036,1.26,.036,iron)
    if(j%2)f.part('spire',x,2.15+y,0,.11,.21,.11,iron)
   }
   for(const u of last?[0,1]:[0]){
    f.box(w*u,.87+dy*u,0,.32,2.59,.47,'#ac9272')
    f.box(w*u,2.19+dy*u,0,.44,.13,.59,'#d9c6a7')
   }
  })
 }
 // Slatted frontage. Leave the driveway and zebra approaches open.
 for(const [lo,hi] of [[465,488],[515,535]]){
  row(lo,hi,11.85,4.1,(f,w,dy,band,i,last)=>{
   band(0,.89,.39,'#a89378')
   for(const h of [.69,2.24])band(h,.1,.13,'#583f2d')
   const n=ceil((w-.43)/.245),pitch=(w-.43)/n
   for(let j=0;j<n;j++){
    const x=.215+(j+.5)*pitch
    f.box(x,1.46+dy*x/w,-.13,pitch*.87,2.22,.12,['#b96638','#b15b30','#c67946'][j%3])
   }
   for(const u of last?[0,1]:[0]){
    const x=w*u,y=dy*u
    f.box(x,y+.95,0,.46,3.17,.52,stone)
    for(const h of [.47,2.56])f.box(x,y+h,0,.58,.15,.63,'#e2c9a6')
   }
  })
 }
 row(536,588,11.85,3.18,(f,w,y,band)=>{
  band(.81,2.77,.35,'#d5bd9b')
  band(2.24,.16,.49,'#97795f')
  f.box(0,.96,0,.42,2.78,.52,'#bb9e7c')
 })
 art.level('trees',540)
 row(392,483,5.55,1.36,(f,w,y,band,i)=>{
  band(.92,.71,1.07,i%2?'#4d692c':'#516f31')
  f.part('hedge',w/2,1.14+y/2,0,w*1.37,.7+.09*sin(i),1.22,i%3?'#5a7830':'#597232')
 })
 art.level('lamps',640)
 for(const [n,d] of [[401,-6.43],[431,-6.08],[458,-6.37],[482,-6.54],[522,-7.19],[549,-7.28],[568,-7.25],[461,11.87],[531,6.67]]){
  const f=art.place(...edge(n,d))
  f.cyl(0,1.57,0,.113,3.43,green)
  f.cyl(0,.28,0,.23,.96,green)
  for(const h of [.11,.72,2.94,3.15])f.cyl(0,h,0,.31,.071,green)
  f.part('cup',0,3.24,0,.38,.19,.38,green)
  f.part('orb',0,3.53,0,.59,.58,.59,'#fff5d7',0,0,1)
  f.part('spire',0,3.83,0,.55,.16,.55,green)
 }
 art.level('land')
}

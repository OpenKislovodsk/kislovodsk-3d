// Northern part of Prospekt Lenina. Dimensions estimated from 2025 street views.
export function leninGarden(art,h,roads){
 const axis=roads[1757][2],iron='#292e30',wood='#6d4933',white='#f2ede2'
 // Northing in metres, positive offset on the park side.
 function edge(n,d){
  let i=0
  while(i+4<axis.length&&-axis[i+3]<n)i+=2
  const slope=(axis[i+2]-axis[i])/(axis[i+1]-axis[i+3])
  const a=Math.atan2(-1,slope)
  return [axis[i]+(n+axis[i+1])*slope-d*Math.sin(a),-n+d*Math.cos(a),a]
 }
 function site(n,d){
  const [x,z,a]=edge(n,d)
  return art.place(x,h(x,z),z,a)
 }
 function lamp(p){
  p.cyl(0,1.85,0,.119,3.81,iron)
  p.cyl(0,.45,0,.245,1.02,iron)
  for(const y of [.13,.89,2.79,3.12])p.cyl(0,y,0,y<1?.32:.19,.103,iron)
  for(const j of [-1,0,1]){
   const x=j*.63,y=j?3.58:4.06
   if(j){
    p.rod(0,2.78,0,x,3.26,0,.07,iron)
    p.rod(0,3.12,0,x,3.26,0,.046,iron)
   }
   p.cyl(x,y-.29,0,.24,.16,iron)
   p.part('cup',x,y,0,.48,.48,.48,'#f7efda',0,0,1)
   p.cyl(x,y+.25,0,.56,.062,iron)
   p.part('spire',x,y+.38,0,.55,.25,.55,iron)
   p.part('orb',x,y+.53,0,.087,.13,.087,iron)
  }
 }
 function sapling(p,i){
  p.cyl(0,1.32,0,.123,2.85,'#674f3b')
  for(const s of [-1,1]){
   p.box(s*.3,.73,0,.066,1.68,.066,wood)
   p.box(0,1.27+s*.12,0,.71,.094,.058,wood)
   p.rod(0,1.89,0,s*.52,2.85,s*.21,.073,wood)
   p.part('hedge',s*.48,2.71,s*.27,1.63,1.84,1.74,i%3?'#567936':'#638043')
  }
  p.part('hedge',0,3.27,0,1.96,2.15+.14*(i%4),2.04,i%2?'#709549':'#7b9c44')
 }
 for(const s of [-1,1]){
  for(let i=0;i<24;i++){
   const n=447+8*i
   if(s<0&&((n>=475&&n<=489)||(n>=519&&n<=553)))continue
   if(s>0&&n>=592&&n<=605)continue
   const p=site(n,s*4.15)
   if(i%3===1){
    art.level('lamps',590)
    lamp(p)
   }else{
    art.level('trees',590)
    sapling(p,i)
   }
  }
 }
 art.level('land',590)
 function wall(start,end,grille){
  const count=Math.ceil((end-start)/3.1),top=grille?.86:1.91
  for(let i=0;i<count;i++){
   const [x,z]=edge(start+(end-start)*i/count,8.2)
   const [u,v]=edge(start+(end-start)*(i+1)/count,8.2)
   const length=Math.hypot(u-x,v-z),dy=h(u,v)-h(x,z)
   const p=art.place(x,h(x,z),z,Math.atan2(v-z,u-x))
   const split=Math.ceil(Math.abs(dy)/.17)+1
   for(let j=0;j<split;j++){
    const f=(j+.5)/split
    p.box(f*length,dy*f+top/2-.23,0,length/split+.026,top+.46,.49,i%2?'#c89e67':'#c29c6b')
    p.box(f*length,dy*f+top,0,length/split+.04,.13,.58,white)
   }
   if(grille){
    for(const y of [1.02,2.24])p.rod(0,y,0,length,y+dy,0,.075,iron)
    for(let j=0;j<14;j++){
     const t=j/14
     p.box(length*t,1.66+dy*t,0,.044,1.61+.18*Math.cos(2*Math.PI*t),.045,iron)
    }
   }else if(i%2===0){
    p.box(0,.9,0,.53,2.37,.63,'#dcc5a1')
    p.box(0,2.1,0,.65,.13,.71,white)
   }
  }
 }
 wall(439,509,false)
 wall(550,594,true)
 art.level('public',1050)
 // Leave the uphill footpath open below the memorial.
 const p=art.place(322,h(322,-486),-486,-1.84)
 for(let j=0;j<4;j++)p.box(0,.2*j-.14,0,4.15-j*.59,j?.22:.53,3.47-j*.51,j%2?'#dcd9cc':'#b7b5ae')
 p.box(0,1.12,0,1.91,1.16,1.61,'#d3cfc1')
 p.box(0,1.74,0,2.1,.18,1.8,white)
 p.box(0,4.13,0,.57,4.7,.48,white)
 p.box(0,5.03,0,3.18,.57,.46,white)
 p.box(0,5.99,0,1.51,.32,.46,white)
 p.box(0,3.04,0,1.89,.34,.46,white,0,-.32)
 art.level('trees',690)
 for(const [x,z] of [[331,-499],[338,-503],[330,-510],[332,-491],[340,-495],[332,-469],[344,-475],[328,-462],[338,-452],[348,-464],[356,-480],[351,-494]]){
  const tree=art.place(x,h(x,z),z),y=5+x%4
  tree.cyl(0,y/2,0,.41,y+.49,'#584938')
  for(const j of [-1,0,1])tree.part('hedge',j*1.72,y+1.76-1.63*Math.abs(j),j*1.56,6.14,6.77,5.9,j?'#416131':'#547b3e')
 }
 art.level('land')
}

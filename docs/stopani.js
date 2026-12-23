// Approximate wall courses, garden edges and avenue on Stopani, summer 2025.
export function stopani(art,h,roads){
 const line=roads[878][2].concat(roads[3044][2].slice(2)),spur=roads[3187][2].concat(roads[878][2].slice(6))
 const stone='#b88e64',cream='#eadfc9',green='#23483d',iron='#302f2a'
 function edge(x,d,path=line){
  let j=0
  while(j+4<path.length&&x>path[j+2])j+=2
  const slope=(path[j+3]-path[j+1])/(path[j+2]-path[j]),a=Math.atan(slope)
  return [x-d*Math.sin(a),path[j+1]+(x-path[j])*slope+d*Math.cos(a),a]
 }
 function at(x,d,path){
  const [u,v,a]=edge(x,d,path)
  return art.place(u,h(u,v),v,a)
 }
 function shade(p,x,y,c){
  p.cyl(x,y-.24,0,.17,.15,c)
  p.part('cup',x,y,0,.41,.37,.41,'#ffefc7',0,0,1)
  p.part('spire',x,y+.27,0,.56,.21,.56,c)
  p.part('orb',x,y+.39,0,.09,.12,.09,c)
 }
 function wall(from,to,d,top,path=line){
  const n=Math.ceil((to-from)/2.6)
  for(let i=0;i<n;i++){
   const [x,z]=edge(from+(to-from)*i/n,d,path)
   const [u,v]=edge(from+(to-from)*(i+1)/n,d,path)
   const len=Math.hypot(u-x,v-z),dy=h(u,v)-h(x,z)
   const p=art.place(x,h(x,z),z,Math.atan2(v-z,u-x))
   const angle=Math.atan2(dy,len),width=Math.hypot(len,dy)
   p.box(len/2,(dy+top-.52)/2,0,width+.05,top+.52,.31,stone,0,angle)
   p.box(len/2,dy/2+top,0,width+.05,.13,.45,cream,0,angle)
   const face=-Math.sign(d)*.154
   for(let j=1;j<top/.29;j++){
    const y=top-j*.29
    p.rod(0,y,face,len,y+dy,face,.022,'#d6b991')
    for(let k=.39+(j%2)*.54;k<len;k+=1.08)p.box(k,y+.14+k*dy/len,face,.024,.29,.024,'#d6b991')
   }
   if(path===spur)continue
   p.box(0,top/2-.09,0,.42,top+.45,.42,cream)
   if(d<0){
    if(i%3===0)shade(p,0,top+.44,green)
    continue
   }
   for(const y of [top+.18,top+1.32])p.rod(0,y,0,len,y+dy,0,.05,iron)
   for(let j=0;j<14;j++){
    const t=j/14
    p.box(t*len,top+.79+t*dy,0,.043,1.48+.16*Math.cos(t*2*Math.PI),.043,iron)
   }
   for(let j=0;j<6;j++){
    const arch=t=>top+.22+dy*t+.83*Math.sin(t*Math.PI)
    p.rod(len*j/6,arch(j/6),0,len*(j+1)/6,arch((j+1)/6),0,.052,iron)
   }
  }
 }
 art.level('land',475)
 wall(84,141,-3.63,1.13)
 // Keep the fork clear by following the uphill access lane.
 wall(137,152,-4,2.45,spur)
 wall(156,186,-4,2.45,spur)
 for(const x of [152,156]){
  const p=at(x,-4,spur)
  p.box(0,1.14,0,.51,3.04,.51,stone)
  p.box(0,2.69,0,.7,.15,.7,cream)
  p.box(0,1.06,-1.14,.16,2.3,2.22,green)
 }
 wall(205,261,6.5,.99)
 wall(267,280,6.5,.99)
 for(let x=84;x<126;x++){
  const p=at(x+.5,3.55)
  p.box(0,.84,0,1.46,2.21,.071,'#794731')
  for(let i=-4;i<5;i++)p.box(i*.16,.84,-.051,.05,2.2,.041,'#885839')
 }
 art.level('lamps',475)
 for(const x of [207,223,239,255,274]){
  const p=at(x,3.65)
  p.cyl(0,1.8,0,.12,3.84,iron)
  p.cyl(0,.27,0,.32,.74,iron)
  for(const s of [-1,1]){
   p.rod(0,3.12,0,s*.47,3.62,0,.065,iron)
   shade(p,s*.47,3.92,iron)
  }
 }
 art.level('trees',590)
 for(let x=137;x<=186;x++){
  if(x>152&&x<156)continue
  const p=at(x,-4,spur)
  p.part('hedge',0,2.62,.06,2.4,1.15,.98,'#486531')
  p.part('hedge',0,2.32,.24,.84,1.01+.73*Math.sin(x),.52,'#40622c')
 }
 function chestnut(x,d){
  const p=at(x,d),y=8.46+Math.sin(x)*.57
  p.cyl(0,2.36,0,.46,5.24,'#5d4d40')
  for(const s of [-1,1]){
   p.rod(0,2.25,0,s*1.64,y-1.47,s*.57,.23,'#594634')
   p.part('hedge',s*1.67,y-.78,s*.57,6.3,5.45,6.42,s<0?'#41602c':'#496831')
  }
  p.part('hedge',0,y+1.36,0,7.44,6.48,7.8,'#60803a')
 }
 for(let x=86;x<139;x+=5){
  chestnut(x,-5.43)
  at(x,-5.15).part('hedge',0,1.32,0,7.9,2.53,3.3,'#416632')
 }
 for(const x of [146,152,158,165,171,177,183])chestnut(x,9.5)
 for(const x of [211,218,228,234,244,250,259,269,279])chestnut(x,3.62)
 for(const x of [207,214,221,237,243,250,257,266,274,281])chestnut(x,-5.8)
 art.level('land')
}

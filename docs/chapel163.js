// West of the entrance road, between the paths to the post and the river.
// The chapel has no footprint in map.b. Dimensions are estimated from the approach.
const X=698,Z=-4569,yaw=-1.37
const stone='#f7f0dd',trim='#dfc899',gold='#d6a435',bronze='#876027'
function ground(art,height,u,w){
 const x=X+u*Math.cos(yaw)-w*Math.sin(yaw),z=Z+u*Math.sin(yaw)+w*Math.cos(yaw)
 return art.place(x,height(x,z),z,yaw)
}
export function paintChapel163(c){
 c.save();c.translate(X,Z);c.rotate(yaw)
 c.fillStyle='#c8b99f'
 c.fillRect(-5,-5,10,10)
 c.fillRect(-14,-1.3,10,2.6)
 c.fillRect(-1.7,-10,3.4,6)
 c.fillStyle='#5e4938'
 c.fillRect(13.1,-12,1.4,17)
 for(let i=0;i<4;i++){
  c.fillStyle=['#e6d8f7','#995c98','#ffde60','#dc4443'][i]
  c.fillRect(13.2+i*.32,-11.9,.31,16.8)
 }
 c.restore()
}

function cupola(p,y,r){
 p.cyl(0,y,0,2*r,.18,bronze)
 p.part('orb',0,y+.04,0,2*r,r*1.77,2*r,gold)
 p.part('spire',0,y+r*.79,0,r*.77,r*.68,r*.77,gold)
 const base=y+r*1.09
 p.part('orb',0,base,0,.24,.27,.24,bronze)
 p.cyl(0,base+.7,0,.062,1.39,bronze)
 p.box(0,base+.94,0,.71,.071,.07,gold)
 p.box(0,base+1.19,0,.4,.055,.064,gold)
 p.rod(-.22,base+.36,0,.22,base+.51,0,.062,bronze)
}
function arch(p,y,z,r,d,color){
 for(let i=0;i<16;i++){
  const a=(i+.5)*Math.PI/16
  p.box(Math.cos(a)*r,y+Math.sin(a)*r,z,d,2*(r+d/2)*Math.tan(Math.PI/32),d,color,0,a)
 }
}
export function chapel163(art,height){
 art.level('public',1250)
 art.identify('Часовня на въезде в Кисловодск')
 const p=ground(art,height,0,0)
 p.box(0,-.68,0,7.6,1.66,7.8,'#b29e82')
 p.box(0,.24,0,7.14,.18,7.28,trim)
 p.box(0,3.34,0,6.24,6.06,6.24,stone)
 p.box(0,6.41,0,6.48,.21,6.48,trim)
 p.box(0,6.62,0,6.8,.21,6.8,stone)
 p.part('mansard',0,6.96,0,7.06,.49,7.06,'#96845f')
 p.box(0,9.23,0,3.26,4.55,3.26,stone)
 for(let i=0;i<4;i++){
  const f=p.frame(0,0,0,i*Math.PI/2)
  for(const s of [-1,1]){
   f.box(s*2.69,3.34,3.16,.56,5.93,.28,stone)
   f.box(s*2.69,.65,3.18,.74,.67,.44,trim)
   f.box(s*1.36,9.28,1.66,.36,4.28,.21,stone)
  }
  if(i%2){
   // Recessed portal and gilded archivolt on the approach.
   f.box(0,2,3.136,4,3.3,.048,'#9b8460')
   f.part('cyl',0,3.65,3.136,4,.049,4,'#9b8460',0,0,0,Math.PI/2)
   arch(f,3.65,3.19,2.03,.18,gold)
   f.box(0,2,3.17,3.72,3.33,.055,'#736553')
   for(const s of [-1,1])f.box(s*2.03,1.98,3.19,.18,3.34,.18,gold)
  }else{
   const side=f.frame(0,0,3.34)
   side.cyl(0,2.17,0,3.39,3.72,stone)
   cupola(side,4.09,1.76)
  }
  f.box(0,9.09,1.646,1.02,2.18,.055,'#50463b')
  f.part('cyl',0,10.18,1.646,1.02,.056,1.02,'#50463b',0,0,0,Math.PI/2)
  arch(f,10.18,1.7,.55,.085,trim)
  f.box(0,9.32,1.69,.049,2.6,.05,bronze)
  for(const y of [8.6,9.32,10.1])f.box(0,y,1.69,1.01,.048,.045,bronze)
  f.box(0,7.95,1.7,1.34,.11,.24,trim)
 }
 p.box(0,11.47,0,3.58,.24,3.58,trim)
 p.box(0,11.7,0,3.94,.24,3.94,stone)
 cupola(p,11.88,1.68)
 art.identify(null)
 art.level('trees',570)
 for(let i=0;i<6;i++){
  const q=ground(art,height,8.3,-11+2.83*i)
  const h=5.2+Math.sin(i)*.46
  q.cyl(0,.54,0,.24,1.39,'#664e3d')
  q.part('orb',0,h*.48,0,1.68,h,1.69,'#29492b')
  q.part('orb',0,h*.73,0,1.24,h*.79,1.28,'#38552e')
 }
 for(let i=0;i<17;i++){
  const q=ground(art,height,11,-11.5+i)
  q.box(0,.21,0,1.9,1.01,1.06,'#507036')
  for(let k=0;k<4;k++)for(let j=0;j<3;j++){
   q.part('hedge',2.34+k*.32,.16,-.32+j*.32,.43,.39,.39,
    ['#e6d8f7','#995c98','#ffde60','#dc4443'][k])
  }
 }
}

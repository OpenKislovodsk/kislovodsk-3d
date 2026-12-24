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

// Полусфера с диагональными швами на золотой облицовке.
function dome(p,y,r,h){
 p.cyl(0,y,0,r*2.08,.11,bronze)
 p.part('orb',0,y,0,2*r,2*h,2*r,gold)
 for(const dir of [-1,1])for(let i=0;i<16;i++){
  const point=t=>{
   const a=i*Math.PI/8+dir*t*1.4
   return [(r+.025)*Math.cos(t)*Math.cos(a),y+(h+.03)*Math.sin(t),(r+.025)*Math.cos(t)*Math.sin(a)]
  }
  for(let j=0;j<8;j++)p.rod(...point(j*.18),...point((j+1)*.18),.019,bronze)
 }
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
 p.box(0,-.48,0,9.9,1.37,9.9,'#b6a389')
 p.box(0,.45,0,10,.11,10,'#d0c6b5')
 p.box(0,3.44,0,6.24,5.92,6.24,stone)
 for(const [y,w,h] of [[6.35,6.51,.24],[6.58,6.77,.24],[6.8,7.05,.22],[6.96,7.14,.1]])
  p.box(0,y,0,w,h,w,y>6.9?'#736d61':stone)
 p.box(0,8.8,0,2.77,3.64,2.77,stone)
 p.box(0,7.12,0,3.02,.23,3.02,gold)
 for(let i=0;i<4;i++){
  const f=p.frame(0,0,0,i*Math.PI/2)
  for(const s of [-1,1]){
   f.box(s*2.73,3.35,3.17,.56,5.64,.18,stone)
   f.cyl(s*1.15,8.86,1.4,.37,3.42,stone)
  }
  const side=f.frame(0,0,3.08)
  side.cyl(0,2.27,0,3.66,3.55,stone)
  for(const [y,d] of [[3.64,3.74],[3.92,3.88],[4.1,3.98]])side.cyl(0,y,0,d,.19,stone)
  dome(side,4.22,1.94,1.46)
  const door=i!==0,fill=door?'#49362c':'#865125'
  const panel=side.frame(0,0,1.8)
  panel.box(0,1.62,0,1.12,2.24,.25,fill)
  panel.part('cyl',0,2.74,0,1.12,.25,1.12,fill,0,0,0,Math.PI/2)
  arch(panel,2.74,.14,.61,.13,stone)
  for(const s of [-1,1])panel.box(s*.61,1.62,.14,.13,2.23,.13,stone)
  if(door){
   for(const x of [-.48,0,.48])panel.box(x,1.64,.14,.06,2.22,.05,bronze)
   for(const y of [1.1,1.87,2.71])panel.box(0,y,.14,1.09,.06,.05,bronze)
   for(let j=0;j<4;j++)panel.box(0,.43-j*.11,.41+j*.32,2.1,.21,.35,'#b5a796')
  }else{
   panel.part('cyl',0,2.46,.14,.61,.037,.61,gold,0,0,0,Math.PI/2)
   panel.part('orb',0,2.41,.19,.29,.37,.13,'#cdac83')
   panel.part('cup',0,1.47,.19,.56,1.48,.15,'#393a6b',0,Math.PI)
   panel.box(0,1.39,.28,.1,1.35,.05,gold)
  }
  f.box(0,8.73,1.4,.85,2.23,.08,'#444646')
  f.part('cyl',0,9.84,1.4,.85,.08,.85,'#444646',0,0,0,Math.PI/2)
  arch(f,9.84,1.47,.47,.08,trim)
  f.box(0,8.86,1.49,.046,2.62,.05,bronze)
  for(const y of [8.19,8.77,9.35,9.85])f.box(0,y,1.49,.86,.047,.05,bronze)
  f.box(0,7.6,1.45,1.15,.11,.29,trim)
  for(const s of [-1,1]){
   f.box(s*1.33,10.86,1.56,.57,.58,.54,stone)
   f.rod(s*1.58,11.17,1.65,0,10.86,1.65,.16,stone)
  }
 }
 for(const [y,w] of [[10.69,2.97],[10.87,3.18],[11.05,3.37]])p.box(0,y,0,w,.18,w,stone)
 dome(p,11.16,1.46,1.09)
 p.cyl(0,12.87,0,.078,1.54,bronze)
 p.box(0,13.26,0,.83,.071,.07,gold)
 p.box(0,13.49,0,.42,.055,.064,gold)
 p.rod(-.23,12.66,0,.23,12.81,0,.062,bronze)
 for(const x of [-4,4]){
  const vase=ground(art,height,x,7)
  vase.cyl(0,.11,0,.6,.22,stone)
  vase.part('cup',0,.5,0,.73,.65,.71,stone)
  for(let j=0;j<10;j++)vase.part('hedge',.33*Math.cos(j),.96+.1*Math.sin(j),.33*Math.sin(j),.31,.4,.31,'#ae2831')
 }
 art.identify(null)
 art.level('trees',570)
 for(let i=0;i<6;i++){
  const q=ground(art,height,9.7,-11+2.83*i)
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

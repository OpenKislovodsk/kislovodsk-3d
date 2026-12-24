// Trees and property boundaries on the west approach to Klary Tsetkin.
export function nelyubinaWest(art,height,map){
 const [eastX,eastZ,westX,westZ]=map.r[915][2].slice(2,6)
 const angle=Math.atan2(eastZ-westZ,eastX-westX),slope=Math.tan(angle)
 function point(x,offset){
  return [x-offset*Math.sin(angle),westZ+(x-westX)*slope+offset*Math.cos(angle)]
 }
 function span(start,end,offset,draw){
  const [x,z]=point(start,offset),[u,v]=point(end,offset)
  const y=height(x,z),rise=height(u,v)-y,run=Math.hypot(u-x,v-z)
  draw(art.place((x+u)/2,y+rise/2,(z+v)/2,angle),run,rise,Math.hypot(run,rise),Math.atan2(rise,run))
 }

 art.level('trees',570)
 const trees=[
  [278,5.3,9.4,true],[285,-5.34,9.7,true],[289,5.6,13.5,true,'poplar'],
  [295,-5.54,8.8],[298,5.7,13.1,true,'poplar'],[303,5.9,9.8],
  [313,-5.57,10.15,true],[316,5.58,9.3],[321,-5.62,9.25],
  [327,5.56,9.68,true],[333,-5.81,10.7],[339,5.56,9.25],[344,-5.92,8.8],[351,5.77,9.45]
 ]
 for(const [i,[x,offset,h,whitewashed,type]] of trees.entries()){
  const [u,z]=point(x,offset),p=art.place(u,height(u,z),z,i*.81)
  const poplar=type==='poplar',trunk=poplar?.37:.46,bark='#655543'
  p.cyl(0,h*.34,0,trunk,h*.72,bark)
  if(whitewashed)p.cyl(0,.46,0,trunk+.029,1.03,'#c8c2ae')
  if(poplar){
   for(let j=0;j<3;j++)p.part('hedge',.16*j,h*(.48+.17*j),0,3.3-j*.46,h*.39,2.76-j*.34,
    j%2?'#658345':'#52743d')
  }else{
   for(const s of [-1,1]){
    p.rod(0,h*.33,0,s*1.05,h*.69,s*.33,.175,bark)
    p.part('hedge',s*1.47,h*.74,s*.34,4.38,h*.44,4.5,s<0?'#50713e':'#5f7e46')
   }
   p.part('stone',.08,h*.85,-.16,4.87,h*.38,4.71,'#587b43')
  }
 }

 art.level('land',340)
 for(const [start,end] of [[282,286.1],[290.3,300.05]]){
  const count=Math.ceil((end-start)/2.38)
  for(let i=0;i<count;i++)span(start+(end-start)*i/count,start+(end-start)*(i+1)/count,-10.72,(p,w,rise,span,tilt)=>{
   p.part('box',0,.89,0,span-.035,1.76,.183,i%2?'#92938d':'#9c9a92',0,tilt)
   p.part('box',0,1.78,.007,span-.019,.111,.239,'#a7a59b',0,tilt)
   p.box(-w/2,.91-rise/2,0,.228,1.93,.276,'#85877e')
   for(const y of [.62,1.24])p.part('box',0,y,.099,span-.076,.025,.022,'#85877e',0,tilt)
  })
 }
 span(286.1,290.3,-10.72,(p,w,rise,span,tilt)=>{
  p.part('box',0,.96,0,span-.14,1.86,.073,'#54635c',0,tilt)
  for(let i=1;i<25;i++){
   const u=(i/25-.5)*w
   p.box(u,1+u*rise/w,.043,.031,1.79,.035,i%2?'#5e6a60':'#526058')
  }
  p.box(0,.93,.071,.065,1.82,.038,'#45554e')
  p.box(w/2,.95+rise/2,0,.23,2.03,.27,'#85877e')
 })
 // The iron railing has an opening between the two separate properties.
 for(const [start,end] of [[331,340.4],[344.3,350.2]]){
  const n=Math.ceil((end-start)/2.7)
  for(let i=0;i<n;i++)span(start+(end-start)*i/n,start+(end-start)*(i+1)/n,-10.15,(p,w,rise,span,tilt)=>{
   p.part('box',0,.105,0,span+.032,.405,.36,'#a09b90',0,tilt)
   p.part('box',0,.31,0,span+.041,.083,.41,'#a9a79d',0,tilt)
   p.box(-w/2,.85-rise/2,0,.105,1.24,.095,'#3c403e')
   if(i===n-1)p.box(w/2,.85+rise/2,0,.105,1.24,.095,'#3c403e')
   for(const y of [.5,1.27])p.part('box',0,y,0,span-.05,.040,.049,'#434845',0,tilt)
   const pickets=Math.ceil(w/.15)
   for(let j=1;j<pickets;j++){
    const t=j/pickets-.5,u=t*w,y=t*rise
    p.box(u,.94+y,0,.025,.98,.031,'#424845')
    if(j%2===0)p.part('spire',u,1.45+y,0,.042,.074,.042,'#424845')
   }
  })
 }
 art.level('land')
}

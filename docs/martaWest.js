// Roadside details at the west end of 8 Marta Street and on its descent.
export function martaWest(art,height,map){
 function point(x,offset){
  const path=map.r[x<=380?47:1989][2]
  let i=0
  while(i+4<path.length&&x>path[i+2])i+=2
  const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],a=Math.atan2(dz,dx)
  return [x-offset*Math.sin(a),path[i+1]+(x-path[i])*dz/dx+offset*Math.cos(a),a]
 }
 function at(x,offset,rotation=0){
  const [u,z,a]=point(x,offset)
  return art.place(u,height(u,z),z,a+rotation)
 }
 function panel(a,b,offset,draw){
  const [x,z]=point(a,offset),[u,v]=point(b,offset)
  const y=height(x,z),rise=height(u,v)-y,run=Math.hypot(u-x,v-z)
  draw(art.place((x+u)/2,y+rise/2,(z+v)/2,Math.atan2(v-z,u-x)),run,rise,Math.hypot(run,rise),Math.atan2(rise,run))
 }

 art.level('trees',635)
 const trees=[
  [296.5,-6.7,10.5],[301.9,9.9,10.8],[304.2,-6.9,12.1],[308.3,9.5,9.4],
  [312.4,-7.3,11.2],[315.1,9.1,10.8],[319.8,-7.8,9.8],[321.8,10.05,11.8],
  [326.7,-9.85,10.75],[329.5,10.3,9.75],[333.1,-10.6,12.8],[342,11.1,10.6],
  [346.2,-10.43,10.35],[350.2,11.3,10.7],[353.8,-10.55,11.2],[358.9,11.35,9.4],
  [364.5,-8.5,9.4],[368.7,9.35,8.7],[381.6,-8.15,9.6],[389.1,10.8,10.6],
  [393,-7.58,12.3],[399.3,11.45,12.75],[405.7,-7.55,10.75],[412.2,10.66,11.6],[415.1,-7.7,10.4]
 ]
 for(const [i,[x,offset,h]] of trees.entries()){
  const p=at(x,offset,i*.87),bark='#695641'
  p.cyl(0,h*.35,0,.43+(i%3)*.045,h*.72,bark)
  for(const s of [-1,1]){
   p.rod(0,h*.35,0,s*1.18,h*.69,s*.43,.176,bark)
   p.part('hedge',s*1.47,h*.73,s*.43,4.75,h*.44,4.89,s<0?'#527442':'#648249')
  }
  p.part('stone',.15,h*.85,-.10,5.0,h*.42,4.96,'#577747')
 }
 for(const [i,[x,offset]] of [[302.6,-5.44],[305.5,9.25],[314,-6.7],[318.1,9.25],[325.4,-9.2],
  [329.75,-10.1],[362.2,9.5],[377.6,-8.65],[384.2,-7.5],[392.6,11.2],[409.6,10.44]].entries()){
  const p=at(x,offset,i*.83)
  p.part('hedge',0,.55,0,2.82,1.39,2.2,i%2?'#516e41':'#466237')
 }
 for(const [i,x] of [387.2,391.4,397.7,403.4,408.9,413.5].entries()){
  const p=at(x,-5.05,i*.64)
  p.part('hedge',0,.43,0,1.73,1.03,1.48,'#587650')
  p.part('hedge',.36,.52,.16,1.14,1.02,1.12,'#64815a')
  for(let j=0;j<7;j++){
   const a=j*2.4
   p.part('orb',Math.cos(a)*(.45+j%2*.12),.77+j%3*.074,Math.sin(a)*.46,.19,.126,.16,j%2?'#edebd9':'#f0eedf')
  }
 }

 art.level('land',360)
 // Retaining panels follow the uphill verge beside the recessed garage.
 for(const [start,end] of [[342.4,346.45],[350.3,356.1]]){
  const n=Math.ceil((end-start)/2.2)
  for(let i=0;i<n;i++)panel(start+(end-start)*i/n,start+(end-start)*(i+1)/n,9.2,(p,w,rise,l,tilt)=>{
   p.part('box',0,.75,0,l+.035,1.72,.43,'#8d8b83',0,tilt)
   p.part('box',0,1.63,0,l+.048,.12,.54,'#a8a396',0,tilt)
   p.box(-w/2,.8-rise/2,-.039,.105,1.75,.49,'#96928a')
  })
 }
 panel(346.45,350.3,9.2,(p,w,rise,l,tilt)=>{
  p.part('box',0,1.01,0,l-.07,2.06,.135,'#704c46',0,tilt)
  p.part('box',0,2.08,0,l+.12,.118,.31,'#90857a',0,tilt)
  p.box(0,.99,-.081,.061,1.88,.052,'#63413d')
  for(const q of [-1,1])p.box(q*.242,.91,-.094,.048,.13,.056,'#413e38')
 })

 // Square piers and a low cream wall flank the eastern garage opening.
 for(const [start,end] of [[384.4,390.0],[393.7,399.8],[404.2,408.8],[411.4,416.4]]){
  const n=Math.ceil((end-start)/2.4)
  for(let i=0;i<n;i++)panel(start+(end-start)*i/n,start+(end-start)*(i+1)/n,-7.47,(p,w,rise,l,tilt)=>{
   p.part('box',0,.49,0,l+.025,1.22,.32,'#c9b99e',0,tilt)
   p.part('box',0,1.12,0,l+.042,.101,.44,'#d7cbb6',0,tilt)
   p.part('box',0,.055,0,l+.039,.37,.4,'#a59884',0,tilt)
   for(const side of i===n-1?[-1,1]:[-1]){
    const u=side*w/2,y=side*rise/2
    p.box(u,.79+y,0,.41,1.74,.44,'#cbbc9f')
    p.box(u,1.65+y,0,.54,.122,.54,'#ddd0b5')
   }
  })
 }
 panel(399.8,404.2,-7.47,(p,w,rise,l,tilt)=>{
  p.part('box',0,.93,0,l-.12,1.91,.09,'#785a47',0,tilt)
  for(let j=0;j<11;j++)p.part('box',0,.123+j*.164,.055,l-.17,.023,.024,'#6c5142',0,tilt)
  p.box(0,.91,.075,.059,1.8,.056,'#614738')
 })
 for(const [a,b] of [[395.2,397.2],[400.3,405.7],[409.4,416.3]]){
  const count=Math.ceil((b-a)/2.7)
  for(let i=0;i<count;i++)panel(a+(b-a)*i/count,a+(b-a)*(i+1)/count,10.48,(p,w,rise,l,tilt)=>{
   p.part('box',0,.87,0,l-.022,1.76,.075,i%2?'#9c9c94':'#969b94',0,tilt)
   p.part('box',0,1.75,0,l-.02,.052,.112,'#83877f',0,tilt)
   for(let q=-w/2+.10;q<w/2-.042;q+=.142)p.box(q,.89+q*rise/w,-.048,.039,1.69,.034,'#878c82')
  })
 }
 art.level('land')
}

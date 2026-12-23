// Verge vegetation and property boundaries along the west end of Ordzhonikidze.
export function ordzhWest(art,height,map){
 const road=map.r[299][2]
 function point(x,offset){
  let i=0
  while(i+4<road.length&&x<road[i+2])i+=2
  const dx=road[i]-road[i+2],dz=road[i+1]-road[i+3],a=Math.atan2(dz,dx)
  return [x-offset*Math.sin(a),road[i+1]+(x-road[i])*dz/dx+offset*Math.cos(a),a]
 }
 function place(x,offset,rotation=0){
  const [u,z,a]=point(x,offset)
  return art.place(u,height(u,z),z,a+rotation)
 }
 function panel(start,end,offset,draw){
  const [x,z]=point(start,offset),[u,v]=point(end,offset)
  const y=height(x,z),rise=height(u,v)-y,w=Math.hypot(u-x,v-z)
  draw(art.place((x+u)/2,y+rise/2,(z+v)/2,Math.atan2(v-z,u-x)),w,rise,Math.hypot(w,rise),Math.atan2(rise,w))
 }

 art.level('trees',600)
 const trees=[
  [450,-7.85,8.9],[459,-8.45,10.85],[478,7.4,7.6],[489,-7.88,9.4],[496,6.35,8.3],
  [502,-6.55,9.1],[507,8.2,10.4],[512.2,-7.7,14.3,'poplar'],[514.5,6.45,8.65],
  [521,-7.56,9.97],[523.8,7.2,9.1],[538.9,8.4,9.0],[547.7,-6.14,8.2],
  [557.8,-7.05,11.3],[560.9,7.55,8.47],[575.7,6.9,8.9],[593.2,9.3,9.5],
  [602.4,-6.03,9.6],[607.7,8.54,10.3],[613.5,-6.18,11.2],[616.7,8.66,10.7]
 ]
 for(const [i,[x,offset,h,type]] of trees.entries()){
  const p=place(x,offset,i*.98),poplar=type==='poplar',bark='#665442'
  p.cyl(0,h*.334,0,poplar?.357:.43,h*.72,bark)
  for(const s of [-1,1]){
   p.rod(0,h*.33,0,s*(poplar?.56:1.19),h*.70,s*.46,.16,bark)
   p.part('hedge',s*(poplar?.53:1.25),h*.72,s*.38,poplar?2.63:4.61,h*(poplar?.51:.43),poplar?2.88:4.55,
    s<0?'#54713f':'#5f7f49')
  }
  p.part('stone',.25,h*.87,-.18,poplar?2.82:5.1,h*.44,poplar?2.68:4.54,'#547941')
 }
 for(const [i,[x,offset]] of [[450,-7.25],[464,-7.3],[493,6.1],[495,-6.8],[499,-7.05],[502,5.92],
  [505,7.05],[506,-6.29],[509.5,6.37],[513,-6.53],[518,6.45],[522,-6.37],[526.8,6.67],
  [549.8,-6.02],[559.1,-6.49],[564.4,7.5],[570,6.58],[575.8,8.15],
  [598.8,8.89],[604,7.85],[609.3,-6.14],[614.6,7.73],[615.3,-6.14]].entries()){
  const p=place(x,offset,i*.83)
  p.part('hedge',-.38,.59,0,2.66,1.53,1.98,i%2?'#4a673a':'#557245')
  p.part('hedge',.70,.75,.12,1.72,1.52,1.63,i%2?'#5d7d49':'#476639')
 }

 art.level('land',330)
 // The rendered wall closes each side of an inset rust-coloured gate.
 for(const [a,b] of [[447.5,449.65],[455.1,461.35],[462,465.8]]){
  const n=Math.ceil((b-a)/2.3)
  for(let i=0;i<n;i++)panel(a+(b-a)*i/n,a+(b-a)*(i+1)/n,-5.64,(p,w,rise,l,tilt)=>{
   p.part('box',0,.59,0,l+.025,1.43,.40,i%2?'#74736e':'#777874',0,tilt)
   p.part('box',0,1.31,0,l+.036,.105,.50,'#8c8980',0,tilt)
   p.part('box',0,.065,.205,l,.32,.055,'#67655f',0,tilt)
  })
 }
 function gate(a,b,d,col,rib,post){
  panel(a,b,d,(p,w,rise,l,tilt)=>{
   p.part('box',0,.95,0,l-.09,1.89,.086,col,0,tilt)
   for(let x=-w/2+.13;x<w/2-.04;x+=.146)p.box(x,.95+x*rise/w,.055,.033,1.84,.027,rib)
   p.box(.025,.98,.075,.051,1.89,.044,rib)
   p.box(.24,.915,.096,.068,.10,.083,'#555651')
   for(const s of [-1,1]){
    p.box(s*w/2,.98+s*rise/2,0,.224,2.06,.273,post)
    p.box(s*w/2,2.02+s*rise/2,0,.32,.115,.36,'#a4a297')
   }
  })
 }
 gate(449.65,455.1,-5.64,'#805d50','#77554a','#777670')
 // Keep the driveway apron and the side track at 554 open.
 gate(561.35,566.35,-5.65,'#a6aaa5','#959c97','#8a8f86')
 gate(568.2,572.35,-5.65,'#a4a8a1','#919b95','#8b8f87')

 for(const [a,b] of [[609.6,612.4],[612.4,614.2]])panel(a,b,-5.27,(p,w,rise,l,tilt)=>{
  for(const s of [-1,1])p.box(s*w/2,.38+s*rise/2,0,.057,.91,.057,'#4a4944')
  for(const y of [.31,.68])p.part('box',0,y,0,l,.045,.046,'#454944',0,tilt)
  for(const s of [-.23,0,.23])p.box(s*w,.46+s*rise,0,.032,.53,.038,'#51534b')
 })
 art.level('land')
}

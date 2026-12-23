// Eastern promenade on Prospekt Lenina. Estimated offsets from the stone path.
export function leninTerrace(art,height,r,p,b){
 const a=r[81][2],{PI,atan2,cos,sin,hypot,ceil}=Math
 const dark='#292e2b',cream='#f2dfbb',green='#1e5142',wood='#94603c'
 function point(x,d){
  let i=0
  while(i+4<a.length&&a[i+2]>x)i+=2
  const m=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=Math.atan(m)
  return [x-d*sin(t),a[i+1]+(x-a[i])*m+d*cos(t),t]
 }
 function at(x,d){
  const [u,v,t]=point(x,d)
  return art.place(u,height(u,v),v,t)
 }
 art.level('land',460)
 function bays(start,end,d,spacing,make){
  const n=ceil((end-start)/spacing)
  for(let j=0;j<n;j++){
   const [x,z]=point(start+(end-start)*j/n,d),[u,v]=point(start+(end-start)*(j+1)/n,d)
   const y=height(x,z),dy=height(u,v)-y,w=hypot(u-x,v-z)
   const f=art.place((x+u)/2,y+dy/2,(z+v)/2,atan2(v-z,u-x))
   const band=(h,l,t,col)=>f.box(0,h,0,hypot(w,dy)+.025,l,t,col,0,atan2(dy,w))
   make(f,w,dy,band,j)
  }
 }
 // The original masonry gate and rails behind the planted strip belong to Plaza.
 function iron(f,w,dy,band,j){
  f.cyl(-w/2,.94-dy/2,0,.091,2.52,dark)
  for(const h of [.12,1.47,1.86])band(h,.044,.056,dark)
  for(let k=-4;k<=4;k++){
   const x=k*w/9,y=k*dy/9
   f.cyl(x,y+1.07,0,.035,1.93,dark)
   if(k%2===0)f.part('spire',x,y+2.07,0,.095,.19,.095,dark)
  }
  for(let k=0;k<12;k++){
   const t=k*PI/6
   f.rod(.56*cos(t),.82+.56*sin(t),-.03,.56*cos(t+PI/6),.82+.56*sin(t+PI/6),-.03,.048,dark)
  }
  for(const s of [-1,1])for(let k=0;k<6;k++){
   const t=k*.87
   f.rod(s*(.39+.16*cos(t)),1.67+.16*sin(t),0,s*(.39+.16*cos(t+.87)),1.67+.16*sin(t+.87),0,.037,dark)
  }
 }
 for(const [start,end] of [[994,1064],[1072,1105]])bays(start,end,2.57,3.39,iron)
 const sign=at(1063,2.54).frame(0,0,0,PI)
 for(const [s,z,col] of [[.72,.06,'#bc3524'],[.56,.095,'#fffdf2']])
  sign.part('cyl',0,.91,z,s,.04,s,col,0,0,0,PI/2)
 sign.sign(0,.91,.13,.32,.36,'5',dark,'#fffdf2',true)
 for(const [start,end] of [[1115,1160],[1165,1182],[1187,1239],[1243,1254]])bays(start,end,2.72,3.7,(f,w,dy,band,j)=>{
  band(.1,1.64,.43,j%2?'#c89b6e':'#ca9e73')
  band(.98,.17,.62,cream)
  band(.53,.023,.445,'#b0825a')
  f.box(-w/2,.27-dy/2,0,.42,1.74,.53,'#dcc097')
  f.box(-w/2,1.16-dy/2,0,.58,.13,.64,cream)
 })
 const deck=at(1126,9.13)
 deck.box(0,-.49,0,19.26,2.75,6.38,'#95714f')
 deck.box(0,.89,0,19.41,.17,6.48,'#ccac7f')
 for(let j=-3;j<=3;j++){
  for(const s of [-1,1])deck.box(j*3.14,2.47,s*3.05,.14,3.3,.14,dark)
  deck.box(j*3.14,4.11,0,.15,.15,6.9,dark)
  if(j<3){
   const table=deck.frame(j*3.14+1.57,1,-.48)
   table.cyl(0,.37,0,.1,.8,dark)
   table.cyl(0,.78,0,1.33,.08,wood)
   for(const s of [-1,1]){
    table.box(.94*s,.26,0,.56,.5,.58,wood)
    table.box(1.18*s,.67,0,.085,.66,.58,dark)
   }
   deck.rod(j*3.14,1.03,-3.05,(j+1)*3.14,1.99,-3.05,.057,dark)
   deck.rod(j*3.14,1.99,-3.05,(j+1)*3.14,1.03,-3.05,.057,dark)
  }
 }
 deck.box(0,2,-3.05,19,.086,.12,wood)
 deck.box(0,4.28,0,19.94,.22,7.17,green,0,0,0,-.065)
 deck.box(0,3.89,-3.46,19.86,.43,.13,'#27725a')
 // Two flights with a flat landing, rising towards the resort wing.
 const stair=at(1175,9.79)
 for(let i=0;i<33;i++){
  const y=i<15?i*.138:i<18?2.07:(i-2)*.138
  stair.box(8-i*.5,y/2-.68,0,.52,y+1.36,3.34,'#64544b')
  stair.box(8-i*.5,y,0,.52,.073,3.4,'#92877c')
  for(const s of [-1,1])stair.box(8-i*.5,y/2-.48,s*1.77,.519,y+1.94,.23,cream)
 }
 stair.box(-8.84,1.24,4.9,2.55,5.85,13.64,'#a8967f')
 stair.box(-8.84,4.19,4.9,2.6,.11,13.71,cream)
 for(const x of [1002,1025,1047,1071,1096,1124,1146,1168,1190,1212,1234]){
  const f=at(x,-3.86)
  f.cyl(0,1.91,0,.111,4.22,green)
  f.cyl(0,.22,0,.31,.78,green)
  for(let j=-1;j<=1;j++){
   const y=j?3.87:4.36
   f.rod(0,3.27,0,j*.69,y-.25,0,.072,green)
   f.part('orb',j*.69,y,0,.48,.59,.48,'#ffecca',0,0,2)
   f.cyl(j*.69,y+.25,0,.56,.094,green)
   f.part('spire',j*.69,y+.39,0,.53,.21,.53,green)
  }
  const seat=at(x+3,-5.63)
  for(const s of [-1,1])seat.box(s*.87,.25,0,.11,.7,.55,green)
  for(let j=0;j<4;j++)seat.box(0,.57,j*.14-.2,2.19,.075,.12,wood)
  for(let j=0;j<3;j++)seat.box(0,.69+j*.15,-.25,2.19,.13,.075,wood)
  const vase=at(x+5.34,-4.63)
  vase.part('cup',0,.29,0,.93,.72,.93,'#fff2d8')
  vase.cyl(0,.62,0,.83,.08,'#483832')
  for(let j=0;j<7;j++)vase.part('hedge',.26*sin(j),.73,.26*cos(j),.29,.29,.26,j%2?'#b53351':'#568436')
 }
 art.level('land')
}

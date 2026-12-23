// Westbound ascent past School 14. Station s measures westward metres
// from the garage entrance, not distance along a levelled plane.
const {atan2,cos,sin,PI,ceil,round,hypot,max,min}=Math
const yellow='#c4983e',iron='#485856',concrete='#afa99e'
const masonry=['#987b5b','#b09471','#927660','#a88969']
function profile(roads){
 const p=[...roads[400][2].slice(-6),...roads[3172][2].slice(2)]
 return s=>{
  const x=-527-s
  let i=2
  while(i<p.length-2&&x<p[i])i+=2
  return p[i+1]+(x-p[i])*(p[i-1]-p[i+1])/(p[i-2]-p[i])
 }
}
export function paintEskovaSteps(c,roads){
 const z=profile(roads)
 c.save()
 c.lineJoin='round'
 c.lineCap='butt'
 c.setLineDash([])
 // Keep the ramp continuous across the change in road classification.
 for(const [width,d,colour] of [[2.25,3.14,'#bcb3a5'],[.62,-2.03,'#9b9486'],[3.91,0,'#737475']]){
  c.beginPath()
  for(const s of [0,13,24,44,80])c.lineTo(-527-s,z(s)+d)
  c.lineWidth=width
  c.strokeStyle=colour
  c.stroke()
 }
 c.restore()
}
export function eskovaSteps(art,height,roads){
 const z=profile(roads),x=s=>-527-s
 const ground=(s,d)=>height(x(s),z(s)+d)
 const at=(s,d)=>art.place(x(s),ground(s,d),z(s)+d)
 // The frame points uphill. Positive local Z faces the north wall.
 function span(a,b,d,y=ground(a,d)){
  const dz=z(b)-z(a)
  return [art.place(x(a),y,z(a)+d,atan2(dz,a-b)),hypot(b-a,dz)]
 }
 art.level('land',550)
 const tread=3.1
 const top=s=>ground(s,tread)+.24
 // Alternate short flights with flat landings. Derive each riser from
 // the terrain so the steps do not float above a change of slope.
 const cuts=[0,4,8,13,18,24,29,34,39,44,49,54,59,64,69,73,77]
 for(let i=1;i<cuts.length;i++){
  const a=cuts[i-1],b=cuts[i],rise=top(b)-top(a)
  const n=max(1,ceil(rise/.175)),r=rise/n,run=(b-a-min(1.1,(b-a)*.24))/n
  const landing=b-a-n*run
  for(let j=0;j<=n;j++){
   const start=a+(j?landing+(j-1)*run:0),end=a+landing+j*run
   const [p,w]=span(start,end,tread,top(a)+j*r)
   p.box(w/2,-.58,0,w+.016,1.16,1.94,concrete)
   p.box(w/2,-.03,0,w,.066,1.98,j?'#bdb8ae':'#c5bdb0')
   if(j)p.box(.043,.006,0,.08,.014,1.95,'#938e84')
  }
  const [p,w]=span(a,b,tread,top(a)),l=w*landing/(b-a)
  for(const side of [-.92,.92]){
   for(const u of [0,l]){
    p.cyl(u,.48,side,.052,1.01,yellow)
    p.cyl(u,.04,side,.106,.08,iron)
   }
   for(const h of [.45,.98]){
    p.rod(0,h,side,l,h,side,.047,yellow)
    p.rod(l,h,side,w,h+rise,side,.047,yellow)
   }
   if(i===cuts.length-1)p.cyl(w,.48+rise,side,.052,1.01,yellow)
  }
 }
 // The gate is at the base of the pedestrian-only part of the ramp.
 for(const d of [-1.21,0,1.21]){
  const p=at(27,d)
  for(let j=0;j<5;j++)p.cyl(0,.081+j*.162,0,.113,.162,j%2?'#222526':'#f3ede2')
  p.cyl(0,.025,0,.19,.054,iron)
 }
 // The lower wall has a recessed passage. Use individual blocks for
 // the voussoirs so the opening remains visible from both directions.
 for(let j=0;j<12;j++){
  const a=j*2,b=a+2
  const [garage,w]=span(a,b,4.52)
  garage.box(w/2,1.4,0,w+.055,4,.38,'#e7deca')
  for(let k=0;k<6;k++)garage.box(w/2,3.35+k*.135,0,w+.02,.121,.42,k%2?'#845639':'#986849')
  garage.box(w/2,4.2,0,w+.075,.15,.71,'#71635c')
  if(j===9)continue
  const [wall,len]=span(a,b,-2.9)
  wall.box(len/2,1.18,0,len+.055,3.56,.4,'#c9b894')
  wall.box(len/2,3,0,len+.1,.15,.54,'#aa956f')
  wall.box(.01,1.58,0,.17,3.16,.55,'#ae9978')
 }
 const [gate,len]=span(18,20,-2.9)
 gate.box(len/2,1.18,.45,2.2,3.53,.16,'#65503a')
 for(const side of [-1,1])gate.box(len/2+side*.91,.91,0,.28,2.52,.5,'#e7d5af')
 for(let j=0;j<13;j++){
  const a=(j+.5)*PI/13
  gate.box(len/2+.91*cos(a),2.17+.91*sin(a),0,.265,.27,.5,'#e7d5af',0,a)
 }
 // Stagger the joints of the sandstone retaining wall, and follow
 // the road gradient with an independent low railing on its inner face.
 for(let j=0;j<26;j++){
  const a=24+j*2,b=a+2,[p,w]=span(a,b,-2.6)
  const dy=ground(b,-2.6)-ground(a,-2.6)
  p.box(w/2,.71,0,w+.06,2.69,.45,'#78634d')
  for(let k=0;k<8;k++){
   const u=k%2?.62:1.35
   for(const [start,end] of [[0,u],[u,w]]){
    const centre=(start+end)/2
    p.box(centre,.1+.245*k,-.25,end-start-.016,.233,.17,masonry[(k+j+(start?1:0))%4])
   }
  }
  p.cyl(0,.37,-.65,.041,.76,yellow)
  for(const h of [.28,.72])p.rod(0,h,-.65,w,h+dy,-.65,.043,yellow)
  const [f,l]=span(a,b,4.53)
  f.box(l/2,.14,0,l+.07,1.04,.41,'#867b68')
  f.box(0,1.35,0,.106,2.81,.11,iron)
  for(let i=1;i<9;i++)f.box(i*l/9,1.55,0,.029,2.03,.033,iron)
  for(const h of [.76,2.39])f.box(l/2,h,0,l,.051,.064,iron)
  for(let i=0;i<6;i++){
   const a=i*PI/6,b=(i+1)*PI/6
   f.rod(l/2+.92*cos(a),1.26+.85*sin(a),-.03,l/2+.92*cos(b),1.26+.85*sin(b),-.03,.047,iron)
  }
 }
 art.level('land',750)
 for(const side of [-1,1])for(let j=0;j<10;j++){
  const s=24+j*5.48+(side<0?2:0),p=at(s,side*(6.5+cos(j)))
  const h=5.5+sin(j*3.4+side)
  p.cyl(0,h/2,0,.36,h+.5,'#60493a')
  for(let k=0;k<5;k++){
   const a=k*2.4+j,u=2.15*cos(a),v=2.17*sin(a)-side*1.55,y=h+k*.71
   p.rod(0,h*.53,0,u,y,v,.14,'#665444')
   p.part('hedge',u,y,v,5.2,4.35,5.41,['#496b32','#52793d','#658047','#42622e'][(k+j)%4],a)
  }
  if(side<0){
   const shrub=at(s,-3.12)
   shrub.part('hedge',0,2.13,0,5.6,2.25,2.57,'#4e732e')
   for(let k=0;k<8;k++){
    const u=1.8*cos(k*1.75),y=2.38+.48*sin(k*3.8)
    shrub.part('hedge',u,y,.64,1.54,1.25,1.48,'#648737')
    shrub.part('hedge',u,y+.26,1.26,.41,.24,.36,'#f0edd2')
   }
  }
 }
}

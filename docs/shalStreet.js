// Shalyapina by the station. Approximate street furniture and fronts from 2025 views.
export function shalStreet(art,h,roads){
 const {atan2,hypot,cos,sin,PI}=Math
 const iron='#224942',ink='#302f2f',slate='#40464a',sand='#d4aa76',cream='#fff0ca',wood='#73503d',glass='#415566'
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 const axis=roads[404][2]
 function verge(x,d){
  let j=0
  while(axis[j+2]>x)j+=2
  const m=(axis[j+1]-axis[j+3])/(axis[j]-axis[j+2])
  return at(x,axis[j+1]+(x-axis[j])*m+d*hypot(1,m),Math.atan(m))
 }
 function lamp(p){
  p.cyl(0,1.8,0,.12,3.94,iron)
  p.part('spire',0,.44,0,.45,1.76,.45,iron)
  for(const s of [-1,0,1]){
   const u=s*.67,y=s?3.67:4.02
   p.rod(0,3.08,0,u,y-.27,0,.066,iron)
   p.part('cup',u,y,0,.44,.55,.44,'#ffefbc',0,0,2)
   p.cyl(u,y+.28,0,.52,.08,iron)
   p.part('spire',u,y+.41,0,.51,.26,.51,iron)
  }
 }
 art.level('land',520)
 // Limestone bank and alternating pots along the upper edge.
 for(let x=246;x<374;x+=2){
  const p=verge(x,-4.47)
  p.box(0,.19,0,2.14,1.27,.54,'#b19878')
  p.box(0,.82,0,2.16,.16,.66,'#e4cba9')
  p.box(0,.37,.271,2.14,.03,.02,'#8f775c')
  if(x%4===0)p.part('hedge',0,1.15,-1.93,4.58,2.9,2.48,'#60773a')
 }
 for(let x=253;x<310;x+=5){
  const p=verge(x,-4.47)
  p.part('cup',0,1.16,0,.84,.54,.84,'#e9d7b2')
  p.cyl(0,1.38,0,.87,.09,cream)
  p.part('hedge',0,1.46,0,.8,.28,.77,'#617941')
  for(let i=0;i<6;i++)p.part('orb',.26*cos(i),1.58,.26*sin(i),.22,.19,.21,i%2?'#9574cb':'#6255a2')
 }
 for(let x=252;x<377;x+=8){
  const p=verge(x,-11-(x%3)*1.8)
  p.cyl(0,2.96,0,.45,6.64,'#644f3d')
  for(const s of [-1,0,1])p.part('hedge',s*1.48,7+s*.77,s*1.31,6,7.1,6.42,s?'#59783c':'#39662b')
  if(x>300)verge(x,-6.96).part('hedge',0,2.1,0,2.35,4.69,2.31,'#415c2c')
 }
 for(const x of [218,244,265,284,327,358,380])lamp(verge(x,7.36))
 for(const x of [241,248,261,270,277,341,348,355])verge(x,6.46).part('hedge',0,.34,0,6.44,.89,.72,'#547334')
 for(const x of [246,258,275]){
  const p=verge(x,9.7)
  for(const s of [-1,1])p.box(.82*s,.28,0,.09,.65,.56,ink)
  for(let j=0;j<4;j++){
   p.box(0,.58,.14*j-.21,2.18,.08,.124,wood)
   p.box(0,.64+j*.138,.28,2.18,.11,.07,wood)
  }
 }
 const k=verge(213,9.6).frame(0,0,0,PI)
 k.box(0,1.4,0,4.25,3.1,2.88,'#56392c')
 k.box(0,1.82,1.45,3.61,1.69,.11,glass)
 k.box(0,1.01,1.63,4.25,.16,.64,wood)
 k.part('mansard',0,3.42,0,4.78,1.14,3.49,ink)
 k.sign(0,2.72,1.59,3.38,.53,'Мороженое',cream,wood)
 for(const x of [-1.9,0,1.9])k.box(x,1.8,1.53,.13,1.83,.14,wood)
 // Mean heights match the underlying footprints.
 art.level('public',770)
 function front(a){
  const [[x,z],[u,v]]=a
  return art.place((x+u)/2,a.reduce((s,[X,Z])=>s+h(X,Z),0)/a.length,(z+v)/2,atan2(v-z,u-x))
 }
 function pane(p,x,y,w,H){
  p.box(x,y,.32,w+.19,H+.17,.18,ink)
  p.box(x,y,.43,w,H,.07,glass,0,0,1)
  p.box(x,y,.48,.065,H,.06,ink)
  p.box(x,y+H*.26,.48,w,.066,.06,ink)
 }
 const cafe=front([[311,-41],[279,-45],[277,-32],[309,-27]])
 cafe.box(0,1.48,0,32.2,4.69,.5,'#f1dfb1')
 cafe.box(0,3.7,.18,32.41,.35,.65,wood)
 for(let i=-4;i<=4;i++){
  pane(cafe,i*3.43,1.33,2.91,2.48)
  cafe.box(i*3.43,2.73,1.21,3.36,.1,2.03,'#853837',0,0,0,.23)
  cafe.box(i*3.43,2.43,2.17,3.36,.2,.094,'#a94b45')
 }
 cafe.sign(0,3.35,.55,5.65,.82,'Fondato',cream,'#5e3931')
 const hotel=front([[360,-38],[329,-42],[326,-41],[325,-37],[335,-20],[357,-17]])
 hotel.box(0,8.34,0,31.28,19.05,.52,sand)
 hotel.box(0,1.48,.28,31.29,5.3,.07,'#56483d')
 for(const y of [4.1,17.9])hotel.box(0,y,.31,31.7,.33,.81,slate)
 for(let i=-4;i<=4;i++){
  const x=i*3.3
  pane(hotel,x,1.98,2.82,3.58)
  for(let f=0;f<4;f++){
   const y=5.87+3.36*f
   pane(hotel,x,y,1.93,2.34)
   const d=i%2===0?1.42:.78
   hotel.box(x,y-1.27,d/2,2.59,.19,d,sand)
   for(const side of [-1,1])hotel.rod(x+side*1.17,y-.27,.37,x+side*1.17,y-.27,d,.061,ink)
   for(const v of [-1.19,-.27])hotel.box(x,y+v,d,2.45,.062,.06,ink)
   for(let j=-5;j<=5;j++)hotel.box(x+j*.23,y-.71,d,.041,.91,.04,ink)
  }
 }
 for(const s of [-1,1]){
  const t=hotel.frame(s*12.9,0,-1.21)
  t.part('mansard',0,20.02,0,6.65,4.45,6.2,slate)
  t.box(0,22.22,0,1.81,.17,1.78,ink)
  t.part('spire',0,23.04,0,.22,1.68,.22,ink)
  t.part('cyl',0,18.89,2.67,1.33,.44,1.33,sand,0,0,0,PI/2)
  t.part('cyl',0,18.89,2.93,1.04,.12,1.04,glass,0,0,0,PI/2)
 }
 hotel.sign(0,4.1,.82,6.7,.99,'АСТОРИЯ',cream,ink)
 // Projecting five-row grid of coloured panes above the entrance.
 const hall=front([[391,-37],[379,-39],[377,-29],[390,-27]])
 hall.box(0,6.5,0,12.16,15,.47,'#ede4d1')
 for(const s of [-1,1])pane(hall,s*1.56,1.85,2.53,3.4)
 hall.cyl(0,1.61,2.02,.79,4.81,cream)
 for(const y of [3.99,13.81])hall.cyl(0,y,0,7.81,.35,'#d5a745')
 const colours=['#ac3224','#1d7061','#d59d25','#2d4f8b','#8b2627','#527037','#27527c']
 const n=12,r=3.85,step=PI/n
 for(let j=0;j<n;j++){
  const a=(j+.5)*step-PI/2
  const p=hall.frame(-r*sin(a),0,r*cos(a),a)
  p.box(0,8.91,0,1.06,9.64,.13,'#dfa834')
  for(let f=0;f<5;f++)p.box(0,5.07+f*1.91,.081,.956,1.84,.072,colours[(j*3+f*2+j*f%3)%7])
 }
 hall.sign(0,3.57,3.14,5.95,.74,'Старый город',cream,ink)
}

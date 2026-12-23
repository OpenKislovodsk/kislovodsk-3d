// Западная часть Островского. Размеры школьной ограды, построек и площадок приблизительные.
export function ostWest(art,height,r,p,b){
 const {PI,atan2,sin,cos,hypot,ceil}=Math
 const cream='#ede5d1',iron='#363b3c',tin='#757874',yellow='#e2aa36'
 const place=(x,z,t)=>art.place(x,height(x,z),z,t)
 function at(x,d,rotation=0){
  const a=r[x<-1240?105:618][2]
  let j=2
  while(j<a.length-2&&a[j]<x)j+=2
  const k=(a[j+1]-a[j-1])/(a[j]-a[j-2]),t=atan2(k,1)
  return place(x-d*sin(t),a[j+1]+(x-a[j])*k+d*cos(t),t+rotation)
 }
 function span(x,u,d,step,fn){
  const n=ceil((u-x)*1.12/step),s=(u-x)/n
  for(let i=0;i<n;i++){
   const f=at(x+(i+.5)*s,d),[x0,,z0]=at(x+i*s,d).world(0,0,0)
   const [x1,,z1]=at(x+(i+1)*s,d).world(0,0,0)
   fn(f,hypot(x1-x0,z1-z0),i)
  }
 }
 art.level('land',345)
 // School pedestrian rail and taller boundary with openings at the gates.
 for(const [x,u] of [[-1364,-1336],[-1331,-1293]])span(x,u,-3.48,2.31,(f,w)=>{
  f.cyl(-w/2,.36,0,.064,1.26,cream)
  f.box(0,.93,0,w,.061,.062,yellow)
  f.rod(-w/2,.08,0,w/2,.91,0,.043,cream)
  f.rod(w/2,.08,0,-w/2,.91,0,.043,cream)
 })
 for(const [x,u] of [[-1364,-1337],[-1331,-1290]])span(x,u,-6.52,2.79,(f,w)=>{
  f.box(-w/2,.9,0,.11,2.68,.11,iron)
  for(const h of [.18,1.9])f.box(0,h,0,w+.02,.06,.06,iron)
  for(let j=1;j<10;j++)f.box(w*(j/10-.5),1.09,0,.031,1.95,.036,iron)
 })
 // Warning plate and speed limit.
 const sign=at(-1351,3.66,PI/2)
 sign.cyl(0,1.56,0,.085,3.8,tin)
 sign.box(0,2.48,.051,1.06,2.01,.073,'#dedf43')
 for(let i=0;i<20;i++){
  sign.box(0,3.4-.043*i,.1,.055+.047*i,.045,.041,'#bf3829')
  if(i>3&&i<18)sign.box(0,3.4-.043*i,.134,.047*(i-3),.046,.034,cream)
 }
 for(const x of [-.095,.095]){
  sign.part('orb',x-.03,2.88,.16,.085,.085,.03,iron)
  sign.rod(x-.03,2.84,.16,x+.012,2.72,.16,.054,iron)
  for(const s of [-1,1]){
   sign.rod(x+.012,2.72,.16,x+s*.08,2.64,.16,.038,iron)
   sign.rod(x,2.79,.16,x+s*.087,2.76,.16,.033,iron)
  }
 }
 sign.part('orb',0,2,.106,.83,.83,.07,'#be3628')
 sign.part('orb',0,2,.147,.68,.68,.051,cream)
 sign.sign(0,2,.18,.46,.41,'20',iron,cream)
 // Cladding and roof flashing on the high brown gable.
 const q=b[1271][5],w=hypot(q[4]-q[2],q[5]-q[3])
 const g=place((q[2]+q[4])/2,(q[3]+q[5])/2,atan2(q[3]-q[5],q[2]-q[4]))
 g.box(0,3.31,.129,w,8.1,.22,'#754a38')
 for(let i=-14;i<=14;i++)g.box(i*w/30,3.4,.22,.047,7.63,.064,'#624134')
 for(const x of [-w*.48,0,w*.48])g.box(x,3.3,.315,.23,7.97,.19,'#503c37')
 g.box(0,7.27,.35,w+.34,.23,.65,iron)
 // Refuse collection points.
 for(const [x,d,n] of [[-1308,7.1,4],[-1280,6.9,2],[-1214,4.36,1]]){
  for(let j=0;j<n;j++){
   const f=at(x+1.57*j,d),orange=n>1&&j===n-1
   f.box(0,.67,0,1.38,.97,1.04,orange?'#c97038':'#425642')
   f.box(0,1.21,0,1.47,.14,1.15,orange?'#df8b46':'#35453b')
   for(const s of [-1,1]){
    f.box(s*.51,.71,-.53,.044,.79,.064,orange?'#d88a4b':'#58725b')
    for(const t of [-1,1])f.cyl(s*.51,.084,t*.39,.17,.25,iron)
   }
  }
 }
 // Low walls, stone piers and fluted steel gates.
 function wall(f,w){
  f.box(0,.75,0,w+.02,2.12,.23,'#d4ccba')
  f.box(0,1.84,0,w+.07,.13,.33,tin)
  f.box(0,.12,0,w+.02,.44,.29,'#9c9180')
  for(let j=0;j<6;j++)f.box(-w/2,.05+.31*j,0,.39,.297,.42,j%2?'#82786c':'#978b7d')
  f.part('pyr',-w/2,1.95,0,.49,.29,.49,iron)
 }
 for(const [x,u] of [[-1284,-1268],[-1263,-1247],[-1223,-1217],[-1212,-1197],[-1191,-1181]])span(x,u,x>=-1212?-7.4:-6.41,3.24,wall)
 for(const [x,u,c] of [[-1268,-1263,'#70625b'],[-1217,-1212,'#327d76']]){
  span(x,u,-6.41,3,(f,w)=>{
   f.box(0,.87,0,w-.04,2,.2,c)
   for(let j=0;j<12;j++)f.box(w*(j/12-.46),.96,.1,.05,1.77,.05,c)
   f.box(0,1.81,.12,w,.08,.07,tin)
  })
 }
 const corner=at(-1212,-6.91)
 corner.box(0,.75,0,.23,2.12,1.04,"#d4ccba")
 corner.box(0,1.84,0,.33,.13,1.1,tin)
 const h=at(-1261,-10.8)
 h.box(0,2.51,-3.84,11.4,8.11,7.65,'#a8a398')
 h.part('pyr',0,7.62,-3.84,11.93,2.31,8.25,'#7a6254')
 const a=b[1272][5],v=place((a[0]+a[2])/2,(a[1]+a[3])/2,atan2(a[1]-a[3],a[0]-a[2]))
 for(const f of [v,h]){
  for(const x of [-3,0,3])for(const y of [1.75,4.95]){
   f.box(x,y,.07,1.67,1.91,.12,cream)
   f.box(x,y,.16,1.47,1.71,.06,'#5c747a')
   f.box(x,y,.21,.076,1.71,.048,cream)
   f.box(x,y+.41,.21,1.48,.07,.05,cream)
   f.box(x,y-.94,.2,1.83,.12,.37,cream)
  }
 }
 v.box(0,3.41,.71,4.35,.19,1.37,'#974b38')
 v.box(0,4.19,1.02,4.22,.074,.073,iron)
 for(let j=-8;j<=8;j++)v.box(j*.25,3.79,1.02,.043,.82,.043,iron)
 art.level('trees',490)
 for(const [x,u] of [[-1185,-1167],[-1159,-1128]])span(x,u,4.58,1.44,(f,w,i)=>{
  f.part('hedge',0,.56,0,w*1.71,1.74+.22*sin(i),1.51,i%2?'#496533':'#5d7540',i)
 })
}

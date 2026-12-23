// Dzerzhinskogo, Shirokaya to Zhukovskogo. Dimensions and colours are
// estimates from the panorama, including the three umbrella bays.
export function dzCanopy(art,height,r,p,b){
 const path=r[182][2],{PI,cos,sin,hypot,atan2}=Math
 const white='#fff6dc',steel='#444a47',glass='#3c5054',oak='#995739',cream='#ebd4a9'
 function at(n,d,turn=0){
  let i=0
  while(i+4<path.length&&-path[i+3]<n)i+=2
  const slope=(path[i+2]-path[i])/(-path[i+3]+path[i+1])
  const a=atan2(-1,slope),x=path[i]+(n+path[i+1])*slope-d*sin(a),z=-n+d*cos(a)
  return art.place(x,height(x,z),z,a+turn)
 }
 art.level('land',530)
 // Low railings on the west footway. Keep the crossing itself open.
 for(const start of [945,954])for(let j=0;j<4;j++){
  const f=at(start+j*1.66,-4.72)
  f.cyl(-.9,.42,0,.076,1.32,steel)
  for(const y of [.19,.88,1.05])f.box(0,y,0,1.82,.049,.049,steel)
  for(const s of [-1,1]){
   f.box(.78*s,.54,0,.041,.69,.041,steel)
   for(const t of [-1,1])f.rod(.77*s,.54,0,0,.54+.33*t,0,.039,steel)
  }
 }
 // Yellow corner and white trim on the existing Shirokaya building.
 const [,,,,,outline]=b[4554]
 for(const i of [4,6]){
  const x=(outline[i]+outline[i+2])/2,z=(outline[i+1]+outline[i+3])/2
  const dx=outline[i+2]-outline[i],dz=outline[i+3]-outline[i+1],w=hypot(dx,dz)
  const f=art.place(x,height(x,z),z,atan2(dz,dx)+PI)
  f.box(0,3.17,.1,w,7.46,.25,'#cdab69')
  for(const y of [2.92,3.21,6.75])f.box(0,y,.27,w+.32,.17,.32,white)
  const count=Math.round(w/3.15)
  for(let j=0;j<count;j++){
   const u=w*((j+.5)/count-.5)
   f.box(u,4.96,.27,1.6,2.32,.18,white)
   f.box(u,4.96,.38,1.36,2.04,.06,glass)
   f.box(u,4.96,.42,.068,2.09,.045,white)
   f.box(u,5.39,.42,1.39,.075,.045,white)
   f.box(u,1.31,.27,w/count-.16,2.52,.17,glass)
  }
 }
 const stall=at(951,12,PI)
 stall.box(0,.83,0,4.78,2.83,2.91,'#939164')
 stall.box(0,1.52,1.48,4.32,1.32,.09,'#47332b')
 stall.box(0,2.41,.28,5.13,.19,3.89,'#538434',0,0,0,.084)
 stall.box(0,2.13,2.18,5.08,.39,.1,'#95af48')
 for(const side of [-1,1])stall.cyl(2.31*side,1.03,2.07,.08,2.71,white)
 for(let j=0;j<6;j++)for(let k=0;k<3;k++){
  const f=stall.frame((j-2.5)*.69,.22+k*.27,2.37-k*.26)
  f.box(0,0,0,.665,.31,.45,j%2?'#77543a':'#4e5a3f')
  for(let l=-1;l<2;l++)f.part('stone',l*.19,.17,0,.23,.17,.34,['#f0af35','#c83c20','#98ae43','#da8336'][(j+k)%4])
 }
 // Recessed glazing in front of the two low shop footprints.
 for(let j=0;j<7;j++){
  const f=at(990+j*1.79,-8.49)
  f.box(0,1.04,-1.02,2,3.24,2.1,'#483534')
  f.box(0,1.04,0,2,3.24,.22,glass)
  f.box(0,.19,.16,2,.54,.16,'#5d3524')
  f.box(-.96,1.36,.16,.12,2.9,.17,'#432d24')
  f.box(0,2.38,.16,2,.085,.16,'#432d24')
  f.box(0,2.92,-.26,2.12,.18,2.29,'#674537',0,0,0,.17)
  f.box(0,2.7,.87,2.03,.22,.12,'#54362c')
 }
 // Canopy panels follow a quarter ellipse. Thin raised meridian ribs
 // and the loops linking the columns are separate from the red fabric.
 const row=at(1065,7.19)
 const dome=t=>[1.89*sin(t),2.6+1.36*cos(t)]
 for(let j=-1;j<=1;j++){
  const f=row.frame(j*4.2,0,0)
  f.cyl(0,1.46,0,.21,4.24,white)
  f.cyl(0,.04,0,.35,1.23,'#cdb88f')
  f.part('orb',0,3.97,0,.26,.27,.26,white)
  for(let k=0;k<20;k++){
   const arm=f.frame(0,0,0,k*PI/10)
   for(let l=0;l<7;l++){
    const [a,y]=dome(l*PI/14),[c,v]=dome((l+1)*PI/14)
    arm.box((a+c)/2,(y+v)/2,0,hypot(c-a,v-y)+.016,.053,.321*c,k%4<2?'#cd402d':'#df5436',0,atan2(v-y,c-a))
    if(k%2===0)arm.rod(a,y+.048,0,c,v+.048,0,.064,white)
   }
   arm.rod(1.89,2.6,0,1.89*cos(PI/10),2.6,1.89*sin(PI/10),.068,white)
  }
  for(const s of [-1,1]){
   f.box(1.25*s,.12,.23,.12,.84,.56,steel)
   for(let i=0;i<4;i++)f.box(1.02*s,.52,.02+i*.14,1.67,.082,.117,oak)
   f.box(1.25*s,.8,.52,.07,.63,.075,steel)
   for(let i=0;i<2;i++)f.box(1.02*s,.9+i*.16,.52,1.68,.118,.068,oak)
  }
 }
 for(const x of [-2.1,2.1]){
  for(const side of [-1,1]){
   const loop=t=>[x+2.06*cos(t),3.06+1.86*sin(t),side*(.1+.49*sin(t))]
   for(let j=0;j<16;j++)row.rod(...loop(j*PI/16),...loop((j+1)*PI/16),.06,white)
  }
  row.cyl(x,3.56,0,.089,3.87,white)
  row.part('orb',x,5.56,0,.19,.19,.19,white)
 }
 const sign=at(1056,5.69,PI/2)
 sign.cyl(0,1.47,0,.08,3.48,steel)
 sign.box(0,2.67,0,.72,1.02,.09,'#205692')
 for(const s of [-1,1]){
  sign.box(0,2.72,s*.05,.62,.68,.028,white)
  sign.box(0,2.69,s*.075,.54,.25,.025,steel)
  for(let j=-1;j<2;j++)sign.box(j*.16,2.74,s*.094,.127,.107,.022,white)
  for(const x of [-.17,.17])sign.part('orb',x,2.56,s*.093,.09,.09,.04,steel)
 }
 const cafe=at(1058,12.6,PI)
 cafe.box(0,1,0,6.16,3.28,3.64,'#70462f')
 for(let j=-1;j<=1;j++){
  cafe.box(j*1.94,1.19,1.86,1.81,2.56,.11,cream)
  cafe.box(j*1.94,1.19,1.94,1.63,2.33,.09,glass)
 }
 for(const s of [-1,1])cafe.box(0,2.94,1.1*s,6.67,.18,2.47,'#3a6a52',0,0,0,.37*s)
 cafe.box(0,2.48,2.22,6.65,.22,.17,cream)
 art.level('land')
}

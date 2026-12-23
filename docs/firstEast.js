// East side of the junction. Local +x runs south, +z faces the avenue.
const {PI,sin,cos}=Math
const copper='#be7043',joint='#824627',steel='#afbabf',silver='#ced1cf'
const glass='#233b52',frame='#3e4d56',white='#efece1',stone='#655c57'

function triumph(art,height){
 const p=art.place(-306.9,height(-316,-650)+.85,-656.5,PI/2-.05)
 const end=6.65,r=6.56
 // The riverbank drops by three metres towards the north end.
 function shell(y,h,radius,col){
  p.box(0,y,0,2*end,h,2*radius,col)
  for(const side of [-1,1])p.cyl(side*end,y,0,2*radius,h,col)
 }
 shell(-1.96,4.04,r,stone)
 shell(5.63,11.13,r-.045,glass)
 shell(11.27,.27,r+.11,steel)
 shell(11.43,.08,r-.08,'#716e69')
 for(const x of [-4,3]){
  p.box(x,11.82,0,2.8,.71,2.1,steel)
  for(const z of [-.51,.51])p.cyl(x,12.2,z,.87,.1,frame)
 }
 function panel(q,w,opaque){
  if(opaque){
   q.box(0,5.63,0,w,11.12,.18,joint)
   for(let j=0;j<9;j++)q.box(0,.692+1.235*j,.096,w-.025,1.215,.05,copper)
  }else{
   q.box(0,5.63,0,w,11.12,.13,glass)
   for(const y of [.18,2.82,3.8,6.64,7.61,10.41,11.02])
    q.box(0,y,.096,w+.04,.083,.115,frame)
   for(const u of [-.49,0,.49])q.box(w*u,5.63,.092,.065,11.13,.102,'#5d686d')
   for(let j=0;j<3;j++)q.box(0,3.26+3.8*j,.069,w-.05,.76,.033,'#192c3d')
  }
 }
 // Chords match the sixteen facets of the cylindrical ends.
 for(const s of [-1,1]){
  const side=p.frame(0,0,0,s<0?PI:0)
  for(let i=-3;i<=3;i++)panel(side.frame(i*1.9,0,r),1.9,i===-2||i===3||s===1&&i>=0)
  for(let k=0;k<8;k++){
   const a=(k+.5)*PI/8
   panel(side.frame(end+r*cos(PI/16)*sin(a),0,r*cos(PI/16)*cos(a),-a),
    2*r*sin(PI/16),k===0||k===4||k===7)
  }
 }
 const bay=p.frame(-1.76,0,6.19)
 bay.cyl(.05,5.96,0,3.54,12.29,'#172e45')
 for(let j=0;j<=8;j++){
  const a=(j-4)*PI/8
  bay.cyl(.05+1.773*sin(a),5.96,1.773*cos(a),.056,12.31,frame)
 }
 for(const y of [.2,2.83,3.81,6.65,7.62,10.42,11.22,12.12])bay.cyl(.05,y,0,3.64,.115,frame)
 for(const [d,z,c] of [[2.63,6.74,joint],[2.41,6.79,glass]])
  p.part('cyl',2.39,5.45,z,d,.09,d,c,0,0,0,PI/2)
 p.box(2.39,5.45,6.86,.075,2.46,.08,frame)
 p.box(2.39,5.45,6.86,2.46,.08,.08,frame)
 for(let j=0;j<4;j++)p.box(4.64+.51*j,5.54,6.74,.24,3.36,.105,glass)
 p.sign(2.66,7.64,6.83,5.18,1.04,'Триумф  ТЦ','#7c1916',copper)
 for(const [x,t] of [[1.72,'ОБУВЬ'],[4.93,'ОДЕЖДА']]){
  p.box(x,1.44,6.77,3.08,2.92,.16,glass)
  for(const j of [-1,0,1])p.box(x+1.5*j,1.44,6.88,.078,2.87,.09,steel)
  p.sign(x,3.34,6.87,2.94,.7,t,'#682823','#f0c59e')
 }
 p.box(3.36,2.91,7.22,6.64,.17,1.37,frame)
 p.box(3.36,-.78,7.17,6.6,1.57,1.15,stone)
 for(let j=0;j<6;j++)
  p.box(5.15,-.81-.077*j,7.88+.31*j,2.78,1.62-.154*j,.32,'#b0a396')
 for(const x of [3.83,6.47]){
  for(let k=0;k<3;k++)p.cyl(x,.45-k*.38,7.86+k*.78,.056,.99,silver)
  for(const y of [.45,.92])p.rod(x,y,7.73,x,y-.89,9.56,.058,silver)
 }
 for(let k=0;k<3;k++){
  const b=p.frame(.72+k*1.12,0,7.51)
  b.part('cup',0,.27,0,.91,.56,.91,'#876951')
  b.part('hedge',0,.66,0,1.19,.63,1.2,'#466b39')
  for(let i=0;i<6;i++)
   b.part('orb',.39*sin(i),.79,.39*cos(i),.32,.27,.32,i%2?'#df476d':'#e68ba8')
 }
}

function snowCafe(art,height){
 const p=art.place(-277,height(-287,-620)+.38,-621,PI/2-.11)
 const pane='#435864',trim='#c7c2b2',roof='#717879',wood='#785038'
 // A circular veranda projects from the southwest corner.
 p.box(0,3.09,0,17.46,9.72,17.46,white)
 for(let j=0;j<4;j++){
  const q=p.frame(0,0,0,j*PI/2)
  for(let i=-4;i<=4;i++){
   if(j===0&&i>1||j===3&&i< -1)continue
   for(const y of [1.57,5.46]){
    q.box(i*1.92,y,8.76,1.8,2.87,.18,pane,0,0,.55)
    q.box(i*1.92,y+.77,8.87,1.83,.07,.08,silver)
   }
  }
  for(const y of [3.21,7.21,7.89])q.box(0,y,8.84,18.13,.19,.56,trim)
 }
 p.box(0,7.97,0,18.4,.18,18.4,white)
 p.box(-1,9.52,-1,13.9,3.2,13.9,white)
 for(let j=0;j<4;j++){
  const q=p.frame(-1,0,-1,j*PI/2)
  for(let i=-3;i<=3;i++)q.box(1.93*i,9.54,6.98,1.75,2.33,.15,pane)
  for(let i=-4;i<=4;i++)q.cyl(2.06*i,9.56,8.41,.23,3.17,white)
  for(const y of [8.27,9.02])q.box(0,y,8.57,16.68,.09,.09,steel)
 }
 p.part('pyr',0,13.15,0,19.32,4.26,19.32,roof)
 p.cyl(0,16.37,0,.14,2.9,steel)
 p.part('orb',0,17.71,0,.4,.4,.4,white)
 const corner=p.frame(5.86,0,5.86)
 corner.cyl(0,3.2,0,9.45,9.34,pane)
 for(const y of [.06,3.38,7.48])corner.cyl(0,y,0,9.84,.89,white)
 for(const y of [3,3.72,7.07,7.94,11.12])corner.cyl(0,y,0,10.12,.165,trim)
 for(let j=-1;j<=5;j++){
  const a=j*PI/8,q=corner.frame(4.72*sin(a),0,4.72*cos(a),-a)
  q.box(0,3.45,0,.095,7.1,.14,steel)
  q.cyl(0,9.51,0,.25,3.13,white)
  for(const y of [8.1,10.93])q.cyl(0,y,0,.44,.23,white)
  if(j<5)q.rod(0,9.01,0,1.806,9.01,-.36,.086,steel)
 }
 corner.part('spire',0,12.54,0,10.94,2.76,10.94,wood)
 p.sign(-2.5,3.64,9.19,9.55,.89,'Снежинка','#80382b',white)
 p.box(-1.27,-.91,10.67,14.9,1.8,3.82,'#d4c7b2')
 for(const x of [-6.38,-2.72,1.01]){
  const q=p.frame(x,0,10.85)
  q.cyl(0,1.18,0,.079,2.54,wood)
  q.cyl(0,.78,0,1.2,.126,white)
  q.part('spire',0,2.49,0,3.28,.78,3.28,'#fff8e7')
  for(const s of [-1,1])q.box(.86*s,.31,0,.45,.61,.46,wood)
 }
 for(const x of [-7.93,-4.61,-.86,2.73,5.08]){
  p.part('cup',x,.34,12.14,.83,.77,.83,trim)
  p.part('spire',x,1.68,12.14,.94,2.37,.94,'#355d3c')
 }
}
export function firstEast(art,height){
 art.level('public',870)
 art.identify('ТЦ «Триумф»')
 triumph(art,height)
 art.identify('Снежинка')
 snowCafe(art,height)
 art.identify(null)
}

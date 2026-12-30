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

// «Снежинка», улица Кирова, 1а. Глухие белые ленты и тёмное остекление,
// круглый угол на колоннах и открытая ротонда с медной крышей над ним.
function snowCafe(art,height){
 const p=art.place(-277,height(-287,-620)+.45,-621,PI/2-.11)
 const pane='#33424b',white='#f8fbff',seam='#bfc7cb',blue='#4f9fd3',roof='#6a4438',post='#b9ad98'
 const half=8.7,r=5.2,c=half-r+.9
 const corner=p.frame(c,0,c)
 // Sections of an annulus facing outwards, from the south side to the west.
 function arc(y,h,d,col,{from=-.32,to=PI/2+.32,n=14,deep=.3,lit=0}={}){
  const step=(to-from)/n
  for(let i=0;i<n;i++){
   const a=from+(i+.5)*step,q=corner.frame(0,0,0,-a)
   q.box(0,y,d-deep/2,2*d*Math.tan(step/2)+.02,h,deep,col,0,0,lit)
  }
 }
 // The free edges of the square stop where the rounded corner begins. The
 // upper hall stops earlier and leaves room for the open belvedere.
 const cut=c-r-.2
 const sides=[[0,-half,c],[1,-half,half],[2,-half,half],[3,-c,half]]
 const upper=[[0,-half,cut],[1,-half,half],[2,-half,half],[3,-cut,half]]
 function plate(y,h,inset,col,end=c){
  const a=half-inset
  p.box(0,y,(end-a)/2,2*a,h,end+a,col)
  p.box((end-a)/2,y,0,end+a,h,2*a,col)
 }
 function band(y,h,out,col,lit=0,deep=.3,runs=sides){
  for(const [j,a,b] of runs)
   p.frame(0,0,0,j*PI/2).box((a+b)/2,y,out-deep/2,b-a+(col===white?.02:0),h,deep,col,0,0,lit)
 }
 const base=.1,one=3.55,two=7.45,top=11.3
 // Recessed ground floor behind free-standing columns.
 p.box(-.8,base+1.7,-.8,2*half-3.4,3.5,2*half-3.4,'#4a3a32')
 for(const j of [0,3]){
  const q=p.frame(0,0,0,j*PI/2)
  for(let i=0;i<5;i++){
   const u=-6.4+i*2.55
   q.box(u,base+1.65,half-2.44,2.35,2.9,.1,pane,0,0,1)
   for(const s of [-.6,.6])q.box(u+s,base+1.65,half-2.36,.07,2.9,.08,steel)
   q.box(u,base+3.02,half-2.36,2.5,.12,.1,steel)
  }
 }
 for(const j of [1,2]){
  const q=p.frame(0,0,0,j*PI/2)
  q.box(0,base+1.7,half-.2,2*half-.3,3.5,.4,'#d9d8d2')
  for(let i=-3;i<=3;i++)q.box(i*2.3,base+1.9,half+.02,1.5,1.7,.08,pane,0,0,1)
 }
 for(let i=0;i<5;i++){
  const a=-.1+i*.44
  corner.frame(4.45*sin(a),0,4.45*cos(a),-a).box(0,base+1.6,0,.62,3.6,.62,post)
 }
 for(let i=0;i<4;i++){
  p.box(c-1.6-i*3.7,base+1.6,half-.5,.55,3.6,.55,post)
  p.box(half-.5,base+1.6,c-1.6-i*3.7,.55,3.6,.55,post)
 }
 plate(one-.1,.3,.05,'#dcdedb')
 corner.cyl(0,one-.1,0,2*r-.1,.3,'#dcdedb')
 // First band, dining room, second band, upper hall and the last fascia.
 plate((one+two)/2+.7,two-one+1.4,.35,pane)
 plate((two+top)/2+.6,top-two-1.2,.35,pane,cut)
 corner.cyl(0,(one+two+1.5)/2,0,2*r-.7,two+1.5-one,pane)
 for(const [y,h] of [[one+.65,1.5],[two+.65,1.5]]){
  band(y,h,half+.06,white,0,.42)
  arc(y,h,r+.06,white,{deep:.42})
  for(const v of [-h/2,h/2]){
   band(y+v,.07,half+.1,seam);arc(y+v,.07,r+.1,seam)
  }
 }
 band(top-.35,.85,half+.06,white,0,.42,upper)
 band(top+.1,.08,half+.14,seam,0,.3,upper)
 for(const [y,h,round] of [[(one+two)/2+.67,2.4,1],[two+2.35,1.95,0]]){
  for(const [j,a,b] of round?sides:upper){
   const q=p.frame(0,0,0,j*PI/2),n=Math.round((b-a)/1.55),d=(b-a)/n
   for(let i=0;i<n;i++){
    const u=a+(i+.5)*d
    q.box(u,y,half-.24,d-.06,h,.1,(i+j)%3?pane:'#46565f',0,0,1)
    q.box(u-d/2,y,half-.14,.08,h,.12,'#1f282d')
    if(round&&i%3===0)for(let k=0;k<4;k++)
     q.box(u-d/2,y-h/2+.3+k*.62,half-.1,.62,.24,.16,k%2?white:blue)
   }
   for(let k=1;k<4;k++)q.box((a+b)/2,y-h/2+k*h/4,half-.13,b-a,.05,.08,'#1f282d')
   // White cassettes above and below the ribbon show their joints.
   for(let i=0;i<=n;i++)for(const v of [one+.65,two+.65])
    q.box(a+i*d,v,half+.07,.03,1.45,.03,seam)
  }
  if(!round)continue
  arc(y,h,r-.22,pane,{lit:1,n:14})
  for(let k=1;k<4;k++)arc(y-h/2+k*h/4,.05,r-.12,'#1f282d',{deep:.1})
  for(let i=0;i<=14;i++){
   const a=-.32+i*(PI/2+.64)/14,q=corner.frame(0,0,0,-a)
   q.box(0,y,r-.14,.07,h,.12,'#1f282d')
   for(const v of [one+.65,two+.65])q.box(0,v,r+.07,.03,1.45,.03,seam)
  }
 }
 plate(top-.05,.22,.25,'#80878a',cut)
 for(const [u,w,s] of [[-5,-5,1.6],[-2,-6,1.1],[-6,1,1.3]]){
  p.box(u,top+.7,w,s,1.3,s,'#b6bcbd')
  p.cyl(u,top+1.6,w,.5,.7,steel)
 }
 // Open belvedere: short piers, a white ring and two tiers of copper seams.
 corner.cyl(0,two+1.45,0,2*r-.3,.12,'#cfd1cd')
 for(let i=0;i<8;i++){
  const a=i*PI/4+.2,q=corner.frame(3.75*sin(a),0,3.75*cos(a),-a)
  q.cyl(0,two+2.9,0,.44,2.9,white)
 }
 for(let i=0;i<20;i++){
  const q=corner.frame(0,0,0,i*PI/10)
  q.box(0,two+4.55,r+.12,1.72,.95,.3,white)
  q.box(0,two+4.05,r-.2,1.6,.1,.9,'#dfe1de')
  q.box(0,two+2.15,r-.32,1.55,.05,.05,steel)
  q.box(0,two+1.85,r-.32,1.55,.05,.05,steel)
  q.rod(0,two+5.13,r-.15,0,two+6.42,1.9,.07,'#8a5a49')
 }
 corner.cyl(0,two+4.6,0,2*r-.5,.2,'#e6e7e4')
 corner.part('spire',0,two+6.1,0,2*r-.1,2.1,2*r-.1,roof)
 corner.cyl(0,two+6.45,0,4.2,.6,white)
 corner.part('spire',0,two+7.1,0,4.9,.95,4.9,roof)
 corner.cyl(0,two+7.7,0,.7,.5,steel)
 corner.part('spire',0,two+9,0,.34,2.6,.34,steel)
 for(const y of [8.05,8.7])corner.part('orb',0,two+y,0,.62-(y-8)*.3,.24,.62-(y-8)*.3,steel)
 for(let i=0;i<6;i++){
  const a=i*PI/3
  corner.rod(0,two+8.35,0,.75*cos(a),two+8.6,.75*sin(a),.05,steel)
 }
 // Blue script and the snow crystal stand on the parapet of both streets.
 for(const j of [0,3]){
  const q=p.frame(0,0,0,j*PI/2).frame(j?4.6:-4.6,top+1,half-.5)
  q.sign(0,0,.06,7.2,1.35,'Снежинка',blue,'#e9f1f6',true)
  for(const u of [-3,0,3])q.rod(u,-1,-.4,u,.5,-.05,.06,steel)
  const flake=q.frame(0,1.45,0)
  for(let k=0;k<6;k++){
   const a=k*PI/3,x=.82*cos(a),y=.82*sin(a)
   flake.rod(0,0,0,x,y,0,.12,'#66b4e6',2)
   for(const s of [-1,1])flake.rod(x*.55,y*.55,0,x*.55+.3*cos(a+s*.8),y*.55+.3*sin(a+s*.8),0,.08,'#66b4e6',2)
  }
 }
 p.sign(-3.4,two+.65,half+.13,6.4,.9,'МЕТЕЛИЦА  ХОЛЛ БАР','#253f8e',white,true)
 // Terrace over the river bank, umbrellas, potted thujas and a low wall.
 p.box(.5,-.95,half+1.1,2*half+3,2.1,4.4,'#8f5b4d')
 p.box(half+1.1,-.95,.5,4.4,2.1,2*half+3,'#8f5b4d')
 p.box(.5,.13,half+1.1,2*half+3,.07,4.4,'#cbb7a2')
 p.box(half+1.1,.13,.5,4.4,.07,2*half+3,'#cbb7a2')
 p.box(half+2.6,-.95,half+2.6,1.4,2.1,1.4,'#8f5b4d')
 p.box(half+2.6,.13,half+2.6,1.4,.07,1.4,'#cbb7a2')
 plate(.12,.09,-1,'#cbb7a2',half+1)
 for(let i=0;i<3;i++)p.box(-5.5,-.12-i*.17,half+3.45+i*.34,4,.17+1.2,.36,'#b9a48f')
 for(const [f,sign] of [[p,1],[p.frame(0,0,0,-PI/2),-1]]){
  for(let i=0;i<7;i++){
   const u=sign*(-2.4+i*1.95)
   f.box(u,.72,half+3.2,1.95,.06,.06,'#2c3032')
   f.box(u,.42,half+3.2,1.95,.04,.04,'#2c3032')
   f.box(u-.97,.45,half+3.2,.08,.75,.08,'#2c3032')
   if(i%2)f.part('cup',u,.5,half+2.8,.7,.6,.7,'#a5664a')
   if(i%2)f.part('hedge',u,.95,half+2.8,.72,.5,.72,'#d2495f')
  }
  for(let i=0;i<3;i++){
   const q=f.frame(sign*(-1.2+i*3.6),.16,half+1.4)
   q.cyl(0,1.25,0,.07,2.5,'#d9d5c8')
   q.part('spire',0,2.55,0,3.1,.66,3.1,i%2?'#f4efe2':'#c23a34')
   q.cyl(0,.74,0,.95,.07,'#ede8dc')
   for(let k=0;k<4;k++)q.box(.82*cos(k*PI/2),.3,.82*sin(k*PI/2),.42,.6,.42,'#5b4236')
  }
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

// Eastern end of Lenina. Approximate detailing along the mapped footway.
export function leninGrove(art,height,r,p,b){
 const {PI,atan2,hypot,sin,cos,ceil}=Math
 const lane=r[81][2],pine='#165447',iron='#353a33',sand='#b18e69',cap='#decaa0'
 function site(x,d){
  let i=0
  while(lane[i+2]>x)i+=2
  const slope=(lane[i+3]-lane[i+1])/(lane[i+2]-lane[i]),angle=atan2(slope,1)
  return [x-d*sin(angle),lane[i+1]+slope*(x-lane[i])+d*cos(angle),angle]
 }
 function at(x,d){
  const [u,v,t]=site(x,d)
  return art.place(u,height(u,v),v,t)
 }
 art.level('land',495)
 // The south wall of Kirov's third wing faces the entrance to the grove.
 const [x,z,,,,,u,v]=b[1528][5],w=hypot(u-x,v-z)
 const f=art.place((x+u)/2,height((x+u)/2,(z+v)/2),(z+v)/2,atan2(v-z,u-x))
 const red='#ae5948',ivory='#eee0c7',glass='#405259'
 f.box(0,6.28,.19,w,15.92,.44,ivory)
 for(let j=0;j<4;j++){
  const y=j*3.45
  f.box(0,y+.41,.52,w+.14,.22,.41,red)
  f.box(0,y+.62,.54,w+.28,.18,.45,ivory)
  for(let i=-4;i<=4;i++){
   const q=f.frame(i*w/9,y,.46)
   q.box(-w/18,1.99,0,.28,2.98,.3,red)
   q.box(0,1.59,.08,1.63,1.63,.16,glass)
   q.part('cyl',0,2.4,.08,1.63,.15,1.63,glass,0,0,0,PI/2)
   q.box(0,2.42,.17,1.64,.08,.07,ivory)
   q.box(0,1.96,.18,.089,2.44,.068,ivory)
   q.box(0,.8,.17,2.03,.15,.52,ivory)
   for(const s of [-1,1])q.box(.89*s,1.56,.16,.16,1.74,.2,red)
   for(let k=0;k<7;k++){
    const a=(k+.5)*PI/7
    q.box(.89*cos(a),2.4+.89*sin(a),.16,k===3?.31:.17,.412,.21,red,0,a)
   }
  }
 }
 f.box(0,14.04,.42,w+.57,.38,.97,ivory)
 for(let i=0;i<7;i++){
  const q=at(1296+i*3.97,-3.95)
  q.box(0,.24,0,1.16,.79,.72,'#954736')
  q.box(0,.64,0,1.23,.12,.79,'#b76350')
  q.part('hedge',0,.8,0,1.22,.59,.86,'#547834')
 }
 function fence(start,end,d,kind){
  const n=ceil((end-start)/2.84),color=kind===1?iron:pine
  for(let j=0;j<n;j++){
   const [a,b]=site(start+(end-start)*j/n,d),[c,e]=site(start+(end-start)*(j+1)/n,d)
   const y=height(a,b),dy=height(c,e)-y,L=hypot(c-a,e-b)
   const q=art.place(a,y,b,atan2(e-b,c-a))
   const H=kind===1?2.32:1.66
   for(const t of [.19,H])q.rod(0,t,0,L,t+dy,0,.064,color)
   for(const t of j===n-1?[0,L]:[0]){
    if(kind===1){
     q.box(t,1+t*dy/L,0,.42,3,.42,sand)
     q.box(t,2.55+t*dy/L,0,.55,.14,.55,cap)
    }else q.cyl(t,.74+t*dy/L,0,.098,2.16,color)
   }
   if(kind===2){
    for(let k=0;k<6;k++)for(const s of [0,1]){
     const t=L*k/6
     q.rod(t,.19+dy*t/L+(H-.19)*s,0,t+L/6,.19+dy*(k+1)/6+(H-.19)*(1-s),0,.018,pine)
    }
   }else{
    for(let k=1;k<10;k++)q.cyl(k*L/10,H*.5+.17+dy*k/10,0,.033,H+.02,color)
    for(let k=0;k<8;k++){
     const a=k*PI/4,b=a+PI/4
     q.rod(L/2+.42*cos(a),H*.56+dy/2+.42*sin(a),-.055,L/2+.42*cos(b),H*.56+dy/2+.42*sin(b),-.055,.043,color)
    }
   }
  }
 }
 fence(1291,1322,6.62,0)
 fence(1322,1385,3.46,0)
 fence(1394,1400,3.46,0)
 fence(1408,1435,3.46,0)
 fence(1435,1490,3.52,1)
 fence(1499,1543,3.52,1)
 fence(1465,1543,-5.26,2)
 const lights=[1295,1318,1338,1360,1382,1398,1423,1447,1472,1497,1522,1542]
 for(const x of lights){
  const q=at(x,x<1322?6.1:2.83)
  q.cyl(0,1.92,0,.12,4.39,pine)
  q.cyl(0,.28,0,.33,1.09,pine)
  for(const s of [-1,0,1]){
   const y=s?3.97:4.47
   if(s)q.rod(0,3.14,0,s*.53,y-.21,0,.071,pine)
   q.cyl(s*.53,y-.22,0,.23,.11,pine)
   q.part('orb',s*.53,y,0,.46,.49,.46,'#fff3cc',0,0,2)
   q.part('spire',s*.53,y+.26,0,.61,.23,.61,pine)
  }
 }
 art.level('trees',675)
 for(const side of [-1,1])for(let x=1331+side*2;x<1544;x+=5.34+.53*sin(x)){
  if(side<0&&x>1441&&x<1466||side>0&&[1389,1404,1494].some(k=>Math.abs(x-k)<5.1))continue
  const q=at(x,side*(4.38+.34*sin(x))),H=13+2.17*sin(x*5)
  q.cyl(0,H*.42,0,.44,H*.92,'#684f3d')
  for(let i=0;i<5;i++){
   const w=6.86-i*.97,t=H*.49+i*1.62
   q.part('spire',0,t,0,w,5.48,w,i%2?'#365638':'#3e5c3c',x)
   q.part('hedge',w*.25*cos(i*2),t-.48,w*.23*sin(i*2),w*.75,2.32,w*.65,'#45633a',x+i)
  }
  if(side<0&&(x<1440||x>1477))for(let i=-1;i<=1;i++)at(x+i*1.82,-7.62+sin(x+i)).part('hedge',0,.64,0,3.27,2.47+sin(x),3.61,i?'#496939':'#57743b',x)
 }
 art.level('land')
}

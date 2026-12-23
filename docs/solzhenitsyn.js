// Lenina 16, city.b[1691]. Volumes estimated from the 2025 street views.
// Local x follows the long facade. The corner turret faces the junction.
function mansion(art,h){
 const stone='#d1b786',trim='#e7d3a8',base='#987c5a',glass='#39434b',oak='#563e32',tile='#834539'
 const p=art.place(479.8,h(479.8,-226),-226,.24)
 const pi=Math.PI
 art.level('public',1350)
 art.identify('проспект Ленина 16')
 p.box(0,4.3,0,21,8.6,13.3,stone)
 p.box(0,-.45,0,21.3,3.22,13.6,base)
 p.box(0,1.19,0,21.56,.17,13.78,trim)
 p.box(0,4.89,0,21.36,.16,13.62,trim)
 p.box(0,8.55,0,21.49,.32,13.76,trim)
 for(const s of [-1,1]){
  p.box(0,10.05,s*3.54,21.95,.24,7.83,tile,0,0,0,s*.384)
  const edge=p.frame(10.5*s,0,0,-s*pi/2)
  for(let j=0;j<14;j++)edge.box(0,8.71+j*.2,0,13.4-j*.96,.22,.19,stone)
 }
 p.box(0,11.54,0,22,.21,.26,'#ae684a')
 for(const x of [-5,6]){
  p.box(x,11.18,1.73,.89,2.49,1.1,base)
  p.box(x,12.46,1.73,1.08,.18,1.26,trim)
 }
 function windowAt(q,x,y,arch){
  const top=y+(arch?1.92:2.26)
  q.box(x,(y+top)/2,.041,1.36,top-y,.094,glass,0,0,1)
  q.box(x,y-.09,.1,1.91,.19,.38,trim)
  for(const s of [-1,1])q.box(x+s*.769,(y+top)/2,.111,.17,top-y+.08,.23,trim)
  if(arch){
   q.part('cyl',x,top,.04,1.36,.087,1.36,glass,0,0,1,pi/2)
   for(let j=0;j<8;j++){
    const t=j*pi/8,u=t+pi/8
    q.rod(x+.77*Math.cos(t),top+.77*Math.sin(t),.12,x+.77*Math.cos(u),top+.77*Math.sin(u),.12,.18,trim)
   }
   q.box(x,top+.77,.18,.22,.35,.19,base)
  }else q.box(x,top+.08,.115,1.81,.16,.21,trim)
  q.box(x,top-(arch?0:.56),.116,1.38,.074,.061,oak)
  q.box(x,y+1.11,.117,.075,2.24,.064,oak)
 }
 function pair(q,x){
  windowAt(q,x,1.86,false)
  windowAt(q,x,5.53,true)
 }
 function gable(q){
  q.box(0,3.86,.48,5.49,9.6,1.07,stone)
  q.box(0,.08,.59,5.68,2.09,1.04,base)
  q.box(0,4.89,.68,5.61,.18,.91,trim)
  for(let j=0;j<11;j++)q.box(0,8.69+.192*j,.51,5.49-.5*j,.21,1.04,stone)
  for(const s of [-1,1]){
   q.box(s*1.48,9.71,-.33,3.84,.23,3.36,tile,0,-s*.659)
   q.rod(0,10.8,1.33,s*2.98,8.5,1.33,.14,trim)
   pair(q.frame(0,0,1.02),1.13*s)
  }
  q.part('cyl',0,9.34,1.12,.69,.19,.69,base,0,0,0,pi/2)
  q.part('cyl',0,9.34,1.21,.49,.1,.49,glass,0,0,0,pi/2)
 }
 const front=p.frame(0,0,-6.65,pi),west=p.frame(-10.5,0,0,pi/2)
 gable(front.frame(-6.78,0,0))
 gable(west.frame(2.51,0,0))
 for(const x of [-2.59,.27,3.1])pair(front,x)
 for(const x of [-8.7,-5.89,-3,0,3,5.89,8.7])pair(p.frame(0,0,6.65),x)
 for(const x of [-4.62,-1.57,1.57,4.62])pair(p.frame(10.5,0,0,-pi/2),x)
 pair(west,-1.93)
 const tower=p.frame(-8.51,0,-5.15)
 tower.box(0,4.98,0,5.46,12.02,5.46,'#dcc395')
 tower.box(0,-.16,0,5.67,2.58,5.67,base)
 for(const y of [1.15,4.89,8.86,10.97])tower.box(0,y,0,5.87,.22,5.87,trim)
 tower.box(0,11.18,0,6.41,.23,6.41,oak)
 tower.part('pyr',0,14.45,0,6.32,6.55,6.32,'#5e342d')
 tower.cyl(0,17.95,0,.09,1.1,oak)
 tower.part('orb',0,18.36,0,.28,.28,.28,'#b48342')
 for(const dir of [pi,pi/2]){
  const q=tower.frame(0,0,0,dir).frame(0,0,2.73)
  for(const s of [-1,1])pair(q,s*1.09)
  for(let j=-2;j<=2;j++)q.box(j*.86,9.95,.07,.43,1.16,.16,base)
 }
 art.identify(null)
}

export function solzhenitsyn(art,h,roads){
 mansion(art,h)
 const [x0,z0,x1,z1]=roads[3041][2]
 const a=Math.atan2(z1-z0,x1-x0),slope=(z1-z0)/(x1-x0)
 function point(x,d){
  return [x-d*Math.sin(a),z0+(x-x0)*slope+d*Math.cos(a)]
 }
 function place(x,d){
  const [u,v]=point(x,d)
  return art.place(u,h(u,v),v,a)
 }
 art.level('land',460)
 function fence(start,end,d,color,rail=false){
  const count=Math.ceil((start-end)/1.66)
  for(let j=0;j<count;j++){
   const [x,z]=point(start+(end-start)*j/count,d)
   const [u,v]=point(start+(end-start)*(j+1)/count,d)
   const l=Math.hypot(x-u,z-v),dy=h(u,v)-h(x,z)
   const p=art.place(x,h(x,z),z,a)
   p.box(0,1,0,.121,2.47,.12,color)
   if(rail){
    p.box(l/2,dy/2-.12,0,l+.02,.82,.27,'#a48b74')
    for(const y of [.39,1.88])p.rod(0,y,0,l,y+dy,0,.074,color)
    for(let i=1;i<=9;i++)p.box(l*i/10,1.16+dy*i/10,0,.038,1.76,.04,color)
    p.rod(0,1.89,0,l/2,1.55+dy/2,0,.04,color)
    p.rod(l/2,1.55+dy/2,0,l,1.89+dy,0,.04,color)
   }else{
    p.box(l/2,.91+dy/2,0,l+.03,2.35,.09,color)
    for(let i=1;i<9;i++)p.box(l*i/9,.91+dy/2,-.05,.06,2.35,.065,color)
   }
  }
 }
 fence(456,428,-7.87,'#453d36',true)
 fence(424,404,-7.87,'#453d36',true)
 fence(400,372,-9.11,'#453d36',true)
 fence(455,430,6.71,'#8b5037')
 fence(404,390,6.71,'#a9a9a3')
 art.level('trees',660)
 for(const x of [454,447,442,429,424,417,409,402,395,388,379,372]){
  const p=place(x,x<402?-10.74:-9.84)
  const y=9+x%5
  p.cyl(0,2.48,0,.42,5.34,'#583e32')
  for(let j=0;j<6;j++){
   const d=(6.5-j*.86)*y/12
   p.part('spire',0,y*(.33+.106*j),0,d,y*.39,d,j%2?'#254c3d':'#305941')
  }
 }
 for(const x of [458,451,442,436,430,422,414,407,401,396,391,384,375,368,361]){
  const p=place(x,5.4+.35*Math.sin(x))
  p.cyl(0,2.48,0,.37,5.36,'#644d39')
  for(const s of [-1,1]){
   p.rod(0,2.41,0,s*1.84,6.04,s*.73,.24,'#574237')
   p.part('hedge',s*1.66,6.81+x%3,s*.75,6.56,6.97,6.62,s<0?'#426333':'#52783c')
  }
  p.part('hedge',0,9+x%3,0,6.21,6.5,6.29,'#608244')
  if(x>=414||x<=391)p.part('hedge',0,.68,.55,9.96,1.61,1.94,'#496d31')
 }
 art.level('land')
}

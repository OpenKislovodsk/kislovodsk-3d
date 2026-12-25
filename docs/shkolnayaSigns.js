// Roadside details visible on the 2025 panoramas of Shkolnaya.
export function schoolSigns(art,height){
 const red='#bb3730',white='#f4f0e6',ink='#242627',steel='#737776'
 art.level('land',340)
 for(const [x,z,yaw] of [[1086.04,-2791.32,2.156],[1178.91,-2724.69,2.201]]){
  const sign=art.place(x,height(x,z),z,yaw)
  sign.cyl(0,1.31,0,.063,2.73,steel)

  // The lower plate is a round 40 km/h sign.
  sign.part('cyl',0,1.77,.051,.58,.038,.58,red,0,0,0,Math.PI/2)
  sign.part('cyl',0,1.77,.079,.481,.035,.481,white,0,0,0,Math.PI/2)
  sign.sign(0,1.77,.1,.33,.27,'40',ink,white,true)

  // Build the triangular warning plate and the hump pictogram in shallow layers.
  for(let row=0;row<20;row++){
   const y=2.12+row*.028
   sign.box(0,y,.048,.674-row*.033,.029,.044,red)
   if(row>=3&&row<=14)sign.box(0,y,.077,.455-(row-3)*.034,.029,.023,white)
  }
  for(const [offset,width] of [[0,.26],[.018,.16],[.036,.12],[.054,.076]]){
   sign.box(0,2.237+offset,.094,width,.019,.012,ink)
  }
 }

 // Low, open railing on the right verge before the eastern bend.
 const dx=93,dz=65,length=Math.hypot(dx,dz),angle=Math.atan2(dz,dx)
 const startX=1737-dz/length*3.55,startZ=-2323.8817+dx/length*3.55
 const startY=height(startX,startZ)
 const rail=art.place(startX,startY,startZ,angle)
 const bays=7,spacing=2.45
 for(let i=0;i<=bays;i++){
  const s=i*spacing
  const y=height(startX+s*dx/length,startZ+s*dz/length)-startY
  rail.box(s,y+.39,0,.041,.78,.041,steel)
  if(i===bays)continue
  const next=height(startX+(s+spacing)*dx/length,startZ+(s+spacing)*dz/length)-startY
  rail.rod(s,y+.77,0,s+spacing,next+.77,0,.043,steel)
  rail.rod(s,y+.2,0,s+spacing,next+.2,0,.027,steel)
  const mid=(y+next)/2
  for(const side of [-1,1]){
   const outer=side===1?s:s+spacing
   const outerY=side===1?y:next
   rail.rod(outer,outerY+.48,0,s+spacing/2,mid+.665,0,.022,steel)
   rail.rod(outer,outerY+.48,0,s+spacing/2,mid+.295,0,.022,steel)
  }
 }
 westernSchoolApproaches(art,height)
 art.level('land')
}

// School approaches visible between Zheleznodorozhnaya and Fomenko.
const schoolFrontage=[487,-3063,548,-3048,582,-3041,684,-3027,718,-3016,750,-3002,795,-2981,880,-2941]
function schoolVerge(x,offset){
 let i=2
 while(i+2<schoolFrontage.length&&x>schoolFrontage[i])i+=2
 const x0=schoolFrontage[i-2],z0=schoolFrontage[i-1]
 const dx=schoolFrontage[i]-x0,dz=schoolFrontage[i+1]-z0
 const len=Math.hypot(dx,dz)
 return [x-offset*dz/len,z0+(x-x0)*dz/dx+offset*dx/len,Math.atan2(dz,dx)]
}
function westernSchoolApproaches(art,height){
 const steel='#a4aaa7',fluorescent='#c4d844',red='#bc3731',white='#f5f3e9',ink='#272c29'
 for(const [x,warning,detail] of [[515,'children','40'],[578,'children','↑ 100 м ↑'],[717,'hump','20']]){
  const [u,v,yaw]=schoolVerge(x,3.78),p=art.place(u,height(u,v),v,yaw+Math.PI/2)
  p.cyl(0,1.34,0,.064,2.73,steel)
  p.box(0,2.37,.047,.75,.73,.038,fluorescent)
  for(let row=0;row<20;row++){
   const y=2.12+row*.027
   p.box(0,y,.073,.65-row*.032,.028,.02,red)
   if(row>=3&&row<=14)p.box(0,y,.086,.438-(row-3)*.033,.028,.01,white)
  }
  if(warning==='children'){
   for(const [shift,y] of [[-.072,2.272],[.07,2.317]]){
    p.part('orb',shift,y+.064,.102,.044,.043,.018,ink)
    p.rod(shift,y+.04,.102,shift-.018,y-.031,.102,.022,ink)
    p.rod(shift-.007,y+.016,.102,shift+.034,y+.02,.102,.018,ink)
    p.rod(shift-.018,y-.029,.102,shift+.018,y-.073,.102,.017,ink)
    p.rod(shift-.018,y-.029,.102,shift-.044,y-.076,.102,.017,ink)
   }
  }else{
   for(const [lift,width] of [[0,.25],[.016,.17],[.033,.12],[.049,.077]])p.box(0,2.237+lift,.1,width,.017,.012,ink)
  }
  if(detail==='↑ 100 м ↑'){
   p.sign(0,1.85,.071,.65,.225,detail,ink,white,true)
  }else{
   p.box(0,1.78,.047,.68,.66,.036,fluorescent)
   p.part('cyl',0,1.78,.07,.54,.025,.54,red,0,0,0,Math.PI/2)
   p.part('cyl',0,1.78,.09,.45,.022,.45,white,0,0,0,Math.PI/2)
   p.sign(0,1.78,.106,.31,.25,detail,ink,white,true)
  }
 }

 for(const side of [-1,1]){
  const [x,z,angle]=schoolVerge(778,side*3.22)
  const p=art.place(x,height(x,z),z,angle+side*Math.PI/2)
  p.cyl(0,1.19,0,.057,2.38,steel)
  p.box(0,2.18,.044,.66,.66,.038,fluorescent)
  p.box(0,2.18,.073,.526,.526,.018,'#2865a2')
  for(let row=0;row<15;row++)p.box(0,2.002+row*.024,.089,.416-row*.027,.025,.009,white)
  p.part('orb',.028,2.241,.102,.059,.059,.019,ink)
  p.rod(.014,2.203,.103,-.028,2.129,.103,.033,ink)
  p.rod(-.01,2.178,.103,-.075,2.141,.103,.021,ink)
  p.rod(-.01,2.178,.103,.068,2.156,.103,.021,ink)
  p.rod(-.028,2.131,.103,-.075,2.063,.103,.025,ink)
  p.rod(-.028,2.131,.103,.053,2.068,.103,.025,ink)
 }

 // Keep open gaps at the gates, the crossing, and the junction with the lane.
 const sections=[[569,578,3.04],[581,620,3.04],[632,652,3.04],[577,588,-3.05],
  [604,615,-3.05],[638,652,-3.05],[741,766,3.04],[793,822,-3.05]]
 for(const [from,to,offset] of sections){
  const count=Math.round((to-from)/2.45)
  for(let i=0;i<count;i++){
   const a=schoolVerge(from+(to-from)*i/count,offset)
   const b=schoolVerge(from+(to-from)*(i+1)/count,offset)
   const y=height(a[0],a[1]),rise=height(b[0],b[1])-y
   const dx=b[0]-a[0],dz=b[1]-a[1],span=Math.hypot(dx,dz)
   const r=art.place(a[0],y,a[1],Math.atan2(dz,dx))
   r.box(0,.41,0,.047,.82,.047,steel)
   r.rod(0,.8,0,span,.8+rise,0,.038,steel)
   r.rod(0,.18,0,span,.18+rise,0,.022,steel)
   r.rod(0,.23,0,span,.74+rise,0,.023,steel)
   r.rod(0,.74,0,span,.23+rise,0,.023,steel)
   if(i===count-1)r.box(span,.41+rise,0,.047,.82,.047,steel)
  }
 }
}

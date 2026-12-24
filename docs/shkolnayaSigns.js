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
 art.level('land')
}

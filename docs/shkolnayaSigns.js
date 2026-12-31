// Roadside details visible on the 2025 panoramas of Shkolnaya.
import {roadSign} from './road-signs.js?v=1'
export function schoolSigns(art,height){
 const red='#bb3730',white='#f4f0e6',ink='#242627',steel='#737776'
 art.level('land',340)
 for(const [x,z,yaw] of [[1086.04,-2791.32,2.156],[1178.91,-2724.69,2.201]]){
  const sign=art.place(x,height(x,z),z,yaw)
  sign.cyl(0,1.31,0,.063,2.73,steel)

  roadSign(sign,'limit40',1.77,.05,.6)

  roadSign(sign,'hump',2.39,.05,.76)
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
  roadSign(p,warning==='children'?'childrenBright':'humpBright',2.4,.05,.76)
  if(detail==='↑ 100 м ↑'){
   p.sign(0,1.85,.071,.65,.225,detail,ink,white,true)
  }else{
   roadSign(p,'limit'+detail,1.73,.05,.58)
  }
 }

 for(const side of [-1,1]){
  const [x,z,angle]=schoolVerge(778,side*3.22)
  const p=art.place(x,height(x,z),z,angle+side*Math.PI/2)
  p.cyl(0,1.19,0,.057,2.38,steel)
  roadSign(p,'crossingBright',2.18,.05,.68)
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

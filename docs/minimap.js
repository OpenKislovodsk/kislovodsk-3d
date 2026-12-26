import {drawElbrus,inElbrus} from './elbrus-places.js?v=4'
import {localityAt,streetAt,withLocality} from './locality.js?v=5'
import {distance,language} from './language.js?v=2'
// Ground speed in km/h, altitude and visible radius in metres.
export const mapRadius=(speed,agl)=>Math.min(8500,75+3.45*Math.max(0,speed)+1.15*Math.max(0,agl-3))

// North-up cache. Only rotate and crop it between neighbourhood changes.
export function miniMap(canvas,city,data,mountainRoads,waterfalls=[],streamsInWest=[],elbrusMap){
 const streets=[...data.r,...(mountainRoads||[])].filter(([width,name])=>name&&width>=3)
 const pad=canvas.closest('#cameraPad')
 let nearby=[],street='',labelX,labelZ,labelYaw,nearX,nearZ
 const streams=waterfalls.map(line=>line.flat())
 const ctx=canvas.getContext('2d'),tile=document.createElement('canvas')
 tile.width=tile.height=640
 const g=tile.getContext('2d')
 const {abs,sin,cos,hypot,max,min}=Math
 let cx,cz,scale,radius,last=-Infinity,previous
 const bounds=new WeakMap()
 function overlaps(p,x,z,r){
  let b=bounds.get(p)
  if(!b){
   b=[Infinity,Infinity,-Infinity,-Infinity]
   for(let i=0;i<p.length;i+=2){
    b[0]=min(b[0],p[i]);b[1]=min(b[1],p[i+1])
    b[2]=max(b[2],p[i]);b[3]=max(b[3],p[i+1])
   }
   bounds.set(p,b)
  }
  return b[0]<=x+r&&b[1]<=z+r&&b[2]>=x-r&&b[3]>=z-r
 }
 function paint(x,z,zoom){
  cx=x;cz=z;scale=zoom
  g.setTransform(zoom,0,0,zoom,320-x*zoom,320-z*zoom)
  const r=320/zoom
  g.fillStyle='#414f54'
  g.fillRect(x-r-1,z-r-1,2*r+2,2*r+2)
  if(elbrusMap?.image&&inElbrus(x,z))drawElbrus(g,elbrusMap.image)
  g.lineJoin=g.lineCap='round'
  function layer(rows,index,color,width=0){
   g.beginPath()
   for(const row of rows){
    const p=index<0?row:row[index]
    if(!p?.length)continue
    if(index===5&&(zoom<.24||abs(p[0]-x)>r+120||abs(p[1]-z)>r+120))continue
    if(index!==5&&!overlaps(p,x,z,r+10))continue
    g.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
    if(!width)g.closePath()
   }
   if(width){
    g.strokeStyle=color;g.lineWidth=max(width,1.8/zoom);g.stroke()
   }else{g.fillStyle=color;g.fill()}
  }
  layer(city.woods,0,'#38695c')
  layer(data.g,-1,'#52836a')
  layer(data.lake,-1,'#49add1')
  layer(data.w,1,'#49add1',9)
  layer(streams,-1,'#49add1',9)
  layer(streamsInWest.filter(([name])=>name),2,'#49add1',7)
  layer(city.b,5,'#758084')
  if(zoom>.32)layer(data.p,2,'#acbeaa',2.4)
  else layer(data.p.filter(([,name])=>/ущелье|Медовые водопады/i.test(name)),2,'#acbeaa',2.4)
  layer(data.t,-1,'#b8bac3',2.1)
  layer(data.r,2,'#f8f6e8',6)
  if(mountainRoads)layer(mountainRoads,2,'#ffce7e',6.6)
  g.beginPath()
  for(const [w,,p] of data.r)if(w>=6&&overlaps(p,x,z,r+10)){
   g.moveTo(p[0],p[1])
   for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
  }
  g.lineWidth=max(9,4/zoom);g.strokeStyle='#ffce7e';g.stroke()
 }
 function currentStreet(x,z,yaw){
  if(labelX!==undefined&&hypot(x-labelX,z-labelZ)<1&&abs(yaw-labelYaw)<.08)return
  labelX=x;labelZ=z;labelYaw=yaw
  if(nearX===undefined||hypot(x-nearX,z-nearZ)>40){
   nearX=x;nearZ=z
   nearby=streets.filter(([,,line])=>overlaps(line,x,z,65))
  }
  street=streetAt(nearby,x,z,0,yaw,street)
  return withLocality(street,localityAt(x,z))
 }
 return (t,x,z,yaw,speed,agl,driver)=>{
  if(t-last<60||pad.classList.contains('tripFolded'))return
  const goal=mapRadius(speed,agl)
  const blend=-Math.expm1(-(t-last)/(goal>radius?390:850))
  radius=!radius||abs(goal-radius)<.5?goal:radius+(goal-radius)*blend
  last=t
  const zoom=160/radius
  if(!scale||abs(zoom/scale-1)>.25||hypot(cx-x,cz-z)*scale>98)paint(x,z,zoom)
  if(driver?.show){
   const name=currentStreet(driver.x,driver.z,yaw)
   if(name!==undefined)driver.show(name)
  }else labelX=undefined
  const route=driver?.route,trail=driver?.trail
  if(previous&&previous[0]===x&&previous[1]===z&&previous[2]===yaw&&previous[3]===zoom&&previous[4]===route)return
  previous=[x,z,yaw,zoom,route]
  ctx.setTransform(1,0,0,1,160,160)
  ctx.save();ctx.rotate(yaw);ctx.scale(zoom/scale,zoom/scale)
  ctx.drawImage(tile,(cx-x)*scale-320,(cz-z)*scale-320)
  if(trail){
   ctx.beginPath()
   for(const [u,v] of trail.points)ctx.lineTo((u-x)*scale,(v-z)*scale)
   ctx.lineWidth=4*scale/zoom;ctx.strokeStyle='#ffce7e';ctx.stroke()
  }
  if(route?.parts.length){
   const {parts,cursor,along}=route
   let i=cursor
   while(i>0&&parts[i].start>along-radius*1.5)i--
   ctx.beginPath()
   ctx.moveTo((parts[i].a.x-x)*scale,(parts[i].a.z-z)*scale)
   for(;i<parts.length&&parts[i].start<along+radius*1.5;i++){
    const {b}=parts[i]
    ctx.lineTo((b.x-x)*scale,(b.z-z)*scale)
   }
   ctx.lineCap=ctx.lineJoin='round'
   for(const [width,color] of [[13,'#102d44'],[8,'#36e2ff']]){
    ctx.lineWidth=width*scale/zoom
    ctx.strokeStyle=color
    ctx.stroke()
   }
   const {b}=parts.at(-1)
   ctx.beginPath()
   ctx.arc((b.x-x)*scale,(b.z-z)*scale,10*scale/zoom,0,Math.PI*2)
   ctx.fillStyle='#ffb839';ctx.fill()
   ctx.strokeStyle='white';ctx.lineWidth=3*scale/zoom;ctx.stroke()
  }
  ctx.restore()
  const dot=(u,v,r,color)=>{
   ctx.beginPath();ctx.arc(u,v,r,0,2*Math.PI);ctx.fillStyle=color;ctx.fill()
  }
  const u=133*sin(yaw),v=-133*cos(yaw)
  dot(u,v,19,'#162731')
  ctx.textAlign='center';ctx.fillStyle='white';ctx.font='bold 24px sans-serif'
  ctx.fillText(({ru:'С',en:'N',zh:'北',tr:'K'})[language],u,v+8)
  // A fixed physical length changes smoothly on screen until the next 1/2/5 step.
  const unit=10**Math.floor(Math.log10(radius*.6))
  const metres=unit*(radius*.6/unit>=5?5:radius*.6/unit>=2?2:1)
  const width=metres*zoom,y=v>86&&abs(u)<90?-100:103
  ctx.fillStyle='#13242fe6'
  ctx.fillRect(-53,y-20,106,42)
  ctx.font='600 21px sans-serif';ctx.fillStyle='white'
  ctx.fillText(metres>=1000?distance(metres/1000,'км'):distance(metres,'м'),0,y+1)
  ctx.fillRect(-width/2,y+11,width,3)
  for(const x of [-width/2,width/2-3])ctx.fillRect(x,y+5,3,7)
  ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(17,18);ctx.lineTo(0,11);ctx.lineTo(-17,18);ctx.closePath()
  ctx.lineJoin='round';ctx.lineWidth=10;ctx.strokeStyle='#152a35';ctx.stroke()
  ctx.lineWidth=4;ctx.strokeStyle='white';ctx.stroke()
  ctx.fillStyle='#00deed';ctx.fill()
 }
}

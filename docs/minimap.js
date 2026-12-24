// North-up cache. Only rotate and crop it between neighbourhood changes.
export function miniMap(canvas,city,data){
 const ctx=canvas.getContext('2d'),tile=document.createElement('canvas')
 tile.width=tile.height=640
 const g=tile.getContext('2d')
 const {abs,sin,cos,hypot,max,min}=Math
 let cx,cz,scale,last=-Infinity,previous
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
  layer(city.b,5,'#758084')
  if(zoom>.32)layer(data.p,2,'#acbeaa',2.4)
  layer(data.r,2,'#f8f6e8',6)
  g.beginPath()
  for(const [w,,p] of data.r)if(w>=6&&overlaps(p,x,z,r+10)){
   g.moveTo(p[0],p[1])
   for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
  }
  g.lineWidth=max(9,4/zoom);g.strokeStyle='#ffce7e';g.stroke()
 }
 return (t,x,z,yaw,speed,agl)=>{
  if(t-last<60||canvas.parentElement.classList.contains('tripFolded'))return
  last=t
  const zoom=160/min(4200,max(105,4*speed,agl*.75))
  if(!scale||abs(zoom/scale-1)>.25||hypot(cx-x,cz-z)*scale>145)paint(x,z,zoom)
  if(previous&&previous[0]===x&&previous[1]===z&&previous[2]===yaw&&previous[3]===scale)return
  previous=[x,z,yaw,scale]
  ctx.setTransform(1,0,0,1,160,160)
  ctx.save();ctx.rotate(yaw)
  ctx.drawImage(tile,(cx-x)*scale-320,(cz-z)*scale-320)
  ctx.restore()
  const dot=(u,v,r,color)=>{
   ctx.beginPath();ctx.arc(u,v,r,0,2*Math.PI);ctx.fillStyle=color;ctx.fill()
  }
  const u=133*sin(yaw),v=-133*cos(yaw)
  dot(u,v,19,'#162731')
  ctx.textAlign='center';ctx.fillStyle='white';ctx.font='bold 24px sans-serif'
  ctx.fillText('С',u,v+8)
  ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(17,18);ctx.lineTo(0,11);ctx.lineTo(-17,18);ctx.closePath()
  ctx.lineJoin='round';ctx.lineWidth=10;ctx.strokeStyle='#152a35';ctx.stroke()
  ctx.lineWidth=4;ctx.strokeStyle='white';ctx.stroke()
  ctx.fillStyle='#00deed';ctx.fill()
 }
}

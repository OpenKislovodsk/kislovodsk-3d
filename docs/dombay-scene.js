import * as T from './three.module.min.js'
import {liftNetwork,cablePoint,offset} from './dombay-lifts.js?v=21200'

const steel='#4b5860',snow='#e9e8db',wood='#89573c',red='#bc3428',glass='#315569'
const coats=['#e9ac32','#c53928','#428692','#395680','#ee7851','#334650']

function passenger(box,x,y,z,i,seated){
 const jacket=coats[i%coats.length]
 box(x,y+.38,z,.39,.64,.43,jacket)
 box(x,y+.83,z,.24,.26,.24,'#e2af88')
 box(x,y+.965,z,.27,.14,.27,i%2?'#363d45':'#e4e7e2')
 for(const side of [-1,1]){
  box(x+.06,y+.35,z+side*.25,.18,.51,.135,jacket)
  box(x+(seated?.23:0),y-.08,z+side*.108,seated?.49:.17,.19,.18,'#273645')
  box(x+(seated?.44:0),y-.39,z+side*.108,.15,.51,.16,'#273645')
  box(x+(seated?.49:.04),y-.67,z+side*.108,.29,.14,.17,'#21252c')
 }
}

function terminal(art,station,height){
 const {x,z,y,angle,line,end}=station
 const f=art.place(x,y,z,angle)
 const color=line.color??[red,'#265a81','#c08731'][line.i]
 const title=(line.title??'ДОМБАЙ '+(line.i+1))+'   ·   '+station.level+' М'
 art.level('public',2400)
 art.identify(title)
 const base=Math.min(...[-10,8].flatMap(u=>[-8,8].map(v=>{
  const p=offset(station,u,v)
  return height(p.x,p.z)
 })))
 f.box(-1,(base-y-1)/2,0,18,y-base+1,16,'#99978c')
 f.box(-1,-.09,0,18,.18,16,'#c1b9a8')
 f.box(-1,6.4,0,18.6,.4,16.7,steel)
 f.box(-1,6.75,0,18.7,.35,16.8,color)
 f.box(-1,6.98,0,18.9,.12,17,snow)
 for(const side of [-1,1]){
  f.box(-1,6.17,side*7.95,18.4,.1,.1,'#ffe69f',0,0,2)
  for(const u of [-8,-4,0,4,7])f.box(u,6.11,side*5.4,2.6,.09,.19,'#fff6d8',0,0,1)
 }
 for(let i=0;i<5;i++)f.box(-9.08,3.94,i*2.9-5.8,.11,2.15,2.72,glass,0,0,2)
 for(const side of [-1,1]){
  for(const u of [-9,-4,2,7.5])f.box(u,3.2,side*7.6,.34,6.4,.37,steel)
  f.frame(-1,6.68,side*8.42,side===1?0:Math.PI).sign(0,0,0,12,1.08,title,'#fff',color,true)
  f.box(-6,3.05,side*2.65,7,.5,.52,steel)
  f.box(-6,5.6,side*2.65,7,.34,.55,steel)
  for(const u of [-6,-4,-2,0,2,4,6]){
   f.box(u,.54,side*4.86,.08,1.08,.08,steel)
   if(u!==0)f.box(u-1,1.04,side*4.86,2,.08,.09,steel)
  }
  f.box(0,.018,side*4.12,15,.035,.16,'#f4b739')
 }
 f.box(-9.38,3.2,0,.5,6.4,15.6,snow)
 f.box(-7.66,1.9,0,3.2,3.8,3.6,wood)
 f.box(-6,2.3,0,.1,1.6,3.4,glass,0,0,2)
 f.box(-1,5.64,0,.68,.54,6.2,steel)
 f.box(-1,5.2,0,1.1,.32,5.4,'#364046')
 f.box(-5,5.62,0,7.4,.24,.5,steel)
 f.box(-1,6.1,0,16,.4,1.6,steel)
 f.box(-4.9,.8,0,.12,1.6,7.6,steel)
 f.box(-1,.68,0,2,1.36,1.5,steel)
 f.box(0,3.8,6.4,.19,1.1,2.8,color)
 f.frame(0,0,6.4,-Math.PI/2).sign(0,3.8,.102,2.7,1,(end?'↓  ':'↑  ')+(line.region==='arkhyz'?line.i+1:line.id),'#fff',color)
 art.identify(null)
}

function towers(art,line,height){
 art.level('land',4900)
 const f=art.place(line.x,0,line.z,line.angle)
 for(const {s,y} of line.poles.slice(1,-1)){
  const point=offset(line,s,0),base=height(point.x,point.z)
  f.cyl(s,(base+y)/2,0,.76,y-base,steel)
  f.cyl(s,base+.42,0,1.8,.91,'#aaa99d')
  f.box(s,y-.5,0,.61,.54,6.9,steel)
  for(const side of [-1,1]){
   f.rod(s,y-2,0,s,y-.52,side*2.7,.16,steel)
   f.box(s,y-.27,side*2.65,3.3,.3,.36,steel)
   for(let j=-3;j<=3;j++)f.box(s+j*.46,y-.16,side*2.65,.39,.34,.44,'#272f34')
  }
 }
 for(let i=1;i<line.poles.length;i++){
  const a=line.poles[i-1],b=line.poles[i],n=Math.ceil((b.s-a.s)/16)
  let s=a.s,y=a.y
  for(let j=1;j<=n;j++){
   const u=a.s+(b.s-a.s)*j/n,h=cablePoint(line,u,1).y
   for(const side of [-2.65,2.65])f.rod(s,y,side,u,h,side,.075,'#282d30')
   s=u;y=h
  }
 }
}

function transfer(art,path){
 art.level('public',1900)
 const f=art.place(path.x,0,path.z,path.angle)
 const step=path.length/(path.heights.length-1)
 for(let i=1;i<path.heights.length;i++){
  const a=path.heights[i-1],b=path.heights[i],x=step*i
  f.box(x-step/2,(a+b)/2-.08,0,Math.hypot(step,b-a)+.02,.16,3.1,wood,0,Math.atan2(b-a,step))
  for(const side of [-1.5,1.5]){
   f.box(x,b+.45,side,.09,1.05,.09,steel)
   f.rod(x-step,a+.94,side,x,b+.94,side,.09,steel)
  }
 }
}

// Each line has a single dynamic draw call. The occupied carriage follows
// the same cable as the other passengers, including the terminal approach.
function carriages(group,line){
 const parts=[]
 const box=(...shape)=>parts.push(shape)
 const cabin=line.kind!=='chair_lift',width=cabin?2.2:line.capacity*.49
 box(0,-.55,0,.11,1.1,.11,steel)
 box(0,-.04,0,.48,.19,.18,'#27292b')
 if(cabin){
  box(0,-1.36,0,2.1,.26,2.22,line.color??red)
  box(0,-3.46,0,2.06,.43,2.2,line.color??red)
  box(0,-3.07,0,2.1,.42,2.24,snow)
  box(0,-3.27,0,2.14,.085,2.25,steel)
  box(0,-1.52,0,2.04,.06,2.18,steel)
  for(const side of [-1,1]){
   box(0,-3.43,side*1.14,1.91,.06,.024,steel)
   box(0,-2.38,side*1.11,.042,1.57,.075,steel)
   box(0,-2.81,side*1.11,2.03,.07,.085,steel)
   box(side*1.02,-2.38,0,.075,1.57,.042,steel)
   box(side*1.02,-2.81,0,.085,.07,2.03,steel)
  }
  for(const side of [-1,1]){
   box(side*1.01,-2.23,0,.05,1.32,2.14,glass)
   box(0,-2.23,side*1.08,2.04,1.32,.05,glass)
   box(0,-2.3,side*1.11,.08,1.6,.09,steel)
   for(const u of [-1,1])box(u*.97,-2.16,side*1.04,.14,1.7,.14,steel)
  }
 }else{
  box(-.16,-3.27,0,.68,.14,width,'#242e36')
  box(-.48,-2.92,0,.13,.75,width,'#2f4656')
  box(.4,-2.86,0,.08,.09,width,steel)
  box(.39,-3.91,0,.18,.08,width,steel)
  box(0,-1.26,0,.17,.12,width,steel)
  for(const side of [-1,1]){
   box(-.41,-2.23,side*width/2,.08,2.03,.08,steel)
   box(.41,-3.38,side*width/2,.08,1.05,.08,steel)
  }
 }
 const body=parts.length
 if(!cabin)for(let j=0;j<line.capacity;j++){
  passenger(box,-.17,-3.06,(j-(line.capacity-1)/2)*.49,j+line.i,true)
 }
 // Keep the window frames and safety bar in the passenger view.
 const interior=[]
 const inside=(...shape)=>interior.push(shape)
 if(cabin){
  inside(0,-1.36,0,2.1,.26,2.22,line.color??red)
  inside(0,-3.46,0,2.06,.43,2.2,line.color??red)
  for(const side of [-1,1]){
   inside(side*1.01,-3.07,0,.09,.42,2.24,snow)
   inside(0,-3.07,side*1.08,2.06,.42,.09,snow)
   for(const u of [-1,1])inside(u*.97,-2.16,side*1.04,.14,1.7,.14,steel)
  }
 }else{
  inside(.48,-2.89,0,.08,.1,width,steel)
  inside(.48,-3.91,0,.18,.08,width,steel)
  inside(-.44,-2.94,0,.12,.7,width,steel)
  for(const side of [-1,1])inside(.48,-3.4,side*width/2,.08,1.05,.08,steel)
 }

 const n=line.kind==='cable_car'?1:Math.ceil(line.length/(cabin?95:64))
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),(2*n+1)*parts.length)
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.frustumCulled=false
 group.add(mesh)
 const part=new T.Object3D(),tint=new T.Color()
 return (time,ride,external)=>{
  let index=0
  function place(point,dir,occupied,shapes=parts){
   const angle=line.angle+(dir===1?0:Math.PI),cos=Math.cos(angle),sin=Math.sin(angle)
   part.rotation.y=-angle
   for(let i=0;i<(occupied?shapes.length:body);i++){
    const [x,y,z,w,h,d,color]=shapes[i]
    part.position.set(point.x+x*cos-z*sin,point.y+y,point.z+x*sin+z*cos)
    part.scale.set(w,h,d)
    part.updateMatrix()
    mesh.setMatrixAt(index,part.matrix)
    mesh.setColorAt(index++,tint.set(color))
   }
  }
  for(const dir of [-1,1])for(let i=0;i<n;i++){
   const phase=(i/n+time*(line.speed??[5,4.8,1.6][line.i])/line.length)%1
   const t=line.kind==='cable_car'?1-Math.abs(1-phase*2):phase
   const s=line.length*(dir===1?t:1-t)
   if(ride?.station.line===line&&dir===ride.station.direction&&Math.abs(ride.distance-t*line.length)<28)continue
   place(cablePoint(line,s,dir),dir,i%3!==0)
  }
  if(ride?.station.line===line){
   const outside=external&&ride.distance>14&&ride.lineRemaining>14
   if(outside)place(ride.position,ride.station.direction,true)
   else place(ride.position,ride.station.direction,true,interior)
  }
  mesh.count=index
  mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
 }
}

export function buildDombay(art,road,height,lines){
 const network=liftNetwork(height,lines)
 for(const a of network.ends)terminal(art,a,height)
 for(const path of network.walks)transfer(art,path)
 const group=new T.Group()
 road.add(group)
 const animate=network.lines.map(line=>{
  towers(art,line,height)
  return carriages(group,line)
 })
 const update=(time,ride,external)=>animate.forEach(fn=>fn(time,ride,external))
 update(0)
 return {...network,update}
}

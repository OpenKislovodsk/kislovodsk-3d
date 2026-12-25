import {line,bridges,gravel} from './jily-road.js?v=4'

export const routeName='Дорога на Джилы-Су'
export const road=[6.6,routeName,line.flatMap(([x,z])=>[x,z])]
export const south=52900, west=-18400
export function inHighlands(x,z){
 return z>6250&&z<=south&&x>=west&&x<=0
}
export function inMap(x,z){
 return x>=-11360&&x<=6820&&z>=-7300&&z<=6250||inHighlands(x,z)
}
export function clampMap(x,z){
 if(z>6250&&x<=0)return [Math.max(west,x),Math.min(south,z)]
 return [Math.max(-11360,Math.min(6820,x)),Math.max(-7300,Math.min(6250,z))]
}
export const stops=[
 [0,routeName,1150,1.18,'Кисловодск Джилы Су трасса Шоссейная'],
 [246,'Кичи-Балык',690,.72,'Кичмалка мост'],
 [978,'Вид на Эльбрус · Шаджатмаз',1100,.62,'Плато Шаджатмаз'],
 [1274,'Долина нарзанов',890,.68,'Хасаут мост'],
 [2844,'Ущелье Харбас',870,.71,'Виадук Харбас'],
 [4088,'Серпантин над Малкой',1250,.8,'Малка перевал'],
 [4431,'Мост через Малку',620,.72,'Малка'],
 [4774,'Джилы-Су',850,.6,'Джилы Су Джилы-Су урочище Эльбрус']
]
export function registerJily(places,atlas){
 for(const [index,name,r,p,alias] of stops){
  const [x,z]=line[index],i=places.length
  const [ax,az]=line[Math.max(0,index-12)], [bx,bz]=line[Math.min(line.length-1,index+12)]
  const a=index===4774?2.74:Math.atan2(ax-bx,az-bz)
  places.push([name,x,z,atlas?'sight':'pin',null,alias])
  if(!atlas)continue
  const code='jily-'+index
  const rec={code,i,n:name,x,z,r,a,p,k:'sight',alias,top:3}
  atlas.keys.set(code,rec)
  atlas.index.set(i,rec)
  atlas.records.push(rec)
 }
}

const cell=(x,z)=>Math.floor(x/100)*1024+Math.floor(z/100)
const segments=new Map()
const approach=[]
function indexRoad(points){
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i]
  for(let a=Math.floor((Math.min(x,u)-8)/100);a<=Math.floor((Math.max(x,u)+8)/100);a++)
   for(let b=Math.floor((Math.min(z,v)-8)/100);b<=Math.floor((Math.max(z,v)+8)/100);b++){
    const key=a*1024+b
    if(!segments.has(key))segments.set(key,[])
    segments.get(key).push([points[i-1],points[i]])
   }
 }
}
indexRoad(line)
export function connectApproach(path,height){
 if(approach.length)return approach
 for(let i=0;i<path.length-2;i+=2){
  const x=path[i],z=path[i+1],dx=path[i+2]-x,dz=path[i+3]-z
  if(z+dz<6200)continue
  const n=Math.ceil(Math.hypot(dx,dz)/10)
  for(let j=0;j<n;j++){
   const u=x+dx*j/n,v=z+dz*j/n
   if(v>=6200)approach.push([u,v,height(u,v)+880])
  }
 }
 const [endX,endZ,endH]=line[0]
 const difference=endH-height(endX,endZ)-880
 for(const point of approach){
  const blend=Math.max(0,1-Math.hypot(point[0]-endX,point[1]-endZ)/120)
  point[2]+=blend*difference
 }
 approach.push(line[0])
 indexRoad(approach)
 return approach
}
// Vehicle and pedestrian heights use the same graded centre line as the asphalt.
export function roadAt(x,z,limit=4.1){
 const candidates=segments.get(cell(x,z))
 if(!candidates)return
 let best=limit*limit,hit
 for(const [[a,b,h],[u,v,y]] of candidates){
  const dx=u-a,dz=v-b
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  const px=a+dx*t,pz=b+dz*t,d=(x-px)**2+(z-pz)**2
  if(d>best)continue
  best=d
  hit={x:px,z:pz,y:h+(y-h)*t-880,dx,dz}
 }
 return hit
}
export function startMountainDrive(view,car,blocked){
 let hit=roadAt(view.X,view.Z,8)
 if(!hit){
  let best=250**2
  for(const [x,z] of [...approach,...line]){
   const d=(x-view.X)**2+(z-view.Z)**2
   if(d<best){best=d;hit=roadAt(x,z)}
  }
 }
 if(!hit||car.length>10)return null
 const {dx,dz}=hit,len=Math.hypot(dx,dz)
 const sign=dx*Math.sin(view.yaw)+dz*Math.cos(view.yaw)>0?-1:1
 const yaw=Math.atan2(-dx*sign,-dz*sign)
 const X=hit.x-dz*sign/len*1.55,Z=hit.z+dx*sign/len*1.55
 return blocked(X,Z,yaw)?null:{X,Z,yaw}
}

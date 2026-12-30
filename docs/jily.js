import {elbrusAir,inElbrus} from './elbrus-places.js?v=4'
import {resortRoutes,inResorts,resortWest,resortEast,resortNorth,resortSouth} from './resort-roads.js?v=4'
import {resortStreets} from './resort-data.js?v=4'
import {maraLine,maraStreets} from './mara-data.js?v=3'
import {maraWest,maraNorth,maraSouth,inMara,maraStops,maraGuide} from './mara.js?v=7'
import {railPoints,railRouteStops} from './rail-corridor.js?v=4'
import {inAirport,airportWest,airportEast,airportNorth,airportStops,landing} from './airport.js?v=7'
import {fallStops} from './karakaya.js?v=1'
import {fallPath} from './karakaya-data.js?v=1'
import {labLine} from './labyrinth-data.js?v=1'
import {labStops,labWalk} from './labyrinth.js?v=1'
import {valleyStops} from './narzan-valley.js?v=1'
import {hotelName,stationName,universityName,telescopeName} from './observatory.js?v=1'
import {viewpoint,viewpointName,viewpointYaw,viewpointTrack} from './shadzhatmaz.js?v=1'
import {khasautLine,streets} from './khasaut-data.js?v=2'
import {gumLine,parkingLoop} from './gum-road.js?v=2'
import {bermamytLine,path371266925,path974153408,path1068991968,path1430902913} from './bermamyt-road.js?v=1'
import {accessLine,junction} from './honey-access.js?v=1'
import {line,bridges,gravel} from './jily-road.js?v=4'

export const routeName='Дорога на Джилы-Су'
export const road=[6.6,routeName,line.flatMap(([x,z])=>[x,z])]
export const plateauRoad=[5.8,'Дорога на Бермамыт',bermamytLine.flatMap(([x,z])=>[x,z])]
export const plateauPaths=[path371266925,path974153408,path1068991968,path1430902913,[[-22267.36,21940.2],[-22280.3,21931.2],[-22283,21934]]]
export const honeyRoad=[6.4,'Дорога на Медовые водопады',accessLine.flatMap(([x,z])=>[x,z])]
export const khasautRoad=[5,'Дорога в аул Хасаут',khasautLine.flatMap(([x,z])=>[x,z])]
export const khasautStreets=streets.map(l=>[3.4,'',l.flatMap(([x,z])=>[x,z])])
export const gumRoad=[6.8,'Дорога на Гум-Баши',gumLine.flatMap(([x,z])=>[x,z])]
export const gumWest=-45300,gumNorth=-7400,gumSouth=16600
export function inGum(x,z){
 return inResorts(x,z)||inMara(x,z)||x>=gumWest&&x< -11360&&z>=gumNorth&&z<=gumSouth
}
export const south=52900, west=-18400, plateauWest=-25200,labWest=-29800,labNorth=30500,labSouth=47000
export function inHighlands(x,z){
 return z>6250&&z<=south&&x>=(z<=25200?plateauWest:z>=labNorth&&z<=labSouth?labWest:west)&&x<=0
}
export function inMap(x,z){
 return inElbrus(x,z)||inAirport(x,z)||inGum(x,z)||x>=-11360&&x<=6820&&z>=-7300&&z<=6250||inHighlands(x,z)
}
export function clampMap(x,z){
 // A position already in the Teberda valley must stay there even if it
 // shares the latitude of Elbrus. Only clamp positions outside the map.
 if(inMap(x,z))return [x,z]
 if(x<=resortEast&&z>=resortNorth)return [Math.max(resortWest,x),Math.min(resortSouth,z)]
 if(z>south&&x<=elbrusAir[1]||z>=elbrusAir[2]&&x<west){
  const [l,r,t,b]=elbrusAir
  return [Math.max(l,Math.min(r,x)),Math.min(b,z)]
 }
 if(z< -7300&&x>=airportWest||x>6820&&z< -6000)return [Math.max(airportWest,Math.min(airportEast,x)),Math.max(airportNorth,z)]
 if(x<gumWest&&z<=maraSouth)return [Math.max(maraWest,x),Math.max(maraNorth,z)]
 if(x< -11360&&z<=gumSouth)return [Math.max(gumWest,x),Math.max(gumNorth,Math.min(gumSouth,z))]
 if(z>6250&&x<=0){
  if(z>=labNorth&&z<=labSouth)return [Math.max(labWest,x),z]
  if(x<west&&z<=25200)return [Math.max(plateauWest,x),z]
  return [x,Math.min(south,z)]
 }
 return [Math.max(-11360,Math.min(6820,x)),Math.max(-7300,Math.min(6250,z))]
}
export const stops=[
 [0,routeName,1150,1.18,'Кисловодск Джилы Су трасса Шоссейная'],
 [246,'Кичи-Балык',690,.72,'Кичмалка мост'],
 [779,hotelName,168,.52,'PMR3+GC 8HM4PMR3+GC Кичи-Балык отель Шаджатмаз',[-5337.59,17633.36],2.81],
 [780,stationName,285,.64,'Пулковская обсерватория Кисловодская Шаджатмаз РАН',[-4583,17609],2.51],
 [781,universityName,214,.62,'PMQC+4Q 8HM4PMQC+4Q Мушт Кичи-Балык КГО ГАИШ МГУ Шаджатмаз',[-3861.34,18022.28],-1.17],
 [782,telescopeName,117,.39,'Обсерватория КГО ГАИШ МГУ 2,5 метра купол телескопа',[-4202,18203],3.06],
 [807,viewpointName,42,.15,'Счастье не за горами оно в горах скамейка лавочка вид на Эльбрус Джилы Су 43.74048 42.68036',viewpoint,viewpointYaw],
 [978,'Вид на Эльбрус · Шаджатмаз',1100,.62,'Плато Шаджатмаз'],
 ...valleyStops,
 [2844,'Ущелье Харбас',870,.71,'Виадук Харбас'],
 [4088,'Серпантин над Малкой',1250,.8,'Малка перевал'],
 [4431,'Мост через Малку',620,.72,'Малка'],
 [4774,'Джилы-Су',850,.6,'Джилы Су Джилы-Су урочище Эльбрус'],
 ...fallStops
]
const khasautStops=[
 [0,khasautRoad[1],620,.58,'Долина нарзанов Хасаут'],
 [590,'Дорога вдоль Хасаута',800,.55,'Хасаут ущелье'],
 [1607,'Поворот к перевалу Восьмёрка',720,.61,'Восьмерка Хасаут'],
 [2169,'Въезд в Хасаут',410,.54,'Мост Хасаут'],
 [2242,'Аул Хасаут',610,.64,'Хасаут старый аул Хассаут',[-16447,21584],.28],
 [2243,'Старая мечеть · Хасаут',115,.43,'Мечеть аул Хасаут',[-16408,21686],-.26],
 [2314,'Слияние рек · Хасаут',355,.61,'Бермамыт Каинтюбе Хасаут',[-16723,21932],.77]
]
const cityView=[2137,'Вид на Кисловодск · Бермамыт',450,.15,'Бермамыт панорама Кисловодска',[-22280,21809],-.795]
const rimView=[2138,'Скальный обрыв · Бермамыт',92,.32,'Бермамыт скалы обрыв у мостика',[-22287,21938],-.86]
const plateauStops=[
 [0,plateauRoad[1],850,.69,'Кичи-Балык развилка на плато Бермамыт'],
 [144,'Поворот к Кичи-Балыку',640,.59,'Кичи Балык Бермамыт'],
 [1114,'Дорога по хребту · Бермамыт',1340,.61,'Бермамыт хребет'],
 [1402,'Подъём на Бермамыт',1150,.64,'Бермамыт'],
 [1999,'Подъезд к плато Бермамыт',880,.61,'Плато Бермамыт'],
 [2132,'Плато Бермамыт',106,.25,'Большой Бермамыт смотровая площадка',[-22285,21823],2.93],
 [2133,'Обзорный мостик · Бермамыт',67,.39,'Смотровой мостик Бермамыт Эльбрус',[-22283,21934],3.133],
 rimView,
 cityView,
 [2134,'Амфитеатр · Бермамыт',185,.39,'Амфитеатр Бермамыт',[-22606,21447],-.79],
 [2135,'Скалы Монахи',77,.2,'Монахи Бермамыт',[-23093,20861],-.75],
 [2136,'Малый Бермамыт',1100,.53,'Малый Бермамыт',[-21365,23669],2.76]
]
const honeyStops=[
 [0,honeyRoad[1],860,.53,'Кисловодск Шоссейная Красный Курган'],
 [357,'Въезд в Карачаево-Черкесию',680,.61,'Карачаево-Черкесская Республика'],
 [598,'Красный Курган',800,.68,'Боташева Красный Курган'],
 [915,'Выезд из Красного Кургана',520,.64,'Верхняя улица 91Н-040'],
 [1411,'Подъём к Медовым водопадам',820,.54,'Медовые водопады 91Н-040'],
 [1980,'Дорога над Аликоновским ущельем',860,.55,'Аликоновка Медовые водопады'],
 [junction,'Поворот к Медовым водопадам',380,.56,'Въезд в туркомплекс'],
 [2325,'Парковка · Медовые водопады',218,.68,'Стоянка парковка Медовые водопады',[-10665,1687],-.42],
 [2341,'Медовые водопады',188,.56,'Аликоновское ущелье',[-10694,1847],-2.21]
]
const gumStops=[
 [0,gumRoad[1],950,.58,'Гумбаши Гум Баши трасса 91К-005 Красный Курган'],
 [193,'Мост через Подкумок · 91К-005',580,.58,'Красный Курган'],
 [745,'Мост через Эшкакон',560,.62,'Джага Эшкакон'],
 [1208,'Учкекен',780,.61,'Улица Ленина Учкекен'],
 [1492,'Первомайское',710,.62,'Шоссейная улица'],
 [2301,'Терезе',780,.63,'Улица Джарык Карачаево-Черкесия'],
 [3101,'Долина Подкумка',980,.54,'Подкумок дорога Карачаевск'],
 [3900,'Подъём к Гум-Баши',930,.55,'Гумбаши плато Бийчесын'],
 [5057,'Серпантин Гум-Баши',1100,.61,'Гумбаши Бийчесын'],
 [6222,'Горные луга · Гум-Баши',1100,.53,'Плато Бийчесын'],
 [6524,'Перевал Гум-Баши',920,.49,'Гумбаши Гум Баши 2044 Карачаевск',[-39603,14638],1.72],
 [6802,'Вид на Эльбрус · Гум-Баши',390,.44,'Кафе Гумбаши',[-41059,13708],-.37],
 [7007,'Спуск к Верхней Маре',780,.51,'Гумбаши Верхняя Мара'],
 [7137,'Смотровая площадка · Гум-Баши',380,.46,'Вид на Верхнюю Мару парковка Гумбаши',[-42973,13716],1.38]
]
export const mountainRoutes=[
 {prefix:'airport-',points:landing,stops:airportStops},
 {prefix:'rail-',points:railPoints,stops:railRouteStops},
 {prefix:'jily-',points:line,stops},
 {prefix:'lab-',points:labLine,stops:labStops},
 {prefix:'bermamyt-',points:bermamytLine,stops:plateauStops},
 {prefix:'honey-',points:accessLine,stops:honeyStops},
 {prefix:'gum-',points:gumLine,stops:gumStops},
 {prefix:'mara-',points:maraLine,stops:maraStops},
 ...resortRoutes,
 {prefix:'khasaut-',points:khasautLine,stops:khasautStops}
]
export function registerJily(places,atlas,hasGum=true,hasHighlands=true,hasAirport=true,hasResorts=true){
 for(const {prefix,points,stops} of mountainRoutes){
  const resort=resortRoutes.some(r=>r.prefix===prefix)
  if(resort&&!hasResorts)continue
  if((prefix==='airport-'||prefix==='rail-')&&!hasAirport)continue
  if((prefix==='gum-'||prefix==='mara-')&&!hasGum)continue
  if(!hasHighlands&&!resort&&!['gum-','mara-','honey-','airport-','rail-'].includes(prefix))continue
  for(const [index,name,r,p,alias,position,yaw] of stops){
   if(prefix==='bermamyt-'&&(index===cityView[0]||index===rimView[0]))continue
   if(prefix==='honey-'&&index===2341){
    if(!atlas)places.push([name,...position,'pin'])
    continue
   }
   const [x,z]=position??points[index],i=places.length
   const [ax,az]=points[Math.max(0,Math.min(points.length-1,index-12))], [bx,bz]=points[Math.min(points.length-1,index+12)]
   const a=yaw??(index===4774?2.74:Math.atan2(ax-bx,az-bz))
   const kind=name===hotelName?'hotel':'sight'
   places.push([name,x,z,atlas?kind:'pin',null,alias])
   if(!atlas)continue
   const code=prefix+index
   const rec={code,i,n:name,x,z,r,a,p,k:kind,alias,top:3}
   if(name===telescopeName)rec.top=15
   if(resort||prefix==='rail-'||prefix==='airport-'||prefix==='mara-'||prefix==='lab-'||fallStops.some(stop=>stop[1]===name)||valleyStops.some(stop=>stop[1]===name)||[hotelName,stationName,universityName,telescopeName].includes(name))rec.panorama=true
   if(name===viewpointName)rec.eye=4.85
   if(code==='bermamyt-2134'||code==='bermamyt-2135')rec.panorama=true
   if(code==='bermamyt-2133'){
    rec.eye=.6
    rec.panorama=true
   }
   atlas.keys.set(code,rec)
   atlas.index.set(i,rec)
   atlas.records.push(rec)
  }
 }
}

// Append after the original places so saved links keep their numeric IDs.
export function registerBermamytView(places,atlas){
 for(const [id,n,r,p,alias,[x,z],a] of [cityView,rimView]){
  const i=places.length,k=atlas?'sight':'pin'
  places.push([n,x,z,k,null,alias])
  if(!atlas)continue
  const code='bermamyt-'+id
  const rec={code,i,n,x,z,r,a,p,k,alias,top:3,panorama:true}
  if(id===cityView[0])Object.assign(rec,{eye:1,lift:440})
  atlas.keys.set(code,rec)
  atlas.index.set(i,rec)
  atlas.records.push(rec)
 }
}

const cell=(x,z)=>Math.floor(x/100)*2048+Math.floor(z/100)
const segments=new Map()
const approach=[]
const driveTracks=[]
export function indexRoad(points,foot=false,access=false){
 if(!foot)driveTracks.push(points)
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i]
  const margin=access?66:8
  for(let a=Math.floor((Math.min(x,u)-margin)/100);a<=Math.floor((Math.max(x,u)+margin)/100);a++)
   for(let b=Math.floor((Math.min(z,v)-margin)/100);b<=Math.floor((Math.max(z,v)+margin)/100);b++){
    const key=a*2048+b
    if(!segments.has(key))segments.set(key,[])
    segments.get(key).push([points[i-1],points[i],foot,access])
   }
 }
}
indexRoad(line)
indexRoad(labLine)
indexRoad(labWalk,true)
indexRoad(fallPath,true)
indexRoad(khasautLine)
for(const street of streets)indexRoad(street)
indexRoad(bermamytLine)
indexRoad(accessLine,false,true)
indexRoad(gumLine,false,true)
indexRoad(maraLine,false,true)
for(const {points} of resortRoutes)indexRoad(points,false,true)
for(const [,,street] of resortStreets)indexRoad(street,false,true)
for(const [,,street] of maraStreets)indexRoad(street,false,true)
const loop=[...parkingLoop,parkingLoop[0]].map(([x,z])=>[x,z,gumLine.at(-1)[2]])
indexRoad(loop,false,true)
// The short spur from the entrance fork ends at the lower parking area.
const lowerParking=[accessLine[junction],[-10817,1794,1081.1],[-10831.84,1842.56,1072.4]]
indexRoad(lowerParking,false,true)
for(const path of plateauPaths)indexRoad(path,true)
indexRoad(viewpointTrack,true)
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
export function roadAt(x,z,limit=4.1,walking=false){
 const candidates=segments.get(cell(x,z))
 if(!candidates)return
 let best=limit*limit,hit,share=0
 // Called for every terrain vertex. Avoid temporary objects in the loop.
 for(let i=0;i<candidates.length;i++){
  const candidate=candidates[i]
  if(candidate[2]&&!walking)continue
  const a=candidate[0][0],b=candidate[0][1]
  const dx=candidate[1][0]-a,dz=candidate[1][1]-b
  if(!dx&&!dz)continue
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  const px=a+dx*t,pz=b+dz*t,d=(x-px)**2+(z-pz)**2
  if(d>best)continue
  best=d
  hit=candidate;share=t
 }
 if(!hit)return
 const [from,to,foot,access]=hit,a=from[0],b=from[1],h=from[2]
 const dx=to[0]-a,dz=to[1]-b
 return {x:a+dx*share,z:b+dz*share,y:h==null?null:h+(to[2]-h)*share-880,dx,dz,foot,access,distance:Math.sqrt(best)}
}
// At a junction a wheel may cross between two independently surveyed
// centrelines. Interpolate the nearby road profiles and blend the shoulder
// into the terrain. Keep roadAt's nearest-segment result for steering.
export function roadGrade(x,z,ground){
 const candidates=segments.get(cell(x,z))
 if(!candidates)return ground
 let weight=0,level=0,nearest=Infinity
 for(let i=0;i<candidates.length;i++){
  const from=candidates[i][0],to=candidates[i][1]
  const h=from[2],y=to[2]
  if(candidates[i][2]||!Number.isFinite(h)||!Number.isFinite(y))continue
  const a=from[0],b=from[1],u=to[0],v=to[1]
  const dx=u-a,dz=v-b,len=dx*dx+dz*dz
  if(!len)continue
  // Use the finite segment for the weight, but extend its grade through
  // the joint. Averaging clamped end heights creates a bump at every
  // vertex even on a straight road with a constant incline.
  const projection=((x-a)*dx+(z-b)*dz)/len
  const t=Math.max(0,Math.min(1,projection))
  const d=(x-a-dx*t)**2+(z-b-dz*t)**2
  if(d>=49)continue
  nearest=Math.min(nearest,d)
  const w=(1-d/49)**2/(1+d*.16)
  level+=w*(h+(y-h)*projection-880)
  weight+=w
 }
 if(!weight)return ground
 const edge=Math.max(0,Math.min(1,(Math.sqrt(nearest)-4)/3))
 const blend=edge*edge*(3-2*edge)
 return level/weight*(1-blend)+ground*blend
}

export function honeyGrade(x,z,elevation){
 if(x> -6050||z< -6600||z>1900)return elevation
 const hit=roadAt(x,z,64)
 if(!hit?.access)return elevation
 const weight=Math.max(0,Math.min(1,(64-hit.distance)/25))
 // Leave enough clearance for the 40 m triangulation under bends.
 const cut=x< -10490&&z>1640 ? .32 : 1.8
 return elevation+(hit.y-cut-elevation)*weight*weight*(3-2*weight)
}
export function startMountainDrive(view,car,blocked){
 let hit=roadAt(view.X,view.Z,8)
 if(!hit){
  let best=250**2
  for(const points of driveTracks)for(const [x,z] of points){
   const d=(x-view.X)**2+(z-view.Z)**2
   if(d<best){best=d;hit=roadAt(x,z)}
  }
 }
 if(!hit||car.length>10)return null
 const {dx,dz}=hit,len=Math.hypot(dx,dz)
 const sign=dx*Math.sin(view.yaw)+dz*Math.cos(view.yaw)>0?-1:1
 const yaw=Math.atan2(-dx*sign,-dz*sign)
 const X=hit.x-dz*sign/len*1.55,Z=hit.z+dx*sign/len*1.55
 if(blocked(X,Z,yaw))return null
 const guide=maraGuide(hit.x,hit.z,yaw)
 return {X,Z,yaw,guide}
}

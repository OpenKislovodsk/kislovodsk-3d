import {kmvNetwork} from './kmv-network.js?v=1'
import {stationRoads,railRoadFixes} from './rail-data.js?v=5'
import {airportLine,airportCity,airportBranches} from './airport-data.js?v=1'

export const airportName='Аэропорт Минеральные Воды'
export const airportRoad='А-157 · Минеральные Воды — Кисловодск'
export const airportParking='Парковка аэропорта Минеральные Воды'
export const airportWest=-1200,airportEast=44760,airportNorth=-40000
export function inAirport(x,z){
 return x>=airportWest&&x<=airportEast&&z>=airportNorth&&(z< -7300||x>6820&&z< -2080)
}

const {hypot,sin,cos,atan2,PI}=Math
const phi=Math.atan2(116,181)
export const airportPoint=(u,v)=>[29547+u*cos(phi)-v*sin(phi),-35200+u*sin(phi)+v*cos(phi)]
export function airportLocal(x,z){
 const dx=x-29547,dz=z+35200
 return [dx*cos(phi)+dz*sin(phi),-dx*sin(phi)+dz*cos(phi)]
}
const toLot=airportPoint
export const rentalPlaces=[32,36,40,44].map(u=>toLot(u,5.5))
export const pickup=toLot(38,10.2)
export const airportYaw=-phi
const terminalAngle=atan2(-24,31)
const terminalLot=(u,v)=>[975.5+u*cos(terminalAngle)-v*sin(terminalAngle),-5257+u*sin(terminalAngle)+v*cos(terminalAngle)]
export const returnPlaces=Array.from({length:9},(_,i)=>terminalLot(-69.65+2.7*i,20.48))
export const returnYaw=PI-terminalAngle
export const returnWalk=slot=>terminalLot(-69.65+2.7*slot,15.2)
export const arrivalName='Гостевая парковка · Автовокзал'
export const landing=[...airportLine.map(p=>p.slice(0,2)),...airportCity.slice(1)]
const fixes=new Map(railRoadFixes)
for(const [id,,,axis] of airportBranches){
 const heights=fixes.get(id)
 if(heights?.length===axis.length)axis.forEach((p,i)=>p[2]=heights[i])
}
// Short approaches across the gaps in the older survey, at Podkumok
// and at the small bridge on the access road to the railway.
airportBranches.push(
 [0,4.1,'',[[4828.22,-7444.43,689.05],[4846.94,-7435.2,688.18]]],
 [0,4.1,'',[[6012.3,-9469.77,670.77],[5964.25,-9475.46,670.19]]]
)
// The airport and railway surveys meet at shared OSM nodes. Taper
// grade corrections along the approaches, leaving flyovers separate.
const grades=new Map(airportLine.map(([x,z,y])=>[x+','+z,y]))
const approaches=[...airportBranches.map(r=>r[3]),...stationRoads.map(r=>r[2]),
 ...kmvNetwork.filter(r=>!r[4]).map(r=>r[5])]
for(const axis of approaches){
 const shift=axis.map(([x,z,h])=>{
  const k=x+','+z
  if(!grades.has(k)){grades.set(k,h);return 0}
  return grades.get(k)-h
 })
 for(const end of [0,axis.length-1]){
  if(Math.abs(shift[end])<.1)continue
  const step=end===0?1:-1
  let length=0
  for(let i=end+step;i>=0&&i<axis.length;i+=step){
   const [x,z]=axis[i], [a,b]=axis[i-step]
   length+=hypot(x-a,z-b)
   if(length>=86||shift[i])break
   shift[i]=shift[end]*(1-length/86)
  }
 }
 axis.forEach((point,i)=>point[2]+=shift[i])
}
export const regionalLabels=kmvNetwork.map(([,w,name,one,,points])=>[
 w,name,points.flatMap(([x,z])=>[x,z]),!!one
])
export const roadLabels=[
 [7.6,airportRoad,landing.flat()],
 [7,'Парковка · MRV',[...toLot(180,17.5),...toLot(2,17.5),29529,-35182,29498,-35201,...landing[0]]],
 ...stationRoads.map(([n,w,p])=>[w,n,p.flatMap(([x,z])=>[x,z])]),
 ...regionalLabels,
 [6,'Автостанция · Аэропорт',[...toLot(-2,107),...toLot(-2,17.5),...toLot(2,17.5)]],
 [6,'МинводыЭКСПО',[28637.69,-34675.65,28647,-34675.65,28647,-34744,28729,-34744,28729,-34665.41,28729.26,-34665.41]],
 ...airportBranches.map(([,w,n,p])=>[w,n==='А-157'?airportRoad:n,p.flatMap(([x,z])=>[x,z])])
]
export const airportStops=[
 [0,airportName,265,.55,'Минводы MRV аэропорт Минвод Минеральные воды терминал',[29690,-35178],-.37],
 [1,airportParking,46,.48,'Прокат авто аренда машины парковка аэропорт MRV',pickup,-phi],
 [2,'Развязка с трассой «Кавказ»',545,.57,'Р-217 Ростов-на-Дону',[29110,-34600],.53],
 [3,'АЗС · Железноводский',123,.48,'Роснефть заправка Железноводск',[21074.84,-28980.91],.54],
 [4,'Поворот на Железноводск',540,.57,'Железноводский Быкогорка',[20666,-28268],1.2],
 [5,'Поворот на Лермонтов и Пятигорск',610,.56,'А-165 Лермонтов Пятигорск',[13627,-24550],.76],
 [6,'Поворот на Суворовскую',425,.57,'Суворовка Суворовская',[7319,-19461],.22],
 [7,'Поворот на Санамер',385,.54,'Санамер Пятигорск',[7279,-19069],.12],
 [8,'Поворот на Ессентуки',510,.52,'Ессентуки Боргустанская',[7611,-16268],-.39],
 [9,'Свято-Георгиевский женский монастырь',320,.42,'Монастырь Георгия Победоносца Ессентуки',[7341,-14232],-1.3],
 [10,'Поворот на Ясную Поляну',370,.53,'Ясная Поляна',[7040,-13431],.89],
 [11,'Съезд на Ессентуки',510,.55,'Ессентуки',[6465,-12844],.55],
 [12,'Подкумок',490,.55,'Ессентукская улица',[4328,-7081],1.02],
 [13,arrivalName,72,.49,'Автовокзал Кисловодск вернуть машину',returnPlaces[0],.6],
 [14,'Храм Илии Пророка · Аэропорт',45,.4,'часовня аэропорт Минеральные Воды',[29589.52,-35229.69],-.57],
 [15,'Памятник М. Ю. Лермонтову · Аэропорт',35,.42,'бюст поэта',[29539.76,-35248.35],-.57],
 [16,'МинводыЭКСПО',310,.53,'Минводы Экспо выставочный центр Красный Пахарь Автомобильная 31',[28665,-34789],.18],
 [17,'Автостанция · Аэропорт',60,.52,'автобус аэропорт Минеральные воды',[29476,-35093],-.57],
 [18,'Грузовой терминал · Аэропорт',100,.54,'грузовой терминал Минводы',[29234,-35418],-.57],
 [19,'Пятигорск',450,.63,'центр Пятигорска Октябрьская улица',[28208.88,-15247.08],.35],
 [20,'Ессентуки',450,.63,'центр Ессентуков Вокзальная улица',[10936.93,-16419.74],.35],
 [21,'Железноводск',450,.63,'центр Железноводска Привокзальная площадь',[24935.13,-25772.01],.35],
 [22,'Лермонтов',450,.63,'город Лермонтов Первомайская улица',[20293.74,-23007.1],.35],
 [23,'Минеральные Воды',450,.63,'центр города Минводы проспект Карла Маркса',[33319.64,-34479.61],.35],
 [24,'Таможня · Минеральные Воды',100,.54,'таможня Минводы',[31895.04,-36442.36],.35],
 [25,'Таможенный контроль · Аэропорт',85,.42,'международные рейсы таможня Минводы',[29393,-35399],-phi]
]

// Separate carriageways, including the ramps. Keep elevations distinct at bridges.
const cells=new Map()
const key=(x,z)=>Math.floor(x/100)*1024+Math.floor(z/100)
function index(axis,width,name){
 for(let i=1;i<axis.length;i++){
  const [x,z,h]=axis[i-1],[u,v,y]=axis[i],dx=u-x,dz=v-z,len2=dx*dx+dz*dz
  if(!len2)continue
  const segment={x,z,h,dx,dz,dy:y-h,len2,width,name,through:axis===airportLine}
  for(let a=Math.floor((Math.min(x,u)-10)/100);a<=Math.floor((Math.max(x,u)+10)/100);a++)
   for(let b=Math.floor((Math.min(z,v)-10)/100);b<=Math.floor((Math.max(z,v)+10)/100);b++){
    const k=a*1024+b
    if(!cells.has(k))cells.set(k,[])
    cells.get(k).push(segment)
   }
 }
}
index(airportLine,7.6,airportRoad)
for(const [n,w,p] of stationRoads)index(p,w,n)
for(const [,w,n,p] of airportBranches)index(p,w,n)
for(const [,w,name,,existing,points] of kmvNetwork)if(!existing)index(points,w,name)
const access=roadLabels[1][2]
const entry=[]
for(let i=0;i<access.length;i+=2)entry.push([access[i],access[i+1],airportLine[0][2]])
index(entry,7,airportParking)
const busLane=roadLabels.find(([,name])=>name==='Автостанция · Аэропорт')[2]
index([0,2,4].map(i=>[busLane[i],busLane[i+1],airportLine[0][2]]),6,'Автостанция · Аэропорт')
export const expoBase=-534
const expoAccess=roadLabels.find(([,name])=>name==='МинводыЭКСПО')[2]
export const expoLane=[]
for(let i=0;i<expoAccess.length;i+=2)expoLane.push([expoAccess[i],expoAccess[i+1],880+expoBase+.24])
index(expoLane,6,'МинводыЭКСПО')
// The city survey continues past its nominal northern boundary. Use
// those same streets for tyre contact on both sides of the boundary.
export function connectCityRoads(roads,terrain){
 const extensions=[]
 for(const [width,name,line] of roads){
  if(width<3)continue
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],u=line[i],v=line[i+1]
   if(!inAirport(x,z)&&!inAirport(u,v))continue
   const steps=Math.max(1,Math.ceil(hypot(x-u,z-v)/10))
   const points=[]
   for(let j=0;j<=steps;j++){
    const a=x+(u-x)*j/steps,b=z+(v-z)*j/steps
    const y=airportAt(a,b,1)?.y??terrain.surface(a,b,true)
    if(y!=null)points.push([a,b,y+880])
   }
   if(points.length>1)extensions.push([name,width,points])
  }
 }
 for(const [name,width,points] of extensions)index(points,width,name)
 return extensions
}
export function airportAt(x,z,extra=0,throughOnly=false,deck){
 let hit,best=Infinity
 for(const s of cells.get(key(x,z))||[]){
  if(throughOnly&&!s.through)continue
  const t=Math.max(0,Math.min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/s.len2))
  const d=hypot(x-s.x-s.dx*t,z-s.z-s.dz*t)
  if(d>extra+s.width/2)continue
  // At a flyover the nearest line in plan may be the road on the other deck.
  const y=s.h+t*s.dy-880
  const score=d+(deck==null?0:Math.max(0,Math.abs(y-deck)-1)*4)
  if(score>=best)continue
  best=score
  hit={x:s.x+s.dx*t,z:s.z+s.dz*t,y,dx:s.dx,dz:s.dz,name:s.name,edge:d-s.width/2,width:s.width}
 }
 return hit
}
export function airportLot(x,z){
 const [u,v]=airportLocal(x,z)
 return u>=-10&&u<=220&&v>=-3&&v<=37||v>=37&&v<=70&&(u>=16&&u<=60||u>=104&&u<=133)||
  u>=-5&&u<=1&&v>=37&&v<=108||u>=-35&&u<=31&&v>=103&&v<=123
}
export const airportBase=airportLine[0][2]-880
export function expoLot(x,z){
 return x>=28638&&x<=28810&&z>=-34751&&z<=-34641
}
export function terminalSquare(x,z){
 const [u,v]=airportLocal(x,z)
 return u>=-292&&u<=220&&v>=-50&&v<=-3&&!(u>12&&u<26&&v< -42)&&
  !(u>49&&u<171&&v< -27)&&!(u< -170&&v< -44)
}
// The A-157 crosses slip roads at different heights. A wheel on the
// carriageway must stay on its deck when a ramp passes directly above it.
export function airportGround(x,z,terrain,cityHeight,blend=1,deck){
 if(airportLot(x,z))return airportBase
 if(terminalSquare(x,z))return airportBase+.2
 if(expoLot(x,z))return expoBase+.24
 const road=(deck==null?airportAt(x,z,0,true):null)??airportAt(x,z,0,false,deck)??airportAt(x,z,2,false,deck)
 if(road&&road.edge<=0)return road.y
 let bed=terrain.surface(x,z,true)
 if(cityHeight!=null)bed=cityHeight+((bed??cityHeight)-cityHeight)*blend
 if(!road||bed==null)return road?.y??bed
 const t=road.edge/2
 return road.y+(bed-road.y)*t*t*(3-2*t)
}

// Travel along the inbound lanes. The first and last few metres are the
// two parking manoeuvres, drawn separately from the through road.
export function airportGuide(slot,bay){
 const start=rentalPlaces[slot]
 const pickupLane=toLot(32+slot*4,15)
 const entry=[start,pickupLane,toLot(20,17.5),toLot(2,17.5),[29529,-35182],[29498,-35201]]
 const finish=[[1019,-5220],[1004,-5228],[986,-5217],[956,-5196],
  terminalLot(-69.65+2.7*bay,23.8),returnPlaces[bay]]
 const points=[...entry,...landing,...finish]
 const segments=[]
 let len=0
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i],length=hypot(u-x,v-z)
  if(length<.01)continue
  segments.push({x,z,dx:(u-x)/length,dz:(v-z)/length,start:len,end:len+length})
  len+=length
 }
 return {route:{segments,len},sign:1,lane:0,along:0,airport:true,auto:false,bay}
}

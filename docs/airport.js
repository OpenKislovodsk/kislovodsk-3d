import {stationRoads,railRoadFixes} from './rail-data.js?v=4'
import {airportLine,airportCity,airportBranches} from './airport-data.js?v=1'

export const airportName='Аэропорт Минеральные Воды'
export const airportRoad='А-157 · Минеральные Воды — Кисловодск'
export const airportParking='Парковка аэропорта Минеральные Воды'
export const airportWest=-1200,airportEast=36480,airportNorth=-40000
export function inAirport(x,z){
 return x>=airportWest&&x<=airportEast&&z>=airportNorth&&(z< -7300||x>6820&&z< -6000)
}

const {hypot,sin,cos,atan2,PI}=Math
const phi=Math.atan2(116,181)
const toLot=(u,v)=>[29547+u*cos(phi)-v*sin(phi),-35200+u*sin(phi)+v*cos(phi)]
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
export const roadLabels=[
 [7.6,airportRoad,landing.flat()],
 [7,airportParking,[...toLot(180,17.5),...toLot(2,17.5),29529,-35182,29498,-35201,...landing[0]]],
 ...stationRoads.map(([n,w,p])=>[w,n,p.flatMap(([x,z])=>[x,z])]),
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
 [13,arrivalName,72,.49,'Автовокзал Кисловодск вернуть машину',returnPlaces[0],.6]
]

// Separate carriageways, including the ramps. Keep elevations distinct at bridges.
const cells=new Map()
const key=(x,z)=>Math.floor(x/100)*1024+Math.floor(z/100)
function index(axis,width,name){
 for(let i=1;i<axis.length;i++){
  const [x,z,h]=axis[i-1],[u,v,y]=axis[i],dx=u-x,dz=v-z,len2=dx*dx+dz*dz
  if(!len2)continue
  const segment={x,z,h,dx,dz,dy:y-h,len2,width,name}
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
export function airportAt(x,z,extra=0){
 let hit,best=Infinity
 for(const s of cells.get(key(x,z))||[]){
  const t=Math.max(0,Math.min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/s.len2))
  const d=hypot(x-s.x-s.dx*t,z-s.z-s.dz*t)
  if(d>extra+s.width/2||d>=best)continue
  best=d
  hit={y:s.h+t*s.dy-880,dx:s.dx,dz:s.dz,name:s.name}
 }
 return hit
}
export function airportLot(x,z){
 const dx=x-29547,dz=z+35200,u=dx*cos(phi)+dz*sin(phi),v=-dx*sin(phi)+dz*cos(phi)
 return u>=-10&&u<=220&&v>=-15&&v<=37
}
export const airportBase=airportLine[0][2]-880
export function airportGround(x,z,terrain){
 if(airportLot(x,z))return airportBase
 return airportAt(x,z)?.y??terrain.surface(x,z,true)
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

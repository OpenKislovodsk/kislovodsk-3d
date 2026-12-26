import {maraLine,maraStreets,maraRivers,maraHouses} from './mara-data.js?v=3'
import {dombayLine,arkhyzLine} from './resort-data.js?v=4'
import {gumLine,lookout} from './gum-road.js?v=2'

export const maraWest=-68000,maraNorth=8300,maraSouth=16800
export function inMara(x,z){
 return x>=maraWest&&x< -45300&&z>=maraNorth&&z<=maraSouth
}
export const maraName='Дорога на Карачаевск'
export const maraStops=[
 [0,maraName,690,.54,'А-157 А157 91К-005 Кисловодск Карачаевск Гум-Баши'],
 [408,'Серпантин над Верхней Марой',850,.55,'Спуск Гум-Баши Мара'],
 [1428,'Верхняя Мара',760,.6,'Улица Гагарина Верхняя Мара'],
 [1997,'Нижняя Мара',720,.56,'Кисловодская улица Нижняя Мара'],
 [2814,'Мосты через Мару',540,.53,'Мара мосты'],
 [3444,'Сырные пещеры',235,.45,'Сырные скалы Нижняя Мара',[-59539,13988],.32],
 [4253,'Мост через Кубань',520,.54,'Кубань Маринская улица Карачаевск'],
 [4501,'Мост через Теберду',425,.58,'Улица Ленина Карачаевск'],
 [4599,'Карачаевск',740,.62,'Горянка центр Карачаевск А-155 А-157',maraLine[4599],-.58]
]
const axis=line=>line.flatMap(([x,z])=>[x,z])
export const maraRoads=[
 [6.8,maraName,axis(maraLine.slice(0,755))],
 [6.8,'Верхняя Мара · улица Гагарина',axis(maraLine.slice(754,1814))],
 [6.8,'Нижняя Мара · Кисловодская улица',axis(maraLine.slice(1813,2100))],
 [6.8,'91К-005 · Дорога на Карачаевск',axis(maraLine.slice(2099,4097))],
 [6.8,'Карачаевск · Маринская улица',axis(maraLine.slice(4096,4310))],
 [6.8,'Карачаевск · улица Крымшамхалова',axis(maraLine.slice(4309,4446))],
 [6.8,'Карачаевск · улица Ленина',axis(maraLine.slice(4445))],
 ...maraStreets.map(([name,width,line])=>[width,name,axis(line)])
]
export const maraWater=maraRivers.map(([name,width,line])=>[name,width,axis(line)])
export function addMaraPlan(map){
 map.r.push(...maraRoads)
 map.w.push(...maraWater.map(([name,,line])=>[name,line]))
 for(const [x,z,w,d,a,h] of maraHouses){
  const c=Math.cos(a),s=Math.sin(a)
  const outline=[[-w,-d],[w,-d],[w,d],[-w,d]].flatMap(([u,v])=>[x+(u*c-v*s)/2,z+(u*s+v*c)/2])
  map.b.push(['private',h,Math.max(1,Math.round(h/3.1)),'osm','',outline])
 }
}

// The car park is a spur. The through route follows the original highway at the fork.
const through=[...gumLine.slice(0,lookout+1),...maraLine.slice(1)]
function highway(through){
 const segments=[]
 let len=0
 for(let i=1;i<through.length;i++){
  const [x,z]=through[i-1],[u,v]=through[i],length=Math.hypot(u-x,v-z)
  if(!length)continue
  segments.push({x,z,dx:(u-x)/length,dz:(v-z)/length,start:len,end:len+length})
  len+=length
 }
 return {segments,len}
}
const routes=new Map()
export function maraGuide(x,z,yaw){
 const candidates=x< -62000?[through,dombayLine,arkhyzLine]:[through]
 let best=5**2,match,along,route
 for(const line of candidates){
  if(!routes.has(line))routes.set(line,highway(line))
  const candidate=routes.get(line)
  for(const s of candidate.segments){
   const t=Math.max(0,Math.min(s.end-s.start,(x-s.x)*s.dx+(z-s.z)*s.dz))
   const d=(x-s.x-t*s.dx)**2+(z-s.z-t*s.dz)**2
   if(d>=best)continue
   best=d
   match=s
   route=candidate
   along=s.start+t
  }
 }
 if(!match)return
 const sign=match.dx*Math.sin(yaw)+match.dz*Math.cos(yaw)>0?-1:1
 return {route,along,sign,lane:1.55,mara:true}
}

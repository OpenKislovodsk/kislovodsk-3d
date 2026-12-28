import {arkhyzLine,dombayLine,resortStreets,resortWater,resortLakes,resortHouses} from './resort-data.js?v=4'

export const resortWest=-130000,resortNorth=-1500,resortEast=-62000,resortSouth=72000
export function inResorts(x,z){
 return x>=resortWest&&x<=resortEast&&z>=resortNorth&&z<=resortSouth
}

export const dombayStops=[
 [8,'Дорога на Домбай',490,.53,'Карачаевск А-155 Теберда Домбай'],
 [392,'Джингирик',740,.59,'Джингирик Теберда'],
 [1230,'Новая Теберда',720,.57,'Новая Теберда А-155'],
 [1626,'Нижняя Теберда',780,.58,'Нижняя Теберда'],
 [3094,'Верхняя Теберда',730,.57,'Верхняя Теберда'],
 [4274,'Теберда',680,.59,'Теберда Карачаевская улица'],
 [4275,'Тебердинский национальный парк',345,.54,'Тебердинский заповедник усадьба зоопарк Бадукский переулок',[-78900,50687],.68],
 [4372,'Озеро Кара-Кёль',390,.61,'Каракель Кара Кель озеро Теберда',[-78415,51375],.5],
 [5264,'Тебердинская долина',930,.56,'Бадукские озёра Тебердинский заповедник'],
 [5755,'Ущелье Теберды',840,.5,'Аманауз Теберда'],
 [6447,'Домбай',630,.59,'Домбай курорт канатная дорога Карачаевская 99',dombayLine[6447],-.31]
]
export const arkhyzStops=[
 [9,'Дорога на Архыз',540,.56,'Карачаевск А-155 А-156 Зеленчукская Архыз'],
 [525,'Поворот к Шоанинскому храму',620,.54,'Шоана Шоанинский храм'],
 [1375,'Кумыш',680,.58,'Кумыш А-155'],
 [1561,'Развязка на Зеленчукскую',425,.61,'Сары-Тюз А-156'],
 [3063,'Кардоникская',730,.58,'Кардоникская Красная улица'],
 [4074,'Зеленчукская',740,.56,'Зеленчукская улица Леонова Архыз'],
 [4758,'Даусуз',810,.62,'Даусуз Большой Зеленчук'],
 [5298,'Нижняя Ермоловка',730,.58,'Нижняя Ермоловка'],
 [6391,'Нижний Архыз',780,.6,'Нижний Архыз САО РАН'],
 [8809,'Архыз',740,.59,'Село Архыз улица Ленина'],
 [9358,'Долина Большого Зеленчука',920,.58,'Архыз ущелье Большой Зеленчук'],
 [9820,'Романтик',580,.56,'Курорт Архыз Романтик Млечный путь Северное сияние',arkhyzLine[9820],1.08],
 [10074,'Лунная Поляна',490,.56,'Архыз Лунная поляна Лунный экспресс Зелёная планета',arkhyzLine[10074],2.1]
]
const axis=points=>points.flatMap(([x,z])=>[x,z])
export const resortRoads=[
 [6.8,'А-155 · Дорога на Домбай',axis(dombayLine.slice(0,3961))],
 [6.8,'Теберда · Карачаевская улица',axis(dombayLine.slice(3960,4310))],
 [6.8,'Теберда · улица Ленина',axis(dombayLine.slice(4309,4590))],
 [6.8,'А-155 · Дорога на Домбай',axis(dombayLine.slice(4589,6370))],
 [6.8,'Домбай · Карачаевская улица',axis(dombayLine.slice(6369))],
 [6.8,'А-155 · Дорога на Архыз',axis(arkhyzLine.slice(0,1562))],
 [6.8,'А-156 · Дорога на Архыз',axis(arkhyzLine.slice(1561,8809))],
 [6.8,'Архыз · улица Ленина',axis(arkhyzLine.slice(8808,8870))],
 [6.8,'Дорога на Романтик',axis(arkhyzLine.slice(8869,9821))],
 [6.4,'Дорога на Лунную Поляну',axis(arkhyzLine.slice(9820))],
 ...resortStreets.map(([name,width,line])=>[width,name,axis(line)])
]
export const resortRivers=resortWater.map(([name,width,line])=>[name,width,axis(line)])
export function resortOutline([x,z,w,d,a]){
 const c=Math.cos(a),s=Math.sin(a)
 return [[-w,-d],[w,-d],[w,d],[-w,d]].flatMap(([u,v])=>[x+(u*c-v*s)/2,z+(u*s+v*c)/2])
}
export function addResortPlan(map){
 map.r.push(...resortRoads)
 map.w.push(...resortRivers.map(([name,,line])=>[name,line]))
 map.lake.push(...resortLakes.map(([, ,line])=>axis(line)))
 for(const house of resortHouses){
  const h=house[5]
  map.b.push(['private',h,Math.max(1,Math.round(h/3.1)),'osm','',resortOutline(house)])
 }
}
export const resortRoutes=[
 {prefix:'dombay-',points:dombayLine,stops:dombayStops},
 {prefix:'arkhyz-',points:arkhyzLine,stops:arkhyzStops}
]

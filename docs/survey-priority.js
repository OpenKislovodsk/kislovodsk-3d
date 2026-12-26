import {panorama,googlePanorama,queue} from './survey.js?v=7'

export const surveyCategories = [
 {id: 'essential', label: 'Первоочередное'},
 {id: 'spa', label: 'Санатории'},
 {id: 'hotel', label: 'Гостиницы'},
 {id: 'social', label: 'Социальные объекты'},
 {id: 'food', label: 'Кафе, бары и рестораны'},
 {id: 'heritage', label: 'Архитектура и культура'},
 {id: 'parks', label: 'Парки и природа'},
 {id: 'transport', label: 'Транспорт'},
 {id: 'roads', label: 'Остальная уличная сеть'},
]

const maxDistance = {spa: 105, hotel: 85, social: 105, food: 70, heritage: 95, parks: 100, transport: 115}
const cellSize = 120
const cell = (x, z) => Math.floor(x / cellSize) + ',' + Math.floor(z / cellSize)
const radius = object => maxDistance[object.category]
const objectsFrom = rows => rows.map(([name, x, z, category, tier, source], id) =>
 ({id, name, x, z, category, tier: tier ?? 4, essential: Boolean(tier), source}))

export function linkSurveyObjects(points, objectRows) {
 const grid = new Map(), linked = new Map()
 for (const point of points) {
  const key = cell(point.x, point.z)
  if (!grid.has(key)) grid.set(key, [])
  grid.get(key).push(point)
 }

 for (const object of objectsFrom(objectRows)) {
  const {x, z} = object, limit = radius(object)
  for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
   for (const point of grid.get(cell(x + dx * cellSize, z + dz * cellSize)) ?? []) {
    const distance = Math.hypot(point.x - x, point.z - z)
    if (distance > limit) continue
    if (!linked.has(point.id)) linked.set(point.id, [])
    linked.get(point.id).push({...object, distance})
   }
  }
 }
 for (const items of linked.values()) items.sort((a, b) => a.distance - b.distance || a.id - b.id)
 return linked
}

export function matchesSurveyCategory(links, category) {
 if (!category) return true
 if (category === 'roads') return !links?.length
 return links?.some(object => category === 'essential' ? object.essential : object.category === category) ?? false
}

export function prioritySurveyQueue(points, records, linksByPoint, category = '') {
 const pending = points.filter(point => !records[point.id] && matchesSurveyCategory(linksByPoint.get(point.id), category))
 if (!pending.length || category === 'roads') return queue(pending, records)
 const ranked = pending.map(point => ({
  point,
  anchor: linksByPoint.get(point.id)?.reduce((first, object) => {
   if (!matchesSurveyCategory([object], category)) return first
   if (!first || object.tier < first.tier || object.tier === first.tier && object.id < first.id) return object
   return first
  }, null),
 }))
 const compareTier = (a, b) => (a.anchor?.tier ?? 5) - (b.anchor?.tier ?? 5)
 const origin = ranked.reduce((first, item) =>
  compareTier(item, first) < 0 || compareTier(item, first) === 0 && (item.anchor?.id ?? Infinity) < (first.anchor?.id ?? Infinity) ? item : first,
 ranked[0]).point
 const distance = ({point}) => Math.hypot(point.x - origin.x, point.z - origin.z)
 return ranked.sort((a, b) => compareTier(a, b) || distance(a) - distance(b) ||
  a.point.id.localeCompare(b.point.id, 'en', {numeric: true})).map(({point}) => point)
}

export function essentialSurveyObjects(objectRows, linksByPoint, records) {
 const essential = objectsFrom(objectRows).filter(object => object.essential)
 const counts = new Map(essential.map(object => [object.id, {roadCount: 0, pending: 0}]))
 for (const [pointId, objects] of linksByPoint) for (const object of objects) {
  const count = counts.get(object.id)
  if (!count) continue
  count.roadCount++
  if (!records[pointId]) count.pending++
 }
 return essential.map(object => ({...object, ...counts.get(object.id)}))
}

export function surveyObjectSources(object, air=[]) {
 const street = panorama({...object, az: 0})
 const satellite = new URL(street)
 const ll = satellite.searchParams.get('ll')
 satellite.search = new URLSearchParams({ll, z: '18', l: 'sat'})
 const photos = new URL('https://yandex.ru/images/search')
 photos.searchParams.set('text', 'Кисловодск ' + object.name)
 const mapPhotos = new URL(street)
 mapPhotos.search = new URLSearchParams({ll, z: '18', l: 'stv,sta'})
 const bing = new URL('https://www.bing.com/maps')
 bing.search = new URLSearchParams({cp:(43.9-object.z/111120).toFixed(6)+'~'+(42.72+object.x/80340).toFixed(6),lvl:'19',style:'a'})
 const links = [
  {label: 'Панорамы', url: street},
  {label: 'Google', url: googlePanorama({...object,az:0})},
  {label: 'Фото', url: photos.href},
  {label: 'Снимки на карте', url: mapPhotos.href},
  {label: 'Спутник', url: satellite.href},
  {label: 'Bing · с воздуха', url: bing.href},
 ]
 for(const item of air)if(item.objects.includes(object.name))
  links.push({label:'С воздуха · '+item.year, url:item.source})
 if (object.source) links.push({label: 'Источник', url: object.source})
 return links
}

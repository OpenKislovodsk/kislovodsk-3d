// Часы, телефоны и сайты мест: выгрузка OpenStreetMap плюс данные с официальных сайтов.
// node tools/bake-contacts.mjs <ответ Overpass в JSON>
// Запрос: nwr(43.82,42.60,43.97,42.82)[~"^(opening_hours|phone|contact:phone|website|contact:website)$"~"."][name];out tags center;
import {readFileSync,writeFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {parseHours} from '../docs/opening-hours.js'

const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url)))
const city=read('city.json'),raw=read('places.json')
const places=raw.map(([n,x,z,k],i)=>[n,x,z,i===6?'spa':i<22?'sight':k==='pin'?'pin':'sight'])
for(const p of city.poi)if(!places.slice(0,22).some(q=>Math.hypot(q[1]-p[1],q[2]-p[2])<45&&q[3]===p[3]))places.push([...p])
const original=places.map(p=>[...p])
console.debug=()=>{}
const atlas=register(city,places)
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/санаторий|гостиница|отель|[^a-zа-я0-9]/g,'')
const {elements,osm3s}=JSON.parse(readFileSync(process.argv[2]))
function phones(tags){
 const list=[]
 for(const part of (tags.phone||tags['contact:phone']||'').split(/[;,]/)){
  let n=part.replace(/\D/g,'')
  if(n.length===11&&n[0]==='8')n='7'+n.slice(1)
  // 87397 — опечатка в коде города 87937, такой номер никуда не ведёт.
  if(/^7\d{10}$/.test(n)&&!n.startsWith('787397')&&!list.includes(n))list.push(n)
 }
 return list.slice(0,2)
}
function site(tags){
 try{
  const url=new URL(tags.website||tags['contact:website'])
  if(!/^https?:$/.test(url.protocol)||/booking|reservationsteps|instagram|facebook|kislovodsk-kurort|kmvline|t\.me|wa\.me/.test(url.hostname))return ''
  return url.origin+(url.pathname==='/'?'/':url.pathname)
 }catch{return ''}
}
// Имена в OpenStreetMap, которые отличаются от имён на карте.
const known={
 'Санаторий имени С. М. Кирова':'r25','Санаторий имени Орджоникидзе':'r45',
 'Северо-Кавказский специализированный санаторно-реабилитационный центр МЧС России':'r6',
 'Центросоюз':'r66','Санаторий "Самара"':'r51','Санаторий «Электроника»':'r56',
 'Кисловодский государственный цирк имени Г. М. Трахтенберга':'p17','Усадьба А. И. Твалчрелидзе':'s80',
 'Историко-краеведческий музей «Крепость»':'p8'
}
// Одноимённые магазины и кафе рядом с памятником или санаторием.
const strangers=new Set(['r0','p1','miraGrocery','centralGrocery','r61'])
const best=new Map()
for(const e of elements){
 const {lon,lat}=e.center??e,x=(lon-42.72)*80340,z=(43.9-lat)*111120,n=norm(e.tags.name)
 if(!n||/апартамент|квартир|посуточно/i.test(e.tags.name))continue
 let near
 for(const [i,[name,px,pz,kind]] of original.entries()){
  if(kind==='street')continue
  const gap=Math.hypot(px-x,pz-z)
  if(gap<90&&norm(name)===n&&(!near||gap<near.gap))near={gap,i}
 }
 const named=atlas.keys.get(known[e.tags.name.replace(/\s+/g,' ')])
 if(!near&&!named)continue
 const rec=named??atlas.index.get(atlas.aliasTo.get(near.i)??near.i)
 if(strangers.has(rec?.code))continue
 const hours=parseHours(e.tags.opening_hours)?e.tags.opening_hours:''
 const street=e.tags['addr:street'],house=e.tags['addr:housenumber']
 const row=[rec?.code??'',rec?.n??original[near.i][0],Math.round(rec?.x??original[near.i][1]),Math.round(rec?.z??original[near.i][2]),
  hours,phones(e.tags),site(e.tags),street&&house?street+', '+house:'']
 if(!row[4]&&!row[5].length&&!row[6])continue
 const id=row[0]||row.slice(1,4).join('|'),score=r=>!!r[4]+r[5].length+!!r[6]+!!r[7]
 if(!best.has(id)||score(best.get(id))<score(row))best.set(id,row)
}
const date=osm3s.timestamp_osm_base.slice(0,10)
const rows=[...best.values()].sort((a,b)=>a[1].localeCompare(b[1],'ru')||a[2]-b[2])
writeFileSync(new URL('../docs/place-contacts.js',import.meta.url),`// Создано tools/bake-contacts.mjs. Данные © участники OpenStreetMap, ODbL 1.0.
// [код места, имя, x, z, часы, телефоны, сайт, адрес]
export const osmDate='${date}'
export const osmContacts=[
${rows.map(r=>' '+JSON.stringify(r)).join(',\n')}
]
`)
console.log(rows.length,'мест, часы',rows.filter(r=>r[4]).length,'телефон',rows.filter(r=>r[5].length).length,'с карточкой',rows.filter(r=>r[0]).length)

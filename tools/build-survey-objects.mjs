import {churches} from '../docs/churches.js'
import {guideData} from '../docs/guide-data.js'
import {resortViews} from '../docs/resortViews.js'
import {readFileSync, writeFileSync} from 'node:fs'

const root = new URL('../docs/', import.meta.url)
const read = name => JSON.parse(readFileSync(new URL(name, root)))
const {poi, b: buildings} = read('city.json')
const places = read('places.json')

// Existing map anchors, in the order to visit within each priority group.
// The order groups the central visitor routes before citywide places.
const parkRoute = 'https://kispark.ru/routes/terrenkur-2/'
const cityGuide = 'https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151?page=4'
const cityResorts = 'https://adm-kislovodsk.ru/site/section?id=253'
const curated = [
 ['Курортный бульвар', -260, -340, 'heritage', 1],
 ['Музыкальный фонтан', -190, -278, 'heritage', 1],
 ['Главные нарзанные ванны', -277, -254, 'heritage', 1, cityGuide],
 ['Ресторан «Высота 5642»', -171, -277, 'food', 1],
 ['Нарзанная галерея', -239, -8, 'heritage', 1, parkRoute],
 ['Колоннада', -257, 149, 'heritage', 1, cityGuide],
 ['Гранд-Отель', -299, 52, 'hotel', 1],
 ['Колесо обозрения', -104, -357, 'parks', 1],
 ['Филармония им. В. И. Сафонова', -41, -153, 'heritage', 1],
 ['Железнодорожный вокзал', 10, -213, 'transport', 1],
 ['Дача Шаляпина', 240, -106, 'heritage', 1, 'https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/gbuk-sk-literaturno-muzykalnyi-muzei-dacha-shaliapina'],
 ['Музей Солженицына', 336, -120, 'heritage', 1],
 ['Малая Каскадная лестница', 645, -262, 'parks', 1],
 ['Каскадная лестница', 563, 187, 'parks', 1],
 ['Санаторий «Плаза»', 1035, -43, 'spa', 1],
 ['Санаторий «Красные Камни»', 803, 66, 'spa', 1],
 ['Санаторий «Нарзан»', -197, -126, 'spa', 1, 'https://sannarzan.ru/about/history/'],
 ['Санаторий «Луч»', 50, 228, 'spa', 1, 'https://www.centrluch.ru/about/history/'],
 ['Санаторий им. А. М. Горького', 180, 130, 'spa', 1, 'https://sangork.ru/'],
 ['Центральный военный санаторий («Кисловодский»)', 699, -236, 'spa', 1, 'https://kislovodsk-cbs.ru/kraevedenie/112-sanatorii-kislovodska/786-sanatorno-kurortnyj-kompleks-qseverokavkazskijq-mo-rf-filial-qsanatorij-lkislovodskijq'],
 ['Санаторий им. Г. К. Орджоникидзе', 1464, -129, 'spa', 1, 'https://www.consultant.ru/document/cons_doc_LAW_251844/'],
 ['Санаторий им. С. М. Кирова', 1210, -107, 'spa', 1, 'https://kirova.ru/o-sanatorii/'],
 ['Санаторий им. Г. Димитрова', 1242, -2, 'spa', 1, 'https://dimitrowa.ru/'],
 ['Санаторий им. Н. А. Семашко', 293, -192, 'spa', 1, 'https://rzdz.ru/ru/kislovodsk/sanatorium-semashko'],
 ['Санаторий «Крепость»', -227, 511, 'spa', 2, 'https://kmvfort.ru/'],
 ['Санаторий «Центросоюз»', 346, 323, 'spa', 2, 'https://centrosouz.com/'],
 ['Санаторий «Узбекистан»', -107, 652, 'spa', 2, 'https://uzbekistan-kmv.ru/contacts'],
 ...resortViews.map(([,name,x,z,,,,,url]) => ['Санаторий «'+name+'»',x,z,'spa',2,url]),
 ['Санаторий «Кавказ»', -87, 1066, 'spa', 2, cityResorts],
 ['Санаторий «Смена»', 860, -312, 'spa', 2, 'https://skfmba.ru/smena-kontakty'],
 ['Санаторий «Родник»', 770, 1227, 'spa', 2, 'https://rodnik-cmw.ru/contacts/'],
 ['Санаторий «Заря»', 1667, 1814, 'spa', 2, 'https://www.zarya-kmv.ru/'],
 ['Городская больница', -1607, 440, 'social', 2, 'https://kgb26.ru/o_bolnice/'],
 ['Курортная больница', 194, -290, 'social', 2],
 ['Городская детская больница', -1799, -325, 'social', 2],
 ['Автовокзал', 1072, -5320, 'transport', 2],
 ['Центральный рынок', -748, -1058, 'social', 2],
 ['Администрация города Кисловодска', -211, -1376, 'social', 2],
 ['Санаторий МЧС', 273, -2539, 'spa', 2],
 ['Отель «Ле Бристоль»', -295, -958, 'hotel', 2],
 ['Желябовский источник', -25, -725, 'heritage', 2],
 ['Музей «Крепость»', -303, 597, 'heritage', 2],
 ['Мемориал «Журавли»', -341, 688, 'heritage', 2],
 ['Свято-Никольский собор', -239, 712, 'heritage', 2],
 ['Музей-усадьба художника Ярошенко', -86, 777, 'heritage', 2],
 ['Соборная мечеть', -453, 604, 'heritage', 2],
 ['Армянская церковь Сурб Вардан', -1627, 36, 'heritage', 2, 'https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/tserkov-sviatogo-vardana-mamikoniana'],
 ['Цирк', -28, -1553, 'heritage', 2],
 ['Конгресс-центр «Россия»', -70, -1373, 'heritage', 2],
 ['Стадион «Олимпийский»', 210, -2274, 'social', 2],
 ['Шахматный домик', 64, 565, 'parks', 2, parkRoute],
 ['Цветочный календарь', -116, 353, 'parks', 2],
 ['Зеркальный пруд и Стеклянная струя', 31, 732, 'parks', 2, cityGuide],
 ['Мостик «Дамский каприз»', 52, 822, 'parks', 2, cityGuide],
 ['Красные камни', 714, 275, 'parks', 2],
 ['Долина роз', 1456, 451, 'parks', 2, 'https://kispark.ru/visitors/faq/'],
 ['Храм воздуха', 1328, 331, 'parks', 2, parkRoute],
 ['Канатная дорога · нижняя станция', 1373, 227, 'parks', 2, 'https://kispark.ru/about/'],
 ['Канатная дорога · верхняя станция', 3084, 178, 'parks', 2, 'https://kispark.ru/about/'],
 ['Старое озеро', -2184, -1482, 'parks', 3],
 ['Лермонтовский водопад', 281, 1823, 'parks', 3],
 ['Кольцо-гора', -2111, -4613, 'parks', 3, 'https://kavkaz.travel/attractions/83'],
 ['Замок коварства и любви', -4388, 313, 'parks', 3, 'https://www.zamoklove.ru/'],
 ['Медовые водопады', -10694, 1847, 'parks', 3, 'https://medovye-vodopady.com/'],
]

const aliases = new Map([
 ['цветомузыкальный поющий фонтан', 'музыкальный фонтан'],
 ['5642 высота', 'высота 5642'],
 ['историко краеведческий музей крепость', 'музей крепость'],
 ['журавли памятник погибшим воинам', 'мемориал журавли'],
 ['стеклянная струя', 'зеркальный пруд и стеклянная струя'],
 ['армянская апостольская церковь сурб вардан', 'армянская церковь сурб вардан'],
 ['северо кавказский специализированный санаторно реабилитационный центр мчс россии', 'мчс'],
 ['санаторий им а м горького', 'горького'],
 ['санаторий им горького', 'горького'],
 ['санаторий имени орджоникидзе', 'орджоникидзе'],
 ['санаторий им г к орджоникидзе', 'орджоникидзе'],
 ['санаторий имени с м кирова', 'кирова'],
 ['санаторий им с м кирова', 'кирова'],
 ['санаторий имени георгия димитрова', 'димитрова'],
 ['санаторий им г димитрова', 'димитрова'],
 ['санаторий им семашко', 'семашко'],
 ['санаторий им н а семашко', 'семашко'],
 ['центральный военный санаторий кисловодский', 'центральный военный санаторий'],
])
function nameKey(name) {
 const key = name.toLowerCase().replaceAll('ё', 'е').replace(/^cанаторий/, 'санаторий').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
 return (aliases.get(key) ?? key).replace(/^(?:санаторий|ресторан|отель|гостиница) /, '')
}

const tags = {spa: 'spa', hotel: 'hotel', food: 'food', sight: 'heritage', market: 'social'}
const named = [
 [/^(?:санатор(?:ий|но)|пансионат|лечебный корпус|санаторно)[\s-]/i, 'spa'],
 [/^(?:гостиница|(?:мини[- ]|бутик[- ])?отель|апарт[- ]отель|гостевой дом|хостел)(?:\s|[«"]|$)/i, 'hotel'],
 [/(?:больница|поликлиника|родильный дом|пожарная часть|школа|гимназия|лицей|детский сад|детсад|администрация города|суд|стадион|дворец спорта|муниципальная библиотека)/i, 'social'],
 [/(?:автовокзал|железнодорожный вокзал|автостанция)|^вокзал$/i, 'transport'],
 [/(?:^кафе|ресторан|кофейня|^бар(?:\s|$)|^паб(?:\s|$)|столовая|закусочная|шашлычная)/i, 'food'],
 [/(?:^музей|храм|церковь|собор|мечеть|филармония|^театр|^цирк|бювет|галерея)/i, 'heritage'],
]
function category(name) {
 // No street addresses or generic POI labels. A typed entry can still use its source category.
 return named.find(([pattern]) => pattern.test(name))?.[1]
}
const objects = []
const names = new Map()
function add(row) {
 const [name, x, z, group] = row
 if (!group || !name || /^(?:достопримечательность|вид|скульптура|фонтан|беседка)$/i.test(name)) return
 const key = nameKey(name)
 const prior = names.get(key) ?? []
 if (prior.some(other => Math.hypot(other[1] - x, other[2] - z) <
  (group === 'spa' && other[3] === 'spa' && other[4] ? 120 : 45))) return
 prior.push(row)
 names.set(key, prior)
 objects.push(row)
}

for (const row of curated) add(row)
for (const [code, name, x, z] of churches)
 add([name, x, z, 'heritage', 2, guideData[code].source])
for (const [code, name, x, z, group] of [
 ['lakeCafe', 'Кафе «Под самолётом»', -1971, -1444, 'food'],
 ['lakeHotel', 'Гостиница на Озёрной', -1946, -1416, 'hotel'],
 ['trout', 'Форелевый племенной завод', -1838, -3187, 'parks'],
 ['baba', 'Баба-яга · Комсомольский парк', -1862, -1265, 'parks'],
 ['ridgeTowers', 'Боргустан · вышки связи', -2248, -5995, 'parks'],
 ['newLake', 'Новое озеро · Подкумок', -318, -4429, 'parks'],
 ['sofia-falls', 'Софийские водопады', -115998, 51640, 'parks']
]) add([name, x, z, group, 2, guideData[code].source])
for (const [name, x, z, type] of poi) {
 const match = category(name)
 const park = type === 'sight' && /камн|парк|аллея|смотровая|грот|скала|водопад|хребет/i.test(name)
 const group = match ?? (park ? 'parks' : tags[type])
 if (type === 'shop' && group !== 'social' && group !== 'transport') continue
 if (type === 'food' && /^магазин\s/i.test(name)) continue
 add([name, x, z, group])
}
for (const [name, x, z, type] of places) {
 if (type === 'pin' && !category(name)) continue
 const group = category(name) ?? {museum: 'heritage', train: 'transport', park: 'parks', flower: 'parks', mount: 'parks', water: 'parks'}[type]
 add([name, x, z, group])
}
for (const [type, , , , name, outline] of buildings) {
 if (!name || !['public', 'spa', 'hotel'].includes(type) || outline.length < 8) continue
 const group = category(name)
 if (!group) continue
 let x = 0, z = 0
 const count = (outline.length - 2) / 2
 for (let i = 0; i < outline.length - 2; i += 2) {
  x += outline[i] / count
  z += outline[i + 1] / count
 }
 add([name, Math.round(x), Math.round(z), group])
}
writeFileSync(new URL('survey-objects.json', root), JSON.stringify(objects) + '\n')
console.log(objects.length, 'survey objects')

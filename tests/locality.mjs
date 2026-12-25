import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {houseLabel,localityAt,streetAt,streetGroups,withLocality} from '../docs/locality.js'
import {houseIndex} from '../docs/house-addresses.js'
import {houseNames} from '../docs/locality-houses.js'
import {translatePlace} from '../docs/place-languages.js'

const read=file=>JSON.parse(readFileSync(new URL('../docs/'+file+'.json',import.meta.url)))
const {b:buildings}=read('city')
const {r:roads,b:flat}=read('map')
const samples=[
 ['Аликоновка',-2818,-1274],['Белореченский',2842,-1394],
 ['Высокогорный',642,5574],['Зеленогорский',-4247,-553],
 ['Индустрия',-1097,3288],['Левоберезовский',-4531,3563],
 ['Луначарский',-2352,-338],['Нарзанный',2406,3699],
 ['Новокисловодский',749,2607],['Правоберезовский',-2747,5450]
]
for(const [name,x,z] of samples){
 assert.equal(localityAt(x,z),name)
 for(const language of ['en','zh','tr']){
  assert.ok(!/[а-яё]/i.test(translatePlace(name,language)))
 }
}
assert.equal(localityAt(-264,-239),'')
assert.equal(withLocality('Курортный бульвар',''),'Курортный бульвар')
assert.equal(withLocality('Аликоновка · Прямая улица','Аликоновка'),'Аликоновка · Прямая улица')
for(const [id,expected] of [
 [621,'Зеленогорский · Центральная улица 30'],
 [4796,'Аликоновка · Бригадная улица 8'],
 [5061,'Белореченский · Набережная улица 29'],
 [16721,'Луначарский · 2-й Зеленогорский переулок 17Б']
]){
 assert.equal(houseLabel(id,buildings[id][4],buildings[id][5],roads,''),expected)
 assert.equal(houseLabel(id,houseNames[id],flat[id].at(-1),roads,''),expected)
}
const streets=streetGroups(roads)
for(const name of ['Зеленогорский','Индустрия','Мирный','Подкумок']){
 const label=name+' · Совхозная улица'
 const {point}=streets.get(label)
 assert.equal(localityAt(...point),name)
 assert.equal(streetAt(roads,...point),'Совхозная улица')
}
const crossing=streetGroups([[5,'Улица',[-4300,-530,-2000,-530]]])
assert.ok(crossing.has('Зеленогорский · Улица'))
assert.ok(crossing.has('Улица'))
assert.equal(streetAt([[5,'Улица',[0,0,0,0,20,0]]],10,1),'Улица')
assert.equal(streetAt([[5,'Улица',[0,0,20,0]]],10,40),'')

// Unlabelled contours must have a location even outside the settlement rings.
const addresses=read('house-addresses')
const pins=read('places')
const cityIndex=houseIndex(buildings,pins,addresses)
const flatIndex=houseIndex(flat,pins,addresses,true)
assert.equal(addresses.base.length,buildings.length)
assert.equal(addresses.extra.length,read('building-coverage').length)
for(const [id,name] of [[316,'Нежинский · 61'],[5369,'проспект Победы 155'],[15714,'улица Гастелло 34З/3']]){
 assert.equal(houseLabel(id,cityIndex.names[id],buildings[id][5],roads),name)
 assert.equal(houseLabel(id,flatIndex.names[id],flat[id].at(-1),roads),name)
 assert.ok(flatIndex.search.some(([label])=>label===name))
}
assert.match(houseLabel(8,'',buildings[8][5],roads),/^Рядом · проспект Победы · 43[.]\d+, 42[.]\d+$/)
assert.match(houseLabel(0,'',buildings[0][5],roads),/^43[.]\d+, 42[.]\d+$/)
assert.match(houseLabel(520,cityIndex.names[520],buildings[520][5],roads),/№ 56/)
assert.ok(!cityIndex.search.some(([name])=>name.startsWith('№ ')))
assert.equal(translatePlace('Рядом · проспект Победы · 43.93746, 42.72705','en'),'Nearby · Pobedy Avenue · 43.93746, 42.72705')
assert.equal(withLocality('Нежинский · 1','Мирный'),'Нежинский · 1')
assert.equal(withLocality('Левоберёзовский · 30','Левоберезовский'),'Левоберёзовский · 30')

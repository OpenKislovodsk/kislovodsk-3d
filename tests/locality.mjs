import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {houseLabel,localityAt,streetAt,streetGroups,withLocality,gpsSearch,center} from '../docs/locality.js'
import {houseIndex} from '../docs/house-addresses.js'
import {prepareDistrict,districtPins,districtStyles,districtFront} from '../docs/district-fronts.js'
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

// The two maps share the same survey, even though their base data uses
// different height fields. The historic address still leads to the same pin.
const plan=read('map').b,model=read('city').b,places=[]
prepareDistrict(plan,places,true)
prepareDistrict(model,places)
districtPins(places)
for(const [id,style] of districtStyles){
 const row=model[id]
 assert.ok(style.edge<row[5].length/2-1)
 if(style.floors)assert.equal(plan[id][0],row[1])
}
for(const [id,floors] of [[10781,1],[11544,12],[11542,12],[11392,12],[15512,10],[15513,10],[17651,6],[17652,6]]){
 assert.equal(model[id][2],floors)
}
for(let i=16360;i<=16386;i++){
 assert.equal(model[i][2],3)
 assert.match(model[i][4],/Катыхина 18[13]\/[0-9]+$/)
}
assert.equal(model[5515][4],'проспект Победы 8А')
const house=places.find(p=>p[0]===model[5515][4])
assert.match(house[5],/Московская 8А/)
assert.equal(places.filter(p=>p[0]===model[2860][4]).length,1)

// The corrected street name must be identical in the search, street and house layers.
const regionalRoads=structuredClone(roads),regionalPins=structuredClone(pins)
prepareDistrict(model,regionalPins,false,regionalRoads)
const coverage=read('building-coverage')
const houseResults=houseIndex(model,regionalPins,addresses,false,regionalRoads,coverage)
const flatResults=houseIndex(plan,regionalPins,addresses,true,regionalRoads,coverage)
assert.equal(model[1065][4],'улица Апанасенко 5')
assert.equal(houseResults.names[1065],flatResults.names[1065])
assert.ok(regionalRoads.some(([,name])=>name==='улица Апанасенко'))
for(const district of ['Мирный','Нежинский']){
 const unknown=houseResults.search.find(([name])=>name.startsWith(district+' · Рядом · '))
 assert.ok(unknown)
 const [name,x,z]=unknown
 const gps=gpsSearch('GPS ≈ '+name.split(' · ').at(-1),regionalRoads)
 assert.ok(Math.hypot(x-gps.point[0],z-gps.point[1])<1)
 assert.ok(flatResults.search.some(([label])=>label===name))
}
assert.equal(gpsSearch('улица Апанасенко 5',regionalRoads),null)
assert.equal(gpsSearch('52.10000, 41.00000',regionalRoads),null)
for(const [id,style] of districtStyles){
 if(style.style!=='neighborhood')continue
 const row=model[id]
 const level=row[2]
 const centerName=localityAt(...center(row[5]))
 assert.ok(['Мирный','Нежинский'].includes(centerName)||row[4].startsWith('улица Апанасенко'))
 const faces=districtFront({
  identify(){},level(){},place(){return {box(){},sign(){}}}
 },row,id,0,row[1])
 assert.ok(faces.has(style.edge))
 assert.equal(row[2],level)
}

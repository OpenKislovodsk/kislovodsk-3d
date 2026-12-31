import {sofiaPoint} from './sofia.js?v=21323'
import {arkhyzStops} from './arkhyz-lifts.js?v=1'
import {resortWater,resortLifts} from './resort-data.js?v=4'
import {lifts} from './elbrus-sites.js?v=2'
import {language} from './language.js?v=21323'

const column=['ru','en','zh','tr'].indexOf(language)
const notices={
 estate:['Центральная усадьба · тропа 1,9 км · музей природы, дендропарк и вольеры',
  'Central estate · 1.9 km trail · nature museum, arboretum and animal enclosures',
  '中央庄园 · 1.9 公里步道 · 自然博物馆、树木园和动物园',
  'Merkez yerleşkesi · 1,9 km patika · doğa müzesi, arboretum ve hayvan barınakları'],
 lake:['Теберда · ледниковое озеро','Teberda · glacial lake','捷别尔达 · 冰川湖','Teberda · buzul gölü'],
 valley:['Долина реки Теберды · Тебердинский национальный парк','Teberda River valley · Teberda National Park','捷别尔达河谷 · 捷别尔达国家公园','Teberda Nehri vadisi · Teberda Millî Parkı'],
 dombay:['Долины Алибека, Аманауза и Домбай-Ульгена','Alibek, Amanauz and Dombay-Ulgen valleys','阿利别克、阿马瑙兹和栋拜乌尔根山谷','Alibek, Amanauz ve Dombay-Ulgen vadileri'],
 azau:['Баксанское ущелье · нижняя станция канатной дороги','Baksan Gorge · lower cable car station','巴克桑峡谷 · 缆车下站','Baksan Vadisi · alt teleferik istasyonu'],
 cheget:['Баксанское ущелье · нижняя станция кресельной дороги','Baksan Gorge · lower chairlift station','巴克桑峡谷 · 吊椅索道下站','Baksan Vadisi · alt telesiyej istasyonu']
}

export function registerResortFeatures(places,atlas,resorts,elbrus){
 function describe(code,key){
  const rec=atlas?.keys.get(code)
  if(rec)rec.description=notices[key][column]
 }
 function add(code,name,point,r,alias,description){
  const [x,z]=point,i=places.length
  places.push([name,x,z,atlas?'sight':'pin',null,alias])
  if(!atlas)return
  const rec={code,i,n:name,x,z,r,p:.68,a:.4,k:'sight',alias,panorama:true,top:0,description}
  atlas.index.set(i,rec)
  atlas.keys.set(code,rec)
  atlas.records.push(rec)
 }
 if(resorts){
  arkhyzStops(places,atlas,add)
  add('sofia-falls','Софийские водопады',sofiaPoint,265,'Архыз София Софийское ущелье водопад Sofia waterfalls')
  const falls=atlas?.keys.get('sofia-falls')
  if(falls)Object.assign(falls,{a:Math.PI,p:.42,top:72})
  describe('dombay-4275','estate')
  describe('dombay-4372','lake')
  describe('dombay-5264','valley')
  describe('dombay-6447','dombay')
  const river=name=>resortWater.find(row=>row[0]===name)[2]
  const amanauz=river('Аманауз')
  add('dombay-teberda-source','Исток Теберды',amanauz.at(-1),560,
   'Гоначхир Аманауз слияние рек Тебердинская долина Teberda',notices.valley[column])
  add('dombay-alibek','Устье Алибека',river('Алибек').at(-1),360,
   'Алибек Аманауз Домбай слияние Alibek',notices.dombay[column])
  add('dombay-ulgen','Устье Домбай-Ульгена',river('Домбай-Ульген').at(-1),350,
   'Аманауз Домбай-Ульген слияние Dombay Ulgen',notices.dombay[column])
  for(const [name,kind,line] of resortLifts){
   if(!/^D[123]/.test(name))continue
   const id=name.slice(0,2)
   const title=id==='D1'?'Домбай · Канатная дорога D1':'Мусса-Ачитара · Станция '+id
   const point=id==='D1'?line[0]:line.at(-1)
   add('dombay-lift-'+id,title,point,490,'Домбай Мусса Ачитара канатная дорога '+id+' Mussa Achitara',
    notices.dombay[column])
   const rec=atlas?.keys.get('dombay-lift-'+id)
   if(rec){rec.r=160;rec.p=.46;rec.a=-1.57}
   if(id==='D1')add('dombay-lift-transfer','Домбай · Пересадка D1 — D2',line.at(-1),150,
    'Домбай 2277 Мусса Ачитара канатная дорога D2',notices.dombay[column])
  }
  for(const [id,title] of [['B1','Маятниковая'],['A1','Кресельная · 1-я очередь'],['A3','Кресельная · 3-я очередь']]){
   const points=resortLifts.find(([name])=>name.startsWith(id))[2]
   add('dombay-lift-'+id,'Домбай · '+title,points[0],120,'Канатная дорога '+id,notices.dombay[column])
  }
  add('dombay-futuro','Домбай · Тарелка',[-85716.35,67223.16],48,
   'Мусса Ачитара гостиница Футуро Futuro',notices.dombay[column])
  const lake=atlas?.keys.get('dombay-4372')
  if(lake){lake.r=380;lake.p=.66;lake.a=1.6}
 }
 if(elbrus){
  describe('elbrus-azau','azau')
  describe('elbrus-cheget','cheget')
  const azau=lifts.find(([name,kind])=>name==='Эльбрус-1'&&kind==='gondola')[2]
  const cheget=lifts.find(([name])=>name==='Чегет')[2]
  add('elbrus-azau-lift','Поляна Азау · Канатная дорога',azau[0],380,
   'Эльбрус Баксан Azau',notices.azau[column])
  add('elbrus-cheget-lift','Поляна Чегет · Канатная дорога',cheget[0],380,
   'Чегет Баксан Cheget',notices.cheget[column])
 }
}

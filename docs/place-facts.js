import {osmContacts,osmDate} from './place-contacts.js?v=1'

// Сведения с официальных сайтов. Дата — день, когда их сверили с источником.
// Если часы на сайте не указаны, здесь их нет: догадки хуже пустой строки.
const official={
 p4:{hours:'Mo-Su 10:00-18:00',desk:'17:30',phones:['78793767560','78793767530'],site:'https://dacha-shalyapina.ru/',
  address:'улица Шаляпина, 1',date:'2026-12-31'},
 p8:{hours:'Mo-Su 10:00-18:00',phones:['78793737123','78793737039'],site:'https://museum-krepost.ru/',
  address:'проспект Мира, 11',date:'2026-12-31'},
 p11:{phones:['78793730350'],extension:'8',site:'https://kispark.ru/',date:'2026-12-31'},
 p14:{phones:['78793721818','78793721817'],site:'https://kursal.ru/',address:'проспект Карла Маркса, 3А',date:'2026-12-31'},
 // Про субботу на сайте собора ничего не сказано.
 p15:{hours:'Mo-Fr 07:00-19:00; Sa unknown; Su 05:30-18:30',phones:[],site:'https://jivonosniy-istochnik.ru/',date:'2026-12-31'},
 bl:{phones:['79064130320'],site:'https://tmblagodat.ru/',address:'проспект Дзержинского, 11А',date:'2026-12-31'},
 s120:{hours:'Mo off; Tu,Fr-Su 11:00-18:00; We,Th 09:30-19:30',phones:['79858500384','74956955308'],
  site:'https://goslitmuz.ru/museums/informatsionno-kulturnyy-tsentr-muzey-a-i-solzhenitsyna-v-kislovodske/',
  address:'улица Александра Солженицына, 3',date:'2026-12-31'}
}
official.p21=official.p11
const byCode=new Map(),byName=new Map()
for(const [code,name,x,z,hours,phones,site,address] of osmContacts){
 const facts={hours,phones,site,address,date:osmDate,osm:true}
 if(code)byCode.set(code,facts)
 else{
  if(!byName.has(name))byName.set(name,[])
  byName.get(name).push({x,z,facts})
 }
}
for(const [code,facts] of Object.entries(official))byCode.set(code,facts)
export const officialCodes=Object.keys(official)
// У сетевых магазинов одно имя на весь город, поэтому сверяем и положение.
export function placeFacts(code,name,x,z){
 if(byCode.has(code))return byCode.get(code)
 let best,gap=60
 for(const item of byName.get(name)??[]){
  const d=Math.hypot(item.x-x,item.z-z)
  if(d<gap){gap=d;best=item.facts}
 }
 return best
}
export function phoneText(n){
 const code=n.slice(1,5)==='8793'?5:3,rest=n.slice(1+code)
 return '+7 ('+n.slice(1,1+code)+') '+(code===5?rest.replace(/(.)(..)(..)/,'$1-$2-$3'):rest.replace(/(...)(..)(..)/,'$1-$2-$3'))
}

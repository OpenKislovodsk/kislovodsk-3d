import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseHours,openState,moscowClock,isHoliday,weekRows} from '../docs/opening-hours.js'
import {osmContacts} from '../docs/place-contacts.js'
import {placeFacts,phoneText,officialCodes} from '../docs/place-facts.js'
import {statusOf} from '../docs/place-card.js'

// Будни вне праздников: 16 декабря 2026 года — среда.
const at=(day,time)=>{
 const [h,m]=time.split(':').map(Number)
 return {day,minute:h*60+m,date:14+day,month:12}
}
const state=(text,day,time)=>openState(parseHours(text),at(day,time))
assert.equal(state('24/7',2,'03:00').state,'always')
assert.deepEqual(state('Mo-Su 10:00-18:00',2,'12:00'),{state:'open',until:1080})
assert.deepEqual(state('Mo-Su 10:00-18:00',2,'18:00'),{state:'closed',from:600,day:3})
assert.deepEqual(state('07:00-09:00,11:00-14:00,16:00-19:00',0,'10:00'),{state:'closed',from:660,day:0})
assert.deepEqual(state('Mo-Fr 09:00-18:00',4,'19:00'),{state:'closed',from:540,day:0},'после пятницы — понедельник')
// Ночная работа переходит на следующий день, в том числе с воскресенья на понедельник.
assert.deepEqual(state('Mo-Su 19:00-05:00',0,'03:00'),{state:'open',until:300})
assert.equal(state('Sa 10:00-01:30',6,'01:00').state,'open')
assert.equal(state('Sa 10:00-01:30',6,'01:30').state,'closed')
assert.deepEqual(state('Mo-Su 10:00-24:00',1,'23:59'),{state:'open',until:0})
assert.equal(state('Mo-Fr 07:00-19:00; Sa unknown; Su 05:30-18:30',5,'12:00').state,'unknown')
assert.equal(state('Mo,Th-Su 10:00-23:00',1,'12:00').state,'closed')
for(const bad of ['','Mo-Su 08:30-08:30','Mo-Sa 10:00-19:00 Sun 11:00-17:00','PH -1 day 09:00-13:00','9-18','Mo-Su 25:00-26:00','sunrise-sunset'])
 assert.equal(parseHours(bad),null,bad)
assert.deepEqual(weekRows(parseHours('Mo off; Tu,Fr-Su 11:00-18:00; We,Th 09:30-19:30')).map(r=>r.slice(0,2)),[[0,0],[1,1],[2,3],[4,6]])
// Часы идут по Москве, а не по поясу зрителя.
assert.deepEqual(moscowClock(new Date('2026-12-15T22:30:00Z')),{day:2,minute:90,date:16,month:12})
assert.ok(isHoliday({date:1,month:1})&&isHoliday({date:9,month:5})&&!isHoliday({date:9,month:1}))
assert.equal(openState(parseHours('Mo-Su 10:00-18:00'),moscowClock(new Date('2027-01-01T09:00:00Z'))).state,'holiday')
assert.equal(statusOf({hours:'Mo-Su 10:00-18:00'},at(2,'12:00')).text,'Открыто до 18:00')
assert.equal(statusOf({hours:'Mo-Su 10:00-18:00'},at(2,'20:00')).text,'Закрыто · откроется завтра в 10:00')
assert.equal(statusOf({phones:[]}),null)

const seen=new Set()
for(const [code,name,x,z,hours,phones,site,address] of osmContacts){
 const id=code||name+x+','+z
 assert.ok(!seen.has(id),'повтор: '+id);seen.add(id)
 assert.ok(name&&Number.isInteger(x)&&Number.isInteger(z)&&typeof address==='string',id)
 assert.ok(!hours||parseHours(hours),name+': '+hours)
 assert.ok(phones.length<=2&&phones.every(n=>/^7\d{10}$/.test(n)),name)
 if(site)assert.match(new URL(site).protocol,/^https?:$/,name)
 assert.ok(hours||phones.length||site,name)
}
assert.ok(osmContacts.length>250)
for(const code of officialCodes){
 const facts=placeFacts(code)
 assert.ok(!facts.osm&&facts.site.startsWith('https://'),code)
 assert.match(facts.date,/^20\d\d-\d\d-\d\d$/,code)
 assert.ok(!facts.hours||parseHours(facts.hours),code)
 assert.ok(facts.phones.every(n=>/^7\d{10}$/.test(n)),code)
}
// Сетевой магазин находится по имени и месту, а не по одному имени.
const shop=osmContacts.find(r=>!r[0])
assert.ok(placeFacts(undefined,shop[1],shop[2]+20,shop[3]))
assert.equal(placeFacts(undefined,shop[1],shop[2]+9000,shop[3]),undefined)
assert.equal(phoneText('78793721818'),'+7 (87937) 2-18-18')
assert.equal(phoneText('78005554633'),'+7 (800) 555-46-33')
assert.match(readFileSync(new URL('../NOTICE.md',import.meta.url),'utf8'),/place-contacts\.js/)

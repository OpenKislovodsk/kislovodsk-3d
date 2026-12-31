// Часы работы в записи OpenStreetMap: дни недели, перерывы, работа после полуночи,
// выходные. Незнакомую запись не угадываем, а возвращаем null.
const days=['Mo','Tu','We','Th','Fr','Sa','Su']
const minutes=text=>{
 const [h,m]=text.split(':').map(Number)
 return h<=24&&m<60&&h*60+m<=1440?h*60+m:NaN
}
function dayList(text){
 const list=new Set()
 for(const part of text.split(',')){
  if(part==='PH')continue
  const [a,b=a]=part.split('-').map(d=>days.indexOf(d))
  if(a<0||b<0)return null
  for(let i=a;;i=(i+1)%7){list.add(i);if(i===b)break}
 }
 return list
}
// Семь списков [начало,конец] в минутах от полуночи. Конец больше 1440 — после полуночи.
// null вместо списка: про этот день источник ничего не сообщает.
export function parseHours(source){
 if(!source)return null
 const text=source.trim().replace(/\s*,\s*/g,',').replace(/\s*;\s*/g,';').replace(/\s+/g,' ')
 if(text==='24/7')return Object.assign(days.map(()=>[[0,1440]]),{always:true})
 const week=days.map(()=>[])
 for(const rule of text.split(';').filter(Boolean)){
  if(/^PH (off|closed)$/.test(rule))continue
  const match=rule.match(/^(?:((?:Mo|Tu|We|Th|Fr|Sa|Su|PH)[A-Za-z,-]*) )?(off|closed|unknown|[\d:,-]+)$/)
  if(!match)return null
  const list=match[1]?dayList(match[1]):new Set(days.keys())
  if(!list)return null
  let spans=match[2]==='unknown'?null:[]
  if(/^\d/.test(match[2]))for(const span of match[2].split(',')){
   if(!/^\d\d:\d\d-\d\d:\d\d$/.test(span))return null
   let [from,to]=span.split('-').map(minutes)
   if(!(from<1440)||!(to>=0)||from===to)return null
   if(to<from)to+=1440
   spans.push([from,to])
  }
  else if(/^[:,-]/.test(match[2]))return null
  for(const day of list)week[day]=spans
 }
 return week
}
// Кисловодск живёт по московскому времени, где бы ни находился зритель.
export function moscowClock(date=new Date()){
 const local=new Date(date.getTime()+3*36e5)
 return {day:(local.getUTCDay()+6)%7,minute:local.getUTCHours()*60+local.getUTCMinutes(),
  date:local.getUTCDate(),month:local.getUTCMonth()+1}
}
// Нерабочие праздничные дни по статье 112 Трудового кодекса и 31 декабря,
// когда многие закрываются раньше.
export const isHoliday=({date,month})=>month===1&&date<=8||
 ['2-23','3-8','5-1','5-9','6-12','11-4','12-31'].includes(month+'-'+date)
// {state:'always'|'holiday'|'unknown'|'open'|'closed', until|from, day}
export function openState(week,clock=moscowClock()){
 if(week.always)return {state:'always'}
 if(isHoliday(clock))return {state:'holiday'}
 const {day,minute}=clock,before=week[(day+6)%7]
 for(const [,to] of before??[])if(to-1440>minute)return {state:'open',until:to-1440}
 if(!week[day])return {state:'unknown'}
 for(const [from,to] of week[day])if(from<=minute&&minute<to)return {state:'open',until:to%1440}
 const later=week[day].filter(([from])=>from>minute).sort((a,b)=>a[0]-b[0])[0]
 if(later)return {state:'closed',from:later[0],day}
 for(let i=1;i<=7;i++){
  const next=(day+i)%7
  if(!week[next])return {state:'closed'}
  if(week[next].length)return {state:'closed',from:Math.min(...week[next].map(s=>s[0])),day:next}
 }
 return {state:'closed'}
}
export const clockText=minute=>String(Math.floor(minute/60)%24).padStart(2,'0')+':'+String(minute%60).padStart(2,'0')
// Соседние дни с одинаковыми часами собраны в одну строку: [первый,последний,часы].
export function weekRows(week){
 const rows=[]
 for(const [i,spans] of week.entries()){
  const text=spans&&spans.map(([a,b])=>clockText(a)+'–'+(b===1440?'24:00':clockText(b))).join(', ')
  const last=rows.at(-1)
  if(last&&last[2]===text)last[1]=i
  else rows.push([i,i,text])
 }
 return rows
}

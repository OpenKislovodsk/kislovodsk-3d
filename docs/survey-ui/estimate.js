const hour=3600000,day=24*hour
const date=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'long',year:'numeric'})
const plural=new Intl.PluralRules('ru-RU')
const speed=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2})

// Measure completed intervals only. Multiple points saved together form a batch.
export function estimate(points,records,left,now=Date.now()){
 if(!left)return ['Очередь обработана','Точки без панорам учитываются отдельно.']
 const times=[]
 let latest=0
 for(const {id} of points){
  if(!['done','missing'].includes(records[id]))continue
  const t=Date.parse(records._timestamps?.[id]?.at)
  if(!Number.isFinite(t)||t>now)continue
  latest=Math.max(latest,t)
  if(t>=now-day)times.push(t)
 }
 times.sort((a,b)=>a-b)
 const first=times[0],last=times.at(-1),span=last-first
 if(latest&&now-latest>hour)return ['Прогноз приостановлен','Больше часа нет новых результатов.']
 const count=times.filter(t=>t>first).length
 if(!count||span<10*60000)return ['Собираем данные для прогноза','Нужны результаты за интервал от 10 минут.']
 const finish=new Date(last+left*span/count)
 const remaining=finish-now
 if(finish<=now)return ['Ожидаем новый результат','Расчётный срок прошёл.']
 const duration=remaining>=day?'≈ '+Math.ceil(remaining/day)+' дн.':remaining>=hour?'≈ '+Math.ceil(remaining/hour)+' ч.':'≈ '+Math.ceil(remaining/60000)+' мин.'
 const end=remaining>=day?date.format(finish):finish.toLocaleString('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' МСК'
 return ['Прогноз завершения · '+end+' · '+duration,
  'Темп '+speed.format(count*hour/span)+' точек/ч · За '+Math.round(span/60000)+' мин. — '+count+' '+({one:'точка',few:'точки',many:'точек'})[plural.select(count)]]
}

// 11,566 points were pending at the start of the seven-day survey.
const deadline=Date.parse('2026-12-30T04:05:00Z')
const pointCount=n=>n+' '+({one:'точка',few:'точки',many:'точек'})[plural.select(n)]
export function weeklyGoal(left,now=Date.now()){
 const label='Цель на неделю · 30 декабря 2026, 07:05 МСК'
 if(!left)return label+' · Очередь закрыта'
 const remaining=Math.min(7*day,deadline-now)
 if(remaining<=0)return label+' · Срок прошёл'
 const lag=Math.round(left-11566*remaining/(7*day))
 const status=lag>0?'Отставание — '+pointCount(lag):lag<0?'Опережение — '+pointCount(-lag):'По графику'
 const pace=Math.min(left,Math.ceil(left*600000/remaining))
 return label+' · '+status+' · Требуемый темп — '+pointCount(pace)+(remaining<600000?' до срока':' за 10 мин.')
}

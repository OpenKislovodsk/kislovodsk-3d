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

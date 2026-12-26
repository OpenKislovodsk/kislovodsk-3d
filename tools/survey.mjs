import {inMap} from '../docs/jily.js'
import {readFileSync,writeFileSync,renameSync} from 'node:fs'
import {samples,panorama,view,totals,queue,recordChecks,reviewedObjects,objectView} from '../docs/survey.js'
import {essentialSurveyObjects,linkSurveyObjects,prioritySurveyQueue,surveyCategories,surveyObjectSources} from '../docs/survey-priority.js'
import {airViews,airSource,airStatus} from '../docs/survey-air.js'
const root=new URL('../docs/',import.meta.url)
const read=file=>JSON.parse(readFileSync(new URL(file,root),'utf8'))
const points=samples(read('map.json').r),records=read('survey-progress.json')
const [action,...ids]=process.argv.slice(2)
const valid=new Set(points.map(p=>p.id))
const air=read('survey-air.json')
function save(filename,data){
 const tmp=new URL(filename+'.tmp',root)
 writeFileSync(tmp,JSON.stringify(data,null,2)+'\n')
 renameSync(tmp,new URL(filename,root))
}
const site='https://kislovodsk.net/'
if(action==='air'){
 const views=airViews(air)
 const checked=views.filter(item=>item.review).length
 const fixes=views.filter(item=>airStatus(item)==='fix').length
 console.log('Аэропанорамы · сравнено',checked,'из',views.length,'· нужна правка',fixes,'· в очереди',views.length-checked)
 for(const item of views){
  if(ids.length&&!ids.includes(item.id)&&!ids.includes(airStatus(item)))continue
  console.log(item.id,item.name,'·',item.year,'·',{done:'Сверено',fix:'Нужна правка',pending:'В очереди'}[airStatus(item)],item.review?.note??'')
  console.log(' ',item.source,new URL(item.model,site).href)
 }
 process.exit(0)
}
if(['air-add','air-done','air-fix','air-reopen'].includes(action)){
 const [id,...args]=ids
 const row=air.find(item=>item.id===id)
 if(action==='air-add'){
  const [year,name,url,...refs]=args
  if(!id||!/^[a-z0-9-]+$/.test(id)||row||!/^20\d{2}$/.test(year)||!name?.trim()||!url)
   throw Error('node tools/survey.mjs air-add ID ГОД "Место" "Ссылка" [ID_точки или название объекта …]')
  const source=airSource(url)
  if(air.some(item=>item.panorama===source.panorama&&item.direction===source.direction))
   throw Error('Этот ракурс уже есть в журнале')
  const objects=refs.filter(ref=>!valid.has(ref))
  const names=new Set(read('survey-objects.json').map(([name])=>name))
  if(objects.some(ref=>!names.has(ref)))throw Error('Неизвестная точка или объект')
  air.push({id,name,year:Number(year),...source,objects,points:refs.filter(ref=>valid.has(ref))})
 }else{
  if(!row)throw Error('Неизвестная аэропанорама '+id)
  if(action==='air-reopen')delete row.review
  else{
   const note=args.join(' ').trim()
   if(!note)throw Error('Укажите, что удалось сверить')
   row.review={status:action==='air-fix'?'fix':'done',at:new Date().toISOString(),note}
  }
 }
 save('survey-air.json',air)
 console.log('Сохранено ·',id)
 process.exit(0)
}
for(const [id,status] of Object.entries(records)){
 if(id==="_timestamps"||id==="_evidence"||id==="_objects")continue
 if(!valid.has(id)||!['done','missing'].includes(status))throw Error('Invalid record '+id)
}
const batchMode=action==='batch'
const categoryMode=action==='queue'||action==='objects'
const category=ids[0]??'essential'
const usage='Usage: node tools/survey.mjs [air | air-add | air-done | air-fix | air-reopen | batch | queue [category] | objects [category] | done|missing|reopen ID ...]'
if(categoryMode&&(ids.length>1||!surveyCategories.some(item=>item.id===category)))throw Error(usage+'\nCategories: '+surveyCategories.map(item=>item.id).join(', '))
if(batchMode&&ids.length)throw Error(usage)
if(action&&!categoryMode&&!batchMode){
 if(!['done','missing','reopen'].includes(action)||!ids.length)throw Error(usage)
 for(const id of ids){
  if(!valid.has(id))throw Error('Unknown point '+id)
 }
 recordChecks(records,action,ids)
 save('survey-progress.json',records)
}
const s=totals(points,records)
console.log('Проверено',s.done,'из',s.total,'· осталось',s.remaining,'· без панорам',s.missing,'· в очереди',s.left)
let pending
if(categoryMode){
 const objects=read('survey-objects.json'),links=linkSurveyObjects(points,objects)
 if(action==='objects'){
  for(const review of reviewedObjects(records)){
   if(category!=='essential'&&category!==review.category)continue
   console.log(review.at,review.name,'·',review.note,new URL(objectView(review),site).href)
  }
  const views=airViews(air)
  const items=essentialSurveyObjects(objects,links,records).filter(object=>category==='essential'||object.category===category)
  for(const object of items){
   console.log(object.name,'·',object.roadCount?'Подходы в очереди '+object.pending+' из '+object.roadCount:'Вне дорожной сетки',
    new URL(view({...object,az:0}),site).href)
   for(const {label,url} of surveyObjectSources(object,views))console.log(' ',label,url)
  }
  process.exit(0)
 }
 pending=prioritySurveyQueue(points,records,links,category)
 console.log(surveyCategories.find(item=>item.id===category).label,'· в очереди',pending.length)
}else pending=queue(points,records)
const views=airViews(air)
const visible=pending.filter(p=>inMap(p.x,p.z))
if(visible.length!==pending.length)console.log('Вне границ 3D, нужна отдельная сверка:',pending.length-visible.length)
if(batchMode){
 // Сохраняем приоритет улиц, но внутри участка идём по порядку вдоль оси.
 const rank=new Map(visible.map((p,i)=>[p.id,i]))
 const runs=[]
 let previous
 for(const p of points){
  if(!rank.has(p.id))continue
  const [road,index]=p.id.split('-').map(Number)
  if(!previous||road!==previous.road||index!==previous.index+1)runs.push([])
  runs.at(-1).push(p)
  previous={road,index}
 }
 const priority=run=>Math.min(...run.map(p=>rank.get(p.id)))
 runs.sort((a,b)=>priority(a)-priority(b))
 const run=runs.find(r=>r.length>=15)??runs[0]??[]
 const count=run.length>20&&run.length<35?run.length-15:20
 pending=run.slice(0,count)
 if(pending.length)console.log('Участок',pending[0].name,'·',pending.length,'точек')
}else pending=visible.slice(0,12)
for(const p of pending){
 console.log(p.id,p.name,new URL(view(p),site).href,panorama(p),panorama(p,180))
 for(const item of views)if(item.points.includes(p.id))console.log(' С воздуха',item.id,item.source)
}

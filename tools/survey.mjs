import {readFileSync,writeFileSync,renameSync} from 'node:fs'
import {samples,panorama,view,totals,queue,recordChecks,reviewedObjects,objectView} from '../docs/survey.js'
import {essentialSurveyObjects,linkSurveyObjects,prioritySurveyQueue,surveyCategories,surveyObjectSources} from '../docs/survey-priority.js'
const root=new URL('../docs/',import.meta.url)
const read=file=>JSON.parse(readFileSync(new URL(file,root),'utf8'))
const points=samples(read('map.json').r),records=read('survey-progress.json')
const [action,...ids]=process.argv.slice(2)
const valid=new Set(points.map(p=>p.id))
for(const [id,status] of Object.entries(records)){
 if(id==="_timestamps"||id==="_evidence"||id==="_objects")continue
 if(!valid.has(id)||!['done','missing'].includes(status))throw Error('Invalid record '+id)
}
const categoryMode=action==='queue'||action==='objects'
const category=ids[0]??'essential'
const usage='Usage: node tools/survey.mjs [queue [category] | objects [category] | done|missing|reopen ID ...]'
if(categoryMode&&(ids.length>1||!surveyCategories.some(item=>item.id===category)))throw Error(usage+'\nCategories: '+surveyCategories.map(item=>item.id).join(', '))
if(action&&!categoryMode){
 if(!['done','missing','reopen'].includes(action)||!ids.length)throw Error(usage)
 for(const id of ids){
  if(!valid.has(id))throw Error('Unknown point '+id)
 }
 recordChecks(records,action,ids)
 const tmp=new URL('survey-progress.json.tmp',root)
 writeFileSync(tmp,JSON.stringify(records,null,2)+'\n')
 renameSync(tmp,new URL('survey-progress.json',root))
}
const s=totals(points,records)
console.log('Проверено',s.done,'из',s.total,'· осталось',s.remaining,'· без панорам',s.missing,'· в очереди',s.left)
const site='https://mxmsmnv.github.io/kislovodsk-3d/'
let pending
if(categoryMode){
 const objects=read('survey-objects.json'),links=linkSurveyObjects(points,objects)
 if(action==='objects'){
  for(const review of reviewedObjects(records)){
   if(category!=='essential'&&category!==review.category)continue
   console.log(review.at,review.name,'·',review.note,new URL(objectView(review),site).href)
  }
  const items=essentialSurveyObjects(objects,links,records).filter(object=>category==='essential'||object.category===category)
  for(const object of items){
   console.log(object.name,'·',object.roadCount?'Подходы в очереди '+object.pending+' из '+object.roadCount:'Вне дорожной сетки',
    new URL(view({...object,az:0}),site).href)
   for(const {label,url} of surveyObjectSources(object))console.log(' ',label,url)
  }
  process.exit(0)
 }
 pending=prioritySurveyQueue(points,records,links,category)
 console.log(surveyCategories.find(item=>item.id===category).label,'· в очереди',pending.length)
}else pending=queue(points,records)
for(const p of pending.slice(0,12)){
 console.log(p.id,p.name,new URL(view(p),site).href,panorama(p),panorama(p,180))
}

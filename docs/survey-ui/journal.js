import {inMap} from '../jily.js?v=35'
import {estimate,weeklyGoal} from './estimate.js?v=2'
import {samples,totals,newestFirst,progressRecords,panorama,googlePanorama,view,format,reviewedObjects,objectView} from '../survey.js?v=7'
import {surveyCategories,linkSurveyObjects,matchesSurveyCategory,prioritySurveyQueue,essentialSurveyObjects,surveyObjectSources} from '../survey-priority.js?v=4'

import {loadAirViews,airStatus} from '../survey-air.js?v=2'

const get=id=>document.getElementById(id)
const key='kislovodsk-survey-1',size=20
const clock=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',timeStyle:'medium'})
const day=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit',year:'numeric'})
let marks=new Set(),records,points,ordered,page=0,onlyMarked=false,busy=false
let objectRows,linksByPoint,category='',categoryQueue=[]
const categoryButtons=new Map()
let air=[]
try{marks=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
function element(tag,cls,text){
 const el=document.createElement(tag)
 if(cls)el.className=cls
 if(text!=null)el.textContent=text
 return el
}
function icon(name){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 const use=document.createElementNS(svg.namespaceURI,'use')
 use.setAttribute('href','survey-ui/icons.svg#'+name)
 svg.setAttribute('aria-hidden','true')
 svg.append(use)
 return svg
}
function warn(message){
 get('warning').hidden=!message
 get('warning').textContent=message
}
function sourceLink(label,url,name){
 const link=element('a','',label)
 link.href=url
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.setAttribute('aria-label',label+' · '+name+' (новая вкладка)')
 return link
}
function showAir(){
 const query=get('air-search').value.trim().toLowerCase().replaceAll('ё','е')
 const filter=get('air-filter').value
 const items=air.filter(item=>(!filter||filter===airStatus(item))&&
  [item.name,...item.objects,...item.points].join(' ').toLowerCase().replaceAll('ё','е').includes(query))
 get('air-empty').hidden=items.length>0
 get('air-list').replaceChildren(...items.map(item=>{
  const row=element('li')
  row.id='air-'+item.id
  const status={pending:'В очереди',fix:'Нужна правка',done:'Сверено'}[airStatus(item)]
  const stamp=item.review?' · '+day.format(new Date(item.review.at)):''
  const links=element('div','object-source-links')
  links.append(sourceLink('С воздуха · '+item.year,item.source,item.name),sourceLink('В 3D',item.model,item.name))
  row.append(element('strong','',item.name),element('small',airStatus(item),status+stamp))
  if(item.review)row.append(element('p','',item.review.note))
  row.append(links)
  return row
 }))
}

function objectLinks(object,include3d=false){
 const links=element('div','object-source-links')
 if(include3d)links.append(sourceLink('В 3D',view({...object,az:0}),object.name))
 for(const {label,url} of surveyObjectSources(object,air)){
  links.append(sourceLink(label,url,object.name))
 }
 return links
}
async function showFronts(){
 const container=get('fronts')
 try{
  const response=await fetch('./district-review.json?v=2')
  if(!response.ok)throw Error(response.status)
  const streets=await response.json()
  container.replaceChildren()
  for(const [street,rows] of Object.entries(streets).sort(([a],[b])=>a.localeCompare(b,'ru'))){
   const section=element('details')
   section.append(element('summary','',street+' · '+format(rows.length)))
   section.addEventListener('toggle',()=>{
    if(!section.open||section.querySelector('ul'))return
    const list=element('ul')
    for(const [name,floors,status,camera,sources] of rows){
     const item=element('li')
     const links=element('div','object-source-links')
     links.append(sourceLink('В 3D',objectView({camera}),name))
     for(const [label,url] of sources)links.append(sourceLink(label,url,name))
     item.append(element('strong','',name),element('span','',(floors?floors+' эт. · ':'')+status),links)
     list.append(item)
    }
    section.append(list)
   })
   container.append(section)
  }
 }catch{
  container.textContent='Не удалось загрузить адреса. Обновите журнал.'
 }
}
function showReviewedObjects(){
 const reviews=reviewedObjects(records)
 get('reviewed-objects').hidden=!reviews.length
 get('reviewed-count').textContent=format(reviews.length)
 get('reviewed-list').replaceChildren(...reviews.map(review=>{
  const item=element('li')
  const date=new Date(review.at),stamp=element('time','',day.format(date)+' · '+clock.format(date)+' МСК')
  stamp.dateTime=review.at
  const links=element('div','object-source-links')
  links.append(sourceLink('В 3D',objectView(review),review.name))
  for(const [label,url] of review.sources)links.append(sourceLink(label,url,review.name))
  item.append(element('strong','',review.name),stamp,element('p','',review.note),links)
  return item
 }))
}
function showEssential(){
 const objects=essentialSurveyObjects(objectRows,linksByPoint,records)
 get('key-objects').hidden=objects.length===0
 get('key-objects-count').textContent=format(objects.length)
 get('key-objects-list').replaceChildren(...objects.map(object=>{
  const item=element('li')
  const roadInfo=object.roadCount?'Дорожные точки · '+format(object.pending)+' в очереди из '+format(object.roadCount):'Без дорожных точек'
  item.append(element('strong','',object.name),element('small','',roadInfo),objectLinks(object,true))
  return item
 }))
}
function categoryMatches(links,id=category){
 return !id||matchesSurveyCategory(links,id)
}
function updateCategoryQueue(){
 categoryQueue=category?prioritySurveyQueue(points,records,linksByPoint,category):[]
 for(const [id,button] of categoryButtons)button.setAttribute('aria-pressed',id===category)
}
function selectCategory(id){
 category=id
 get('status').value=id?'pending':''
 updateCategoryQueue()
 filter()
}
function initCategoryButtons(){
 for(const {id,label} of [{id:'',label:'Все точки'},...surveyCategories]){
  const button=element('button','ds-button')
  button.type='button'
  button.dataset.variant=id==='essential'?'primary':'secondary'
  button.setAttribute('aria-pressed',String(id===category))
  button.setAttribute('aria-controls','results')
  if(!id||id==='essential')button.append(icon(id?'check':'archive-stack'))
  button.append(element('span','',label))
  if(id)button.append(element('span','queue-count'))
  button.onclick=()=>selectCategory(id)
  categoryButtons.set(id,button)
  get('queues').append(button)
 }
}
function updateQueueCounts(){
 if(!linksByPoint)return
 if(!categoryButtons.size)initCategoryButtons()
 const pending=points.filter(p=>!records[p.id])
 for(const [id,button] of categoryButtons){
  if(id)button.querySelector('.queue-count').textContent=format(pending.filter(p=>categoryMatches(linksByPoint.get(p.id),id)).length)
 }
 updateCategoryQueue()
}
function row(p){
 const item=element('article'),point=element('div','point'),mark=element('button','ds-button bookmark')
 const title='Точка '+p.id
 mark.dataset.variant='tertiary'
 mark.dataset.id=p.id
 mark.setAttribute('aria-label','Закладка · '+title)
 function marked(){
  mark.setAttribute('aria-pressed',marks.has(p.id))
  mark.title=marks.has(p.id)?'Убрать из моих отметок':'Добавить в мои отметки'
  mark.replaceChildren(icon(marks.has(p.id)?'bookmark-fill':'bookmark'))
 }
 marked()
 mark.onclick=()=>{
  if(marks.has(p.id))marks.delete(p.id)
  else marks.add(p.id)
  try{localStorage.setItem(key,JSON.stringify([...marks]))}
  catch{warn('Отметки доступны только до закрытия этой страницы.')}
  marked()
  get('marks').textContent=format(marks.size)
  if(!onlyMarked&&(category||get('street').value))render()
  if(onlyMarked){render();get('marked').focus({preventScroll:true})}
 }
 const address=element('div')
 address.append(element('b','',p.name),element('small','',title))
 const nearby=linksByPoint?.get(p.id)??[]
 const matching=nearby.filter(object=>!category||category==='essential'&&object.essential||object.category===category)
 const names=[...new Set(matching.map(object=>object.name))]
 if(names.length){
  const extra=names.length>2?' · ещё '+format(names.length-2):''
  address.append(element('small','nearby','Рядом · '+names.slice(0,2).join(', ')+extra))
 }
 point.append(mark,address)
 const state=records[p.id]||'pending'
 const badge=element('span','badge '+state)
 badge.append(icon(state==='done'?'checkbox-circle':state==='missing'?'close':'time'),
  {done:'Сверено',missing:'Без панорамы',pending:'В очереди'}[state])
 const evidence=records._evidence?.[p.id]
 const statusStamp=records._timestamps?.[p.id]
 const stamp=evidence?.at>(statusStamp?.at||'')?evidence:statusStamp
 let when=element('span','pending','—')
 if(stamp){
  const date=new Date(stamp.at),git=stamp.source==='git'
  when=element('time')
  when.dateTime=stamp.at
  when.title=git?'Время коммита в Git, МСК':'Время записи результата, МСК'
  when.append(day.format(date),element('span','',clock.format(date)+(git?'*':'')))
 }
 const actions=element('div','actions')
 const links=[['arrow-right-up','По улице',panorama(p)],['arrow-left-up','Обратно',panorama(p,180)],['arrow-right-up','Google',googlePanorama(p)]]
 if(inMap(p.x,p.z)&&inMap(Math.round(p.x),Math.round(p.z)))links.unshift(['box-3','В 3D',view(p)])
 else actions.append(element('small','','Вне зоны 3D'))
 for(const [name,label,url] of links){
  const link=element('a')
  link.href=url
  link.target='_blank'
  link.rel='noopener noreferrer'
  link.setAttribute('aria-label',label+' · '+title+' (новая вкладка)')
  link.append(icon(name),label)
  actions.append(link)
 }
 for(const item of air)if(item.points.includes(p.id))
  actions.append(sourceLink('С воздуха · '+item.year,item.source,item.name))
 item.append(point,badge,when,actions)
 const sourced=nearby.filter(object=>object.essential||category&&object.category===category)
 if(sourced.length){
  const details=element('details','object-sources')
  const sources=element('ul')
  for(const object of sourced){
   const entry=element('li')
   entry.append(element('strong','',object.name),objectLinks(object))
   sources.append(entry)
  }
  details.append(element('summary','','Источники по объектам'),sources)
  item.append(details)
 }
 if(evidence){
  const detail=element('div','evidence')
  detail.append(element('p','',evidence.note))
  const sources=element('div','actions')
  for(const [label,url] of evidence.sources){
   const link=element('a','',label)
   link.href=url
   link.target='_blank'
   link.rel='noopener noreferrer'
   sources.append(link)
  }
  detail.append(sources)
  item.append(detail)
 }
 return item
}
function render(){
 if(!ordered)return
 const name=get('street').value,status=get('status').value
 const term=get('search').value.toLocaleLowerCase('ru-RU').trim()
 const normalize=value=>value.toLocaleLowerCase('ru-RU').replace(/ё/g,'е')
 const exact=/^\d+-\d+$/.test(term)
 const prioritized=category&&status==='pending'
 get('order-label').textContent=prioritized?'По приоритету сверки':'Сначала новые · МСК'
 const selectionText=surveyCategories.find(entry=>entry.id===category)?.label
 const source=prioritized?categoryQueue:ordered
 const scoped=source.filter(p=>(!name||p.name===name)&&categoryMatches(linksByPoint?.get(p.id)))
 get('selection').hidden=!name&&!selectionText
 if(name||selectionText){
  const scope=ordered.filter(p=>(!name||p.name===name)&&categoryMatches(linksByPoint?.get(p.id)))
  const s=totals(scope,records)
  const title=[selectionText,name].filter(Boolean).join(' · ')
  get('selection').textContent=title+' · В очереди '+format(s.left)+' из '+format(s.total)+' · Мои отметки '+format(scope.filter(p=>marks.has(p.id)).length)
 }
 const comparable=normalize(term)
 const rows=scoped.filter(p=>(!status||status===(records[p.id]||'pending'))&&
  (!onlyMarked||marks.has(p.id))&&(!term||
  (exact?p.id===term:p.id.includes(term)||normalize(p.name).includes(comparable)||
  linksByPoint?.get(p.id)?.some(object=>normalize(object.name).includes(comparable)))))
 const pages=Math.ceil(rows.length/size)
 page=Math.min(page,Math.max(0,pages-1))
 get('count').textContent=format(rows.length)
 get('marks').textContent=format(marks.size)
 get('empty').hidden=!!pages
 get('results').hidden=!pages
 get('prev').parentNode.hidden=pages<=1
 get('prev').disabled=page===0
 get('next').disabled=page+1>=pages
 get('page').textContent=(page+1)+' / '+pages
 const visible=rows.slice(page*size,(page+1)*size)
 get('gitNote').hidden=!visible.some(p=>records._timestamps?.[p.id]?.source==='git')
 const active=document.activeElement
 const article=active?.closest('article')
 const id=article?.querySelector('button')?.dataset.id
 const index=article&&active.tagName==='A'?[...article.querySelectorAll('a')].indexOf(active):-1
 const openIds=new Set([...get('list').querySelectorAll('details[open]')].map(details=>details.closest('article').querySelector('button').dataset.id))
 get('list').replaceChildren(...visible.map(row))
 for(const pointId of openIds){
  const details=get('list').querySelector('[data-id="'+pointId+'"]')?.closest('article').querySelector('details')
  if(details)details.open=true
 }
 if(id){
  const button=get('list').querySelector('[data-id="'+id+'"]')
  const target=active.tagName==='SUMMARY'?button?.closest('article').querySelector('summary'):
   index<0?button:button?.closest('article').querySelectorAll('a')[index]
  target?.focus({preventScroll:true})
 }
}
async function refresh(){
 if(busy)return
 busy=true
 get('refresh').setAttribute('aria-busy','true')
 try{
  if(!points){
   const objects=fetch('./survey-objects.json?v=3').then(response=>{
    if(!response.ok)throw Error(response.status)
    return response.json()
   }).catch(()=>null)
   const response=await fetch('./map.json')
   if(!response.ok)throw Error(response.status)
   points=samples((await response.json()).r)
   try{
    const rows=await objects
    if(!Array.isArray(rows))throw Error('Survey objects unavailable')
    linksByPoint=linkSurveyObjects(points,rows)
    objectRows=rows
   }catch{
    linksByPoint=undefined
    get('queue-note').hidden=true
    get('queue-unavailable').hidden=false
   }
   for(const name of [...new Set(points.map(p=>p.name))].sort((a,b)=>a.localeCompare(b,'ru')))
    get('street').add(new Option(name,name))
  }
  try{
   const views=await loadAirViews()
   if(!get('air-count').textContent||JSON.stringify(views)!==JSON.stringify(air)){
    air=views
    const checked=air.filter(item=>item.review).length
    const fixes=air.filter(item=>airStatus(item)==='fix').length
    get('air-count').textContent=checked+' / '+air.length
    get('air-state').textContent='Сравнено '+checked+' из '+air.length+' · С расхождениями '+fixes+' · В очереди '+(air.length-checked)+'. Уличные точки учитываются отдельно.'
    showAir()
    if(records&&linksByPoint)showEssential()
    render()
   }
  }catch{
   get('air-count').textContent=''
   get('air-state').textContent='Не удалось обновить аэропанорамы. Повторите загрузку журнала.'
  }
  if(!get('fronts').querySelector('details'))await showFronts()
  const latest=await progressRecords()
  if(JSON.stringify(latest)!==JSON.stringify(records)){
   const s=totals(points,latest)
   ordered=newestFirst(points,latest)
   records=latest
   showReviewedObjects()
   updateQueueCounts()
   if(linksByPoint)showEssential()
   get('left').textContent=format(s.remaining)
   get('done').textContent=format(s.done)
   get('missing').textContent=format(s.missing)
   get('status').querySelector('[value=pending]').textContent='В очереди · '+format(s.left)
   get('total').textContent='Всего точек · '+format(s.total)
   get('bar').max=s.total
   get('bar').value=s.done
   get('percent').textContent=(s.done/s.total).toLocaleString('ru-RU',{style:'percent',maximumFractionDigits:2})
   render()
  }
  const {left}=totals(points,records)
  const [finish,pace]=estimate(points,records,left)
  get('goal').textContent=weeklyGoal(left)
  get('finish').textContent=finish
  get('pace').textContent=pace
  get('finish').closest('.forecast').hidden=false
  get('sync').textContent='Обновлено в '+clock.format(new Date())+' МСК'
 }catch{
  get('sync').textContent=ordered?'Не удалось обновить · показаны прежние данные':'Не удалось загрузить журнал'
 }finally{
  get('refresh').removeAttribute('aria-busy')
  busy=false
 }
}
function filter(){page=0;render()}
get('air-search').oninput=get('air-filter').onchange=showAir
get('search').oninput=filter
get('street').onchange=get('status').onchange=filter
get('marked').onclick=()=>{
 onlyMarked=!onlyMarked
 get('marked').setAttribute('aria-pressed',onlyMarked)
 filter()
}
get('reset').onclick=()=>{
 get('street').value=get('status').value=get('search').value=''
 onlyMarked=false
 get('marked').setAttribute('aria-pressed',false)
 selectCategory('')
 get('search').focus()
}
function move(step){page+=step;render();document.querySelector('.sub').scrollIntoView()}
get('prev').onclick=()=>move(-1)
get('next').onclick=()=>move(1)
get('refresh').onclick=refresh
refresh()
setInterval(()=>{if(!document.hidden)refresh()},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})

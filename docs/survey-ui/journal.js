import {estimate,weeklyGoal} from './estimate.js?v=2'
import {samples,totals,newestFirst,progressRecords,panorama,view,format} from '../survey.js?v=5'

const get=id=>document.getElementById(id)
const key='kislovodsk-survey-1',size=20
const clock=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',timeStyle:'medium'})
const day=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit',year:'numeric'})
let marks=new Set(),records,points,ordered,page=0,onlyMarked=false,busy=false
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
  if(!onlyMarked&&get("street").value)render()
  if(onlyMarked){render();get('marked').focus({preventScroll:true})}
 }
 const address=element('div')
 address.append(element('b','',p.name),element('small','',title))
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
 for(const [name,label,url] of [['box-3','В 3D',view(p)],['arrow-right-up','По улице',panorama(p)],['arrow-left-up','Обратно',panorama(p,180)]]){
  const link=element('a')
  link.href=url
  link.target='_blank'
  link.rel='noopener noreferrer'
  link.setAttribute('aria-label',label+' · '+title+' (новая вкладка)')
  link.append(icon(name),label)
  actions.append(link)
 }
 item.append(point,badge,when,actions)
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
 const term=get('search').value.toLowerCase().trim()
 const exact=/^\d+-\d+$/.test(term)
 const street=name?ordered.filter(p=>p.name===name):ordered
 get('selection').hidden=!name
 if(name){
  const s=totals(street,records)
  get('selection').textContent='На улице осталось '+format(s.remaining)+' из '+format(s.total)+' · Мои отметки на улице: '+street.filter(p=>marks.has(p.id)).length
 }
 const rows=street.filter(p=>(!status||status===(records[p.id]||'pending'))&&
  (!onlyMarked||marks.has(p.id))&&(!term||p.name.toLowerCase().includes(term)||(exact?p.id===term:p.id.includes(term))))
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
 const id=active.closest('article')?.querySelector('button').dataset.id
 const index=active.tagName==='A'?[...active.closest('article').querySelectorAll('a')].indexOf(active):-1
 get('list').replaceChildren(...visible.map(row))
 if(id){
  const button=get('list').querySelector('[data-id="'+id+'"]')
  const target=index<0?button:button?.closest('article').querySelectorAll('a')[index]
  target?.focus({preventScroll:true})
 }
}
async function refresh(){
 if(busy)return
 busy=true
 get('refresh').setAttribute('aria-busy','true')
 try{
  if(!points){
   const response=await fetch('./map.json')
   if(!response.ok)throw Error(response.status)
   points=samples((await response.json()).r)
   for(const name of [...new Set(points.map(p=>p.name))].sort((a,b)=>a.localeCompare(b,'ru')))
    get('street').add(new Option(name,name))
  }
  const latest=await progressRecords()
  if(JSON.stringify(latest)!==JSON.stringify(records)){
   const s=totals(points,latest)
   ordered=newestFirst(points,latest)
   records=latest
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
 filter()
 get('search').focus()
}
function move(step){page+=step;render();document.querySelector('.sub').scrollIntoView()}
get('prev').onclick=()=>move(-1)
get('next').onclick=()=>move(1)
get('refresh').onclick=refresh
refresh()
setInterval(()=>{if(!document.hidden)refresh()},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})

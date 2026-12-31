import {icon} from './tour-ui.js?v=21324'
import * as T from './three.module.min.js'
import {language,t} from './language.js?v=21323'
import {guideData} from './guide-data.js?v=4'
import {peaks} from './kmv.js?v=5'
import {mountainRoutes} from './jily.js?v=37'
import {copyView} from './share.js?v=21323'
import {placeFacts} from './place-facts.js?v=1'
import {contactBlock,statusLine} from './place-card.js?v=21323'

const column=['ru','en','zh','tr'].indexOf(language)
export const local=(...labels)=>labels[column]
const label=local('Справочник','Guide','地图指南','Gezi rehberi')
const title=local('Информация о месте','About this place','地点介绍','Yer hakkında')
const unit=local('м','m','米','m')
const peaksByPoint=new Map(peaks.map(([name,x,z,level])=>[x+','+z,level]))
const key='kislovodsk.guide'
const byText=(a,b)=>a.localeCompare(b,language)
const match=text=>text.toLowerCase().replaceAll('ё','е')

export function guideLayer({fit,atlas,places,displayName,height,choose,focus,refresh,closeMenus,viewUrl,quiet=false,rooms}){
 const button=document.querySelector('#guideButton')
 const panel=document.querySelector('#placeGuide')
 const [header,body]=panel.children
 const [heading,close]=header.children
 const markers=document.querySelector('#infoPins')
 const vector=new T.Vector3(),pins=[]
 const records=atlas.records.filter(r=>!atlas.hidden.has(r.i)&&r.code&&r.code!=='ikarus'&&
  (r.k==='sight'||r.k==='hotel'||r.k==='spa'||r.description||guideData[r.code]||placeFacts(r.code)))
 const name=r=>displayName(places[r.i][0])
 const info=r=>guideData[r.code]??guideData[places[r.i][0]]
 const facts=r=>placeFacts(r.code,places[r.i][0],places[r.i][1],places[r.i][2])
 const keyFor=r=>r.code?.startsWith('kmv-')?r.n:r.code
 const nearbyStops=new Map()
 for(const {prefix,stops} of mountainRoutes){
  for(const [i,[id]] of stops.entries()){
   const neighbors=[stops[i-1],stops[i+1]].filter(Boolean).map(s=>displayName(s[1]))
   nearbyStops.set(prefix+id,neighbors)
  }
 }
 const saved=new Set(),usedIds=new Set()
 let filtered=null,enabled=false,current=null
 try{
  enabled=localStorage.getItem(key+'.pins')==='on'
  const values=JSON.parse(localStorage.getItem(key+'.saved')||'[]')
  if(Array.isArray(values))for(const code of values)if(records.some(r=>keyFor(r)===code))saved.add(code)
 }catch{}
 button.setAttribute('aria-label',label)
 button.title=local('Справочник · описания, сохранённые места и метки','Guide · articles, saved places and markers','指南 · 简介、收藏和标记','Rehber · açıklamalar, kayıtlar ve işaretler')
 close.setAttribute('aria-label',t('Закрыть'))
 function show(value){
  enabled=value
  button.setAttribute('aria-pressed',String(enabled))
  markers.hidden=!enabled
  if(!value)filtered=null
  try{localStorage.setItem(key+'.pins',value?'on':'off')}catch{}
  refresh()
 }
 function dismiss(){
  if(panel.hidden)return
  current=null
  panel.hidden=true
  focus()
 }
 function action(text,fn){
  const el=document.createElement('button')
  el.type='button'
  el.textContent=text
  el.onclick=fn
  return el
 }
 function card(r,go=false){
  if(!r)return
  closeMenus()
  current=r
  chip.hidden=true
  panel.hidden=false
  heading.textContent=title
  body.replaceChildren()
  const h=document.createElement('h2')
  h.textContent=name(r)
  const details=document.createElement('div')
  details.className='guideMeta'
  const elev=peaksByPoint.get(r.x+','+r.z)??(r.code==='elbrus-west'?5642:r.code==='elbrus-east'?5621:Math.round(height(r.x,r.z)+880))
  details.textContent=(peaksByPoint.has(r.x+','+r.z)||['elbrus-west','elbrus-east'].includes(r.code)?'':'≈ ')+elev.toLocaleString(language)+' '+unit+' · '+local('над уровнем моря','above sea level','海拔','deniz seviyesinden')
  const coordinates=document.createElement('small')
  coordinates.textContent='≈ '+(43.9-r.z/111120).toFixed(5)+', '+(42.72+r.x/80340).toFixed(5)
  const contacts=facts(r)
  body.append(h,...(contacts?[contactBlock(contacts,displayName)]:[]),details,coordinates)
  const article=info(r)
  const description=article?.text[column]||r.description
  if(description){
   const p=document.createElement('p')
   p.textContent=description
   body.append(p)
  }
  const neighbors=nearbyStops.get(r.code)
  if(neighbors?.length){
   const note=document.createElement('p')
   note.textContent=local('Соседние остановки на карте','Nearby stops on the map','地图上的相邻站点','Haritadaki komşu duraklar')+' · '+neighbors.join(' — ')
   body.append(note)
  }
  if(article?.source){
   const source=document.createElement('a')
   source.href=article.source
   source.rel='noopener noreferrer'
   source.target='_blank'
   source.textContent=local('Источник','Source','资料来源','Kaynak')+' · '+article.label
   body.append(source)
   if(r.code==='nina'){
    const recent=document.createElement('a')
    recent.href='https://kislovodskiy.ru/news/obschestvo/2026-08-04/pervuyu-bozhestvennuyu-liturgiyu-proveli-v-stroyaschemsya-hrame-svyatoy-niny-kislovodska-367229'
    recent.target='_blank'
    recent.rel='noopener noreferrer'
    recent.textContent=local('Фото · август 2026','Photo · August 2026','照片 · 2026年8月','Fotoğraf · Ağustos 2026')
    body.append(recent)
   }
  }
  const actions=document.createElement('div')
  actions.className='guideActions'
  const save=action('',()=>{
   if(saved.has(keyFor(r)))saved.delete(keyFor(r))
   else saved.add(keyFor(r))
   try{localStorage.setItem(key+'.saved',JSON.stringify([...saved]))}catch{}
   syncSaved()
  })
  function syncSaved(){
   save.setAttribute('aria-pressed',String(saved.has(keyFor(r))))
   save.textContent=saved.has(keyFor(r))?local('Сохранено','Saved','已收藏','Kaydedildi'):local('Сохранить','Save','收藏','Kaydet')
   icon(save,'save',save.textContent,true)
  }
  syncSaved()
  const share=action(local('Поделиться','Share','分享','Paylaş'),()=>{
   const url=new URL(location.href)
   url.searchParams.delete('embed')
   url.hash='guide='+encodeURIComponent(keyFor(r))
   // У магазинов и кафе без своей карточки нет кода. Делимся ракурсом с выбранной точкой.
   copyView(share,r.code?url:new URL(viewUrl()))
  })
  if(rooms?.has(r.code)){
   const inside=action(rooms.label(),()=>rooms.enter(r.code))
   inside.className='enterRoom'
   body.insertBefore(inside,details)
  }
  actions.append(icon(action(local('К месту','Go there','前往','Konuma git'),()=>choose(r.i)),'pin',undefined,true),...(r.code?[save]:[]),icon(share,'copy'))
  body.append(actions,action(local('Все места','All places','全部地点','Tüm yerler'),list))
  body.scrollTop=0
  if(go)choose(r.i)
 }
 function list(){
  current=null
  panel.hidden=false
  heading.textContent=label
  const input=document.createElement('input')
  input.type='search'
  input.placeholder=local('Название места','Search places','搜索地点','Yer ara')
  input.setAttribute('aria-label',input.placeholder)
  const results=document.createElement('div')
  results.className='guideResults'
  const toggle=action('',()=>{
   if(enabled){show(false);syncToggle();return}
   filtered=matches
   show(true)
   syncToggle()
   dismiss()
   zoomGroup(filtered)
  })
  let matches=[]
  function syncToggle(){
   toggle.disabled=!matches.length&&!enabled
   toggle.setAttribute('aria-pressed',String(enabled))
   icon(toggle,'pin',enabled?local('Скрыть метки','Hide markers','隐藏标记','İşaretleri gizle'):local('Метки на карте','Map markers','地图标记','Harita işaretleri')+' · '+matches.length,true)
  }
  let limit=60
  const ordered=records.slice().sort((a,b)=>Number(saved.has(keyFor(b)))-Number(saved.has(keyFor(a)))||
   Number(!!info(b))-Number(!!info(a))||byText(name(a),name(b)))
  function renderList(){
   const query=match(input.value.trim())
   results.replaceChildren()
   let count=0
   matches=ordered.filter(r=>!query||match(name(r)+' '+places[r.i][0]+' '+(r.alias||'')).includes(query))
   syncToggle()
   for(const r of matches){
    const row=action((saved.has(keyFor(r))?'★ ':'')+name(r),()=>card(r,true))
    results.append(row)
    if(++count===limit){
     results.append(action(local('Показать ещё','Show more','显示更多','Daha fazla göster'),()=>{
      limit+=60
      renderList()
     }))
     break
    }
   }
   if(!count)results.textContent=local('Нет совпадений','No matches','没有匹配结果','Eşleşme yok')
  }
  input.oninput=()=>{if(enabled)show(false);limit=60;renderList()}
  const filters=document.createElement('div')
  filters.className='guideActions'
  filters.append(toggle)
  const note=document.createElement('small')
  note.textContent=local('Здесь собраны описания мест и остановки туров. Для быстрого перехода к достопримечательностям нажмите звезду.','Explore places and tour stops. Use the star for quick access to sights.','查看地点和站点介绍。按星号快速前往景点。','Yerler ve duraklar. Hızlı erişim için yıldıza basın.')
  body.replaceChildren(filters,input,note,results)
  renderList()
  body.scrollTop=0
 }
 // Короткая плашка у нижнего края: имя, открыто ли сейчас и вход в карточку.
 const chip=document.querySelector('#card')
 const recordAt=i=>{
  const at=atlas.aliasTo.get(i)??i
  return atlas.index.get(at)??{i:at,x:places[at][1],z:places[at][2]}
 }
 function peek(i){
  if(quiet||!panel.hidden||!places[i])return false
  const r=recordAt(i),contacts=facts(r)
  if(r.code==='ikarus'||!contacts&&!info(r)?.text&&!r.description)return false
  const title=document.createElement('strong')
  title.textContent=name(r)
  const more=action(local('Подробнее','Details','详情','Ayrıntılar'),()=>card(r))
  chip.replaceChildren(title,...[contacts&&statusLine(contacts)].filter(Boolean),more)
  chip.hidden=false
  return true
 }
 // Нажатие на здание сообщает только имя. Берём ближайшее место с таким именем.
 function peekName(label,x,z){
  let best=-1,gap=2500
  for(const [i,p] of places.entries()){
   if(p[0]!==label)continue
   const d=Math.hypot(p[1]-x,p[2]-z)
   if(d<gap){gap=d;best=i}
  }
  return best>=0&&peek(best)
 }
 button.onclick=()=>{
  closeMenus()
  if(!panel.hidden){dismiss();return}
  list()
 }
 close.onclick=dismiss
 function zoomGroup(group){
  fit(group.map(r=>[r.x,r.z]))
 }
 function draw(cam,x,z,dist,selected,blocked){
  usedIds.clear()
  if(!enabled)return
  const width=innerWidth,h=innerHeight,items=[]
  if(!blocked){
   for(const r of filtered??records){
    vector.set(r.x,height(r.x,r.z)+Math.max(4,r.top||0),r.z).project(cam)
    // The globe extends beyond the 3D terrain far plane. Keep DOM pins there.
    if(vector.z<0||dist>650000||vector.z>1&&dist<60000)continue
    const u=(1+vector.x)*width/2,v=(1-vector.y)*h/2
    if(u<66||u>width-26||v<42||v>h-46)continue
    usedIds.add(r.i)
    items.push({r,u,v})
   }
  }
  const used=[]
  for(const item of items){
   const group=used.find(g=>Math.abs(g.u-item.u)<46&&Math.abs(g.v-item.v)<42)
   if(group){group.members.push(item.r);continue}
   item.members=[item.r];used.push(item)
  }
  for(const [index,item] of used.entries()){
   let pin=pins[index]
   if(!pin){
    pin=action('',()=>{
     const group=pin.group
     if(group.length===1)return card(group[0])
     if(pin.closeUp){
      closeMenus();panel.hidden=false;heading.textContent=label
      body.replaceChildren(...group.map(r=>action(name(r),()=>card(r,true))))
     }else zoomGroup(group)
    })
    pin.className='infoPin'
    markers.append(pin)
    pins.push(pin)
   }
   pin.group=item.members
   pin.closeUp=dist<3000
   const cluster=item.members.length>1
   const text=cluster?String(item.members.length):'i'
   if(pin.textContent!==text)pin.textContent=text
   pin.title=item.members.slice(0,4).map(name).join(' · ')+(item.members.length>4?' …':'')
   pin.setAttribute('aria-label',text+' · '+pin.title)
   pin.classList.toggle('cluster',cluster)
   pin.hidden=false
   pin.style.transform='translate('+Math.round(item.u)+'px,'+Math.round(item.v)+'px) translate(-50%,-50%)'
  }
  for(let i=used.length;i<pins.length;i++)pins[i].hidden=true
 }
 show(enabled)
 return {draw,dismiss,peek,peekName,open(code){
  const r=records.find(item=>keyFor(item)===code)
  if(!r)return false
  card(r,true)
  return true
 },details(code){card(atlas.keys.get(code))},hasPin(i){return enabled&&usedIds.has(i)},get visible(){return !panel.hidden},get current(){return current?.code?keyFor(current):null}}
}

import * as T from './three.module.min.js'
import {language,t} from './language.js?v=12'
import {guideData} from './guide-data.js?v=2'
import {peaks} from './kmv.js?v=5'
import {mountainRoutes} from './jily.js?v=35'
import {copyView} from './share.js?v=120'

const column=['ru','en','zh','tr'].indexOf(language)
export const local=(...labels)=>labels[column]
const label=local('Справочник','Guide','地图指南','Gezi rehberi')
const title=local('Информация о месте','About this place','地点介绍','Yer hakkında')
const unit=local('м','m','米','m')
const peaksByPoint=new Map(peaks.map(([name,x,z,level])=>[x+','+z,level]))
const key='kislovodsk.guide'
const byText=(a,b)=>a.localeCompare(b,language)
const match=text=>text.toLowerCase().replaceAll('ё','е')

export function guideLayer({atlas,places,displayName,height,choose,focus,refresh,closeMenus}){
 const button=document.querySelector('#guideButton')
 const panel=document.querySelector('#placeGuide')
 const [header,body]=panel.children
 const [heading,close]=header.children
 const markers=document.querySelector('#infoPins')
 const vector=new T.Vector3(),pins=[]
 const records=atlas.records.filter(r=>!atlas.hidden.has(r.i)&&r.code&&r.code!=='ikarus'&&
  (r.k==='sight'||r.k==='hotel'||r.k==='spa'||r.description||guideData[r.code]))
 const name=r=>displayName(places[r.i][0])
 const info=r=>guideData[r.code]??guideData[places[r.i][0]]
 const keyFor=r=>r.code.startsWith('kmv-')?r.n:r.code
 const nearbyStops=new Map()
 for(const {prefix,stops} of mountainRoutes){
  for(const [i,[id]] of stops.entries()){
   const neighbors=[stops[i-1],stops[i+1]].filter(Boolean).map(s=>displayName(s[1]))
   nearbyStops.set(prefix+id,neighbors)
  }
 }
 const saved=new Set()
 let enabled=false,current=null
 try{
  enabled=localStorage.getItem(key)==='on'
  const values=JSON.parse(localStorage.getItem(key+'.saved')||'[]')
  if(Array.isArray(values))for(const code of values)if(records.some(r=>keyFor(r)===code))saved.add(code)
 }catch{}
 button.setAttribute('aria-label',label)
 close.setAttribute('aria-label',t('Закрыть'))
 function show(value){
  enabled=value
  button.setAttribute('aria-pressed',String(enabled))
  markers.hidden=!enabled
  if(!value)dismiss()
  try{localStorage.setItem(key,value?'on':'off')}catch{}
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
  body.append(h,details,coordinates)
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
  }
  syncSaved()
  const share=action(local('Поделиться','Share','分享','Paylaş'),()=>{
   const url=new URL(location.href)
   url.searchParams.delete('embed')
   url.hash='guide='+encodeURIComponent(keyFor(r))
   copyView(share,url)
  })
  actions.append(action(local('К месту','Go there','前往','Konuma git'),()=>choose(r.i)),save,share)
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
  const toggle=action(local('Метки на карте','Map markers','地图标记','Harita işaretleri'),()=>{
   show(!enabled)
   panel.hidden=false
   toggle.setAttribute('aria-pressed',String(enabled))
  })
  toggle.setAttribute('aria-pressed',String(enabled))
  let limit=60
  const ordered=records.slice().sort((a,b)=>Number(saved.has(keyFor(b)))-Number(saved.has(keyFor(a)))||
   Number(!!info(b))-Number(!!info(a))||byText(name(a),name(b)))
  function renderList(){
   const query=match(input.value.trim())
   results.replaceChildren()
   let count=0
   for(const r of ordered){
    if(query&&!match(name(r)+' '+places[r.i][0]+' '+(r.alias||'')).includes(query))continue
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
  input.oninput=()=>{limit=60;renderList()}
  const filters=document.createElement('div')
  filters.className='guideActions'
  filters.append(toggle)
  body.replaceChildren(filters,input,results)
  input.oninput()
  body.scrollTop=0
 }
 button.onclick=()=>{
  closeMenus()
  if(!panel.hidden){show(false);return}
  show(true)
  list()
 }
 close.onclick=dismiss
 function draw(cam,x,z,dist,selected,blocked){
  if(!enabled)return
  const width=innerWidth,h=innerHeight,items=[]
  if(!blocked){
   const reach=Math.min(120000,Math.max(480,dist*2.8))
   for(const r of records){
    const d=Math.hypot(r.x-x,r.z-z)
    if(d>reach||dist>9000&&!info(r)&&!r.peakRadius)continue
    const y=height(r.x,r.z)+Math.max(4,r.top||0)
    vector.set(r.x,y,r.z).project(cam)
    if(vector.z<0||vector.z>=1)continue
    const u=(1+vector.x)*width/2,v=(1-vector.y)*h/2
    if(u<75||u>width-55||v<80||v>h-100)continue
    const score=d-(r.i===selected?1e6:0)-(info(r)?reach:0)
    items.push({r,u,v,score})
   }
  }
  items.sort((a,b)=>a.score-b.score)
  const used=[]
  for(const item of items){
   const peak=item.r.peakRadius&&dist>900
   if(used.some(a=>Math.abs(a.u-item.u)<(a.peak||peak?155:54)&&Math.abs(a.v-item.v)<48))continue
   item.peak=peak
   let pin=pins[used.length]
   if(!pin){
    pin=action('i',()=>card(pin.record))
    pin.className='infoPin'
    markers.append(pin)
    pins.push(pin)
   }
   if(pin.record!==item.r){
    pin.record=item.r
    pin.title=name(item.r)
    pin.setAttribute('aria-label',title+' · '+pin.title)
   }
   pin.textContent=peak?'i  '+pin.title:'i'
   pin.classList.toggle('peak',!!peak)
   pin.hidden=false
   pin.style.transform='translate('+Math.round(item.u)+'px,'+Math.round(item.v)+'px) translate(-50%,-50%)'
   used.push(item)
   if(used.length===24)break
  }
  for(let i=used.length;i<pins.length;i++)pins[i].hidden=true
 }
 show(enabled)
 return {draw,dismiss,open(code){
  const r=records.find(item=>keyFor(item)===code)
  if(!r)return false
  show(true)
  card(r,true)
  return true
 },details(code){card(atlas.keys.get(code))},get visible(){return !panel.hidden},get current(){return current?keyFor(current):null}}
}

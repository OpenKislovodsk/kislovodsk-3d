import {driveNetwork,guidance} from './drive-routing.js?v=2'
import {language,distance} from './language.js?v=3'

const text={
 caucasus:['Кавказ','Caucasus','高加索','Kafkasya'],
 trance:['Транс','Trance','迷幻舞曲','Trance'],
 classic:['Классика','Classical','古典音乐','Klasik'],
 chanson:['Шансон','Russian chanson','俄语香颂','Rus şansonu'],
 pop:['Поп','Pop','流行音乐','Pop'],
 play:['Включить','Play','播放','Çal'],
 pause:['Пауза','Pause','暂停','Duraklat'],
 muted:['Звук выключен','Muted','已静音','Sessiz'],
 sites:['Сайты радиостанций','Station websites','电台网站','Radyo siteleri'],
 radio:['Радио','Radio','广播','Radyo'],
 priboy:['Прибой','Priboy','Priboy','Priboy'],
 route:['Маршрут','Route','路线','Rota'],
 start:['Откуда','From','起点','Başlangıç'],
 end:['Куда','To','目的地','Varış'],
 current:['Моё положение','Current location','当前位置','Konumum'],
 search:['Место, улица или адрес','Place, street or address','地点、街道或地址','Yer, sokak veya adres'],
 go:['Построить маршрут','Get directions','规划路线','Rota oluştur'],
 close:['Закрыть','Close','关闭','Kapat'],
 clear:['Завершить маршрут','End route','结束导航','Rotayı bitir'],
 empty:['Ничего не найдено','No results','没有结果','Sonuç yok'],
 choose:['Выберите точку из списка','Select a place from the list','请从列表中选择地点','Listeden bir yer seçin'],
 unavailable:['Нет проезда до этой точки','No drivable route to this point','没有可通行的路线','Bu noktaya gidilebilecek bir yol yok'],
 blocked:['Здесь нет свободного места для машины','No space for a car here','这里没有停车空间','Burada araç için yer yok'],
 straight:['Продолжайте по дороге','Follow the road','沿道路继续行驶','Yolu takip edin'],
 right:['Направо','Turn right','右转','Sağa dönün'],
 left:['Налево','Turn left','左转','Sola dönün'],
 back:['Развернитесь','Turn around','掉头','U dönüşü yapın'],
 arrived:['Вы приехали','You have arrived','已到达','Hedefe ulaştınız'],
 approach:['Ближайший подъезд','Nearest road access','最近的道路入口','En yakın araç yolu'],
 off:['Вернитесь на дорогу','Return to the road','请返回道路','Yola dönün']
}
const word=key=>text[key][{ru:0,en:1,zh:2,tr:3}[language]]
const metres=n=>n>=1000?distance(Math.round(n/100)/10,'км'):distance(Math.round(n/5)*5,'м')
const normal=s=>s.toLowerCase().replaceAll('ё','е').replace(/[-«».,/]/g,' ').replace(/\s+/g,' ').trim()

export function driveNavigator({panel,view,stop,focus,relocate,roads,places,displayName,sound}){
 const find=selector=>panel.querySelector(selector)
 const open=find('[data-open]'),edit=find('form'),go=find('[data-go]')
 const stations=find('[data-stations]'),bar=find('[data-bar]')
 const fields=[find('[data-from]'),find('[data-to]')]
 const choices=find('[data-choices]'),error=find('[data-error]')
 const active=find('[data-active]'),arrow=find('[data-arrow]')
 const title=find('[data-title]'),caption=find('[data-caption]')
 let network,vehicleWidth,catalog,destination,origin,target,route,field=1,last=0,offSince,visible=false
 for(const el of panel.querySelectorAll('[data-text]'))el.textContent=word(el.dataset.text)
 for(const el of panel.querySelectorAll('[data-label]'))el.setAttribute('aria-label',word(el.dataset.label))
 for(const input of fields)input.placeholder=word('search')

 function refresh(){
  panel.hidden=!visible
  bar.hidden=!edit.hidden||!stations.hidden
  open.hidden=!!route
  active.hidden=!route
 }
 function close(){
  stations.hidden=true
  edit.hidden=true
  origin=undefined
  destination=target
  fields[0].value=word('current')
  fields[1].value=target?.label??''
  refresh()
  focus()
 }
 function reset(){
  destination=target=origin=route=offSince=undefined
  fields[0].value=word('current')
  fields[1].value=''
  stations.hidden=true
  edit.hidden=true
  refresh()
 }
 function prepare(){
  const {width}=view()
  if(!network||vehicleWidth!==width){
   const {city,extra}=roads()
   network=driveNetwork(city,extra,width)
   vehicleWidth=width
  }
  if(!catalog)catalog=places().map(p=>({...p,query:normal(p.label),aliases:normal(p.alias||'')}))
 }
 function choose(item){
  if(field===0)origin=item
  else destination=item
  fields[field].value=item?.label??word('current')
  error.textContent=''
  if(field===0)fields[1].focus()
  else{
   choices.replaceChildren()
   go.focus({preventScroll:true})
  }
 }
 function suggest(){
  const q=normal(fields[field].value)
  const words=q.split(' ')
  const list=[]
  if(field===0&&(!q||normal(word('current')).includes(q)))list.push(null)
  if(!q)list.push(...catalog.filter(p=>p.suggested).sort((a,b)=>a.suggested-b.suggested))
  else{
   const matches=[]
   for(const p of catalog){
    const rank=p.query===q||p.shortcut===q?0:p.query.startsWith(q)?1:words.every(w=>p.query.includes(w))?2:words.every(w=>p.aliases.includes(w))?3:Infinity
    if(rank<Infinity)matches.push({rank,p})
   }
   matches.sort((a,b)=>a.rank-b.rank||(a.p.suggested??99)-(b.p.suggested??99))
   list.push(...matches.slice(0,8).map(item=>item.p))
  }
  choices.replaceChildren()
  if(!list.length)choices.textContent=word('empty')
  for(const item of list){
   const button=document.createElement('button')
   button.type='button'
   button.textContent=item?.label??word('current')
   button.onclick=()=>choose(item)
   choices.append(button)
  }
 }
 fields.forEach((input,i)=>{
  input.onfocus=()=>{
   field=i
   input.select()
   suggest()
  }
  input.oninput=()=>{
   if(i===0)origin=undefined
   else destination=undefined
   error.textContent=''
   suggest()
  }
  input.onkeydown=e=>{
   if(e.key==='Enter'&&choices.firstElementChild){
    e.preventDefault()
    choices.firstElementChild.click()
   }
  }
 })
 function show(){
  stop()
  prepare()
  error.textContent=''
  edit.hidden=false
  refresh()
  fields[1].focus({preventScroll:true})
 }
 open.onclick=find('[data-change]').onclick=show
 const radio=find('[data-radio]'),now=find('[data-now]'),power=find('[data-power]')
 const presets={niva:'caucasus','UAZ-452':'caucasus','VAZ-2101':'chanson','Volga-3110':'chanson',
  'Ikarus-280':'chanson',minibus:'pop',BMW:'classic',Dodge:'pop',Lamborghini:'trance'}
 const buttons=[...stations.querySelectorAll('[data-channel]')]
 let channel,paused=false
 function tune(id){
  channel=id
  sound.radio(channel,muted=>{
   const title=word(channel)
   now.textContent=paused?word('pause'):muted?word('muted'):title
   radio.setAttribute('aria-label',word('radio')+' · '+title+' · '+now.textContent)
   radio.classList.toggle('playing',!paused&&!muted)
  },paused)
  power.textContent=word(paused?'play':'pause')
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.channel===channel))
 }
 for(const b of buttons){
  b.textContent=word(b.dataset.channel)
  b.onclick=()=>{paused=false;tune(b.dataset.channel);close()}
 }
 power.onclick=()=>{paused=!paused;tune(channel);close()}
 radio.onclick=()=>{
  stop()
  stations.hidden=false
  refresh()
 }
 find('[data-close-radio]').onclick=close
 find('[data-close]').onclick=close
 find('[data-end]').onclick=()=>{reset();focus()}
 edit.onsubmit=e=>{
  e.preventDefault()
  if(!destination||(!origin&&fields[0].value!==word('current'))){
   error.textContent=word('choose')
   return
  }
  let from=view()
  if(origin){
   const start=network.closest(origin.x,origin.z,225)
   if(!start){error.textContent=word('unavailable');return}
   const {dx,dz}=start.segment
   from={x:start.x,z:start.z,yaw:Math.atan2(-dx,-dz)}
  }
  let path=network.plan(from,destination)
  if(!path){error.textContent=word('unavailable');return}
  if(origin){
   const initial=path.parts[0]
   const yaw=initial?Math.atan2(-initial.dx,-initial.dz):from.yaw
   if(!relocate(from.x,from.z,yaw)){error.textContent=word('blocked');return}
   path=network.plan(view(),destination)
   if(!path){error.textContent=word('unavailable');return}
   origin=undefined
   fields[0].value=word('current')
  }
  route=path
  target=destination
  offSince=undefined
  last=0
  close()
  update(performance.now())
 }
 function update(time){
  if(!route||time-last<90)return
  last=time
  const {x,z,yaw}=view()
  let state=guidance(route,x,z,yaw)
  if(state.nearest>16){
   offSince??=time
   if(time-offSince>1250){
    const replacement=network.plan({x,z,yaw},target)
    if(replacement){
     route=replacement
     state=guidance(route,x,z,yaw)
    }
    offSince=time
   }
  }else offSince=undefined
  const {next,remaining,angle,arrived}=state
  const toTurn=next?next.at-route.along:Infinity
  const wrong=Math.abs(angle)>2.15
  const near=next&&toTurn<55
  const instruction=arrived?word('arrived'):state.nearest>24?word('off'):wrong?word('back'):
   next?metres(toTurn)+' · '+word(next.angle>0?'right':'left'):word('straight')
  const street=next?.name&&!wrong&&!arrived?displayName(next.name):''
  const line=instruction+(street?' · '+street:'')
  const label=target.label+(route.offset>35?' · '+word('approach'):'')
  const summary=arrived?label:metres(remaining)+' · '+label
  if(title.textContent!==line)title.textContent=line
  if(caption.textContent!==summary)caption.textContent=summary
  arrow.textContent=arrived?'✓':near&&!wrong?(next.angle>0?'↱':'↰'):'↑'
  arrow.style.transform=arrived||near&&!wrong?'':`rotate(${-angle}rad)`
 }
 return {
  setVisible(show,car){
   visible=show
   if(show)tune(presets[car.key.split('_')[0]]??'pop')
   else sound.radio(null)
   reset()
  },
  escape(){
   if(edit.hidden&&stations.hidden)return false
   close()
   return true
  },
  update,
  get route(){return route}
 }
}

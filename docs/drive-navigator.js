import {driveNetwork,guidance} from './drive-routing.js?v=3'
import {language,distance,t} from './language.js?v=21323'

const text={
 nav:['Навигатор','Navigation','导航','Navigasyon'],
 arrival:['Прибытие','Arrival','到达','Varış'],
 duration:['В пути','Travel time','用时','Süre'],
 leftDistance:['Осталось','Remaining','剩余','Kalan'],
 hide:['Свернуть маршрут','Collapse route','收起路线','Rotayı daralt'],
 expand:['Показать маршрут','Show route','展开路线','Rotayı göster'],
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

export function arrivalEstimate(metres,kph,now){
 const minutes=Math.ceil(metres*.06/Math.max(1,kph))
 const end=(Math.floor(now)+minutes)%1440
 const clock=[Math.floor(end/60),end%60].map(n=>String(n).padStart(2,'0')).join(':')
 const duration=minutes<60?minutes+' '+t('мин'):Math.floor(minutes/60)+' '+t('ч')+' '+minutes%60+' '+t('мин')
 return {clock,duration}
}

export function driveNavigator({panel,view,stop,focus,relocate,roads,places,displayName,clock}){
 const find=selector=>panel.querySelector(selector)
 const open=find('[data-open]'),edit=find('form'),go=find('[data-go]')
 const bar=find('[data-bar]'),fold=find('[data-fold-route]')
 const fields=[find('[data-from]'),find('[data-to]')]
 const choices=find('[data-choices]'),error=find('[data-error]')
 const active=find('[data-active]'),arrow=find('[data-arrow]')
 const title=find('[data-title]'),caption=find('[data-caption]')
 let average=0,startTime,startMinutes,display
 let network,vehicleWidth,catalog,destination,origin,target,route,field=1,last=0,offSince,visible=false
 for(const el of panel.querySelectorAll('[data-text]'))el.textContent=word(el.dataset.text)
 for(const el of panel.querySelectorAll('[data-label]'))el.setAttribute('aria-label',word(el.dataset.label))
 for(const input of fields)input.placeholder=word('search')

 function refresh(){
  panel.hidden=!visible
  bar.hidden=!edit.hidden
  open.hidden=!!route
  active.hidden=!route
 }
 function close(){
  edit.hidden=true
  origin=undefined
  destination=target
  fields[0].value=word('current')
  fields[1].value=target?.label??''
  refresh()
  focus()
 }
 function reset(){
  destination=target=origin=route=offSince=display=undefined
  fields[0].value=word('current')
  fields[1].value=''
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
 function setCompact(compact){
  active.classList.toggle('compact',compact)
  fold.textContent=compact?'⌄':'⌃'
  fold.setAttribute('aria-expanded',String(!compact))
  fold.setAttribute('aria-label',word(compact?'expand':'hide'))
 }
 fold.onclick=()=>{
  setCompact(!active.classList.contains('compact'))
  focus()
 }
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
  activate(path,destination,view().limit,false)
 }
 function activate(path,place,speed,compact){
  route=path
  average=speed
  startTime=performance.now()
  startMinutes=clock()
  setCompact(compact)
  target=place
  offSince=undefined
  last=0
  close()
  update(performance.now())
 }
 function update(time){
  if(!route||time-last<90)return
  last=time
  const {x,z,yaw,speed,limit}=view()
  if(speed>1)average+=.008*(speed-average)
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
  const eta=arrivalEstimate(arrived?0:remaining,average||limit,startMinutes+(time-startTime)/60000)
  for(const [key,value] of [['eta',eta.clock],['duration',eta.duration],['left',metres(arrived?0:remaining)]]){
   const el=find('[data-'+key+']')
   if(el.textContent!==value)el.textContent=value
  }
  const toTurn=next?next.at-route.along:Infinity
  const wrong=Math.abs(angle)>2.15
  const near=next&&toTurn<55
  const instruction=arrived?word('arrived'):state.nearest>24?word('off'):wrong?word('back'):
   next?metres(toTurn)+' · '+word(next.angle>0?'right':'left'):word('straight')
  const street=next?.name&&!wrong&&!arrived?displayName(next.name):''
  const line=instruction+(street?' · '+street:'')
  const label=target.label+(route.offset>35?' · '+word('approach'):'')
  if(title.textContent!==line)title.textContent=line
  if(caption.textContent!==label)caption.textContent=label
  arrow.textContent=arrived?'✓':near&&!wrong?(next.angle>0?'↱':'↰'):'↑'
  arrow.style.transform=arrived||near&&!wrong?'':`rotate(${-angle}rad)`
  display={line:instruction,arrow:arrow.textContent,rotation:arrow.style.transform,
   remaining:metres(arrived?0:remaining),eta:eta.clock}
 }
 return {
  setVisible(show){
   visible=show
   reset()
  },
  escape(){
   if(edit.hidden)return false
   close()
   return true
  },
  snapshot(){
   return route?{x:target.x,z:target.z,average,compact:active.classList.contains('compact')}:null
  },
  resume(data){
   if(!visible||!Number.isFinite(data?.x)||!Number.isFinite(data.z))return false
   prepare()
   const place=catalog.find(p=>p.x===data.x&&p.z===data.z)
   if(!place)return false
   const from=view(),path=network.plan(from,place)
   if(!path)return false
   const speed=Number.isFinite(data.average)&&data.average>0&&data.average<=500?data.average:from.limit
   activate(path,place,speed,data.compact===true)
   return true
  },
  update,
  get display(){return active.classList.contains('compact')?null:display},
  get route(){return route}
 }
}

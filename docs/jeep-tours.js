import {icon,views} from './tour-ui.js?v=21324'
import {cars,loadVehicle} from './garage.js?v=21323'
import {roadPose,tourCamera} from './tour-camera.js?v=2761'
import * as T from './three.module.min.js'
import {copyView} from './share.js?v=21323'
import {local} from './guide-layer.js?v=21324'
import {itinerary,presets,selection,tourLink,readTour} from './jeep-routes.js?v=1'
import {parseTrack} from './tour-track.js?v=1'
import {language,t} from './language.js?v=21323'

const heading=local('Джип-туры','Jeep tours','越野路线','Jip turları')
const custom=local('Мой трек','My track','我的轨迹','Rotam')
const km=n=>(n/1000).toLocaleString(language,{maximumFractionDigits:1})+' '+local('км','km','公里','km')
const invalid=local('Не удалось открыть трек. Проверьте, что это GPX в пределах карты и он помещается в ссылку.',
 'Choose a GPX track within the map that fits in a shareable link.',
 '请使用地图范围内且可通过链接分享的 GPX 轨迹。','Harita sınırlarında, bağlantıya sığan bir GPX rotası seçin.')

function action(label,fn){
 const el=document.createElement('button')
 el.type='button'
 el.textContent=label
 el.onclick=fn
 return el
}
// Draw in screen space so the complete track stays legible at regional scales.
export function routeLine(tour,height,name){
 const {route,stops}=tour,first=stops[0],last=stops.at(-1)
 const points=route.points.slice(first.index,last.index+1)
 const layer=document.createElement('div')
 layer.id='tourTrace'
 layer.innerHTML='<svg><polyline/><polyline/></svg><span></span><span></span><b></b>'
 document.body.append(layer)
 const [svg,start,end,dot]=layer.children
 start.textContent=local('Старт','Start','起点','Başlangıç')+' · '+name(first)
 end.textContent=local('Финиш','Finish','终点','Bitiş')+' · '+name(last)
 const vector=new T.Vector3()
 const samples=points.filter((p,i)=>i%Math.ceil(points.length/900)===0||i===points.length-1)
 const project=(cam,x,z,y)=>{
  vector.set(x,y,z).project(cam)
  return [Math.round((1+vector.x)*innerWidth/2),Math.round((1-vector.y)*innerHeight/2)]
 }
 let previous=''
 return {points,remove:()=>layer.remove(),draw(cam,car,show){
  layer.hidden=!show
  if(!show)return
  const key=[...cam.matrixWorld.elements,...cam.projectionMatrix.elements,innerWidth,innerHeight].join(',')
  if(previous!==key){
   previous=key
   const line=samples.map(([x,z,h])=>project(cam,x,z,h==null?height(x,z):h-880))
   for(const p of svg.children)p.setAttribute('points',line.join(' '))
   for(const [el,[x,y]] of [[start,line[0]],[end,line.at(-1)]]){
    el.style.left=x+'px';el.style.top=y+'px'
    el.style.setProperty('--shift',Math.max(8-x,Math.min(-el.offsetWidth/2,innerWidth-x-el.offsetWidth-8))+'px')
   }
  }
  const [x,y]=project(cam,car.x,car.z,car.y)
  dot.style.transform='translate('+x+'px,'+y+'px)'
 }}
}

export function jeepTours({scene,fit,ground,atlas,displayName,height,focus,refresh,move,closeMenus,details}){
 const button=document.querySelector('#toursButton')
 button.setAttribute('aria-label',heading)
 const panel=document.querySelector('#tourEditor')
 const [header,body]=panel.children
 const [title,close]=header.children
 close.setAttribute('aria-label',t('Закрыть'))
 const player=document.querySelector('#tourPlayer')
 const [summary,slider,buttons]=player.children
 const info=action('i',()=>details(info.dataset.code))
 info.setAttribute('aria-label',local('Об остановке','About this stop','站点介绍','Durak bilgileri'))
 const status=document.createElement('span')
 summary.append(status,info)
 let overview=false,trace,jeep,rate=1,initial=false
 let tour=null,playing=false,progress=0,link=''
 const camera=tourCamera(ground)
 let route,turn=0,customRoute=null
 const name=s=>s.name?displayName(s.name):km(s.distance)
 const available=presets.map(id=>itinerary(id)).filter(r=>r.stops.every(s=>atlas.keys.has(s.code)))
 const routes=new Map(available.map(r=>[r.id,r]))
 title.textContent=heading+' ('+available.length+')'
 route=available[0]
 const routeName=r=>r.id==='gpx'?custom:name(r.stops.at(-1))
 button.hidden=!available.length
 const share=action(local('Поделиться','Share','分享','Paylaş'),()=>shareRoute(share,tour))
 const play=action('',()=>{
  if(!tour)return
  if(playing)pause()
  else{
   if(progress>=tour.end)seek(tour.start)
   playing=true
   updatePlay()
  }
 })
 const prev=action('←',()=>jump(-1)),next=action('→',()=>jump(1))
 prev.setAttribute('aria-label',local('Предыдущая остановка','Previous stop','上一站','Önceki durak'))
 next.setAttribute('aria-label',local('Следующая остановка','Next stop','下一站','Sonraki durak'))
 const edit=action(local('Маршрут','Route','路线','Rota'),()=>{
  overview=!overview
  if(overview){player.classList.remove('atWheel');jeep.body.visible=true;fit(trace.points,player.offsetHeight+36)}
  else move(jeep.body.position.x,jeep.body.position.z,jeep.body.rotation.y,true)
  updateMap()
 })
 const speeds=document.createElement('div')
 speeds.className='rates'
 for(const n of [1,4,16,64]){
  const b=action(n+'×',()=>{
   rate=n
   for(const item of speeds.children)item.setAttribute('aria-pressed',String(item===b))
   focus()
  })
  b.setAttribute('aria-pressed',String(rate===n))
  b.title=local('Скорость просмотра','Playback speed','播放速度','Oynatma hızı')+' · '+n+'×'
  speeds.append(b)
 }
 function updateMap(){
  icon(edit,overview?'car':'map',overview?local('К машине','Follow','跟随','Araca dön'):local('Маршрут','Route','路线','Rota'),true)
  refresh()
 }
 const exit=action('×',reset)
 exit.setAttribute('aria-label',t('Закрыть'))
 icon(prev,'back',prev.getAttribute('aria-label'))
 icon(next,'next',next.getAttribute('aria-label'))
 icon(share,'copy',local('Скопировать ссылку','Copy link','复制链接','Bağlantıyı kopyala'))
 icon(exit,'close',t('Закрыть'))
 buttons.append(prev,play,next,speeds,edit,share,exit)
 slider.setAttribute('aria-label',local('Положение на маршруте','Route position','路线位置','Rotadaki konum'))
 slider.oninput=()=>{pause();seek(Number(slider.value))}
 function updatePlay(){
  icon(play,playing?'pause':'play',playing?local('Пауза','Pause','暂停','Duraklat'):local('Смотреть','Play','播放','İzle'))
 }
 function pause(){
  if(!playing)return
  playing=false
  updatePlay()
 }
 function reset(){
  pause()
  updatePlay()
  trace?.remove()
  trace=null
  overview=false
  camera.reset()
  player.classList.remove("atWheel")
  if(jeep)jeep.body.visible=false
  tour=null
  link=''
  player.hidden=panel.hidden=true
  button.setAttribute('aria-expanded','false')
  refresh()
 }
 function shareRoute(target,value){
  if(!value)return
  const url=new URL(location.href)
  url.searchParams.delete('embed')
  url.hash='tour='+tourLink(value)
  copyView(target,url)
 }
 function seek(s,dt=0){
  const travel=s-progress
  progress=Math.max(tour.start,Math.min(s,tour.end))
  const {route,stops}=tour
  const pose=roadPose(route,progress,ground)
  const {x,y,z,yaw,slope}=pose
  turn=pose.turn
  const car=jeep.body
  car.position.set(x,y,z)
  car.rotation.set(slope,yaw,0,'YXZ')
  jeep.animate(dt,turn,0,slope,dt?travel:0)
  if(!overview)move(x,z,yaw,initial,dt)
  else refresh()
  initial=false
  slider.value=progress
  const stop=stops.find(s=>s.distance>=progress-.1)??stops.at(-1)
  const message=name(stop)+' · '+km(progress-tour.start)+' / '+km(tour.end-tour.start)
  if(status.textContent!==message)status.textContent=message
  info.hidden=!stop.code||Math.abs(stop.distance-progress)>1
  if(!info.hidden)info.dataset.code=stop.code
  prev.disabled=progress<=tour.start
  next.disabled=progress>=tour.end
  if(progress===tour.end)pause()
 }
 function jump(dir){
  pause()
  const stops=tour.stops
  const stop=dir>0?stops.find(s=>s.distance>progress+1):stops.slice().reverse().find(s=>s.distance<progress-1)
  if(stop)seek(stop.distance)
 }
 function start(value,at=value.start){
  reset()
  closeMenus()
  tour=value
  link=tourLink(value)
  route=value.route
  if(route.id==='gpx')customRoute=route
  trace=routeLine(value,height,name)
  if(!jeep){
   const body=new T.Group()
   jeep={body,animate(){}}
   scene.add(body)
   loadVehicle(cars.find(c=>c.key==='UAZ-452')).then(model=>{
    body.add(model.body)
    jeep.animate=model.animate
    refresh()
   }).catch(error=>{console.warn('УАЗ-452',error)})
  }
  jeep.body.visible=true
  initial=true
  playing=true
  updateMap()
  updatePlay()
  slider.min=value.start
  slider.max=value.end
  player.hidden=false
  button.setAttribute('aria-expanded','true')
  seek(at)
  focus()
 }
 function drive(r){
  start(selection(r,r.stops.map((_,i)=>i)))
 }
 function populate(){
  body.scrollTop=0
  body.replaceChildren()
  const catalog=document.createElement('div')
  catalog.className='tourGrid'
  for(const r of routes.values()){
   const i=presets.indexOf(r.id)
   const card=action('',()=>drive(r))
   const photo=document.createElement('span')
   photo.style.backgroundPosition=(i%2*100)+'% '+(Math.floor(i/2)*25)+'%'
   const title=document.createElement('strong'),note=document.createElement('small')
   title.textContent=language==='ru'?views[i][0]:routeName(r)
   note.textContent=language==='ru'?views[i][1]:name(r.stops[0])+' → '+routeName(r)
   const distance=document.createElement('small')
   distance.textContent=km(r.length)
   card.append(photo,title,note,distance)
   catalog.append(card)
  }
  const upload=document.createElement('input')
  upload.type='file'
  upload.accept='.gpx,application/gpx+xml'
  upload.hidden=true
  const uploadButton=action(local('Загрузить GPX','Import GPX','导入 GPX','GPX yükle'),()=>upload.click())
  const help=local('Выберите файл .gpx до 4 МБ с записью пути в пределах карты. Сразу начнётся поездка по треку. Файл останется на устройстве. Ссылка для обмена содержит координаты.','Choose a local .gpx file up to 4 MB to preview a track on the map. A shared link includes its coordinates.','选择不超过4 MB的本地GPX文件预览轨迹。分享链接包含坐标。','4 MB’a kadar yerel GPX dosyasını seçin. Paylaşım bağlantısı koordinatları içerir.')
  icon(uploadButton,'upload',uploadButton.textContent,true)
  uploadButton.title=help
  uploadButton.className='importTrack'
  const hint=document.createElement('small')
  hint.textContent=help;hint.className='trackHint'
  const status=document.createElement('output')
  status.setAttribute('role','status')
  upload.onchange=async()=>{
   const file=upload.files[0]
   if(!file)return
   try{
    if(file.size>4*1024*1024)throw Error()
    const points=parseTrack(await file.text())
    if(!points)throw Error()
    customRoute=route=itinerary('gpx',points)
    drive(route)
   }catch{status.textContent=invalid}
  }
  body.append(catalog,upload,uploadButton,hint,status)
  if(customRoute)body.append(action(custom,()=>drive(customRoute)))
 }
 function open(){
  pause()
  closeMenus()
  panel.hidden=false
  player.hidden=true
  button.setAttribute('aria-expanded','true')
  if(!route)return
  populate()
 }
 function dismiss(){
  panel.hidden=true
  player.hidden=!tour
  button.setAttribute('aria-expanded',String(!!tour))
  focus()
 }
 button.onclick=()=>panel.hidden?open():dismiss()
 close.onclick=dismiss
 function resume(data){
  const parsed=readTour(data?.link)
  if(!parsed||parsed.route.id!=='gpx'&&!routes.has(parsed.route.id))return false
  const at=data.progress??parsed.start
  if(!Number.isFinite(at)||at<parsed.start||at>parsed.end)return false
  start(parsed,at)
  return true
 }
 return {reset,pause,dismiss,resume,
  view(cam,yaw,pitch,distance){
   const inside=camera.view(cam,jeep.body,tour.route,progress,yaw,pitch,distance,turn,playing)
   player.classList.toggle('atWheel',inside)
  },
  render(gl,cam,night){if(tour&&!overview)camera.render(gl,cam,night,scene)},
  draw(cam){trace?.draw(cam,jeep.body.position,overview)},
  get following(){return !!tour&&!overview},
  snapshot:()=>tour?{link,progress}:null,
  openLink(value){
  if(resume({link:value}))return true
  if(!route)return false
  open()
  body.querySelector('output').textContent=invalid
  return false
 },frame(dt){
  if(!playing||document.hidden)return
  const speed=rate*50/3.6
  seek(progress+speed*dt,dt)
 },get playing(){return playing},get visible(){return !panel.hidden},get active(){return !!tour},link:()=>link}
}

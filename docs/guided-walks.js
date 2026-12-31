import {icon} from './tour-ui.js?v=21324'
import {copyView} from './share.js?v=21323'
import {local} from './guide-layer.js?v=21324'
import {routeLine} from './jeep-tours.js?v=21324'
import {guideData} from './guide-data.js?v=4'
import {position} from './jeep-routes.js?v=1'
import {hikerModel,loadCharacter} from './characters.js?v=21323'
import {walkRoutes} from './walk-routes.js?v=1'
import {walkViews,viewStep} from './walk-views.js?v=1'
import {language,t} from './language.js?v=21323'

const {sin,cos,atan2,hypot,min,max,exp,abs,ceil,round,PI}=Math
const column=['ru','en','zh','tr'].indexOf(language)
const heading=local('Прогулки с проводником','Guided walks','导览步行','Rehberli yürüyüşler')
const texts={
 boulevard:[local('Курортный бульвар','Kurortny Boulevard','疗养大道','Kurortny Bulvarı'),
  local('Здравствуйте! Пройдём от вокзала по Курортному бульвару к Нарзанной галерее и Колоннаде.',
   'Hello! We will walk from the station along Kurortny Boulevard to the Narzan Gallery and the Colonnade.',
   '您好！我们从火车站出发，沿疗养大道走到纳尔赞长廊和柱廊。',
   'Merhaba! Gardan Kurortny Bulvarı boyunca Narzan Galerisi’ne ve Sütunlu Yapı’ya yürüyeceğiz.')],
 park:[local('Нижний парк','Lower Park','下公园','Aşağı Park'),
  local('Здравствуйте! Войдём в парк через Колоннаду, дойдём до Стеклянной струи и закончим у «Белой виллы» Ярошенко.',
   'Hello! We will enter the park by the Colonnade, reach the Glass Stream and finish at Yaroshenko’s White Villa.',
   '您好！我们从柱廊进入公园，走到玻璃水流，最后到达雅罗申科的“白色别墅”。',
   'Merhaba! Parka Sütunlu Yapı’dan girip Cam Şelale’ye uğrayacak, Yaroşenko’nun Beyaz Villası’nda bitireceğiz.')],
 stones:[local('К Красным камням и Долине роз','Red Stones and Valley of Roses','红石与玫瑰谷','Kızıl Taşlar ve Gül Vadisi'),
  local('Здравствуйте! От Каскадной лестницы поднимемся к Красным камням, Храму воздуха и Долине роз.',
   'Hello! From the Cascade Stairs we will climb to the Red Stones, the Temple of Air and the Valley of Roses.',
   '您好！我们从瀑布阶梯出发，登上红石、空气神殿和玫瑰谷。',
   'Merhaba! Kaskad Merdivenleri’nden Kızıl Taşlar’a, Hava Tapınağı’na ve Gül Vadisi’ne çıkacağız.')],
 houses:[local('Дома и музеи','Houses and museums','故居与博物馆','Evler ve müzeler'),
  local('Здравствуйте! Посмотрим дома, где жили Солженицын, Шаляпин и Ярошенко, и зайдём к старой крепости.',
   'Hello! We will see the homes of Solzhenitsyn, Chaliapin and Yaroshenko and visit the old fortress.',
   '您好！我们将参观索尔仁尼琴、夏里亚宾和雅罗申科的故居，并前往古老的要塞。',
   'Merhaba! Soljenitsin, Şalyapin ve Yaroşenko’nun evlerini görecek, eski kaleye uğrayacağız.')]
}
export const walkIds=Object.keys(texts)

// A prepared line with its stops in metres from the start.
export function walkRoute(id){
 if(!Object.hasOwn(walkRoutes,id))return null
 const {line,stops}=walkRoutes[id],points=[],lengths=[0]
 for(let i=0;i<line.length;i+=2)points.push([line[i],line[i+1]])
 for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]))
 return {id,points,lengths,length:lengths.at(-1),stops:stops.map(([code,index,x,z])=>({code,index,x,z,distance:lengths[index]}))}
}
export function readWalk(value){
 const [name,id,at,extra]=String(value).split('.')
 if(name!=='walk'||extra!=null||!/^\d{0,5}$/.test(at??''))return null
 const route=walkRoute(id)
 return route&&{route,at:min(Number(at||0),route.length)}
}
// Where the camera looks: along the path on the way, at the landmark on a stop.
export function walkAim(route,s,stop){
 if(stop){
  const [x,z]=position(route,s)
  if(hypot(stop.x-x,stop.z-z)>4)return atan2(x-stop.x,z-stop.z)+.2
 }
 const from=min(s,route.length-6),[u,v]=position(route,from+6),[p,q]=position(route,max(0,from-2))
 return atan2(p-u,q-v)
}
// The turn and the distance that keep walls and trees out of the picture,
// measured beforehand by tools/bake-walk-views.mjs.
export function clearView(route,s,stop){
 const {path,stops}=walkViews[route.id]
 if(stop)return stops[route.stops.indexOf(stop)]
 const k=max(0,min(path.length-1,s/viewStep)),i=min(path.length-2,k|0),f=k-i
 return path[i].map((v,c)=>v+(path[i+1][c]-v)*f)
}
// Time to read a story, in seconds. Chinese carries more in a character.
export const readingTime=(text,lang=language)=>max(7,3+text.length/(lang==='zh'?5:15))
const near=a=>atan2(sin(a),cos(a))
const pace=1.45

export function guidedWalks({scene,ground,blocked,atlas,displayName,height,fit,focus,refresh,details,closeMenus,yieldTo,move,view}){
 const button=document.querySelector('#walksButton')
 const panel=document.querySelector('#walkMenu'),player=document.querySelector('#walkPlayer')
 const [header,body]=panel.children,[title,close]=header.children
 const [story,slider,buttons]=player.children,[lead,words]=story.children
 const name=s=>displayName(atlas.keys.get(s.code).n)
 const metres=n=>n<1000?max(10,round(n/10)*10)+' '+local('м','m','米','m'):
  (n/1000).toLocaleString(language,{maximumFractionDigits:1})+' '+local('км','km','公里','km')
 const routes=walkIds.map(walkRoute).filter(r=>r.stops.every(s=>atlas.keys.has(s.code)&&guideData[s.code]?.text[column]))
 let walk=null,progress=0,playing=false,overview=false,rate=1,first=false,trace=null
 // At a stop: seconds left before moving on. null while walking.
 let pause=null,told=null,greeting=false
 let person=null,turn=0,free=0,seen=null,frameYaw=0,reach=0
 title.textContent=heading
 button.setAttribute('aria-label',heading)
 button.hidden=!routes.length
 close.setAttribute('aria-label',t('Закрыть'))
 function control(label,fn){
  const el=document.createElement('button')
  el.type='button';el.textContent=label;el.onclick=fn
  return el
 }

 // Only voices installed on the device: the text never leaves it.
 const speech=globalThis.speechSynthesis
 let aloud=false,speaking=false,utterance
 const voice=()=>speech?.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(language))
 function hush(){utterance=null;speaking=false;if(aloud||speech?.speaking)speech?.cancel()}
 function say(text){
  hush()
  const chosen=aloud&&voice()
  if(!chosen)return
  const phrase=utterance=new SpeechSynthesisUtterance(text)
  phrase.voice=chosen;phrase.lang=chosen.lang
  phrase.onend=phrase.onerror=()=>{if(utterance===phrase){speaking=false;utterance=null}}
  speaking=true
  speech.speak(phrase)
 }

 const play=control('',()=>{if(playing)stop();else resumeWalk()})
 const prev=control('',()=>jump(-1)),next=control('',()=>jump(1))
 icon(prev,'back',local('Предыдущая остановка','Previous stop','上一站','Önceki durak'))
 icon(next,'next',local('Следующая остановка','Next stop','下一站','Sonraki durak'))
 const speeds=document.createElement('div')
 speeds.className='rates'
 for(const n of [1,2,5]){
  const b=control(n+'×',()=>{
   rate=n
   for(const item of speeds.children)item.setAttribute('aria-pressed',String(item===b))
   focus()
  })
  b.setAttribute('aria-pressed',String(n===rate))
  b.title=local('Скорость прогулки','Walking speed','步行速度','Yürüyüş hızı')+' · '+n+'×'
  speeds.append(b)
 }
 const map=control('',()=>{
  overview=!overview
  if(overview){stop();fit(trace.points,player.offsetHeight+36,120)}
  else{first=true;seek(progress)}
  updateMap()
 })
 map.className='wayButton'
 const sound=control('',()=>{
  aloud=!aloud
  if(!aloud)speech.cancel()
  updateSound()
  if(aloud&&pause!=null)say(words.textContent)
 })
 const share=control('',()=>{
  const url=new URL(location.href)
  url.searchParams.delete('embed')
  url.hash='tour='+link()
  copyView(share,url)
 })
 icon(share,'copy',local('Скопировать ссылку','Copy link','复制链接','Bağlantıyı kopyala'))
 const more=control('i',()=>details(more.dataset.code))
 more.setAttribute('aria-label',local('Об остановке','About this stop','站点介绍','Durak bilgileri'))
 const exit=control('',()=>{reset();focus()})
 icon(exit,'close',t('Закрыть'))
 buttons.append(prev,play,next,speeds,map,sound,more,share,exit)
 slider.setAttribute('aria-label',local('Положение на маршруте','Route position','路线位置','Rotadaki konum'))
 slider.oninput=()=>{stop();leave();seek(Number(slider.value))}

 function updatePlay(){icon(play,playing?'pause':'play',playing?local('Пауза','Pause','暂停','Duraklat'):local('Идём','Walk','出发','Yürü'))}
 function updateMap(){
  icon(map,overview?'walk':'map',overview?local('К проводнику','To the guide','回到导游','Rehbere dön'):local('Маршрут','Route','路线','Rota'),true)
  refresh()
 }
 function updateSound(){
  sound.hidden=!voice()
  sound.setAttribute('aria-pressed',String(aloud))
  icon(sound,aloud?'sound':'mute',aloud?local('Выключить голос','Mute the voice','关闭语音','Sesi kapat'):local('Читать вслух','Read aloud','朗读','Sesli oku'))
 }
 speech?.addEventListener?.('voiceschanged',updateSound)
 function stop(){
  playing=false
  if(speech?.speaking)speech.pause()
  updatePlay()
 }
 function resumeWalk(){
  if(!walk)return
  if(overview){overview=false;first=true;updateMap()}
  if(progress>=walk.length&&pause==null){told=null;seek(0);arrive(walk.stops[0])}
  playing=true
  speech?.resume()
  updatePlay()
  refresh()
 }
 function leave(){pause=null;greeting=false;told=null;hush()}
 function caption(){
  if(pause!=null)return
  const to=walk.stops.find(s=>s.distance>progress+.5)
  const label=to?local('Идём дальше','Walking on','继续前行','Yola devam'):local('Прогулка окончена','The walk is over','步行结束','Yürüyüş bitti')
  const text=to?name(to)+' · '+metres(to.distance-progress):name(walk.stops.at(-1))
  if(lead.textContent!==label)lead.textContent=label
  if(words.textContent!==text)words.textContent=text
 }
 function arrive(stop){
  told=stop
  const text=(greeting?texts[walk.id][1]+' ':'')+guideData[stop.code].text[column]
  greeting=false
  lead.textContent=walk.stops.indexOf(stop)+1+' / '+walk.stops.length+' · '+name(stop)
  words.textContent=text
  more.dataset.code=stop.code
  pause=readingTime(text)
  say(text)
  updateStop()
 }
 function updateStop(){
  more.hidden=pause==null
  prev.disabled=walk.stops[0].distance>=progress-1
  next.disabled=progress>=walk.length&&pause==null
 }
 const heading3=s=>{
  const [x,z]=position(walk,s-1.2),[u,v]=position(walk,s+1.2)
  return atan2(x-u,z-v)
 }
 function place(dt,travel){
  const [x,z]=position(walk,progress),y=ground(x,z)
  // The guide walks along the line and turns to the visitors to tell a story.
  const camera=view()
  const target=pause==null?heading3(progress):camera.yaw+PI-.55
  turn=dt?turn+near(target-turn)*(1-exp(-dt*(pause==null?6:4))):target
  if(person){
   person.body.position.set(x,y,z)
   person.body.rotation.y=turn
   person.animate(dt,0,0,0,min(travel,dt*4.2),min(travel/max(dt,.001),4.2)*3.6)
  }
  return {x,y,z}
 }
 function seek(at,dt=0){
  const before=progress
  progress=max(0,min(at,walk.length))
  if(first)turn=heading3(progress)
  const {x,z}=place(dt,progress-before)
  const start=first
  first=false
  if(!overview){
   const camera=view()
   if(start){move(x,z,heading3(progress),true);seen=null;free=0}
   else{
    // Leave the view alone for a while once the visitor has turned it.
    if(seen&&(abs(near(camera.yaw-seen.yaw))>.004||abs(camera.pitch-seen.pitch)>.004))free=performance.now()+(pause==null?5000:20000)
    move(x,z)
   }
   const now=view()
   if(start||performance.now()>free){
    const stop=pause!=null?told:null,aim=walkAim(walk,progress,stop)+clearView(walk,progress,stop)[0],tilt=.2
    frameYaw=start?aim:now.yaw+near(aim-now.yaw)*(1-exp(-dt*(pause==null?1.1:1.5)))
    view({yaw:frameYaw,pitch:start?tilt:now.pitch+(tilt-now.pitch)*(1-exp(-dt)),...(start?{dist:7.5}:{})})
   }
   const set=view()
   seen={yaw:set.yaw,pitch:set.pitch}
  }
  slider.value=progress
  caption()
  updateStop()
  refresh()
 }
 function jump(direction){
  const stops=walk.stops
  const to=direction>0?stops.find(s=>s.distance>progress+1):stops.slice().reverse().find(s=>s.distance<progress-1)
  if(!to){if(direction>0){leave();stop();seek(walk.length)}return}
  leave()
  if(overview){overview=false;updateMap()}
  first=true
  progress=to.distance
  arrive(to)
  seek(to.distance)
 }
 function link(){return walk?'walk.'+walk.id+(progress>1?'.'+round(progress):''):''}
 function reset(){
  if(!walk&&panel.hidden)return
  leave()
  playing=overview=false
  trace?.remove()
  trace=null
  if(person)person.body.visible=false
  walk=null
  player.hidden=panel.hidden=true
  button.setAttribute('aria-expanded','false')
  refresh()
 }
 function start(route,at=0){
  yieldTo()
  reset()
  closeMenus()
  walk=route
  trace=routeLine({route,stops:route.stops},height,name)
  if(!person)loadCharacter('hiker',1).then(asset=>{
   if(!asset||person)return
   person=hikerModel(asset)
   scene.add(person.body)
   person.body.visible=!!walk
   if(walk)place(0,0)
   refresh()
  })
  else person.body.visible=true
  slider.min=0
  slider.max=route.length
  progress=at
  first=playing=true
  player.hidden=false
  button.setAttribute('aria-expanded','true')
  updatePlay();updateMap();updateSound()
  if(at<1){greeting=true;arrive(route.stops[0])}
  seek(at)
  focus()
 }
 function open(){
  yieldTo()
  if(playing)stop()
  closeMenus()
  body.replaceChildren(...routes.map(route=>{
   const card=control('',()=>start(route))
   card.className='walkCard'
   const strong=document.createElement('strong'),path=document.createElement('span'),note=document.createElement('small')
   strong.textContent=texts[route.id][0]
   path.textContent=route.stops.map(name).join(' → ')
   const minutes=5*ceil((route.length/pace+route.stops.reduce((n,s)=>n+readingTime(guideData[s.code].text[column]),0))/300)
   note.textContent=metres(route.length)+' · ≈ '+minutes+' '+local('мин','min','分钟','dk')
   card.append(strong,path,note)
   return card
  }))
  body.scrollTop=0
  panel.hidden=false
  player.hidden=true
  button.setAttribute('aria-expanded','true')
 }
 function dismiss(){
  panel.hidden=true
  player.hidden=!walk
  button.setAttribute('aria-expanded',String(!!walk))
  focus()
 }
 button.onclick=()=>panel.hidden?open():dismiss()
 close.onclick=dismiss

 return {reset,dismiss,
  resume(data){
   const found=readWalk(data?.link)
   if(!found||!routes.some(r=>r.id===found.route.id))return false
   start(found.route,found.at)
   return true
  },
  openLink(value){return this.resume({link:value})},
  frame(dt){
   if(!walk||document.hidden)return
   if(!playing||overview){
    if(!overview&&person&&dt){place(dt,0);refresh()}
    return
   }
   if(pause!=null){
    pause-=dt
    if(pause<=0&&!speaking){
     pause=null
     hush()
     if(progress>=walk.length)stop()
    }
    seek(progress,dt)
    return
   }
   const to=walk.stops.find(s=>s.distance>progress+.01&&s!==told)
   const at=progress+rate*pace*dt
   if(to&&at>=to.distance){seek(to.distance,dt);arrive(to)}
   else seek(at,dt)
   if(progress>=walk.length&&pause==null)stop()
  },
  view(cam,yaw,pitch,distance){
   const [x,z]=position(walk,progress),y=ground(x,z)+1.35
   const range=max(2.6,distance),flat=range*cos(pitch),rise=range*sin(pitch)
   // Come closer instead of looking through a wall, and stay above the slope.
   const steps=min(40,ceil(flat/.6))
   let share=1
   for(let i=1;i<=steps;i++){
    const d=flat*i/steps
    if(rise*i/steps<8&&blocked(x+d*sin(yaw),z+d*cos(yaw))){share=max(.22,(i-1.4)/steps);break}
   }
   if(performance.now()>free)share=min(share,clearView(walk,progress,pause!=null?told:null)[1]/range)
   reach=share<reach-.3?share:reach+(share-reach)*.06
   const d=flat*reach,cx=x+d*sin(yaw),cz=z+d*cos(yaw)
   const cy=max(y+rise*reach,ground(cx,cz)+.7)
   cam.position.set(cx,cy,cz)
   cam.rotation.set(-atan2(cy-y,max(.1,d)),yaw,0,'YXZ')
   cam.fov=50
   cam.updateProjectionMatrix()
   // Keep the guide clear of the caption at the bottom.
   cam.setViewOffset(innerWidth,innerHeight,0,round(player.offsetHeight*.32),innerWidth,innerHeight)
  },
  render(){},
  draw(cam){if(trace){const [x,z]=position(walk,progress);trace.draw(cam,{x,y:ground(x,z),z},overview)}},
  get following(){return !!walk&&!overview},
  get guide(){
   if(!walk)return null
   const [x,z]=position(walk,progress)
   return {x,z,y:ground(x,z),yaw:turn}
  },
  get playing(){return playing},
  get visible(){return !panel.hidden},
  get active(){return !!walk},
  link,
  snapshot:()=>walk?{link:link()}:null
 }
}

// The scene talks to whichever journey is under way, on wheels or on foot.
export function journeys(drive,walks){
 const current=()=>walks.active||walks.visible?walks:drive
 const isWalk=link=>String(link??'').startsWith('walk.')
 return {
  reset(){drive.reset();walks.reset()},
  dismiss(){current().dismiss()},
  resume:data=>(isWalk(data?.link)?walks:drive).resume(data),
  openLink:value=>(isWalk(value)?walks:drive).openLink(value),
  frame(dt){drive.frame(dt);walks.frame(dt)},
  view:(...a)=>current().view(...a),
  render:(...a)=>current().render(...a),
  draw(cam){drive.draw(cam);walks.draw(cam)},
  link:()=>current().link(),
  snapshot:()=>drive.snapshot()??walks.snapshot(),
  get following(){return drive.following||walks.following},
  get guide(){return walks.guide},
  get playing(){return drive.playing||walks.playing},
  get visible(){return drive.visible||walks.visible},
  get active(){return drive.active||walks.active}
 }
}

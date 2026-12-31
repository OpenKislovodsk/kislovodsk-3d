import {language} from './language.js?v=21323'
import {liftTrip} from './dombay-lifts.js?v=21200'

const column=['ru','en','zh','tr'].indexOf(language)
const text=(...labels)=>labels[column]
const name=text('Домбай','Dombay','栋拜','Dombay')
const arkhyz=text('Архыз','Arkhyz','阿尔希兹','Arhız')
const titleFor=line=>line.region==='arkhyz'?arkhyz+' · '+line.title:name+' · '+(line.title??stage(line.i+1))
const unit=text('м','m','米','m')
const stage=n=>text('Очередь '+n,'Stage '+n,'第 '+n+' 段',n+'. etap')
const altitude=n=>Math.round(n).toLocaleString(language)+' '+unit

export function liftPanel(network,controls){
 const panel=document.createElement('section')
 panel.id='liftPanel'
 panel.hidden=true
 panel.innerHTML='<strong></strong><output></output><progress max="1"></progress><div></div>'
 document.body.append(panel)
 const [heading,status,progress,actions]=panel.children
 let ride=null,rate=1,external=false,lastStation,atGate,paused=false
 function button(label,fn){
  const b=document.createElement('button')
  b.type='button'
  b.textContent=label
  b.onclick=()=>{
   fn()
   controls.focus()
  }
  actions.append(b)
 }
 function show(station,ready){
  if(lastStation===station&&atGate===ready)return
  lastStation=station
  atGate=ready
  panel.hidden=!station
  document.body.classList.toggle("atLift",!!station&&ready)
  if(!station)return
  actions.replaceChildren()
  progress.hidden=true
  const {line,end,next}=station
  heading.textContent=titleFor(line)+' · '+altitude(station.level)
  const destination=line.ends[1-end]
  status.textContent=(end?'↓ ':'↑ ')+altitude(destination.level)+' · '+(line.kind==='chair_lift'?
   text('Кресло','Chairlift','吊椅','Telesiyej'):text('Кабина','Gondola','缆车','Kabin'))
  if(!ready){
   button(text('Подойти к станции','Go to station','前往车站','İstasyona git'),()=>controls.walk(station.entry))
   return
  }
  button(end?text('Спуститься','Ride down','下山','İniş'):text('Сесть и подняться','Ride up','上山','Yukarı çık'),()=>board(station))
  if(next){
   const label=next.line.title??text('На '+(next.line.i+1)+'-ю очередь','Transfer to '+stage(next.line.i+1),'换乘 '+stage(next.line.i+1),stage(next.line.i+1)+' aktarma')
   button(label,()=>controls.walk(next.entry))
  }
 }
 function board(station,saved){
  ride=liftTrip(station,saved?.distance)
  controls.board(station)
  lastStation=null
  rate=saved?.rate??1
  external=saved?.external??false
  paused=!!saved
  progress.hidden=false
  actions.replaceChildren()
  heading.textContent=titleFor(station.line)+' · '+(station.end?'↓ ':'↑ ')+altitude(ride.arrival.level)
  button(rate+'×',()=>{
   rate=rate===1?4:rate===4?10:1
   actions.firstChild.textContent=rate+'×'
  })
  const viewLabel=()=>external?text('Изнутри','On board','乘客视角','İçeriden'):text('Снаружи','Outside','外景','Dışarıdan')
  button(viewLabel(),()=>{
   external=!external
   actions.children[1].textContent=viewLabel()
  })
  if(paused)button(text('Продолжить','Resume','继续','Devam et'),()=>{
   paused=false
   actions.children[2].remove()
  })
  button(text('Выйти','Exit','退出','Çık'),()=>finish(ride.station))
  if(saved)update(0)
 }
 function resume(data){
  const station=network.ends.find(a=>a.line.id===data?.line&&a.end===data.end)
  if(!station||!Number.isFinite(data.distance)||data.distance<0||data.distance>=station.line.length||
     ![1,4,10].includes(data.rate)||typeof data.external!=='boolean')return false
  panel.hidden=false
  board(station,data)
  return true
 }
 function finish(station){
  cancel()
  controls.walk(station.entry)
 }
 function cancel(){
  ride=null
  lastStation=undefined
  panel.hidden=true
  document.body.classList.remove('onLift','atLift')
 }
 function update(dt,x,z,mode){
  if(ride){
   if(!paused)ride.advance(dt,rate)
   if(ride.done){finish(ride.arrival);return}
   const point=ride.position
   controls.move(point)
   progress.value=ride.distance/ride.station.line.length
   const label=altitude(point.y+877)+' · '+text('Осталось ','Remaining ','剩余 ','Kalan ')+altitude(ride.station.line.length-ride.distance)
   if(label!==status.textContent)status.textContent=label
   return
  }
  const station=mode==='walk'||mode==='map'?network.near(x,z,mode==='walk'?24:140):null
  show(station,mode==='walk'&&!!station&&Math.hypot(x-station.gate.x,z-station.gate.z)<10)
 }
 function view(cam,yaw,pitch){
  const pos=ride.position
  const direction=ride.station.angle
  cam.position.set(pos.x,pos.y-2.2,pos.z)
  const gap=Math.min(ride.distance,ride.lineRemaining)
  if(external&&gap>14){
   cam.position.x-=Math.cos(direction)*7-Math.sin(direction)*3
   cam.position.z-=Math.sin(direction)*7+Math.cos(direction)*3
   cam.position.y+=2.2
   cam.lookAt(pos.x,pos.y-2.25,pos.z)
  }else cam.rotation.set(-pitch,yaw,0,'YXZ')
 }
 return {update,view,cancel,resume,
  snapshot:()=>ride?{line:ride.station.line.id,end:ride.station.end,distance:ride.distance,rate,external}:null,
  exit:()=>finish(ride.station),get ride(){return ride},get external(){return external}}
}

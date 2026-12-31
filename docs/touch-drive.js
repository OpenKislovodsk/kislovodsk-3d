import {language,t} from './language.js?v=21323'

const captions={
 wheel:['Руль','Steering','方向盘','Direksiyon'],
 gas:['Газ','Gas','油门','Gaz'],
 brake:['Тормоз','Brake','刹车','Fren'],
 drive:['Вперёд','Drive','前进','İleri'],
 reverse:['Задний ход','Reverse','倒车','Geri'],
 horn:['Сигнал','Horn','喇叭','Korna']
}
const label=key=>captions[key][{ru:0,en:1,zh:2,tr:3}[language]]
const clamp=(value,low,high)=>Math.max(low,Math.min(high,value))

// Speed is in m/s. A released pedal coasts, and braking always stops at zero.
import {pedalSpeed} from './accelerator.js?v=21402'
export {pedalSpeed}

export function touchDrive({panel,view,move,start,refresh,horn,cabin}){
 const wheel=panel.querySelector('.wheelPad'),mark=wheel.firstElementChild
 const gas=panel.querySelector('[data-pedal=gas]'),brake=panel.querySelector('[data-pedal=brake]')
 const gears=panel.querySelectorAll('[data-gear]')
 const camera=panel.querySelector('[data-view]'),signal=panel.querySelector('[data-horn]')
 const held=new Map()
 let speed=0,steer=0,reverse=false
 wheel.setAttribute('aria-label',label('wheel'))
 gas.firstElementChild.textContent=label('gas')
 brake.firstElementChild.textContent=label('brake')
 signal.setAttribute('aria-label',label('horn'))
 gears[0].setAttribute('aria-label',label('drive'))
 gears[1].setAttribute('aria-label',label('reverse'))
 function toggle(back){
  if(speed||held.has(gas)||held.has(brake))return
  reverse=back
  gears[0].setAttribute('aria-pressed',String(!reverse))
  gears[1].setAttribute('aria-pressed',String(reverse))
 }
 gears[0].onclick=()=>toggle(false)
 gears[1].onclick=()=>toggle(true)
 signal.onclick=horn
 camera.onclick=cabin
 function steering(value){
  steer=value
  mark.style.transform=`translateX(${value*(wheel.clientWidth-mark.offsetWidth)/2}px) rotate(${value*125}deg)`
  wheel.setAttribute('aria-valuenow',String(Math.round(value*100)))
 }
 function release(control,id){
  if(held.get(control)!==id)return
  held.delete(control)
  control.classList.remove('pressed')
  if(control===wheel)steering(0)
 }
 function stop(){
  for(const [control,id] of held){
   release(control,id)
   if(control.hasPointerCapture(id))control.releasePointerCapture(id)
  }
  speed=0
  gears.forEach(button=>button.disabled=false)
 }
 function aim(e){
  const rect=wheel.getBoundingClientRect()
  const span=(rect.width-mark.offsetWidth)/2
  const raw=clamp((e.clientX-rect.left-rect.width/2)/span,-1,1)
  steering(Math.abs(raw)<.06?0:raw)
 }
 for(const control of [wheel,gas,brake]){
  control.onpointerdown=e=>{
   if(panel.hidden||e.button!==0||held.has(control))return
   e.preventDefault()
   start()
   held.set(control,e.pointerId)
   control.setPointerCapture(e.pointerId)
   control.classList.add('pressed')
   if(control===wheel)aim(e)
  }
  control.onpointerup=control.onlostpointercapture=e=>release(control,e.pointerId)
  control.onpointercancel=stop
 }
 wheel.onpointermove=e=>{if(held.get(wheel)===e.pointerId)aim(e)}
 for(const type of ['contextmenu','selectstart','dragstart'])panel.addEventListener(type,e=>e.preventDefault())
 for(const type of ['blur','pagehide','hashchange'])window.addEventListener(type,stop)
 document.addEventListener('visibilitychange',stop)
 window.addEventListener('pointerdown',e=>{
  if(!panel.hidden&&!panel.contains(e.target)&&!e.target.closest('canvas'))stop()
 },true)
 return {
  get reverse(){return reverse},
  get accelerating(){return held.has(gas)&&!reverse&&!held.has(brake)},
  get braking(){return held.has(brake)},
  setReverse(back){toggle(back===true)},
  get moving(){return speed>0||held.size>0},
  show(visible){
   stop()
   toggle(false)
   panel.hidden=!visible
   document.body.classList.toggle('touchDriving',visible)
   // The unfolded menu would cover the radio and the small map.
   if(visible&&document.querySelector('#tools')?.classList.contains('wide'))document.querySelector('#wide').click()
  },
  stop,
  display(inside){
   const title=t(inside?'Снаружи':'Кабина')
   if(camera.textContent!==title)camera.textContent=title
  },
  step(dt){
   if(panel.hidden||!dt)return
   const pressed=held.has(gas),braking=held.has(brake)
   const {limit,x,z}=view()
   const next=pedalSpeed(speed,dt,pressed,braking,limit,reverse)
   const pace=(speed+next)*.5
   speed=next
   if(pace){
    const sign=reverse?-1:1
    move({dt,forward:sign*dt,turn:-steer*dt,right:0,tilt:0,roadSpeed:pace,handbrake:braking})
    const after=view()
    if(Math.hypot(after.x-x,after.z-z)<pace*dt*.1)speed=0
    refresh()
   }
   const moving=!!speed||pressed||braking
   if(gears[0].disabled!==moving)gears.forEach(button=>button.disabled=moving)
  }
 }
}

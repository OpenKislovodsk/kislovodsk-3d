import {scenic} from './gorge-flight.js?v=2113'
import {altitude,datum} from './flight-control.js?v=2113'
import {distance,speedLimit,t} from './language.js?v=21323'

export function instruments(panel){
 const speed=panel.querySelector('#airspeed'),dial=panel.querySelector('#altitude')
 const digits=speed.querySelector('strong'),limitLabel=speed.querySelector('#speedLimit')
 const flight=speed.querySelector('.flightReadout'),title=speed.querySelector('.speedTitle')
 const reference=dial.querySelector('.reference'),value=dial.querySelector('strong')
 const secondary=dial.querySelector('.secondary')
 let agl=true,last
 function write(el,text){
  if(el.textContent!==text)el.textContent=text
 }
 function showHeight(){
  const {mode,position,ground}=last
  const {sea,agl:above}=altitude(position,ground)
  const local=agl
  dial.disabled=false
  if(dial.getAttribute('aria-pressed')!==String(local))dial.setAttribute('aria-pressed',String(local))
  const label=t(local?'Над землёй':'Над уровнем моря')
  write(reference,label)
  write(value,(local?above:sea).toLocaleString())
  {
   const action=t(local?'Показать высоту над уровнем моря':'Показать высоту над землёй')
   if(dial.getAttribute('aria-label')!==action)dial.setAttribute('aria-label',action)
   write(secondary,t(local?'Над уровнем моря':'Над землёй')+' · '+distance(local?sea:above,'м'))
  }
 }
 dial.onclick=()=>{agl=!agl;showHeight()}
 return state=>{
  last=state
  const {mode,speed:kph,limit,vertical,yaw,position}=state
  const air=mode==='plane'||mode==='drone'||mode==='quad'||mode==='delorean'||scenic(mode)
  write(title,t(mode==='gunn'?({6:'Шаг',18:'Рысь',30:'Галоп'}[limit]||'Шаг'):'Скорость'))
  write(digits,String(Math.round(kph)))
  write(limitLabel,speedLimit(limit))
  speed.style.setProperty('--fill',Math.min(100,100*kph/limit)+'%')
  flight.hidden=!air
  if(air){
   const course=(Math.round(-yaw*180/Math.PI)%360+360)%360
   const climb=(vertical<-.05?'↓ ':vertical>.05?'↑ ':'')+distance(Math.abs(Math.round(vertical*10)/10),'м/с')
   let detail=String(course).padStart(3,'0')+'°'
   if(mode==='plane'){
    // Estimate Mach from ground speed in still air, using standard atmosphere.
    const kelvin=Math.max(216.65,288.15-.0065*(position.y+datum))
    detail='M ≈ '+(kph/3.6/Math.sqrt(1.4*287.05*kelvin)).toFixed(2)
   }
   write(flight,detail+' · '+climb)
  }
  showHeight()
 }
}

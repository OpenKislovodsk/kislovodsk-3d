import {t} from './language.js?v=21323'
// Keep a tab-local marker only while the first frames are being built. A
// normal navigation clears it. A WebKit process restart can skip pagehide.
export function mobileStartup(enabled){
 if(!enabled)return {attempt:0,finish(){}}
 const key='kislovodsk.startup:'+location.pathname
 let attempt=0
 function finish(){
  clearTimeout(timer)
  try{sessionStorage.removeItem(key)}catch{}
 }
 let timer
 try{
  const previous=JSON.parse(sessionStorage.getItem(key)??'null')
  const age=Date.now()-previous?.at
  if(age>=0&&age<90000)attempt=previous.attempt+1
  sessionStorage.setItem(key,JSON.stringify({at:Date.now(),attempt}))
  window.addEventListener('pagehide',finish,{once:true})
  timer=setTimeout(finish,90000)
 }catch{}
 return {attempt,finish}
}

export function recoverGraphics(canvas,refresh,fallback){
 const message=document.createElement('div')
 message.id='graphicsRecovery'
 message.setAttribute('role','status')
 message.textContent=t('Восстанавливаем карту…')
 let timeout
 canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault()
  if(timeout)return
  document.body.append(message)
  timeout=setTimeout(fallback,12000)
 })
 canvas.addEventListener('webglcontextrestored',()=>{
  clearTimeout(timeout)
  timeout=null
  refresh()
  message.remove()
 })
 window.addEventListener('pagehide',()=>{
  clearTimeout(timeout)
  timeout=null
  message.remove()
 })
}

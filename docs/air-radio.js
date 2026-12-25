import {language,t} from './language.js?v=3'

// Fictional exchanges based on the current flight. Use only on-device voices.
export function airRadio(panel){
 let mode,next=0,index=0,reply,utterance,hideAt=0
 const speech=window.speechSynthesis
 function stop(){
  if(utterance)speech.cancel()
  utterance=reply=mode=null
  panel.hidden=true
 }
 function transmit(line,fromPilot,volume){
  const role=fromPilot?t('Пилот'):t('Диспетчер')
  panel.textContent=role+' · '+line
  panel.hidden=false
  if(!speech||!window.SpeechSynthesisUtterance)return
  const voices=speech.getVoices().filter(v=>v.localService&&v.lang.split(/[-_]/)[0]===language)
  if(!voices.length)return
  const msg=new window.SpeechSynthesisUtterance(line)
  msg.voice=voices[fromPilot?1:0]??voices[0]
  msg.lang=msg.voice.lang
  msg.pitch=fromPilot?.88:1.08
  msg.rate=1.05
  msg.volume=volume
  utterance=msg
  msg.onend=msg.onerror=()=>{if(utterance===msg)utterance=null}
  speech.speak(msg)
 }
 return {stop,update(time,flight,alt,volume){
  if(!flight||!volume){if(mode)stop();return}
  if(mode!==flight){
   stop()
   mode=flight
   next=time+800
   index=0
  }
  if(time>=hideAt&&!utterance)panel.hidden=true
  if(time<next||utterance)return
  if(reply){
   transmit(reply,true,volume)
   reply=null
   next=time+48000
  }else{
   const call=mode==='plane'?'Су-27':'Ка-62'
   const exchange=[
    ['{0}, как слышите?','Слышу вас хорошо.'],
    ['{0}, доложите высоту.','Высота над землёй {0} м.'],
    ['{0}, подтвердите курс.','Курс держу.'],
    ['{0}, оставайтесь на связи.','Принял, остаюсь на связи.']
   ][index++%4]
   reply=t(exchange[1],Math.max(0,Math.round(alt)))
   transmit(t(exchange[0],call),false,volume)
   next=time+4500
  }
  hideAt=time+4200
  return true
 }}
}

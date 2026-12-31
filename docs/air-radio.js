import {language,t} from './language.js?v=21323'

const clearance={
 ru:{vector:'Су-27, полоса {0} свободна. Выходите на посадочный курс.',final:'Су-27, посадку на полосу {0} разрешаю.',around:'Су-27, уход на второй круг. Набирайте высоту.',takeoff:'Су-27, взлёт с полосы {0} разрешаю.'},
 en:{vector:'Su-27, runway {0} is clear. Turn onto final.',final:'Su-27, cleared to land runway {0}.',around:'Su-27, go around. Climb.',takeoff:'Su-27, cleared for takeoff runway {0}.'},
 zh:{vector:'苏-27，{0}号跑道已清空，请转入进近航向。',final:'苏-27，允许在{0}号跑道降落。',around:'苏-27，复飞，爬升。',takeoff:'苏-27，允许从{0}号跑道起飞。'},
 tr:{vector:'Su-27, pist {0} boş. Son yaklaşmaya dönün.',final:'Su-27, pist {0} için iniş izni verildi.',around:'Su-27, pas geçin ve tırmanın.',takeoff:'Su-27, pist {0} için kalkış izni verildi.'}
}

// Fictional exchanges based on the current flight. Use only on-device voices.
export function airRadio(panel){
 let phase,mode,next=0,index=0,reply,utterance,hideAt=0
 const speech=window.speechSynthesis
 function stop(){
  if(utterance)speech.cancel()
  utterance=reply=mode=phase=null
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
 return {stop,update(time,flight,alt,volume,approach){
  if(!flight||!volume){if(mode)stop();return}
  if(mode!==flight){
   stop()
   mode=flight
   next=time+800
   index=0
  }
  if(time>=hideAt&&!utterance)panel.hidden=true
  if(approach){
   if(phase===approach.stage)return
   phase=approach.stage
   if(utterance)speech.cancel()
   utterance=reply=null
   const line=clearance[language][phase]
   if(!line)return
   transmit(line.replace('{0}',approach.runway),false,volume)
   hideAt=time+5400
   return true
  }
  if(phase){phase=null;next=time+18000}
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

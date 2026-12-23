// Each exchange stays together, but the order changes after all are heard.
const exchanges=[
 ['Смотри, клумбы опять поменяли.','Ага, в прошлый раз здесь были жёлтые.'],
 ['Давно к Нарзанной галерее ходил?','Вчера вечером. Там уже прохладнее.'],
 ['Может, после этого до фонтана дойдём?','Дойдём. Давай только немного посидим.'],
 ['Кажется, дождь собирается.','Да там одно облако. Пока посидим.'],
 ['Семечки будешь?','У меня ещё есть, спасибо.'],
 ['Смотри, какой пёс серьёзный.','Он сюда чаще нас ходит.'],
 ['На выходных в парк пойдёшь?','Если пораньше выйдем, там будет тихо.'],
 ['Ты заметил, дерево за лето разрослось?','Зато теперь и днём есть тень.'],
 ['Надо будет отцу фото бульвара отправить.','Отсюда хороший ракурс, прямо к фонтану.'],
 ['Чай потом возьмём?','Давай. Знаю одно место по дороге.'],
 ['Во сколько ты сегодня вышел?','Часов в девять. Хотел пройтись до жары.'],
 ['Слышишь, музыка откуда-то?','Похоже, с площади доносится.']
]

export const quietRange=7
const between=(min,max)=>min+Math.random()*(max-min)
const fade=distance=>Math.max(0,1-distance/quietRange)**1.6

export function boulevardSound(){
 const synth=globalThis.speechSynthesis
 let context,crack,unlocked=false
 let order=[],last=-1,next=Infinity,reply=null,line=null
 let current=null,near=false
 const russianVoices=()=>synth?.getVoices().filter(v=>v.localService&&/^ru(?:-|_|$)/i.test(v.lang))??[]

 function enable(event){
  if(!event.isTrusted)return
  unlocked=true
  synth?.getVoices()
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(Audio&&!context){
   context=new Audio()
   const samples=Math.ceil(context.sampleRate*.055)
   crack=context.createBuffer(1,samples,context.sampleRate)
   const signal=crack.getChannelData(0)
   let previous=0
   for(let i=0;i<samples;i++){
    const noise=Math.random()*2-1
    signal[i]=(noise-.78*previous)*Math.exp(-i/(context.sampleRate*.0046))*.48
    previous=noise
   }
  }
  if(context?.state==='suspended')context.resume().catch(()=>{})
  if(context?.state==='running'||!context){
   globalThis.removeEventListener?.('pointerdown',enable)
   globalThis.removeEventListener?.('keydown',enable)
  }
 }
 globalThis.addEventListener?.('pointerdown',enable,{passive:true})
 globalThis.addEventListener?.('keydown',enable,{passive:true})

 function getExchange(){
  if(!order.length){
   order=exchanges.map((_,i)=>i)
   for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    const item=order[i]
    order[i]=order[j]
    order[j]=item
   }
   if(order.at(-1)===last)order.unshift(order.pop())
  }
  last=order.pop()
  return exchanges[last]
 }

 function say(text,speaker,t,distance){
  const voices=russianVoices()
  if(!voices.length||!globalThis.SpeechSynthesisUtterance)return false
  const utterance=new SpeechSynthesisUtterance(text)
  utterance.lang='ru-RU'
  utterance.voice=voices[speaker%voices.length]
  utterance.pitch=speaker?.86:1.05
  utterance.rate=speaker?.94:1.02
  utterance.volume=.47*fade(distance)
  current=utterance
  line={speaker,start:t}
  utterance.onend=utterance.onerror=()=>{
   if(current!==utterance)return
   current=null
  }
  synth.speak(utterance)
  return true
 }

 function click(distance,speaker){
  if(context?.state!=='running'||distance>=quietRange)return
  const player=context.createBufferSource()
  const gain=context.createGain()
  player.buffer=crack
  player.playbackRate.value=between(.84,1.2)*(speaker?.92:1.05)
  gain.gain.value=.22*fade(distance)
  player.connect(gain).connect(context.destination)
  player.onended=()=>{player.disconnect();gain.disconnect()}
  player.start()
 }

 function update(t,distance,enabled=true){
  if(!unlocked)return null
  if(!enabled||distance>=quietRange){
   if(current){
    current=null
    synth.cancel()
   }
   near=false
   reply=line=null
   return null
  }
  if(!near){
   near=true
   next=t+between(1.4,3.4)
  }
  if(current&&t-line.start>12){
   current=null
   synth.cancel()
  }
  if(!current&&line){
   next=t+(reply?between(.55,1.35):between(13,24))
   line=null
  }
  if(!current&&t>=next){
   if(reply){
    say(reply,1,t,distance)
    reply=null
   }else{
    const [opening,response]=getExchange()
    if(say(opening,0,t,distance))reply=response
   }
   next=t+between(13,24)
  }
  return line
 }

 return {update,click,get canSpeak(){return unlocked&&russianVoices().length>0}}
}

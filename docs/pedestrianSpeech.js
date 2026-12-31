import {t as translate} from './language.js?v=21323'
const voices=[
 ['Извините, можно пройти?','Пропустите, пожалуйста.','Можно я пройду?','Дайте пройти, пожалуйста.'],
 ['Ой, извините, можно пройти?','Можно я здесь пройду?','Пропустите меня, пожалуйста.','Извините, уступите дорожку?']
]

export function pedestrianSpeech(status){
 let context,loads=[],recordings=[],visibleUntil=0,current
 const last=[-1,-1]
 function wake(){
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!Audio)return
  context??=new Audio()
  if(context.state==='suspended')context.resume().catch(()=>{})
  for(const [voice,name] of ['male','female'].entries()){
   const base=new URL('./pedestrian-voice/'+name,import.meta.url)
   if(loads[voice])continue
   const read=(extension,method)=>fetch(base.href+extension+'?v=1').then(r=>{
    if(!r.ok)throw Error(r.status)
    return r[method]()
   })
   loads[voice]=Promise.all([read('.mp3','arrayBuffer'),read('.json','json')])
    .then(async ([data,cues])=>{
     const buffer=await context.decodeAudioData(data)
     if(cues.length===voices[voice].length&&cues.every(([start,duration])=>
      start>=0&&duration>0&&start+duration<=buffer.duration))recordings[voice]={buffer,cues}
    }).catch(()=>{})
  }
 }
 function stop(){
  if(current){current.stop();current=null}
  status.hidden=true
  visibleUntil=0
 }
 function update(t,listener,person){
  if(!listener||document.hidden){stop();return}
  if(t>=visibleUntil)status.hidden=true
  if(!person||current)return
  const voice=+person.female,lines=voices[voice]
  const index=(last[voice]+1+Math.floor(Math.random()*(lines.length-1)))%lines.length
  last[voice]=index
  status.textContent=translate(lines[index]);status.hidden=false
  visibleUntil=t+3.5
  const recording=recordings[voice]
  if(!recording||context.state!=='running')return
  const source=context.createBufferSource(),gain=context.createGain(),pan=context.createStereoPanner?.()
  const dx=person.x-listener.x,dz=person.z-listener.z
  source.buffer=recording.buffer;gain.gain.value=.65/(1+.3*person.distance)
  source.connect(gain)
  if(pan){
   pan.pan.value=.65*(dx*Math.cos(listener.yaw)-dz*Math.sin(listener.yaw))/Math.max(.5,person.distance)
   gain.connect(pan).connect(context.destination)
  }else gain.connect(context.destination)
  current=source
  source.onended=()=>{
   if(current===source)current=null
   source.disconnect();gain.disconnect();pan?.disconnect()
  }
  const [offset,duration]=recording.cues[index]
  source.start(0,offset,duration)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 return {wake,update}
}

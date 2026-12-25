const conversationCount=12

export const quietRange=7
const between=(min,max)=>min+Math.random()*(max-min)
const fade=distance=>Math.max(0,1-distance/quietRange)**1.6

export function boulevardSound(){
 let context,crack,unlocked=false
 let order=[],last=-1,next=Infinity,reply=null,line=null
 let current=null,near=false
 let recordings,loading=false

 function enable(event){
  if(!event.isTrusted)return
  unlocked=true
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

 function selectConversation(){
  if(!order.length){
   order=Array.from({length:conversationCount},(_,i)=>i)
   for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    const item=order[i]
    order[i]=order[j]
    order[j]=item
   }
   if(order.at(-1)===last)order.unshift(order.pop())
  }
  last=order.pop()
 }

 function loadRecordings(){
  if(loading||!context)return
  loading=true
  const dir=new URL('./boulevard-voice/',import.meta.url)
  const file=(name,type)=>fetch(new URL(name+'?v=1',dir)).then(response=>{
   if(!response.ok)throw Error('Recorded dialogue unavailable')
   return response[type]()
  })
  Promise.all([file('cues.json','json'),file('dialogue.mp3','arrayBuffer')])
   .then(async ([cues,data])=>{
    const buffer=await context.decodeAudioData(data)
    if(cues.length!==2*conversationCount||!cues.every(([start,duration])=>
     Number.isFinite(start)&&Number.isFinite(duration)&&start>=0&&duration>0&&start+duration<=buffer.duration))return
    recordings={buffer,cues}
   }).catch(()=>{})
 }

 function stopLine(){
  const previous=current
  current=null
  if(!previous)return
  previous.source.stop()
 }

 function playRecording(speaker,t,distance){
  if(!recordings||context?.state!=='running')return false
  const source=context.createBufferSource(),gain=context.createGain()
  source.buffer=recordings.buffer
  gain.gain.value=.53*fade(distance)
  source.connect(gain).connect(context.destination)
  current={source,gain}
  line={speaker,start:t}
  source.onended=()=>{
   source.disconnect()
   gain.disconnect()
   if(current?.source===source)current=null
  }
  const [offset,duration]=recordings.cues[last*2+speaker]
  source.start(0,offset,duration)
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
   stopLine()
   near=false
   reply=line=null
   return null
  }
  if(!recordings){
   loadRecordings()
   return null
  }
  if(current?.gain)current.gain.gain.setTargetAtTime(.53*fade(distance),context.currentTime,.08)
  if(!near){
   near=true
   next=t+between(1.4,3.4)
  }
  if(current&&t-line.start>12)stopLine()
  if(!current&&line){
   next=t+(reply?between(.55,1.35):between(13,24))
   line=null
  }
  if(!current&&t>=next){
   if(reply){
    playRecording(1,t,distance)
    reply=null
   }else{
    selectConversation()
    reply=playRecording(0,t,distance)
   }
   next=t+between(13,24)
  }
  return line
 }

 return {update,click,get canSpeak(){return unlocked&&!!recordings}}
}

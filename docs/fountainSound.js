// Water ambience for modeled fountains. The sound positions use scene metres.
const sources=[
 [171,-718,34,.31,4,true],[261,-718,24,.23,3,true],
 [-261,-2,29,.27,5,true],
 [-190,-278,51,.52,10,true],[-172,-303,24,.22],[-176,-254,24,.22],
 [122,584,36,.30],[-401.6,88,18,.23],[-300,-111,22,.23],
 [1028.8,-64,29,.33,2.5,true],[-264,151,31,.28,4,true],
 [923,-134.2,22,.2],[30,737,24,.22,6],[410.5,672.6,18,.19,1,true],
 ...[83,94,105,116,134,144,154].map(z=>[560+(z-48)*.022,z,21,.15,2]),
]
const limit=3

export function fountainMix(x,z,yaw,winter=false,extra=[]){
 const mix=[]
 for(const [i,[u,v,r,volume,edge=0,seasonal,asset]] of [...sources,...extra].entries()){
  if(seasonal&&winter)continue
  const dx=u-x,dz=v-z,d=Math.hypot(dx,dz)
  if(d>=r)continue
  const falloff=1-Math.max(0,d-edge)/(r-edge)
  const pan=d?(dx*Math.cos(yaw)-dz*Math.sin(yaw))/d:0
  const entry={i,gain:volume*falloff**2,pan:pan*.78}
  if(asset)entry.asset=asset
  mix.push(entry)
 }
 return mix.sort((a,b)=>b.gain-a.gain).slice(0,limit)
}

export function fountainSound(button,extra=[],audible=()=>true){
 let enabled=true,context,walking=false
 const buffers=new Map(),loads=new Map(),voices=new Map()
 try{enabled=localStorage.getItem('plaza.city.fountains')!=='off'}catch{}
 function show(){button.setAttribute('aria-pressed',String(enabled))}
 function wake(){
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!enabled||!Audio)return
  context??=new Audio()
  if(context.state!=='running')context.resume().catch(()=>{})
 }
 function load(asset){
  if(loads.has(asset))return
  const loading=fetch(new URL('./'+asset+'?v=1',import.meta.url))
   .then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
   .then(bytes=>context.decodeAudioData(bytes))
   .then(data=>buffers.set(asset,data))
   .catch(()=>{})
  loads.set(asset,loading)
 }
 function add(i,buffer){
  const source=context.createBufferSource(),gain=context.createGain()
  const pan=context.createStereoPanner?.()
  source.buffer=buffer;source.loop=true
  gain.gain.value=0
  source.connect(gain)
  if(pan)gain.connect(pan).connect(context.destination)
  else gain.connect(context.destination)
  source.onended=()=>{source.disconnect();gain.disconnect();pan?.disconnect()}
  source.start(0,i*1.618%buffer.duration)
  const voice={source,gain,pan}
  voices.set(i,voice)
  return voice
 }
 function stop(i,voice){
  const now=context.currentTime
  voice.gain.gain.setTargetAtTime(0,now,.035)
  voice.source.stop(now+.18)
  voices.delete(i)
 }
 function silence(){for(const [i,v] of voices)stop(i,v)}
 button.onclick=()=>{
  enabled=!enabled
  try{localStorage.setItem('plaza.city.fountains',enabled?'on':'off')}catch{}
  show()
  if(enabled&&walking)wake()
  if(!enabled)silence()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
 show()
 return {
  mode(active){
   walking=active
   if(walking)wake()
   else silence()
  },
  update(camera,yaw,winter){
   if(!audible()){silence();return}
   if(!walking||!enabled||document.hidden||context?.state!=='running')return
   const mix=fountainMix(camera.x,camera.z,yaw,winter,extra)
   for(const [i,v] of voices)if(!mix.some(m=>m.i===i))stop(i,v)
   for(const {i,gain,pan,asset='fountain.mp3'} of mix){
    const buffer=buffers.get(asset)
    if(!buffer){load(asset);continue}
    const voice=voices.get(i)||add(i,buffer)
    voice.gain.gain.setTargetAtTime(gain,context.currentTime,.075)
    voice.pan?.pan.setTargetAtTime(pan,context.currentTime,.12)
   }
  },
 }
}

import {impactCry} from './impact.js?v=21323'
import {burstBuffer,rainBuffer,thunderBuffer} from './weather-sound.js?v=21323'
import {breathBuffer} from './dragon-voice.js?v=2100'
import {customRoad} from './special-rides.js?v=21130'
import {airRadio} from './air-radio.js?v=21323'
import {t} from './language.js?v=21323'
const {min,max,hypot,sin,cos}=Math
const unit=v=>max(0,min(1,v))
const channels=[
 ['master','Звук',45],['radio','Радио',35],['dispatch','Переговоры',60],['cars','Машины',55],['horn','Клаксон',65],['bell','Велосипедный звонок',60],['wind','Ветер',42],['rain','Дождь и гроза',50],['salute','Салют',45],
 ['eagle','Крик орла',45],['dragons','Драконы',56],['rotor','Винты вертолёта',48],['jet','Двигатель самолёта',45],
 ['moto','Мотоцикл',48],['bike','Велосипед',50],['steps','Шаги',60],['hooves','Стук копыт',65],['whinny','Ржание коня',65],['birds','Птицы в парке',24]
]

export function nearbyCars(fleet,pos,yaw,alt){
 let volume=0,pan=0,rate=.6
 if(fleet&&alt<140)for(const car of fleet.values()){
  if(!car.active||!car.pose||!car.to)continue
  const {x,z,dx,dz}=car.pose,u=x-pos.x,v=z-pos.z
  if(Math.abs(u)>115||Math.abs(v)>115)continue
  const d=max(1,hypot(u,v,alt))
  const speed=unit((car.velocity??car.speed??0)/12)
  const level=unit(1-d/115)**2*(.33+.67*speed)
  if(level<=volume)continue
  volume=level
  pan=(u*cos(yaw)-v*sin(yaw))/d
  const approaching=-((dx||0)*u+(dz||0)*v)/d
  rate=(car.bus||car.truck ? .42:.54)+speed*(.22+.07*approaching)
 }
 return {volume,pan,rate}
}

export function citySound($){
 const storage='openkislovodsk.audio.v1',prefs={},buffers=new Map(),voices=new Map()
 const dispatch=airRadio($('#airRadio'))
 let station,radioStatus,radioPaused,pausedAt=0
 let radioVolume,radioSlider
 let saved={},ctx,output,last=-Infinity,shown=true,cryAt=-Infinity,diving=false
 try{saved=JSON.parse(localStorage.getItem(storage))||{}}catch{}
 const level=id=>prefs[id].on?prefs[id].volume/100:0
 const ease=(param,v,t=.09)=>param.setTargetAtTime(v,ctx.currentTime,t)
 function note(message){
  const n=$('#soundNote');n.textContent=t(message);n.hidden=!message
 }
 function master(){
  radioStatus?.(!level('master')||!level('radio'))
  if(!level('master')||!level('dispatch'))dispatch.stop()
  if(!ctx)return
  ease(output.gain,level('master'),.025)
  for(const [id,v] of voices)if(!level(id))ease(v.gain.gain,0,.02)
  last=-Infinity
 }
 function unlock(){
  if(!shown||document.hidden||!level('master'))return
  try{
   if(!ctx){
    ctx=new AudioContext()
    output=ctx.createGain();output.gain.value=level('master');output.connect(ctx.destination)
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>note('Чтобы включить звук, нажмите на карту.'))
  }catch{note('В этом браузере звук недоступен.')}
 }
 for(const [id,title,value] of channels){
  const row=document.createElement('div')
  row.className='mixRow'
  row.innerHTML='<label class="toggle">' +t(title)+'<input type="checkbox" role="switch"></label>'+
   '<input type="range" min="0" max="100" step="1" aria-label="'+t('Громкость')+' · ' +t(title)+'"><output></output>'
  const [toggle,slider]=row.querySelectorAll('input')
  toggle.checked=saved[id]?.on!==false
  slider.value=saved[id]?.volume??value
  function sync(){
   prefs[id]={on:toggle.checked,volume:slider.valueAsNumber}
   if(id==='radio'&&radioVolume)radioVolume(slider.value)
   row.lastChild.textContent=slider.value+'%'
   slider.setAttribute('aria-valuetext',slider.value+'%')
  }
  sync()
  row.oninput=()=>{
   sync();unlock();master()
   try{localStorage.setItem(storage,JSON.stringify(prefs))}catch{}
  }
  if(id==='radio')radioSlider=slider
  $(id==='master'?'#masterSound':'#soundChannels').append(row)
 }
 for(const event of ['pointerdown','keydown','touchend','click'])window.addEventListener(event,unlock,{capture:true,passive:true})
 function visibility(active){
  shown=active
  if(!shown||document.hidden)dispatch.stop()
  if(!ctx)return
  if(!shown||document.hidden)ctx.suspend().catch(()=>{})
  else unlock()
 }
 document.addEventListener('visibilitychange',()=>visibility(shown))
 window.addEventListener('pagehide',()=>visibility(false))
 window.addEventListener('pageshow',()=>visibility(true))

 let horn='horn',sky={rain:0,snow:0,gust:0}
 function sample(id){
  const file=id==='radio'?station:id==='dispatch'?'squelch':id==='cars'?'moto':id==='horn'?horn:id
  if(!buffers.has(file)){
   buffers.set(file,null)
   fetch(new URL('./audio/'+file+'.mp3',import.meta.url))
    .then(r=>{if(!r.ok)throw Error(file);return r.arrayBuffer()})
    .then(b=>buffers.has(file)?ctx.decodeAudioData(b):null)
    .then(b=>{if(buffers.has(file))buffers.set(file,b)})
    .catch(()=>note(t('Не удалось загрузить звук «{0}».',t(channels.find(c=>c[0]===id)[1]))))
  }
  return buffers.get(file)
 }
 function play(id,amount,rate=1,pan=0){
  const oneshot=id==='whinny'||id==='dispatch'||id==='eagle'||id==='horn'||id==='bell'
  let v=voices.get(id)
  const target=amount*level(id)
  if(!v&&target>.001){
   const buffer=sample(id)
   if(!buffer)return
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   src.buffer=buffer;src.loop=!oneshot;src.playbackRate.value=rate
   gain.gain.value=oneshot?target:0
   src.connect(gain)
   let stereo
   if(id==='cars'){
    const filter=ctx.createBiquadFilter()
    filter.type='lowpass';filter.frequency.value=820
    stereo=ctx.createStereoPanner()
    gain.connect(filter).connect(stereo).connect(output)
   }else gain.connect(output)
   let analyser,levels
   if(id==='radio'&&ctx.createAnalyser){
    analyser=ctx.createAnalyser()
    analyser.fftSize=256
    levels=new Uint8Array(analyser.frequencyBinCount)
    gain.connect(analyser)
   }
   v={src,gain,stereo,analyser,levels,start:ctx.currentTime}
   voices.set(id,v)
   src.onended=()=>{if(voices.get(id)===v)voices.delete(id);src.disconnect();gain.disconnect();stereo?.disconnect()}
   if(id==='radio')src.start(0,pausedAt%buffer.duration)
   else src.start()
  }
  if(!v)return
  if(!target&&!oneshot&&v.gain.gain.value<.0005){
   voices.delete(id);v.src.stop();return
  }
  ease(v.gain.gain,target,id==='steps' ? .03:.11)
  ease(v.src.playbackRate,rate)
  if(v.stereo)ease(v.stereo.pan,pan)
 }
 // Cache short resonant clops. Timing comes from the legs, never a loop or timer.
 const clops=new Map()
 function hoof(leg,kph,landing=false){
  if(ctx?.state!=='running'||!shown||document.hidden||!level('master')||!level('hooves'))return
  const hard=kph===30||landing,trot=kph===18
  const key=(hard?4:trot?2:0)+(leg<2?1:0)
  if(!clops.has(key)){
   const rate=ctx.sampleRate,b=ctx.createBuffer(1,Math.ceil(rate*.17),rate)
   const samples=b.getChannelData(0),f=(hard?115:trot?164:142)*(leg<2?1.12:.94)
   for(let i=0;i<samples.length;i++){
    const t=i/rate,w=2*Math.PI*f*t,noise=Math.random()*2-1
    const thud=sin(w)*Math.exp(-t*36)*(hard?.64:.4)
    const shell=(sin(w*4.3)+.53*sin(w*7.1))*Math.exp(-t*(trot?89:115))
    const grain=noise*(.39*Math.exp(-t*164)+.07*Math.exp(-t*34))
    samples[i]=(thud+.35*shell+grain)*min(1,t*2800)
   }
   clops.set(key,b)
  }
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=clops.get(key)
  src.playbackRate.value=.965+Math.random()*.07
  gain.gain.value=level('hooves')*(landing?1:hard?.76:trot?.62:.49)*(leg<2?1:.86)
  src.connect(gain).connect(output)
  src.start(ctx.currentTime+(leg%2?.021:0))
  src.onended=()=>{src.disconnect();gain.disconnect()}
 }
 let pending
 function fire(){
  const {id,rate,until}=pending
  if(performance.now()>until||!level(id)||!level('master')){pending=null;return}
  if(!sample(id))return
  pending=null
  voices.get(id)?.src.stop()
  voices.delete(id)
  if(id==='eagle')cryAt=performance.now()
  play(id,id==='horn'?1:.85,rate)
 }
 return {
  visibility,hoof,
  impact(){if(shown&&level('master'))impactCry(ctx,output,level('cars'))},
  get audible(){return level('master')>0},
  bindRadioVolume(input,output){
   radioVolume=value=>{
    input.value=value
    output.textContent=value+'%'
   }
   radioVolume(radioSlider.value)
   input.oninput=()=>{
    radioSlider.value=input.value
    radioSlider.dispatchEvent(new Event('input',{bubbles:true}))
   }
  },
  radioLevels(){
   const v=voices.get('radio')
   if(!v?.analyser||!level('master')||!level('radio'))return
   v.analyser.getByteFrequencyData(v.levels)
   return [1,3,6,11,18].map(i=>.15+.85*v.levels[i]/255)
  },
  radio(channel,status,paused=false){
   const file=channel?'radio-'+channel:null
   const playing=voices.get('radio')
   if(paused&&playing)pausedAt+=ctx.currentTime-playing.start
   if(station!==file||paused){
    voices.get('radio')?.src.stop()
    voices.delete('radio')
    if(station!==file){
     if(station)buffers.delete(station)
     pausedAt=0
    }
    station=file
   }
   radioPaused=paused
   radioStatus=status
   radioStatus?.(!level('master')||!level('radio'))
   last=-Infinity
   if(station&&!paused)unlock()
  },
  selectHorn(file='horn'){
   pending=null
   for(const id of ['horn','bell']){
    voices.get(id)?.src.stop()
    voices.delete(id)
   }
   horn=file
  },
  prepareDragon(mode){
   unlock()
   if(ctx&&level('dragons')&&!buffers.has(mode))buffers.set(mode,breathBuffer(ctx,mode==='fell'))
  },
  weather(state){sky=state},
  thunder(distance){
   if(ctx?.state!=='running'||!shown||document.hidden||!level('master')||!level('rain'))return
   if(!buffers.has('thunder'))buffers.set('thunder',thunderBuffer(ctx))
   const src=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter()
   src.buffer=buffers.get('thunder')
   src.playbackRate.value=.82+Math.random()*.3
   // Distance takes the crack away first and leaves the low roll.
   filter.type='lowpass';filter.frequency.value=max(170,2600*Math.exp(-distance/900))
   gain.gain.value=level('rain')*min(1.6,1900/max(700,distance))
   src.connect(filter).connect(gain).connect(output)
   src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect()}
   src.start()
  },
  // A firework far away: a soft thump, never louder than the city around it.
  burst(distance){
   if(ctx?.state!=='running'||!shown||document.hidden||!level('master')||!level('salute'))return
   if(!buffers.has('burst'))buffers.set('burst',burstBuffer(ctx))
   const src=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter()
   src.buffer=buffers.get('burst')
   src.playbackRate.value=.85+Math.random()*.35
   filter.type='lowpass';filter.frequency.value=max(260,3800*Math.exp(-distance/1100))
   gain.gain.value=level('salute')*min(1,650/max(400,distance))
   src.connect(filter).connect(gain).connect(output)
   src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect()}
   src.start()
  },
  dragon(mode){
   this.prepareDragon(mode)
   if(!ctx||!shown||document.hidden||!level('master')||!level('dragons')||voices.has('dragons'))return
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   src.buffer=buffers.get(mode)
   gain.gain.value=level('dragons')
   src.connect(gain).connect(output)
   const voice={src,gain}
   voices.set('dragons',voice)
   src.onended=()=>{
    if(voices.get('dragons')===voice)voices.delete('dragons')
    src.disconnect();gain.disconnect()
   }
   src.start()
  },
  signal(id,rate=1){
   unlock()
   if(!ctx||!shown||document.hidden||!level('master')||!level(id))return
   pending={id,rate,until:performance.now()+1500}
   fire()
  },
  due:t=>ctx?.state==='running'&&shown&&t-last>=90,
  update(t,mode,speed,pos,yaw,agl,night,fleet,dive,inCabin,approach){
   last=t
   const flight=inCabin&&(mode==='drone'||mode==='plane')?mode:null
   const volume=level('master')*level('dispatch')
   if(flight&&volume)sample('dispatch')
   else if(voices.has('dispatch')){
    voices.get('dispatch').src.stop()
    voices.delete('dispatch')
   }
   if(dispatch.update(t,flight,agl,volume,approach))play('dispatch',.42)
   if(station&&!radioPaused&&mode==='niva'&&level('master'))play('radio',1)
   else if(voices.has('radio')){
    voices.get('radio').src.stop()
    voices.delete('radio')
   }
   if(mode!=='fell'&&mode!=='ember'&&voices.has('dragons')){voices.get('dragons').src.stop();voices.delete('dragons')}
   const signal=customRoad[mode]||mode==='delorean'||mode==='niva'||mode==='moto'||mode==='atv'?'horn':mode==='bike'?'bell':(mode==='horse'||mode==='gunn')?'whinny':mode==='eagle'?'eagle':null
   if(pending?.id!==signal)pending=null
   if(pending)fire()
   if(signal==='whinny'&&level('master')&&level('whinny'))sample('whinny')
   else if(voices.has('whinny')){voices.get('whinny').src.stop();voices.delete('whinny')}
   if((signal==='horn'||signal==='bell')&&level('master')&&level(signal))sample(signal)
   else if(signal!=='horn'&&voices.has('horn')){voices.get('horn').src.stop();voices.delete('horn')}
   if(!level('master')){
    diving=!!dive
    for(const v of voices.values())v.src.stop()
    voices.clear();return
   }
   const alt=max(0,agl),near=unit(1-alt/170),air=unit(1-alt/16000)
   const travel=mode?unit(speed/110):0
   const car=level('cars')?nearbyCars(fleet,pos,yaw,alt):{volume:0}
   play('cars',car.volume,car.rate,car.pan)
   play('birds',near*(1-night)*(.75-.6*travel))
   // Inside a cabin the rain drums on the roof: louder lows, less hiss.
   if(sky.rain>.02&&ctx&&!buffers.has('rain'))buffers.set('rain',rainBuffer(ctx))
   if(sky.rain>.02||voices.has('rain'))play('rain',unit(sky.rain)*(.35+.65*unit(1-alt/700))*(inCabin ? .7:.85),inCabin ? .72:.94+.12*sky.rain)
   play('wind',air*min(1,.08+.65*travel+.18*unit(alt/300)+.5*sky.gust+(dive ? .42:0)),.72+.57*travel+(dive ? .28:0))
   play('rotor',mode==='quad' ? .33:mode==='drone' ? .84:0,mode==='quad'?2.1+.44*travel:.94+.15*travel)
   play('jet',mode==='plane' ? (approach?.stage==='parked'?.25:.72+.28*unit(speed/900)):0,.77+.55*unit(speed/1050))
   play('moto',customRoad[mode]||mode==='moto'||mode==='atv' ? .47+.51*travel:0,(mode==='monster'?.35:mode==='vespa'?.93:mode==='atv'?.59:.72)+.78*travel)
   play('bike',mode==='bike'?unit(speed/6):0,.7+.7*unit(speed/30))
   play('steps',mode==='walk'?unit(speed/2):0,.77+.9*unit(speed/15))
   const ready=mode==='eagle'&&level('eagle')&&sample('eagle')
   if(ready&&dive&&!diving&&t-cryAt>5500){
    cryAt=t;play('eagle',.85)
   }
   if(voices.has('eagle'))ease(voices.get('eagle').gain.gain,mode==='eagle' ? .85*level('eagle'):0,.03)
   diving=!!(ready&&dive)
  }
 }
}

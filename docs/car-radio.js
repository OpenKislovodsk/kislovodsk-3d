import {language,t} from './language.js?v=21323'

const channels={
 caucasus:['Кавказ','Caucasus','高加索','Kafkasya'],
 trance:['Транс','Trance','迷幻舞曲','Trance'],
 classic:['Классика','Classical','古典音乐','Klasik'],
 chanson:['Шансон','Russian chanson','俄语香颂','Rus şansonu'],
 pop:['Поп','Pop','流行音乐','Pop'],
 jazz:['Джаз','Jazz','爵士','Caz'],
 rock:['Рок','Rock','摇滚','Rock'],
 house:['Дип-хаус','Deep house','深度浩室','Deep house'],
 chill:['Чиллаут','Chillout','放松音乐','Chillout'],
 blues:['Блюз','Blues','布鲁斯','Blues'],
 funk:['Фанк','Funk','放克','Funk'],
 synthwave:['Синтвейв','Synthwave','合成器浪潮','Synthwave'],
 reggae:['Регги','Reggae','雷鬼','Reggae'],
 bossa:['Босанова','Bossa nova','波萨诺瓦','Bossa nova'],
 hiphop:['Хип-хоп','Hip-hop','嘻哈','Hip-hop'],
 dnb:['Драм-н-бейс','Drum & bass','鼓打贝斯','Drum & bass'],
 folk:['Фолк','Folk','民谣','Folk'],
 metal:['Метал','Metal','金属乐','Metal']
}
const presets={niva:'caucasus','GAZ-66':'caucasus','UAZ-452':'caucasus','VAZ-2101':'chanson','GAZ-24':'chanson',
 'Ikarus-280':'chanson',minibus:'pop',BMW:'classic',Dodge:'pop',Lamborghini:'trance'}
const column=['ru','en','zh','tr'].indexOf(language)
const keys=Object.keys(channels)

export function carRadio(panel,sound,focus){
 const find=selector=>panel.querySelector(selector)
 const list=find('[data-stations]'),toggle=find('[data-radio]'),now=find('[data-now]')
 const power=find('[data-power]'),waves=panel.querySelectorAll('.waves i')
 const dial=find('.dial'),dismiss=find('[data-close-radio]')
 sound.bindRadioVolume(find('.radioVolume input'),find('.radioVolume output'))
 let current=0,paused=false
 function expand(open){
  list.hidden=!open
  dismiss.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
  if(open){
   dial.focus({preventScroll:true})
   const grid=find('[data-channels]')
   const selected=buttons[current]
   grid.scrollTop=Math.max(0,selected.offsetTop-grid.offsetTop-(grid.clientHeight-selected.offsetHeight)/2)
  }
  else focus()
 }
 function close(){expand(false)}
 const buttons=keys.map((id,i)=>{
  const button=document.createElement('button')
  button.type='button'
  button.dataset.channel=id
  button.textContent=channels[id][column]
  button.onclick=()=>{paused=false;tune(i);close()}
  find('[data-channels]').append(button)
  return button
 })
 function showStation(index){
  const title=channels[keys[index]][column]
  now.textContent=title
  dial.style.setProperty('--angle',(-120+index*240/(keys.length-1))+'deg')
  dial.setAttribute('aria-valuenow',String(index+1))
  dial.setAttribute('aria-valuetext',title)
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
 }
 function tune(index){
  current=(index+keys.length)%keys.length
  showStation(current)
  const id=keys[current],title=channels[id][column]
  power.classList.toggle('paused',paused)
  power.setAttribute('aria-label',t(paused?'Включить':'Пауза'))
  sound.radio(id,muted=>{
   toggle.setAttribute('aria-label',t('Радио')+' · '+title+(muted?' · '+t('Звук выключен'):''))
   panel.classList.toggle('playing',!muted&&!paused)
  },paused)
 }
 toggle.onclick=()=>expand(list.hidden)
 dismiss.onclick=close
 dial.setAttribute('aria-valuemax',String(keys.length))
 function select(index){
  if(index!==current){paused=false;tune(index)}
 }
 let preview,scroll=0
 function rotate(event){
  const r=dial.getBoundingClientRect()
  const x=event.clientX-r.left-r.width/2,y=event.clientY-r.top-r.height/2
  if(Math.hypot(x,y)<r.width*.13)return
  const angle=Math.atan2(x,-y)*180/Math.PI
  if(Math.abs(angle)>=135)return
  const step=Math.max(0,Math.min(keys.length-1,Math.round((angle+120)*(keys.length-1)/240)))
  if(step===preview)return
  preview=step
  showStation(preview)
 }
 dial.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return
  preview=current
  dial.setPointerCapture(e.pointerId)
  rotate(e)
 }
 dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))rotate(e)}
 dial.onpointerup=e=>{
  if(dial.hasPointerCapture(e.pointerId))select(preview)
 }
 dial.onpointercancel=()=>showStation(current)
 dial.onkeydown=e=>{
  const moves={ArrowRight:current+1,ArrowUp:current+1,ArrowLeft:current-1,ArrowDown:current-1,Home:0,End:keys.length-1}
  if(!Object.hasOwn(moves,e.key))return
  e.preventDefault()
  e.stopPropagation()
  select(Math.max(0,Math.min(keys.length-1,moves[e.key])))
 }
 panel.addEventListener('wheel',e=>{
  e.stopPropagation()
  if(!dial.contains(e.target)||!e.deltaY)return
  e.preventDefault()
  scroll+=e.deltaMode?Math.sign(e.deltaY)*40:e.deltaY
  if(Math.abs(scroll)<40)return
  select((current+Math.sign(scroll)+keys.length)%keys.length)
  scroll=0
 },{passive:false})
 for(const [selector,step] of [['[data-prev]',-1],['[data-next]',1]]){
  find(selector).onclick=()=>{paused=false;tune(current+step);if(list.hidden)focus()}
 }
 power.onclick=()=>{paused=!paused;tune(current);focus()}
 return {
  setVisible(show,car){
   panel.hidden=!show
   list.hidden=dismiss.hidden=true
   toggle.setAttribute('aria-expanded','false')
   paused=false
   if(show)tune(keys.indexOf(presets[car.key.split('_')[0]]??'pop'))
   else sound.radio(null)
  },
  snapshot(){return {channel:keys[current],paused}},
  resume(data){
   const index=keys.indexOf(data?.channel)
   if(index<0)return
   paused=data.paused===true
   tune(index)
  },
  update(){
   const levels=sound.radioLevels()
   for(let i=0;i<waves.length;i++)waves[i].style.transform='scaleY('+(levels?.[i]??.18)+')'
  },
  escape(){
   if(list.hidden)return false
   close()
   return true
  }
 }
}

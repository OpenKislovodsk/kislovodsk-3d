import {t} from './language.js?v=2'
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi))

export function sightList(rows,pages){
 const prev=document.createElement('button'),next=document.createElement('button'),count=document.createElement('output')
 prev.textContent='‹';next.textContent='›'
 prev.setAttribute('aria-label',t('Предыдущая страница'))
 next.setAttribute('aria-label',t('Следующая страница'))
 pages.append(prev,count,next)
 rows.className='sightList'
 let target=0,frame=0,last=0
 const limit=()=>Math.max(0,rows.scrollHeight-rows.clientHeight)
 const step=()=>rows.clientHeight
 function update(){
  const size=step()
  if(!size)return
  const total=Math.ceil(rows.scrollHeight/size)
  const end=rows.scrollTop>=limit()-1
  count.value=(end?total:Math.min(total,1+Math.floor((rows.scrollTop+1)/size)))+' / '+total
  prev.disabled=rows.scrollTop<1;next.disabled=end
 }
 function cancel(){cancelAnimationFrame(frame);frame=0}
 function tick(t){
  target=clamp(target,0,limit())
  const diff=target-rows.scrollTop
  const amount=1-Math.exp(-clamp(t-last,8,64)/95)
  last=t
  if(Math.abs(diff)<1||matchMedia('(prefers-reduced-motion: reduce)').matches){
   rows.scrollTop=target;frame=0;update();return
  }
  rows.scrollTop+=Math.sign(diff)*Math.max(1,Math.abs(diff)*amount)
  frame=requestAnimationFrame(tick)
 }
 function scroll(to){
  target=clamp(to,0,limit())
  if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 rows.parentElement.addEventListener('wheel',e=>{
  if(!e.deltaY||e.ctrlKey||!step())return
  e.preventDefault()
  const unit=e.deltaMode===1?rows.firstElementChild.offsetHeight:e.deltaMode===2?rows.clientHeight:1
  scroll((frame?target:rows.scrollTop)+e.deltaY*unit)
 },{passive:false})
 prev.onclick=()=>scroll((Math.ceil((frame?target:rows.scrollTop)/step())-1)*step())
 next.onclick=()=>scroll((Math.floor((frame?target:rows.scrollTop)/step())+1)*step())
 rows.addEventListener('scroll',update)
 rows.addEventListener('pointerdown',cancel)
 rows.addEventListener('keydown',cancel)
 new ResizeObserver(update).observe(rows)
}

export function panels($,hide,travel,section,garage){
 const tools=$('#tools'),pad=$('#cameraPad'),wide=$('#wide'),aside=$('aside')
 // Долгое нажатие на пульте должно оставаться командой движения.
 for(const type of ['contextmenu','selectstart','dragstart'])
  pad.addEventListener(type,event=>event.preventDefault(),{capture:true})
 const prefs=$('#preferences')
 const menus=new Map([[$('#drone'),$('#travel')],[$('#sights'),aside]])
 for(const b of document.querySelectorAll('nav [data-pref]'))menus.set(b,prefs)
 const px=n=>Math.round(n)+'px'
 let current
 function align(){
  const target=menus.get(current)
  if(!target)return
  const settings=current===$('#settings')
  const r=(settings?$('#mapActions'):tools).getBoundingClientRect(),w=target.offsetWidth
  const x=r.left>=w+16?r.left-w-10:r.right+10
  const left=clamp(x,6,innerWidth-w-6)
  target.style.left=px(left)
  if(settings){
   target.style.maxHeight=Math.max(140,r.top-20)+'px'
   target.style.top=px(Math.max(6,r.top-target.offsetHeight-10))
   return
  }
  if(target===prefs){
   const box=pad.getBoundingClientRect()
   const above=left<box.right&&left+w>box.left&&box.top-r.top>240
   const limit=above?px(box.top-r.top-10):''
   if(prefs.style.maxHeight!==limit)prefs.style.maxHeight=limit
  }
  target.style.top=px(clamp(r.top,6,innerHeight-target.offsetHeight-6))
  if(target===aside)window.dispatchEvent(new Event('panelmove'))
 }
 function cars(show){
  $('#tripList').hidden=show
  $('#garage').hidden=!show
  $('#travel').classList.toggle('choosing',show)
  $('#travel').scrollTop=0
  if(!show)selection++
  align()
 }
 $('#chooseCar').onclick=()=>{cars(true);$('#garageBack').focus({preventScroll:true})}
 $('#garageBack').onclick=()=>{cars(false);$('#chooseCar').focus()}
 function open(button){
  if(!$('#garage').hidden)cars(false)
  if(button&&innerWidth<620&&tools.classList.contains("wide"))wide.click()
  current=button
  for(const [b,menu] of menus){
   const show=b===button
   b.setAttribute('aria-expanded',String(show))
   if(menu===aside)hide(!show)
   else if(menu!==prefs)menu.hidden=!show
  }
  prefs.hidden=menus.get(button)!==prefs
  if(!prefs.hidden){
   $('#prefTitle').textContent=button.getAttribute('aria-label')
   section(button.dataset.pref)
  }
  align()
 }
 $('#info').addEventListener("click",()=>open(null))
 for(const [b,menu] of menus){
  b.onclick=()=>{
   if(menu===$('#travel')&&b.getAttribute('aria-pressed')==='true'&&$('#chooseCar').getAttribute('aria-pressed')!=='true'){
    open(null);travel('map');return
   }
   open(current===b?null:b)
   if(current===$('#drone')&&$('#chooseCar').getAttribute('aria-pressed')==='true')cars(true)
   if(current===$('#sights')){
    const search=aside.querySelector('input[type=search]')
    search.focus({preventScroll:true})
    search.select()
   }
  }
 }
 const observer=new ResizeObserver(align)
 observer.observe(prefs);observer.observe($('#travel'))
 $('#fold').onclick=()=>open(null)
 let selection=0
 $('#travel').onclick=async e=>{
  const car=e.target.closest('[data-car]')
  if(car){
   if(car.getAttribute('aria-pressed')==='true'){open(null);return}
   const request=++selection
   if(await garage.choose(car.dataset.car)&&request===selection&&!$('#garage').hidden){
    open(null);travel('niva')
   }
   return
  }
  const choice=e.target.closest('[data-trip]')
  if(choice){open(null);travel(choice.dataset.trip)}
 }
 wide.setAttribute('aria-expanded','false')
 wide.onclick=()=>{
  const expanded=tools.classList.toggle('wide')
  wide.setAttribute('aria-label',t(expanded?'Свернуть меню':'Развернуть меню'))
  wide.setAttribute('aria-expanded',String(expanded))
 }
 document.addEventListener('pointerdown',e=>{
  // iPhone Mirroring sends a mouse press at (-1,-1) before the real touch.
  if(e.pointerType==='mouse'&&e.clientX<0&&e.clientY<0)return
  if(current&&!menus.get(current).contains(e.target)&&!tools.contains(e.target)&&!$('#mapActions').contains(e.target)&&
     (menus.get(current)!==aside||innerWidth<720))open(null)
 },true)
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&current&&!$('dialog[open]')&&!e.target.matches('input[type=search]')){
   e.stopImmediatePropagation()
   if(!$('#garage').hidden){$('#garageBack').click();return}
   const b=current;open(null);b.focus()
  }
 },true)
 const fold=$('#padFold')
 function syncFold(){
  const guided=pad.classList.contains('guided')
  const folded=pad.classList.contains(guided?'tripFolded':'folded')
  fold.setAttribute('aria-expanded',String(!folded))
  fold.setAttribute('aria-label',t((folded?'Развернуть ':'Свернуть ')+(guided?'панель передвижения':'управление картой')))
 }
 fold.onclick=()=>{
  pad.classList.toggle(pad.classList.contains('guided')?'tripFolded':'folded')
  syncFold()
 }
 new MutationObserver(syncFold).observe(pad,{attributes:true,attributeFilter:['class']})
 for(const panel of [tools,pad]){
  const grip=panel.querySelector('.grip')
  let drag
  function move(x,y){
   const guided=panel===pad&&pad.classList.contains('guided')&&!pad.classList.contains('tripFolded')
   const box=panel.getBoundingClientRect()
   const left=guided?Math.max(0,box.left-$('#miniMap').getBoundingClientRect().left):0
   const right=guided?Math.max(0,$('#altitude').getBoundingClientRect().right-box.right):0
   panel.style.left=px(clamp(x,6+left,innerWidth-panel.offsetWidth-right-6))
   panel.style.top=px(clamp(y,6,innerHeight-panel.offsetHeight-6))
   panel.style.right=panel.style.bottom='auto'
   panel.classList.toggle('nearLeft',panel.getBoundingClientRect().left<innerWidth/2)
   if(panel===pad)window.dispatchEvent(new Event('panelmove'))
   align()
  }
  grip.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return
   const r=panel.getBoundingClientRect()
   drag={x:e.clientX-r.left,y:e.clientY-r.top}
   grip.setPointerCapture(e.pointerId)
  }
  grip.onpointermove=e=>{if(drag)move(e.clientX-drag.x,e.clientY-drag.y)}
  grip.onlostpointercapture=()=>{drag=null}
  const fit=()=>{
   const r=panel.getBoundingClientRect()
   if(panel.style.left)move(r.left,r.top)
   align()
  }
  window.addEventListener('resize',fit)
  new ResizeObserver(fit).observe(panel)
 }
}

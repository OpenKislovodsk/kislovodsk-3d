import {t} from './language.js?v=21323'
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

// Prefer a free slot beside the menu. User-placed windows keep their position
// as long as it still fits after a resize or another window opens.
export function windowSlot(width,height,w,h,occupied,saved){
 const gap=10,edge=6
 const xs=occupied.flatMap(r=>[Math.ceil(r.right+gap),Math.floor(r.left-gap-w)])
 const ys=[occupied[0].top,edge,...occupied.flatMap(r=>[Math.ceil(r.bottom+gap),Math.floor(r.top-gap-h)])]
 function fit(x,y){
  const left=clamp(Math.round(x),edge,width-edge-w),top=clamp(Math.round(y),edge,height-edge-h)
  const right=left+w,bottom=top+h
  if(occupied.every(r=>right+gap<=r.left||left>=r.right+gap||bottom+gap<=r.top||top>=r.bottom+gap))
   return {left,top}
 }
 if(saved){
  const position=fit(saved.left,saved.top)
  if(position)return position
 }
 for(const y of ys)for(const x of [...xs,edge,width-edge-w]){
  const position=fit(x,y)
  if(position)return position
 }
}

export function panels($,hide,travel,section,garage,showRides){
 const tools=$('#tools'),pad=$('#cameraPad'),wide=$('#wide'),aside=$('aside')
 // Долгое нажатие на пульте должно оставаться командой движения.
 for(const type of ['contextmenu','selectstart','dragstart'])
  pad.addEventListener(type,event=>event.preventDefault(),{capture:true})
 const prefs=$('#preferences')
 const menus=new Map([[$('#sights'),aside]])
 for(const b of tools.querySelectorAll('[data-rides]'))menus.set(b,$('#travel'))
 for(const b of document.querySelectorAll('nav [data-pref]'))menus.set(b,prefs)
 const px=n=>Math.round(n)+'px'
 const help=$('#mapHelp'),guide=$('#placeGuide'),editor=$('#tourEditor'),strolls=$('#walkMenu'),days=$('#dayMenu'),rides=$('#travel')
 const windows=[prefs,aside,rides,guide,editor,strolls,days,help]
 const manual=new Map()
 const active=new Map()
 let order=[],dragging
 function place(panel,left,top){
  panel.style.left=px(left)
  panel.style.top=px(top)
  if(panel===aside)window.dispatchEvent(new Event('panelmove'))
 }
 function closeWindow(panel){
  if(panel===help)help.close()
  else if(panel===guide||panel===editor||panel===strolls||panel===days)panel.querySelector('header button').click()
  else hideMenu(panel)
 }
 function align(){
  if(dragging)return
  const saved=manual.get(player)
  if(saved&&player.offsetWidth)place(player,clamp(saved.left,6,innerWidth-player.offsetWidth-6),clamp(saved.top,6,innerHeight-player.offsetHeight-6))
  const visible=windows.filter(p=>p.offsetWidth)
  order=order.filter(p=>visible.includes(p))
  for(const p of visible)if(!order.includes(p))order.push(p)
  if(!order.length)return
  const r=tools.getBoundingClientRect()
  const space=Math.floor(Math.max(r.left,innerWidth-r.right)-17)
  const occupied=[r]
  const padBox=pad.getBoundingClientRect()
  for(const p of order){
   const w=p.offsetWidth,h=p.offsetHeight
   const saved=manual.get(p)
   const find=boxes=>windowSlot(innerWidth,innerHeight,w,h,boxes,saved)
   let slot=(!saved&&padBox.width&&find([...occupied,padBox]))||find(occupied)
   if(!slot&&occupied.length>1){
    // Retry without manual gaps before dropping the oldest window.
    const packed=[r]
    for(const panel of order){
     const width=panel.offsetWidth,height=panel.offsetHeight
     const next=windowSlot(innerWidth,innerHeight,width,height,packed)
     if(!next){closeWindow(order[0]);return}
     packed.push({...next,right:next.left+width,bottom:next.top+height})
    }
    order.forEach((panel,i)=>place(panel,packed[i+1].left,packed[i+1].top))
    return
   }
   if(!slot){
    if(tools.classList.contains('wide')&&innerWidth<w+tools.offsetWidth+36){
     wide.click()
     return
    }
    // A centred menu can leave two gaps smaller than a large drawer.
    if(space<Math.min(w,310)&&r.left>7&&innerWidth-r.right>7){
     // Dock to the nearer edge only when neither side has usable space.
     tools.style.left=px(r.left<innerWidth-r.right?6:innerWidth-r.width-6)
     tools.style.right='auto'
     return align()
    }
    p.style.maxWidth=px(Math.max(1,space))
    slot=windowSlot(innerWidth,innerHeight,p.offsetWidth,p.offsetHeight,occupied,manual.get(p))
    if(!slot)return
   }
   place(p,slot.left,slot.top)
   occupied.push(p.getBoundingClientRect())
  }
 }
 function restoreWidths(){
  for(const p of windows)p.style.maxWidth=''
  align()
 }
 const player=$('#tourPlayer')
 for(const p of [...windows,player]){
  const grip=p===player?p.querySelector('output'):p.querySelector('header,.helpHead,#prefTitle,.windowGrip')
  grip.title=t('Перетащите панель за заголовок')
  grip.classList.add('windowHandle')
  grip.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||e.target.closest('button,input,select,a'))return
   const r=p.getBoundingClientRect()
   dragging={panel:p,id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top}
   grip.setPointerCapture(e.pointerId)
   p.classList.add('movingWindow')
  }
  grip.onpointermove=e=>{
   if(dragging?.id!==e.pointerId||dragging.panel!==p)return
   const left=clamp(e.clientX-dragging.x,6,innerWidth-p.offsetWidth-6)
   const top=clamp(e.clientY-dragging.y,6,innerHeight-p.offsetHeight-6)
   if(p===player){
    p.style.transform='none'
    p.style.right=p.style.bottom='auto'
   }
   manual.set(p,{left,top})
   place(p,left,top)
  }
  grip.onlostpointercapture=()=>{
   dragging=null
   p.classList.remove('movingWindow')
   align()
  }
 }
 window.addEventListener('resize',restoreWidths)
 tools.addEventListener('transitionend',e=>{if(e.target===tools&&e.propertyName==='width')restoreWidths()})
 function hideMenu(panel){
  if(panel===rides)selection++
  active.get(panel)?.setAttribute('aria-expanded','false')
  active.delete(panel)
  if(panel===aside)hide(true)
  else panel.hidden=true
  order=order.filter(p=>p!==panel)
 }
 function closeMenus(){
  for(const p of active.keys())hideMenu(p)
 }
 const places=$('#placesMenu'),info=$('#info')
 places.setAttribute('aria-label',({en:'Places',zh:'地点',tr:'Yerler'})[document.documentElement.lang]||'Места')
 const toggles=tools.querySelectorAll('.menuToggle')
 for(const toggle of toggles)toggle.onclick=()=>{
  const opening=toggle.getAttribute('aria-expanded')!=='true'
  for(const button of toggles){
   const expanded=button===toggle&&opening
   button.setAttribute('aria-expanded',String(expanded))
   document.getElementById(button.getAttribute('aria-controls')).hidden=!expanded
  }
  align()
 }
 for(const id of ['#toursButton','#walksButton'])$(id).addEventListener('click',()=>hideMenu(rides))
 info.addEventListener('click',()=>{
  if(help.open)help.close()
  else help.show()
  info.setAttribute('aria-expanded',String(help.open))
  align()
 })
 help.addEventListener('close',()=>info.setAttribute('aria-expanded',String(help.open)))
 for(const [button,panel] of menus){
  button.onclick=()=>{
   if(active.get(panel)===button){hideMenu(panel);return}
   if(innerWidth<620&&tools.classList.contains('wide'))wide.click()
   if(panel===rides){
    for(const p of [editor,strolls])if(!p.hidden)closeWindow(p)
    selection++
    showRides(button.dataset.rides)
   }
   active.get(panel)?.setAttribute('aria-expanded','false')
   active.set(panel,button)
   button.setAttribute('aria-expanded','true')
   order=order.filter(p=>p!==panel)
   if(panel===aside)hide(false)
   else panel.hidden=false
   if(panel===prefs){
    $('#prefTitle').textContent=button.getAttribute('aria-label')
    section(button.dataset.pref)
   }
   if(panel===rides)panel.scrollTop=0
   align()
   if(panel===aside){
    const search=aside.querySelector('input[type=search]')
    search.focus({preventScroll:true})
    search.select()
   }
  }
 }
 const observer=new ResizeObserver(align)
 for(const p of [...windows,player])observer.observe(p)
 $('#fold').onclick=()=>hideMenu(aside)
 let selection=0
 function selectRide(id){
  closeMenus()
  if(!$('#travelTools').hidden)$('#drone').click()
  travel(id)
 }
 $('#travel').onclick=async e=>{
  const car=e.target.closest('[data-car]')
  if(car){
   if(car.getAttribute('aria-pressed')==='true'){selectRide('map');return}
   const request=++selection
   if(await garage.choose(car.dataset.car)&&request===selection&&!$('#travel').hidden){
    selectRide('niva')
   }
   return
  }
  const choice=e.target.closest('[data-trip]')
  if(choice)selectRide(choice.dataset.trip)
 }
 wide.setAttribute('aria-expanded','false')
 wide.onclick=()=>{
  const expanded=tools.classList.toggle('wide')
  wide.setAttribute('aria-label',t(expanded?'Свернуть меню':'Развернуть меню'))
  wide.setAttribute('aria-expanded',String(expanded))
 }
 wide.click()
 document.addEventListener('pointerdown',e=>{
  // iPhone Mirroring sends a mouse press at (-1,-1) before the real touch.
  if(e.pointerType==='mouse'&&e.clientX<0&&e.clientY<0)return
  if(player.contains(e.target)||windows.some(p=>p.contains(e.target))||tools.contains(e.target)||$('#mapActions').contains(e.target))return
  for(const p of active.keys())if(p!==aside||innerWidth<720)hideMenu(p)
 },true)
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&order.length&&!e.target.matches('input[type=search]')){
   e.stopImmediatePropagation()
   const panel=order.find(p=>p.contains(e.target))??order.at(-1)
   const button=active.get(panel)
   closeWindow(panel)
   button?.focus()
   return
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
  grip.onlostpointercapture=()=>{drag=null;if(panel===tools)restoreWidths()}
  const fit=()=>{
   const r=panel.getBoundingClientRect()
   if(panel.style.left)move(r.left,r.top)
   align()
  }
  window.addEventListener('resize',fit)
  new ResizeObserver(fit).observe(panel)
 }
 return closeMenus
}

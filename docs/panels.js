const clamp=(v,lo,hi)=>Math.max(lo,Math.min(v,hi))

export function sightList(rows,pages){
 const prev=document.createElement('button'),next=document.createElement('button'),count=document.createElement('output')
 prev.textContent='‹';next.textContent='›'
 prev.setAttribute('aria-label','Предыдущая страница')
 next.setAttribute('aria-label','Следующая страница')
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

export function panels($){
 const tools=$('#tools'),pad=$('#cameraPad'),button=$('#settings'),prefs=$('#preferences')
 const px=n=>Math.round(n)+'px'
 function align(){
  if(prefs.hidden)return
  const r=tools.getBoundingClientRect(),w=prefs.offsetWidth
  const x=r.left>=w+16?r.left-w-10:r.right+10
  prefs.style.left=px(clamp(x,6,innerWidth-w-6))
  prefs.style.top=px(clamp(r.top,6,innerHeight-prefs.offsetHeight-6))
 }
 function toggle(show){
  button.setAttribute('aria-expanded',String(show))
  prefs.hidden=!show;align()
 }
 button.onclick=()=>toggle(prefs.hidden)
 document.addEventListener('pointerdown',e=>{
  if(!prefs.hidden&&!prefs.contains(e.target)&&!tools.contains(e.target))toggle(false)
 },true)
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!prefs.hidden&&!$('dialog').open){
   e.stopImmediatePropagation();toggle(false);button.focus()
  }
 },true)
 new ResizeObserver(align).observe(prefs)
 for(const panel of [tools,pad]){
  const grip=panel.querySelector('.grip')
  let drag
  function move(x,y){
   const extra=panel===pad&&pad.classList.contains('guided')?$('#altitude').getBoundingClientRect().right-pad.getBoundingClientRect().right:0
   panel.style.left=px(clamp(x,6,innerWidth-panel.offsetWidth-extra-6))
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

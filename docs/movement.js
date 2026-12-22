const {min,max,hypot,abs}=Math
const clamp=(v,a,b)=>max(a,min(v,b))

export function movement(world,factories){
 const modes=new Map(Object.entries(factories).map(([id,create])=>[id,create(world)]))
 let active=modes.get('drone')
 return {
  get ground(){return active.ground===true},
  select(id){
   const next=modes.get(id)
   if(!next||next.enter?.()===false)return false
   active=next
   return true
  },
  move:input=>active.move(input),
  look:(dx,dy)=>active.look?.(dx,dy)
 }
}

export function keyboardNavigation({$,cv,modes,attitude,rotatesMap,refresh,expandedMap,busy,wake,beam,lit,begin,holdAltitude,showSpeed}){
 const keys=new Map(),velocity=[0,0,0,0,0,0]
 const actions={
  KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],
  KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0],
  KeyR:[0,0,1],PageUp:[0,0,1],KeyF:[0,0,-1],PageDown:[0,0,-1],
  KeyQ:[0,0,0,1],KeyE:[0,0,0,-1],
  Equal:[0,0,0,0,0,-1],Minus:[0,0,0,0,0,1],NumpadAdd:[0,0,0,0,0,-1],NumpadSubtract:[0,0,0,0,0,1]
 }
 const pad=$('#flightGuide'),buttons=new Map([...pad.querySelectorAll('button')].map(b=>[b.dataset.key,b]))
 const touches=new Map()
 let last=null,pace=0
 function stop(){
  for(const b of buttons.values())b.classList.remove('pressed')
  showSpeed(0)
  touches.clear();pace=0
  if(last!==null||attitude.nose||attitude.bank)refresh()
  attitude.nose=attitude.bank=0
  keys.clear();velocity.fill(0);last=null
 }
 function step(now){
  if(last===null)return
  if((!modes.ground&&!expandedMap())||document.hidden||busy()){stop();return}
  const seconds=(now-last)/1000,elapsed=clamp(seconds,0,.08)
  // Smooth frame-time spikes without quantising movement to the FPS badge.
  if(elapsed>0)pace=pace?pace+.22*(min(elapsed,max(.033,pace*1.65))-pace):clamp(elapsed,.012,.035)
  const walkDt=elapsed?min(elapsed*1.5,pace):0
  const dt=modes.ground?walkDt:clamp(seconds,0,.2)
  if(!dt)return
  last=now
  const target=velocity.map(()=>0)
  for(const action of keys.values())action.forEach((v,i)=>target[i]+=v)
  const length=max(1,hypot(target[0],target[1]))
  target[0]/=length;target[1]/=length
  // Integrate the exponential velocity curve over elapsed time, including brief taps.
  const [right,forward,lift,turn,tilt,zoom]=target.map((v,i)=>{
   v=clamp(v,-1,1)
   const tau=v ? .16 : .125,amount=-Math.expm1(-dt/tau)
   const delta=v-velocity[i]
   velocity[i]+=delta*amount
   return v*dt-delta*tau*amount
  })
  const metres=modes.move({right,forward,lift,turn,tilt,zoom,velocity,target,dt})
  refresh()
  if(!modes.ground&&seconds>0)showSpeed(metres*3.6/seconds)
  if(!keys.size&&velocity.every(v=>abs(v)<.001)&&hypot(attitude.nose,attitude.bank)<.0001)stop()
 }
 function down(e){
  const code=e.code||e.key
  if((!modes.ground&&!expandedMap())||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.defaultPrevented||
   e.target.isContentEditable||e.target.closest?.('input,textarea,select,dialog,[role="slider"]')||$('dialog').open)return
  if(modes.ground&&!/^(Key[WASDQE]|Arrow(Up|Down|Left|Right))$/.test(code))return
  buttons.get(code)?.classList.add('pressed')
  if(['KeyZ','KeyX','KeyC'].includes(code)){
   e.preventDefault()
   if(e.repeat)return
   wake()
   if(code==='KeyC')beam(!lit())
   else{
    const speed=$('#flightSpeed')
    const k=speed.valueAsNumber,up=code==='KeyX'
    const step=(up?k<100:k<=100)?5:100
    speed.value=up?k+step:k>100?max(100,k-step):k-step
    speed.dispatchEvent(new Event('input',{bubbles:true}))
   }
   return
  }
  if(!Object.hasOwn(actions,code))return
  e.preventDefault()
  if(keys.has(code)||e.repeat)return
  wake();begin()
  const t=performance.now()
  step(t);last=t
  if(!modes.ground)holdAltitude()
  const a=actions[code]
  keys.set(code,e.shiftKey&&code.startsWith('Arrow')?[0,0,0,-a[0],a[1]]:a)
 }
 window.addEventListener('keydown',down)
 function up(e){
  const code=e.code||e.key
  buttons.get(code)?.classList.remove('pressed')
  if(!keys.has(code))return
  step(performance.now());keys.delete(code)
 }
 window.addEventListener('keyup',up)
 for(const [code,b] of buttons){
  const press=()=>down({code,target:b,preventDefault(){}})
  b.onpointerdown=e=>{
   if(e.button!==0)return
   e.preventDefault();b.setPointerCapture(e.pointerId)
   touches.set(e.pointerId,code);press()
  }
  b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{
   if(touches.delete(e.pointerId))up({code})
  }
  b.onclick=e=>{if(!e.detail){press();up({code})}}
 }
 // A right drag and the focus it gives the canvas must not release WASD.
 for(const name of ['pointerdown','focusin'])window.addEventListener(name,e=>{
  if(pad.contains(e.target))return
  if(e.target!==cv||(name==='pointerdown'&&!modes.ground&&!rotatesMap(e)))stop()
 },true)
 for(const name of ['blur','wheel','pagehide','hashchange'])
  window.addEventListener(name,stop,{capture:true,passive:true})
 document.addEventListener('visibilitychange',stop)
 return {step,stop,get moving(){return last!==null}}
}

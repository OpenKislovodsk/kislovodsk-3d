import {engineSpeed} from './accelerator.js?v=21402'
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
   if(active!==next)active.leave?.()
   active=next
   return true
  },
  get riding(){return active.riding},
  get road(){return active.road},
  follow:()=>active.follow?.(),
  get lift(){return active.lift??0},
  get canJump(){return active.canJump===true},
  jump:()=>active.jump?.(),
  tick:dt=>active.tick?.(dt),
  move:input=>active.move(input),
  stop:()=>active.stop?.(),
  look:(dx,dy)=>active.look?.(dx,dy)
 }
}

export function keyboardNavigation({$,cv,modes,attitude,refresh,mapPan,strafeTap,eagleWaiting=()=>false,flying,aircraft=()=>false,plane=()=>false,returning=()=>false,riding=()=>false,motor=()=>0,walking=()=>false,busy,wake,signal,canSignal,begin,holdAltitude}){
 const keys=new Map(),velocity=[0,0,0,0,0,0]
 const actions={
  Space:[],KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],
  KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0],
  KeyR:[0,0,1],PageUp:[0,0,1],KeyF:[0,0,-1],PageDown:[0,0,-1],
  KeyQ:[0,0,0,1],KeyE:[0,0,0,-1],
  Equal:[0,0,0,0,0,-1],Minus:[0,0,0,0,0,1],NumpadAdd:[0,0,0,0,0,-1],NumpadSubtract:[0,0,0,0,0,1]
 }
 const pad=$('#flightGuide'),buttons=new Map([...pad.querySelectorAll('button[data-key]')].map(b=>[b.dataset.key,b]))
 const touches=new Map(),pressedAt=new Map()
 const arrows={ArrowLeft:'KeyA',ArrowRight:'KeyD',ArrowUp:'KeyW',ArrowDown:'KeyS'}
 const buttonFor=code=>buttons.get(arrows[code]??code)
 const run=$('#walkRun'),jump=$('#walkJump')
 let running=false
 function toggleRun(){
  running=!running
  refresh()
  run?.setAttribute('aria-pressed',String(running))
  cv.focus({preventScroll:true})
 }
 if(run)run.onclick=toggleRun
 if(jump)jump.onclick=()=>{modes.jump();cv.focus({preventScroll:true})}
 let last=null,pace=0,panning=false
 function stop(){
  for(const b of buttons.values())b.classList.remove('pressed')
  touches.clear();pressedAt.clear()
  modes.stop?.()
  if(last!==null||attitude.nose||attitude.bank)refresh()
  attitude.nose=attitude.bank=0
  keys.clear();velocity.fill(0);last=null;pace=0;panning=false
 }
 function step(now){
  const cruising=plane()
  if(last===null){
   if((cruising||returning())&&!document.hidden&&!busy()){holdAltitude();last=now}
   return
  }
  const mapMode=!modes.ground&&!flying()
  if(panning!==mapMode||document.hidden||busy()){stop();return}
  const dt=clamp((now-last)/1000,0,.2)
  if(!dt)return
  last=now
  const target=velocity.map(()=>0)
  for(const action of keys.values())action.forEach((v,i)=>target[i]+=v)
  const limit=motor()
  if(!limit)pace=0
  const length=max(1,hypot(target[0],target[1]))
  target[0]/=length;target[1]/=length
  if(panning){
   mapPan(-target[0]*dt,target[1]*dt)
   refresh()
   return
  }
  // Integrate the exponential velocity curve over elapsed time, including brief taps.
  const [right,forward,lift,turn,tilt,zoom]=target.map((v,i)=>{
   v=clamp(v,-1,1)
   let tau=v ? .16 : .125
   if(riding()&&i===1)tau=v>0 ? .36 : v<0 ? .12 : .42
   if(limit&&i===3)tau=v ? .15 : .085
   const amount=-Math.expm1(-dt/tau)
   const delta=v-velocity[i]
   velocity[i]+=delta*amount
   return v*dt-delta*tau*amount
  })
  const handbrake=keys.has('Space')
  const input={right,forward,lift,turn,tilt,zoom,velocity,target,dt,cruising,handbrake,sprint:walking()&&running}
  if(limit){
   const gas=keys.has('KeyW')||keys.has('ArrowUp'),back=keys.has('KeyS')||keys.has('ArrowDown')
   const next=engineSpeed(pace,dt,gas,back,limit,handbrake)
   const avg=(pace+next)*.5
   pace=next
   input.roadSpeed=abs(avg)
   input.forward=Math.sign(avg)*dt
   if(modes.move(input)===false)pace=0
  }else{
   if(handbrake&&modes.ground&&riding())input.forward=velocity[1]=0
   modes.move(input)
  }
  refresh()
  if(!pace&&!cruising&&!returning()&&!keys.size&&velocity.every(v=>abs(v)<.001)&&hypot(attitude.nose,attitude.bank)<.0001)stop()
 }
 function down(e){
  const code=e.code||e.key
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.defaultPrevented||
   e.target.isContentEditable||e.target.closest?.('input,textarea,select,dialog,[role="textbox"],[role="slider"]')||$('dialog[open]'))return
  if(!modes.ground&&!flying()){
   if(!mapPan||!Object.hasOwn(actions,code)||actions[code].length!==2||e.shiftKey)return
   e.preventDefault()
   if(e.repeat||keys.has(code))return
   if(!panning){wake();begin(code);panning=true;last=performance.now()}
   keys.set(code,actions[code])
   return
  }
  if(code==='KeyV'&&eagleWaiting()&&!e.repeat){
   e.preventDefault();wake();begin(code);return
  }
  if((walking()&&(code==='KeyR'||code==='Space'))||(modes.canJump&&code==='Space')){
   if(code==='Space'&&e.target.closest?.('button')&&!pad.contains(e.target))return
   e.preventDefault()
   if(!e.repeat)code==='KeyR'?toggleRun():modes.jump()
   return
  }
  if(code==='Space'){
   if(!motor()&&!(modes.ground&&riding()))return
   if(e.target.closest?.('button')&&!pad.contains(e.target))return
  }else if(modes.ground&&!(code==='KeyC'&&canSignal())&&!/^(Key[WASDQEZX]|Arrow(Up|Down|Left|Right))$/.test(code))return
  if(motor()&&(code==='KeyZ'||code==='KeyX')){e.preventDefault();return}
  const fixedWing=plane()
  if(fixedWing&&$('#flightSpeed').disabled)return
  if(fixedWing&&!aircraft()&&['KeyQ','KeyE'].includes(code)){
   e.preventDefault();return
  }
  const throttle=fixedWing&&!aircraft()&&(['KeyW','KeyS'].includes(code)||(!e.shiftKey&&['ArrowUp','ArrowDown'].includes(code)))
  buttonFor(code)?.classList.add('pressed')
  if(throttle||['KeyZ','KeyX','KeyC'].includes(code)){
   e.preventDefault()
   if(e.repeat)return
   wake()
   if(code==='KeyC')signal()
   else{
    const speed=$('#flightSpeed')
    const k=speed.valueAsNumber,up=code==='KeyX'
    const step=modes.ground||speed.dataset.fixedStep?Number(speed.step):up?(k<50?10:k<300?50:100):(k<=50?10:k<=300?50:100)
    if(modes.ground)speed.value=k+(up?step:-step)
    else speed.value=(up?Math.floor(k/step)+1:Math.ceil(k/step)-1)*step
    speed.dispatchEvent(new Event('input',{bubbles:true}))
   }
   return
  }
  if(!Object.hasOwn(actions,code))return
  e.preventDefault()
  if(keys.has(code)||e.repeat)return
  wake();begin(code)
  const t=performance.now()
  step(t);last=t
  if(modes.ground||aircraft())pressedAt.set(code,t)
  if(!modes.ground)holdAltitude()
  const a=actions[code]
  if(!e.shiftKey&&(code==='KeyA'||code==='KeyD'))strafeTap?.(a[0],t)
  // Pull the stick towards the pilot to pitch up. R/F keep their lift signs.
  if(fixedWing&&a[1]){
   keys.set(code,[0,0,-a[1]])
   return
  }
  // Both aircraft steer with the horizontal arrows and the matching
  // buttons. Shift+A/D gives the helicopter a lateral translation.
  const strafe=aircraft()&&!fixedWing&&e.shiftKey&&['KeyA','KeyD'].includes(code)
  if((fixedWing||riding()||motor()||aircraft()&&!strafe)&&a[0]){
   keys.set(code,[0,0,0,-a[0]])
   return
  }
  keys.set(code,e.shiftKey&&code.startsWith('Arrow')?[0,0,0,-a[0],a[1]]:a)
 }
 window.addEventListener('keydown',down)
 function up(e){
  const code=e.code||e.key
  buttonFor(code)?.classList.remove('pressed')
  if(!keys.has(code))return
  const now=performance.now(),action=keys.get(code)
  step(now);keys.delete(code)
  if(panning){if(!keys.size)stop();return}
  // A short tap on the glass pad should still produce a visible step.
  // Add only the missing travel to the existing release curve.
  const since=pressedAt.get(code)
  pressedAt.delete(code)
  if(since!=null&&aircraft()&&action[3]){
   const missing=max(0,.06-(now-since)/1000)
   velocity[3]=clamp(velocity[3]+action[3]*missing/.125,-1,1)
  }
  if(since!=null&&modes.ground&&!motor()){
   const elapsed=(now-since)/1000
   const speed=$('#flightSpeed').valueAsNumber/3.6
   action.forEach((value,i)=>{
    if(!value)return
    const wheel=riding()&&i===1
    const duration=i>=3 ? .09 : min(.24,.65/(wheel&&value<0?speed/3:speed))
    const extra=max(0,duration-elapsed)/(wheel ? .42 : .125)
    velocity[i]=clamp(velocity[i]+value*extra,-1,1)
   })
  }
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
 // Looking around must never release the flight keys.
 for(const name of ['pointerdown','focusin'])window.addEventListener(name,e=>{
  if(pad.contains(e.target))return
  if(e.target!==cv&&!e.target.closest?.('#altitude'))stop()
 },true)
 for(const name of ['blur','pagehide','hashchange'])
  window.addEventListener(name,stop,{capture:true,passive:true})
 window.addEventListener('wheel',e=>{if(!flying()&&!modes.ground)stop()},{capture:true,passive:true})
 document.addEventListener('visibilitychange',stop)
 return {
  step,stop,resetRun(){running=false;run?.setAttribute("aria-pressed","false")},
  get running(){return running},
  get moving(){return last!==null&&(!plane()||keys.size>0||velocity.some(v=>abs(v)>.001))},
  get accelerating(){return !keys.has('Space')&&(keys.has('KeyW')||keys.has('ArrowUp'))},
  get braking(){return keys.has('Space')||keys.has('KeyS')||keys.has('ArrowDown')},
  get diveHeld(){return keys.has('KeyF')&&!keys.has('KeyR')&&!keys.has('PageUp')}
 }
}

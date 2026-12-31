import * as T from './three.module.min.js'
import {language} from './language.js?v=21323'
import {icon} from './tour-ui.js?v=21324'
import {peopleCrowd} from './people.js?v=21323'
import {plans,walkable} from './room-plans.js?v=21323'

// Rooms are separate small scenes. While a visitor is inside, the city is not
// drawn at all. Everything built for a room is freed on the way out.
const {PI,sin,cos,min,max,hypot,abs,exp}=Math
const column=max(0,['ru','en','zh','tr'].indexOf(language))
const local=(...labels)=>labels[column]
const clamp=(v,a,b)=>max(a,min(b,v))
const eye=1.65,speed=2.1,fov=62
const names={
 p0:['Нарзанная галерея','Narzan Gallery','纳尔赞长廊','Narzan Galerisi'],
 p4:['Дача Шаляпина','Chaliapin’s Villa','夏里亚宾别墅','Şalyapin Köşkü'],
 p8:['Музей «Крепость»','Fortress Museum','要塞博物馆','Kale Müzesi']
}
let visitors

// Slides along walls: tries the full step, then each axis on its own.
export function step(plan,p,dx,dz){
 const n=max(1,Math.ceil(hypot(dx,dz)/.12))
 let moved=false
 for(let i=0;i<n;i++){
  const x=p.x+dx/n,z=p.z+dz/n
  if(walkable(plan,x,z)){p.x=x;p.z=z;moved=true}
  else if(abs(dx)>1e-5&&walkable(plan,x,p.z)){p.x=x;moved=true}
  else if(abs(dz)>1e-5&&walkable(plan,p.x,z)){p.z=z;moved=true}
  else break
 }
 return moved
}
export function nearest(plan,x,z){
 let best,score=1
 for(const spot of plan.spots){const d=hypot(spot.x-x,spot.z-z)/spot.r;if(d<score){score=d;best=spot}}
 return best
}

function outside(kind,snow){
 if(typeof document==='undefined')return null
 const el=document.createElement('canvas');el.width=2048;el.height=512
 const c=el.getContext('2d'),g=c.createLinearGradient(0,0,0,256)
 g.addColorStop(0,'#8dbbe4');g.addColorStop(1,'#eaf2f6');c.fillStyle=g;c.fillRect(0,0,2048,512)
 const rnd=i=>{const f=sin(i*91.7+(kind==='park'?3:kind==='town'?8:5))*4375.5;return f-Math.floor(f)}
 c.fillStyle=snow?'#e8edf1':'#7f9a72';c.beginPath();c.moveTo(0,512)
 for(let x=0;x<=2048;x+=16)c.lineTo(x,214-26*sin(x*PI/512)-12*sin(x*PI/256+1))
 c.lineTo(2048,512);c.fill()
 if(kind==='town')for(let i=0;i<26;i++){const x=i*79,h=36+40*rnd(i);c.fillStyle=['#e5d3ae','#d9b79a','#e9e3d5','#c9b48f'][i%4];c.fillRect(x,262-h,62,h+30);c.fillStyle=snow?'#f2f5f7':'#8a4b38';c.beginPath();c.moveTo(x-5,262-h);c.lineTo(x+31,240-h);c.lineTo(x+67,262-h);c.fill();c.fillStyle='#5a6b78';for(let j=0;j<3;j++)c.fillRect(x+9+j*18,274-h,9,14)}
 for(let i=0;i<260;i++){
  const x=rnd(i)*2048,s=16+30*rnd(i+300),y=272+22*rnd(i+600)
  c.fillStyle='#5a4735';c.fillRect(x-2,y-s*.6,4,s*.6)
  for(const u of [-2048,0,2048])for(let j=0;j<6;j++){c.fillStyle=(snow?['#dfe6ea','#c5d0d6','#eef2f4']:['#4f7a3c','#3f6a34','#6c9450'])[j%3];c.beginPath();c.arc(x+u+(rnd(i*7+j)-.5)*s*.8,y-s*(.6+.5*rnd(i*5+j)),s*.24,0,2*PI);c.fill()}
 }
 c.fillStyle=snow?'#e6ecf0':'#6f8f57';c.fillRect(0,288,2048,224)
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping
 return map
}
function pool({x,y,z,r,bubbles},uniforms){
 const group=new T.Group()
 const surface=new T.Mesh(new T.CircleGeometry(r,48),new T.ShaderMaterial({transparent:true,uniforms:{...uniforms,wide:{value:r}},
  vertexShader:'varying vec2 p;uniform float wide;varying vec3 v;void main(){p=position.xy;vec4 w=modelMatrix*vec4(position,1.);v=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`varying vec2 p;varying vec3 v;uniform float time,light,wide;
   void main(){
    float a=sin(p.x*9.+time*1.7)+sin(p.y*11.-time*1.4)+sin((p.x+p.y)*14.+time*2.3)+sin(length(p)*16.-time*3.1);
    float shine=smoothstep(2.9,4.,a)*.6,rim=pow(1.-abs(normalize(v).y),2.);
    vec3 color=mix(vec3(.09,.24,.23),vec3(.55,.72,.74),clamp(rim*.8+a*.05,0.,1.));
    gl_FragColor=vec4(pow((color+shine*.45)*light,vec3(1./1.15)),.86);
    #include <colorspace_fragment>
   }`}))
 surface.rotation.x=-PI/2;surface.position.set(x,y,z);surface.renderOrder=2;group.add(surface)
 let beads
 if(bubbles){
  beads=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshPhongMaterial({color:0xe9f7f8,transparent:true,opacity:.6,shininess:120}),64)
  beads.frustumCulled=false;beads.renderOrder=2;group.add(beads)
 }
 const m=new T.Matrix4()
 return {group,tick(t){
  if(!beads)return
  for(let i=0;i<64;i++){
   const u=(t*(.5+.4*sin(i*7.3)**2)+i*.37)%1,a=i*2.4+.4*sin(t+i),e=r*.85*Math.sqrt((i+.5)/64)*(.4+.6*sin(i*3.1)**2),s=(.018+.03*sin(i*5.7)**2)*sin(PI*u)
   beads.setMatrixAt(i,m.makeScale(s,s*.7,s).setPosition(x+cos(a)*e,y+.02+.05*u,z+sin(a)*e))
  }
  beads.instanceMatrix.needsUpdate=true
 }}
}
// A tumbler in the visitor's hand.
function tumbler(){
 const group=new T.Group(),shape=[[.026,0],[.033,.09]].map(p=>new T.Vector2(...p))
 const glass=new T.Mesh(new T.LatheGeometry([new T.Vector2(.001,0),...shape,new T.Vector2(.031,.09),new T.Vector2(.0245,.004)],24),new T.MeshPhongMaterial({color:0xe6f3f7,transparent:true,opacity:.32,shininess:160,specular:0xffffff,side:T.DoubleSide,depthWrite:false}))
 const water=new T.Mesh(new T.CylinderGeometry(.0305,.0245,.078,20),new T.MeshPhongMaterial({color:0xa9d3dc,transparent:true,opacity:.62,shininess:120,specular:0xffffff}))
 const jet=new T.Mesh(new T.CylinderGeometry(.0017,.0024,1,8),new T.MeshPhongMaterial({color:0xd5edf3,transparent:true,opacity:.6}))
 const fizz=new T.InstancedMesh(new T.SphereGeometry(.0013,6,4),new T.MeshBasicMaterial({color:0xffffff}),34)
 fizz.frustumCulled=false
 glass.renderOrder=6;water.renderOrder=5;jet.renderOrder=4;fizz.renderOrder=5
 group.add(jet,water,fizz,glass);group.visible=false
 const m=new T.Matrix4()
 return {group,draw(level,flow,t,cold){
  water.visible=fizz.visible=level>.02
  water.scale.set(.93+.07*level,max(.02,level),.93+.07*level);water.position.y=.005+.039*level
  jet.visible=flow;const low=.005+.078*level;jet.scale.y=.3-low;jet.position.y=(.3+low)/2
  const n=fizz.count=cold?34:12
  for(let i=0;i<n;i++){const u=(t*(.35+.3*sin(i*3.3)**2)+i*.29)%1,a=i*2.4;fizz.setMatrixAt(i,m.makeTranslation(.023*cos(a)*((i%5)+1)/5,.007+.076*level*u,.023*sin(a)*((i%5)+1)/5))}
  fizz.instanceMatrix.needsUpdate=true
 }}
}
function pourSound(seconds){
 const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
 if(!Audio)return
 try{
  const ctx=new Audio(),n=Math.floor(ctx.sampleRate*seconds),buffer=ctx.createBuffer(1,n,ctx.sampleRate),d=buffer.getChannelData(0)
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(.6+.4*sin(i*.0021)*sin(i*.0007))
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),t=ctx.currentTime
  src.buffer=buffer;filter.type='bandpass';filter.Q.value=1.6
  filter.frequency.setValueAtTime(700,t);filter.frequency.linearRampToValueAtTime(1900,t+seconds)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.16,t+.12);gain.gain.setValueAtTime(.16,t+seconds-.2);gain.gain.linearRampToValueAtTime(0,t+seconds)
  src.connect(filter).connect(gain).connect(ctx.destination)
  src.onended=()=>ctx.close().catch(()=>{});src.start()
 }catch{}
}
export function openRoom({gl,code,light=1,snow=false,mobile=false,audible=()=>false,onClose}){
 const plan=plans[code](),built=plan.kit.finish()
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(fov,1,.03,240)
 scene.background=new T.Color(0x20242a);scene.add(built.group,camera)
 // The polished floor mirrors the room: a flipped copy shows through it.
 let mirror
 if(!mobile){
  mirror=new T.Group();mirror.scale.y=-1
  for(const m of built.group.children)if(!['floor','shade','glass','leaf'].includes(m.name))mirror.add(new T.Mesh(m.geometry,m.material))
  scene.add(mirror);built.materials.floor.transparent=true;built.materials.floor.opacity=.86
 }
 const day=clamp(light,0,1),[x0,z0,x1,z1]=plan.bounds,mx=(x0+x1)/2,mz=(z0+z1)/2
 const sky=outside(plan.sky,snow)
 const dome=new T.Mesh(new T.SphereGeometry(110,32,16),new T.MeshBasicMaterial({map:sky,side:T.BackSide}))
 dome.material.color.setRGB(.05+.95*day,.07+.93*day,.13+.87*day);dome.position.set(mx,-3,mz);scene.add(dome)
 scene.add(new T.HemisphereLight(new T.Color(0xffe9cc).lerp(new T.Color(0xf3f6ff),day),0xd8cdbd,1.3+.95*day))
 const sun=new T.DirectionalLight(new T.Color(0x9db4e8).lerp(new T.Color(0xfff0d2),day),.25+2.5*day)
 sun.position.set(mx+plan.sun[0]*60,plan.sun[1]*60,mz+plan.sun[2]*60);sun.target.position.set(mx,0,mz)
 const reach=hypot(x1-x0,z1-z0)/2+1
 Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:min(reach,14),bottom:-min(reach,14),near:5,far:130})
 sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1024:2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03
 scene.add(sun,sun.target)
 for(const [x,y,z] of plan.lamps){const lamp=new T.PointLight(0xffd6a0,(7+20*(1-day))*(plan.glow??1),16,1.7);lamp.position.set(x,y,z);scene.add(lamp)}
 const uniforms={time:{value:0},light:{value:.45+.55*day}},waters=plan.water.map(w=>pool(w,uniforms))
 for(const w of waters)scene.add(w.group)
 const cup=tumbler();camera.add(cup.group);cup.group.rotation.z=-.05
 let crowd
 if(plan.people.length){
  // Figures stay in memory for the next visit: the city shares their models.
  if(!visitors){visitors=new T.Group();visitors.crowd=peopleCrowd(visitors,true,{capacity:8,near:9,name:'Посетители'})}
  crowd=visitors.crowd;scene.add(visitors)
 }

 // The overlay is a modal dialog: keys, clicks and focus stay out of the city.
 const root=document.createElement('dialog');root.id='room'
 root.innerHTML='<div class="roomView" tabindex="0"></div><header><strong></strong><button type="button"></button></header><section class="roomCard" role="status" hidden><strong></strong><p></p><button type="button"></button><small></small></section><p class="roomHelp"></p>'
 const view=root.querySelector('.roomView'),exit=root.querySelector('header button'),panel=root.querySelector('.roomCard'),pour=panel.querySelector('button'),note=panel.querySelector('small'),help=root.querySelector('.roomHelp')
 root.setAttribute('aria-label',names[code][column]);root.querySelector('header strong').textContent=names[code][column]
 icon(exit,'close',local('Выйти','Leave','离开','Çık'),true)
 pour.textContent=local('Налить нарзан','Pour some Narzan','接一杯矿泉水','Narzan doldur')
 help.textContent=mobile?local('Ведите пальцем, чтобы осмотреться. Коснитесь пола, чтобы подойти.','Drag to look around. Tap the floor to walk.','拖动环顾四周，点按地面行走。','Bakmak için sürükleyin, yürümek için zemine dokunun.')
  :local('Мышь поворачивает взгляд, WASD или щелчок по полу — идти, Esc — выйти.','Drag to look, WASD or click the floor to walk, Esc to leave.','拖动环顾，WASD 或点击地面行走，Esc 离开。','Bakmak için sürükleyin, WASD ya da zemine tıklayarak yürüyün, Esc ile çıkın.')
 document.body.append(root);document.body.classList.add('indoors');root.showModal();view.focus({preventScroll:true})

 const at={x:plan.start[0],z:plan.start[1]},keys=new Set(),tasted=new Set(),pointers=new Map()
 let yaw=plan.start[2],pitch=-.02,last=null,goal=null,spot,drink=null,walked=0,closed=false,drag=null,helpUntil=null
 const ray=new T.Raycaster(),spin=new T.Vector2(),plane=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3()
 const look=(dx,dy)=>{const k=camera.fov/innerHeight*PI/180*1.25;yaw+=dx*k;pitch=clamp(pitch+dy*k,-1.2,1.2)}
 view.addEventListener('pointerdown',e=>{
  if(e.button)return
  view.setPointerCapture?.(e.pointerId);pointers.set(e.pointerId,e);drag??={id:e.pointerId,x:e.clientX,y:e.clientY,far:0}
 })
 view.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  drag.far+=hypot(dx,dy);drag.x=e.clientX;drag.y=e.clientY;look(dx,dy)
 })
 const lift=e=>{
  pointers.delete(e.pointerId)
  if(drag?.id!==e.pointerId)return
  if(e.type==='pointerup'&&drag.far<7&&!drink){
   ray.setFromCamera(spin.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera)
   if(ray.ray.intersectPlane(plane,hit)&&hit.distanceTo(camera.position)<30)goal={x:hit.x,z:hit.z,left:12}
  }
  drag=null
 }
 view.addEventListener('pointerup',lift);view.addEventListener('pointercancel',lift)
 const actions={KeyW:1,KeyS:1,KeyA:1,KeyD:1,KeyQ:1,KeyE:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,ShiftLeft:1,ShiftRight:1}
 root.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(actions[e.code]){if(!e.code.startsWith('Shift'))e.preventDefault();keys.add(e.code);if(!/^(Shift|KeyQ|KeyE|ArrowL|ArrowR)/.test(e.code))goal=null}
  else if(e.code==='Enter'&&e.target===view&&spot?.pour)startPour()
 })
 root.addEventListener('keyup',e=>{e.stopPropagation();keys.delete(e.code)})
 const drop=()=>{keys.clear();drag=null}
 window.addEventListener('blur',drop)
 root.addEventListener('cancel',e=>{e.preventDefault();close()})
 // A second Escape may close the dialog without asking.
 root.addEventListener('close',()=>close())
 exit.addEventListener('click',()=>close());pour.addEventListener('click',startPour)

 function startPour(){
  if(drink||!spot?.pour)return
  drink={spot,index:plan.spots.indexOf(spot),time:0};goal=null;note.textContent='';pour.disabled=true
  if(audible())pourSound(1.9)
 }
 function showCard(){
  panel.hidden=!spot
  if(!spot)return
  panel.querySelector('strong').textContent=spot.title[column];panel.querySelector('p').textContent=spot.text[column]
  pour.hidden=!spot.pour;note.textContent='';
 }
 function finishDrink(){
  const cold=drink.index%2===0;tasted.add(drink.index);drink=null;pour.disabled=false;cup.group.visible=false
  const total=plan.spots.filter(s=>s.pour).length
  note.textContent=(cold?local('Холодный нарзан заметно пузырится: газ лучше держится в холодной воде.','Cold Narzan is lively: cool water holds the gas better.','冷的矿泉水气泡更多，因为低温水更能留住气体。','Soğuk Narzan daha köpüklüdür: soğuk su gazı daha iyi tutar.')
   :local('В тёплом нарзане пузырьков меньше: при нагреве газ уходит.','Warm Narzan has fewer bubbles, as heating drives the gas off.','温的矿泉水气泡较少，因为加热会使气体逸出。','Ilık Narzanda daha az kabarcık vardır: ısınınca gaz kaçar.'))+' '+
   local('Попробовано '+tasted.size+' из '+total+'.','Tasted '+tasted.size+' of '+total+'.','已品尝 '+tasted.size+' / '+total+'。',total+' çeşitten '+tasted.size+' tadıldı.')
 }
 function pose(){
  camera.position.set(at.x,eye+.022*sin(walked*4.4),at.z);camera.rotation.set(pitch,yaw,0,'YXZ')
 }
 function resize(){
  const aspect=innerWidth/innerHeight
  if(camera.aspect===aspect&&camera.fov===(aspect<1?74:fov))return
  camera.aspect=aspect;camera.fov=aspect<1?74:fov;camera.updateProjectionMatrix()
 }
 let baked=false
 function frame(t){
  if(closed)return
  const dt=last===null?0:min(.08,max(0,(t-last)/1000));last=t
  const down=(...k)=>k.some(c=>keys.has(c))?1:0
  const turn=down('KeyQ','ArrowLeft')-down('KeyE','ArrowRight');yaw+=turn*1.7*dt
  if(!drink){
   let f=down('KeyW','ArrowUp')-down('KeyS','ArrowDown'),s=down('KeyD')-down('KeyA'),pace=speed*(down('ShiftLeft','ShiftRight')?1.8:1)*dt
   if(f||s){
    const n=hypot(f,s);f/=n;s/=n
    if(step(plan,at,(-sin(yaw)*f+cos(yaw)*s)*pace,(-cos(yaw)*f-sin(yaw)*s)*pace))walked+=pace
   }else if(goal){
    const dx=goal.x-at.x,dz=goal.z-at.z,d=hypot(dx,dz);pace*=1.25;goal.left-=dt
    const before={...at}
    if(d<.12||goal.left<0||!step(plan,at,dx/d*min(d,pace),dz/d*min(d,pace))||(dt>0&&hypot(at.x-before.x,at.z-before.z)<pace*.15))goal=null
    else walked+=pace
   }
   const next=nearest(plan,at.x,at.z)
   if(next!==spot){spot=next;showCard()}
  }else{
   const d=drink,before=d.time;d.time+=dt
   const u=d.time
   if(u<.8){
    let want=Math.atan2(at.x-d.spot.x,at.z-d.spot.z)-yaw;want=Math.atan2(sin(want),cos(want))
    const k=1-exp(-dt*7);yaw+=want*k;pitch+=(-.16-pitch)*k
   }
   const tilt=clamp((u-2.3)/.5,0,1)*(1-clamp((u-4.1)/.4,0,1)),level=u<2?clamp((u-.3)/1.6,0,1):1-.85*clamp((u-2.8)/1.2,0,1)
   cup.group.visible=true;cup.group.position.set((camera.aspect<1?.038:.075)*(1-tilt),-.115+.055*tilt,-.27+.09*tilt);cup.group.rotation.x=.95*tilt
   cup.draw(level,u>.25&&u<1.95,u,d.index%2===0)
   if(before<4.5&&u>=4.5)finishDrink()
  }
  uniforms.time.value=t*.001;for(const w of waters)w.tick(t*.001)
  if(crowd?.count){
   for(const [i,[x,z,turned,woman,kind,clip]] of plan.people.entries()){
    const number=crowd.pick(woman,kind)
    if(number)crowd.draw({x,y:0,z,yaw:turned+(clip==='look'?.1*sin(t*.0003+i):0)},number,clip,(t*.00016+i*.31)%1,{range:hypot(x-at.x,z-at.z)})
   }
   crowd.finish()
  }
  if(helpUntil===null)helpUntil=t+9000;else if(t>helpUntil&&!help.hidden)help.hidden=true
  resize();pose()
  if(!baked){gl.shadowMap.needsUpdate=true;baked=true}
  gl.render(scene,camera)
 }
 function close(){
  if(closed)return
  closed=true;window.removeEventListener('blur',drop)
  if(root.open)root.close()
  root.remove();document.body.classList.remove('indoors')
  if(visitors)scene.remove(visitors)
  scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();if(o.isInstancedMesh)o.dispose()}if(o.isLight)o.dispose()})
  sky?.dispose();built.dispose()
  onClose?.()
 }
 return {code,frame,close,plan,scene,camera,at,get spot(){return spot},get tasted(){return tasted.size},
  look(x,z,y,p=0){at.x=x;at.z=z;yaw=y;pitch=p;goal=null}}
}

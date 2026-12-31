import {labWalk,labBlocked} from './labyrinth.js?v=1'
import {language,distance} from './language.js?v=21323'

const texts={
 ru:['Худесский лабиринт','До входа','Выйти и пройти','Сразу ко входу','По тропе','Пауза','К машине','Каменные проходы','Войти в проход','К выходу','Вернуться на тропу','До конца прохода','Длина прохода'],
 en:['Khudes Labyrinth','To the entrance','Get out and walk','Go to entrance','Follow trail','Pause','Back to car','Rock passages','Enter passage','To exit','Return to trail','To the end','Passage length'],
 zh:['胡德斯石阵','距入口','下车步行','直达入口','沿小径走','暂停','返回车辆','岩石通道','进入通道','前往出口','返回小径','距通道尽头','通道长度'],
 tr:['Hudes Labirenti','Girişe kalan','İn ve yürü','Girişe git','Patikayı izle','Duraklat','Araca dön','Kaya geçitleri','Geçide gir','Çıkışa git','Patikaya dön','Geçidin sonuna','Geçit uzunluğu']
}
const [name,remaining,leave,skip,follow,pause,returnCar,passages,enter,exit,offTrail,toEnd,length]=texts[language]
const lengths=[0]
for(let i=1;i<labWalk.length;i++){
 const [a,b]=labWalk[i-1],[x,z]=labWalk[i]
 lengths.push(lengths.at(-1)+Math.hypot(x-a,z-b))
}
const entrance=lengths.at(-3),end=lengths.at(-1)
const [px,pz]=labWalk[0]
export const atTrailhead=(x,z)=>Math.hypot(x-px,z-pz)<17

export function trailPoint(metres){
 const s=Math.min(end,Math.max(0,metres))
 const i=lengths.findIndex((v,j)=>j>0&&v>=s)
 const [a,b]=labWalk[i-1],[x,z]=labWalk[i]
 const t=(s-lengths[i-1])/(lengths[i]-lengths[i-1])
 return {X:a+(x-a)*t,Z:b+(z-b)*t,yaw:Math.atan2(a-x,b-z)}
}

export function nearestTrail(x,z){
 let gap=Infinity,along=0
 for(let i=1;i<labWalk.length;i++){
  const [a,b]=labWalk[i-1],[u,v]=labWalk[i],dx=u-a,dz=v-b
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  const d=Math.hypot(x-a-t*dx,z-b-t*dz)
  if(d<gap){gap=d;along=lengths[i-1]+t*(lengths[i]-lengths[i-1])}
 }
 return {gap,along}
}

export function trailSigns(art,ground){
 const sign=(i,offset,title,subtitle)=>{
  const {X,Z,yaw}=trailPoint(lengths[i]+.1)
  const x=X+Math.cos(yaw)*offset,z=Z-Math.sin(yaw)*offset
  const f=art.place(x,ground(x,z),z,-yaw)
  f.box(0,.83,-.07,.11,1.95,.11,'#61472e')
  f.box(0,1.63,0,2.05,.55,.1,'#68442d')
  f.sign(0,1.745,.054,1.97,.235,title,'#fff3d4','#385245',true)
  f.sign(0,1.51,.054,1.97,.215,subtitle,'#3e3021','#f5e5ba',true)
 }
 sign(0,4.4,name,'↖  '+distance(Math.round(entrance),'м'))
 sign(10,2.3,passages,'↑  '+distance(Math.round(end-lengths[10]),'м'))
 for(let i=1;i<10;i++){
  const {X,Z,yaw}=trailPoint(lengths[i]+.1)
  const x=X+Math.cos(yaw)*1.1,z=Z-Math.sin(yaw)*1.1
  const f=art.place(x,ground(x,z),z,-yaw)
  f.box(0,.43,0,.13,1.2,.13,'#6d543b')
  f.box(0,.93,0,.14,.18,.14,'#f5edd4')
  f.box(0,.93,0,.145,.08,.145,'#c95335')
 }
}

// The guide uses the same pedestrian movement and collision checks as WASD.
export function labyrinthVisit(panel,view,walk,move,back){
 const [main,shortcut,car]=panel.querySelectorAll('button')
 const title=panel.querySelector('strong'),status=panel.querySelector('output')
 let target
 const set=(el,text)=>{if(el.textContent!==text)el.textContent=text}
 function stop(){target=null}
 function start(along){
  const p=trailPoint(along===0?6:along)
  if(labBlocked(p.X,p.Z))return
  walk(p)
  target=along===0?end:null
 }
 main.onclick=()=>{
  const {x,z,driving,overview}=view()
  if(driving)return start(0)
  if(overview)return start(entrance)
  if(target!=null)return stop()
  const {along,gap}=nearestTrail(x,z)
  if(gap>2){start(along);return}
  target=along>=end-1?entrance:end
 }
 shortcut.onclick=()=>start(entrance)
 car.onclick=()=>{stop();back()}
 function update(dt){
  const {x,z,driving,walking,parked,speed,pace,available,overview}=view()
  const near=available&&Math.abs(x-px)<520&&Math.abs(z-pz)<160
  const arrival=near&&driving&&atTrailhead(x,z)&&speed<2
  const pos=near&&walking?nearestTrail(x,z):null
  const active=arrival||overview||!!pos&&(parked||pos.gap<15)
  if(panel.hidden===active)panel.hidden=!active
  if(!active){stop();return}
  const along=overview?entrance:pos?.along??0
  const inside=along>=entrance-.5
  const goingBack=target===entrance
  set(title,inside?passages:name)
  const atEnd=along>=end-.5
  if(inside){
   const left=goingBack?along-entrance:end-along
   const label=atEnd&&!goingBack?length:goingBack?exit:toEnd
   set(status,label+' · '+distance(Math.max(0,Math.round(atEnd&&!goingBack?end-entrance:left)),'м'))
  }else set(status,remaining+' · '+distance(Math.round(entrance-along),'м'))
  let action=inside?enter:follow
  if(arrival)action=leave
  else if(target!=null)action=pause
  else if(pos?.gap>2)action=offTrail
  else if(atEnd)action=exit
  set(main,action)
  set(shortcut,skip)
  shortcut.hidden=target!=null||inside
  car.hidden=!parked
  if(parked)set(car,returnCar)
  if(target==null||!dt||document.hidden)return
  const sign=goingBack?-1:1
  if(Math.abs(target-along)<.03){stop();return}
  const next=trailPoint(along+sign*Math.min(pace*dt,Math.abs(target-along)))
  const dx=next.X-x,dz=next.Z-z
  const stride=Math.min(1,pace*dt/Math.hypot(dx,dz))
  move(dx*stride,dz*stride,dt)
  const after=view()
  if(Math.hypot(after.x-x,after.z-z)<.0001)stop()
 }
 return {update,stop,clear(){stop();panel.hidden=true}}
}

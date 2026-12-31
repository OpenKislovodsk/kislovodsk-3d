import * as T from './three.module.min.js'
import {language,distance} from './language.js?v=21323'
import {canLand} from './approach.js?v=21323'
import {runwayLength,runwayPoint,runwayDistance} from './kmv-flights.js?v=21323'
import {top} from './flight-control.js?v=2113'

const centre=runwayPoint(runwayLength/2)
const cities=[
 [centre.x,centre.z,'Аэропорт Минеральные Воды','Mineralnye Vody Airport','矿水城机场','Mineralnıye Vodı Havalimanı'],
 [33900,-34763,'Минеральные Воды','Mineralnye Vody','矿水城','Mineralnıye Vodı'],
 [10900,-16550,'Ессентуки','Yessentuki','叶先图基','Yessentuki'],
 [26900,-15300,'Пятигорск','Pyatigorsk','皮亚季戈尔斯克','Pyatigorsk'],
 [0,0,'Кисловодск','Kislovodsk','基斯洛沃茨克','Kislovodsk'],
 [-22620,60840,'Эльбрус','Elbrus','厄尔布鲁士山','Elbruz']
]
const column=['ru','en','zh','tr'].indexOf(language)
const rateUnit=['м/с','m/s','米/秒','m/sn'][column]
const words={
 ru:['Заход на посадку','Уйти на второй круг','Взлететь','ВПП','Выход на курс','Глиссада','Выравнивание','Торможение','Остановка','Взлёт','Второй круг','Потолок'],
 en:['Land','Go around','Take off','RWY','Intercept','Glide slope','Flare','Braking','Stopped','Takeoff','Go-around','Ceiling'],
 zh:['进近降落','复飞','起飞','跑道','对准航向','下滑','拉平','制动','已停稳','起飞','复飞','升限'],
 tr:['İnişe geç','Pas geç','Kalkış','Pist','Rotaya giriş','Süzülüş','Palye','Frenleme','Durdu','Kalkış','Pas geçiş','Tavan']
}
function range(m){
 return m<1000?distance(Math.round(m),'м'):distance(Math.round(m/100)/10,'км')
}
export function airNavigation(panel,marks,ground,action){
 const heading=panel.querySelector('strong'),arrow=panel.querySelector('.bearing')
 const readout=panel.querySelector('.range'),output=panel.querySelector('output')
 const button=panel.querySelector('button')
 const point=new T.Vector3()
 const labels=cities.map(()=>{
  const el=document.createElement('span')
  marks.append(el)
  return el
 })
 button.onclick=action
 function text(el,value){
  if(el.textContent!==value)el.textContent=value
 }
 function project(cam,p){
  const occupied=[]
  const width=innerWidth,height=innerHeight
  for(const [i,[x,z,...names]] of cities.entries()){
   const el=labels[i],d=Math.hypot(x-p.x,z-p.z)
   el.hidden=true
   if(d>38000||d<300)continue
   point.set(x,ground(x,z)+90,z).applyMatrix4(cam.matrixWorldInverse)
   if(point.z>=0)continue
   point.applyMatrix4(cam.projectionMatrix)
   const u=(1+point.x)*width/2,v=(1-point.y)*height/2
   if(u<110||u>width-110||v<145||v>height-115||occupied.some(([a,b])=>Math.abs(u-a)<216&&Math.abs(v-b)<40))continue
   occupied.push([u,v])
   text(el,names[column]+' · '+range(d))
   el.style.transform='translate('+Math.round(u)+'px,'+Math.round(v)+'px) translate(-50%,-100%)'
   el.hidden=false
  }
 }
 return function update(cam,p,yaw,plane,f){
  panel.hidden=marks.hidden=!p
  if(!p)return
  const w=words[language]
  const d=runwayDistance(p.x,p.z)
  const course=(Math.round(-yaw*180/Math.PI)%360+360)%360
  text(heading,'MRV · '+cities[0][2+column])
  arrow.style.transform='rotate('+(yaw-Math.atan2(p.x-centre.x,p.z-centre.z))+'rad)'
  text(readout,range(d))
  button.hidden=!plane||(!f&&!canLand(p))||['roll','around','takeoff'].includes(f?.stage)
  if(!button.hidden)text(button,w[!f?0:f.stage==='parked'?2:1])
  let status=course.toString().padStart(3,'0')+'°'
  if(f){
   const phase={vector:4,final:f.distance<180?5:6,roll:7,parked:8,takeoff:9,around:10}
   status=w[3]+' '+f.runway+' · '+w[phase[f.stage]]+' · '+status
   if(f.stage==='final'&&f.distance<0)status+=' · '+range(-f.distance)
   if(f.stage==='roll'||f.stage==='takeoff')status+=' · '+range(runwayLength-f.distance)
  }else if(p.y>=top)status+=' · '+w[11]
  const rate=Math.round(f?.vertical??p.vertical??0)
  if(rate)status+=' · '+(rate<0?'↓':'↑')+Math.abs(rate)+' '+rateUnit
  text(output,status)
  project(cam,p)
 }
}

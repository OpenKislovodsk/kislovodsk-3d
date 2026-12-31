import * as T from './three.module.min.js'
import {slopeTrack,trailPlants} from './slope-detail.js?v=2129'
import {slopeActor} from './slope-actors.js?v=21323'
import {loadTourists} from './characters.js?v=21323'

const {hypot,atan2,sin,cos,PI,abs,min,max}=Math
const {smoothstep,clamp}=T.MathUtils
const sports=new Set(['ski','board','bike'])

// Измеряем длину по склону, чтобы на крутых участках скорость
// оставалась той же, что и на ровной площадке.
function pathFor(site,height){
 const {points,offset=0}=site
 const spans=[]
 let length=0
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i]
  const d=hypot(u-x,v-z)
  if(!d)continue
  const steps=Math.ceil(d/5)
  let last=height(x,z)
  for(let j=0;j<steps;j++){
   const a=x+(u-x)*j/steps,b=z+(v-z)*j/steps
   const dx=(u-x)/steps,dz=(v-z)/steps,y=height(a+dx,b+dz)
   const size=hypot(dx,dz,y-last)
   if(!Number.isFinite(size))return {length:0}
   spans.push({x:a,z:b,dx,dz,at:length,size})
   length+=size
   last=y
  }
 }
 const width=site.width??0
 function sample(d){
  const s=clamp(d,0,length)
  let lo=0,hi=spans.length-1
  while(lo<hi){
   const mid=(lo+hi+1)>>1
   if(spans[mid].at<=s)lo=mid
   else hi=mid-1
  }
  const p=spans[lo],f=(s-p.at)/p.size
  const a=p.x+p.dx*f,b=p.z+p.dz*f
  return {x:a,z:b}
 }
 // Скругляем повороты оси до расчёта боковых смещений.
 function centre(d){
  const radius=min(5,d,length-d)
  const a=sample(d-radius),b=sample(d),c=sample(d+radius)
  return {x:(a.x+2*b.x+c.x)/4,z:(a.z+2*b.z+c.z)/4}
 }
 function position(d){
  const s=clamp(d,0,length)
  const {x:a,z:b}=centre(s)
  const from=centre(s-4),to=centre(s+4)
  const bearing=atan2(to.x-from.x,to.z-from.z)
  const sway=width*sin(s*.105)*smoothstep(min(s,length-s),0,8)
  const x=a+cos(bearing)*sway,z=b-sin(bearing)*sway
  return {x,z,y:height(x,z)+offset}
 }
 return {length,position,centre}
}

// Участки рассчитываются только при первом приближении. Тот же набор
// фигур используется на разных склонах и при смене сезона.
export function resortActivity(parent,height,sites){
 const group=new T.Group()
 group.name='Занятия на горных курортах'
 parent.add(group)
 const routes=sites.map(site=>{
  const xs=site.points.map(p=>p[0]),zs=site.points.map(p=>p[1])
  return {site,details:new Map(),left:min(...xs),right:max(...xs),north:min(...zs),south:max(...zs)}
 })
 const pool=new Map()
 let last=0,hiker,requested=false
 function actor(kind,index){
  const key=kind+index
  if(!pool.has(key)){
   const model=slopeActor(kind,index,hiker)
   model.body.name=kind
   group.add(model.body)
   pool.set(key,model)
  }
  return pool.get(key)
 }
 return (time,eye,enabled,day,season)=>{
  const dt=clamp(time-last,0,.12)
  last=time
  const people=enabled&&day>.13
  for(const {body} of pool.values())body.visible=false
  const counts={}
  let active=false
  for(const route of routes){
   const {site,left,right,north,south}=route
   for(const detail of route.details.values())detail.visible=false
   const {kind,points,count,speed,seasons,offset=0}=site
   if(eye.y>9500||!seasons.includes(season)||eye.x<left-420||eye.x>right+420||eye.z<north-420||eye.z>south+420)continue
   const downhill=sports.has(kind)
   if(kind!=='photo')route.path??=pathFor(site,height)
   const length=route.path?.length??0
   if(!length&&kind!=='photo')continue
   const track=downhill&&offset===0
   const plants=kind==='hike'&&(season==='spring'||season==='fall')
   if(track||plants){
    const key=track?'track':season
    if(!route.details.has(key)){
     const feature=track?slopeTrack(route.path,height,site):trailPlants(route.path,height,season)
     route.details.set(key,feature)
     group.add(feature)
    }
    route.details.get(key).visible=true
   }
   if(!people)continue
   for(let i=0;i<count;i++){
    let p,yaw,tilt=0,turn=0,travel=0
    if(kind==='photo'){
     const [x,z]=points[i%points.length]
     p={x,z,y:height(x,z)+offset}
     yaw=(site.yaw??0)+.24*sin(time*.27+i)
    }else{
     const period=length*(downhill?1:PI)/speed
     const phase=(time/period+i/(downhill?count:2*count))%1
     const distance=downhill?phase*length:length*(.5-.5*cos(phase*2*PI))
     const reverse=!downhill&&phase>.5
     p=route.path.position(distance)
     const a=route.path.position(distance-.9),b=route.path.position(distance+.9)
     const dx=b.x-a.x,dz=b.z-a.z
     yaw=atan2(-dx,-dz)+(reverse?PI:0)
     turn=sin(distance*.105)
     if(downhill)tilt=clamp(atan2(b.y-a.y,hypot(dx,dz)),-.72,.72)
     travel=dt*speed*(downhill?1:abs(sin(phase*2*PI)))
     if(downhill&&min(distance,length-distance)<.7)continue
    }
    if(!Number.isFinite(p.y)||hypot(p.x-eye.x,p.z-eye.z,p.y-eye.y)>420)continue
    if((kind==='hike'||kind==='photo')&&!requested&&typeof Image!=='undefined'){
     requested=true
     loadTourists().then(list=>{
      if(!list.length)return
      hiker=list
      for(const [key,m] of pool)if(/^(hike|photo)/.test(key)){
       group.remove(m.body)
       m.body.traverse(o=>{if(o.isMesh)o.geometry.dispose()})
       m.paint?.dispose()
       pool.delete(key)
      }
     })
    }
    const index=counts[kind]??0
    const model=actor(kind,index)
    counts[kind]=index+1
    model.body.visible=true
    const rise=track?.16:.06
    model.body.position.set(p.x,p.y+rise,p.z)
    model.body.rotation.set(tilt,yaw,0,'YXZ')
    model.body.userData.activity=site.name
    model.animate(time+i,turn,dt,travel)
    active=true
   }
  }
  return active
 }
}

import * as T from './three.module.min.js'
import {language} from './language.js?v=21323'

// The runway axis follows the mapped 12/30 centreline from the west.
export const start=[27461.69,-37349.18],end=[30763.68,-35278.34]
const dx=end[0]-start[0],dz=end[1]-start[1],length=Math.hypot(dx,dz)
const angle=Math.atan2(dz,dx),c=dx/length,s=dz/length
const flightInterval=95
const origins=[
 ['Москва','Moscow','莫斯科','Moskova'],['Санкт-Петербург','Saint Petersburg','圣彼得堡','St. Petersburg'],
 ['Екатеринбург','Yekaterinburg','叶卡捷琳堡','Yekaterinburg'],['Казань','Kazan','喀山','Kazan'],
 ['Новосибирск','Novosibirsk','新西伯利亚','Novosibirsk'],['Сочи','Sochi','索契','Soçi']
]
const names={
 ru:['Прилёты','Симуляция','Заходит на посадку','На полосе','Ожидается','Онлайн-табло аэропорта','мин','с'],
 en:['Arrivals','Simulation','On approach','On runway','Expected','Airport live board','min','s'],
 zh:['到达','模拟','进近中','已着陆','预计到达','机场实时航班','分','秒'],
 tr:['Gelen uçuşlar','Simülasyon','Yaklaşıyor','Pistte','Bekleniyor','Canlı uçuş bilgileri','dk','sn']
}

// Keep the apron and the runway clear of small DEM bumps. The mesh, the
// runway markings and the aircraft all use the same longitudinal grade.
export function runwayElevation(d){
 return -568+6*T.MathUtils.smoothstep(d,1250,2600)
}
export const runwayLength=length
export function runwayPoint(d,side=0){
 return {x:start[0]+c*d-s*side,z:start[1]+s*d+c*side}
}
export function runwayDistance(x,z){
 return Math.hypot(x-start[0]-dx*.5,z-start[1]-dz*.5)
}
export function gradeRunway(geometry){
 const p=geometry.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i)-start[0],z=p.getZ(i)-start[1]
  const d=x*c+z*s,w=Math.abs(z*c-x*s)
  if(d< -400||d>length+400||w>400)continue
  const blend=1-T.MathUtils.smoothstep(Math.max(w,-d,d-length),210,400)
  p.setY(i,T.MathUtils.lerp(p.getY(i),runwayElevation(d),blend))
 }
 geometry.computeVertexNormals()
}
export function runwayPose(seconds,terrain){
 const travel=seconds<0?seconds*72:seconds<6?seconds*72:432+Math.min(32,seconds-6)*(72-Math.min(32,seconds-6)*.96)
 const x=start[0]+c*travel,z=start[1]+s*travel
 const surface=travel>=0?runwayElevation(travel):terrain.surface(x,z,true)??runwayElevation(0)
 const rise=Math.max(0,432-travel)*.052
 return {x,y:surface+2.7+rise,z,angle,pitch:seconds<6?.045:0}
}

function aircraft(){
 const group=new T.Group()
 group.name='Пассажирский самолёт · Минеральные Воды'
 const white=new T.MeshLambertMaterial({color:0xf5f3ef}),blue=new T.MeshLambertMaterial({color:0x23578e})
 const metal=new T.MeshLambertMaterial({color:0xbec8cf}),dark=new T.MeshLambertMaterial({color:0x293742})
 function part(shape,material,x,y,z){
  const mesh=new T.Mesh(shape,material)
  mesh.position.set(x,y,z)
  group.add(mesh);return mesh
 }
 function cylinder(radius,length,x,y,z,material){
  const mesh=part(new T.CylinderGeometry(radius,radius,length,16),material,x,y,z)
  mesh.rotation.z=-Math.PI/2
 }
 cylinder(1.92,30,0,0,0,white)
 for(const side of [-1,1]){
  const tip=part(new T.SphereGeometry(1,16,10),white,side*15,0,0)
  tip.scale.set(side>0?3.1:4.8,1.92,1.92)
  const window=part(new T.BoxGeometry(24,.32,.14),dark,0,.47,side*1.89)
  window.rotation.x=side*.25
  const wing=part(new T.BoxGeometry(4.3,.32,16.8),metal,-3,-.74,side*8.8)
  wing.rotation.y=-side*.31
  const flap=part(new T.BoxGeometry(2.65,.22,7),white,-15,1.12,side*3.8)
  flap.rotation.y=-side*.36
  cylinder(1.13,4.1,1,-1.05,side*5.6,white)
  cylinder(.96,.2,3.04,-1.05,side*5.6,dark)
  const light=part(new T.SphereGeometry(.22,8,6),new T.MeshBasicMaterial({color:side>0?0xff654b:0x47ffaf}),-5.4,-.62,side*16.6)
  light.scale.x=2
  part(new T.BoxGeometry(.33,1.4,.38),dark,-1,-1.77,side*2.25)
  part(new T.SphereGeometry(.42,8,6),dark,-1,-2.21,side*2.25)
 }
 const tail=part(new T.BoxGeometry(4.5,5.7,.34),blue,-15.5,3.34,0)
 tail.rotation.z=.39
 part(new T.BoxGeometry(1.16,.63,2.82),dark,16.7,.86,0).rotation.z=-.52
 part(new T.BoxGeometry(.29,1.24,.28),dark,12.9,-1.9,0)
 part(new T.SphereGeometry(.4,8,6),dark,12.9,-2.23,0)
 return group
}

function runway(road){
 // Avoid depth fighting with the graded ground on a high-altitude view.
 const white=new T.MeshBasicMaterial({color:0xf1f0df,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6})
 const asphalt=new T.MeshLambertMaterial({color:0x555c60,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3})
 const markings=[],surface=[]
 function strip(out,a,b,l,r,lift){
  function vertex(d,w){
   const x=start[0]+c*d-s*w,z=start[1]+s*d+c*w
   return [x,runwayElevation(d)+lift,z]
  }
  const p=vertex(a,l),q=vertex(a,r),u=vertex(b,l),v=vertex(b,r)
  out.push(...p,...q,...u,...q,...v,...u)
 }
 for(let i=0;i<length;i+=38){
  const end=Math.min(length,i+38)
  strip(surface,i,end,-30,30,.18)
  for(const w of [-28,28])strip(markings,i,end,w-.24,w+.24,.32)
 }
 for(let i=100;i<length-100;i+=60)strip(markings,i,i+30,-.45,.45,.37)
 for(const side of [-1,1])for(let k=0;k<7;k++){
  const w=side*(3.4+k*3.14)
  strip(markings,14,53,w-1,w+1,.42)
  strip(markings,length-53,length-14,w-1,w+1,.42)
 }
 // Threshold blocks, touchdown-zone pairs and the runway designators.
 for(const direction of [1,-1]){
  const at=d=>direction>0?d:length-d
  for(const [d,count] of [[150,3],[300,3],[450,2],[600,2],[750,1],[900,1]]){
   for(const side of [-1,1])for(let i=0;i<count;i++){
    const w=side*(10+i*3.2)
    strip(markings,at(d),at(d+22),w-1,w+1,.42)
   }
  }
  for(const side of [-1,1]){
   const w=side*12
   strip(markings,at(380),at(425),w-2.6,w+2.6,.42)
  }
  const digits=direction>0?'12':'30'
  const strokes={1:'bc',2:'abged',3:'abgcd',0:'abcdef'}
  const bars={a:[0,0,5,1],b:[4,1,5,7],c:[4,7,5,13],d:[0,12,5,13],e:[0,7,1,13],f:[0,1,1,7],g:[0,6,5,7]}
  for(const [i,n] of [...digits].entries()){
   for(const part of strokes[n]){
    const [l,a,r,b]=bars[part],offset=i*7-6
    strip(markings,at(83-a),at(83-b),direction*(offset+l),direction*(offset+r),.42)
   }
  }
 }
 const lamps=new T.InstancedMesh(new T.BoxGeometry(.42,.28,.42),white,2*Math.ceil(length/60))
 const matrix=new T.Matrix4()
 let index=0
 for(let i=0;i<length;i+=60)for(const side of [-1,1]){
  const {x,z}=runwayPoint(i,side*30.5)
  lamps.setMatrixAt(index++,matrix.makeTranslation(x,runwayElevation(i)+.37,z))
 }
 lamps.name='Огни ВПП 12/30'
 road.add(lamps)
 for(const [data,material] of [[surface,asphalt],[markings,white]]){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(data,3));g.computeVertexNormals()
  const mesh=new T.Mesh(g,material)
  mesh.name='ВПП 12/30 · Минеральные Воды'
  road.add(mesh)
 }
}

export function airportFlights(road,terrain){
 runway(road)
 const jet=aircraft()
 road.add(jet)
 const panel=document.querySelector('#airArrivals')
 const toggle=panel.querySelector('button'),body=panel.querySelector('section')
 const link=panel.querySelector('a'),list=panel.querySelector('ol')
 toggle.onclick=()=>{
  body.hidden=!body.hidden
  toggle.setAttribute('aria-expanded',String(!body.hidden))
 }
 let last=-1,locale
 return (time,camera,player=null,reserved=false)=>{
  const near=Math.hypot(camera.position.x-29500,camera.position.z+35400)<4000
  // Reserve both the final approach and the runway for the player.
  const occupied=reserved||player&&runwayDistance(player.x,player.z)<8500
  panel.hidden=!near||occupied
  if(occupied){
   jet.visible=false
   last=-1
   return
  }
  const phase=(time+18)%flightInterval
  const seconds=phase-40
  jet.visible=near&&seconds<38
  if(jet.visible){
   const {x,y,z,angle,pitch}=runwayPose(seconds,terrain)
   jet.position.set(x,y,z);jet.rotation.set(0,-angle,pitch,'YXZ')
  }
  if(!near||last===Math.floor(time)&&language===locale)return
  last=Math.floor(time);locale=language
  const text=names[language]??names.ru
  const col={ru:0,en:1,zh:2,tr:3}[language]??0
  toggle.textContent=text[0]
  link.textContent=text[5]
  panel.querySelector('small').textContent=text[1]
  const flight=Math.floor((time+18)/flightInterval)
  const rows=[]
  for(let i=0;i<4;i++){
   const remaining=Math.ceil(i*flightInterval-seconds)
   const row=document.createElement('li')
   const city=origins[(flight+i)%origins.length][col]
   const status=remaining<=0?text[3]:remaining<=40?text[2]:text[4]
   const eta=remaining<=0?'':remaining<60?remaining+' '+text[7]:Math.ceil(remaining/60)+' '+text[6]
   row.textContent=city+' · '+status+(eta?' '+eta:'')
   rows.push(row)
  }
  list.replaceChildren(...rows)
 }
}

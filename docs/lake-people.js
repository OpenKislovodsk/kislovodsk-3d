import * as T from './three.module.min.js'
import {peopleCrowd} from './people.js?v=21323'

const {sin,cos,PI}=Math
const palette=[0x457c95,0xc35c45,0xede4d0,0x629174,0xecba45,0x854b65]

function accessory(actor,index){
 const tool=new T.Group()
 tool.position.set(0,1.03,.19)
 actor.add(tool)
 const wood=new T.MeshLambertMaterial({color:0xb47137})
 const black=new T.MeshLambertMaterial({color:0x242732})
 function piece(geo,paint,x,y,z){
  const mesh=new T.Mesh(geo,paint)
  mesh.position.set(x,y,z)
  tool.add(mesh)
 }
 if(index===2){
  piece(new T.CylinderGeometry(.016,.016,1.46,8),black,0,-.3,.2)
  piece(new T.CylinderGeometry(.044,.033,.18,8).rotateX(1.1),black,0,.44,.13)
  piece(new T.SphereGeometry(.056,8,6),black,0,.47,.06)
 }else{
  tool.rotation.z=index<2?.62:-.62
  piece(new T.SphereGeometry(.21,12,8).scale(.86,1.12,.27),wood,0,-.1,0)
  piece(new T.SphereGeometry(.16,12,8).scale(.88,1,.28),wood,0,.1,0)
  piece(new T.BoxGeometry(.075,.57,.055),black,0,.42,0)
  piece(new T.BoxGeometry(.086,.12,.075),wood,0,.725,0)
  piece(new T.CylinderGeometry(.051,.051,.016,12).rotateX(PI/2),black,0,.02,.053)
 }
 return tool
}

export function lakePeople(scene,level,stage,boats){
 const group=new T.Group()
 group.visible=false
 group.name='Старое озеро · отдыхающие'
 scene.add(group)
 const mobile=typeof navigator!=='undefined'&&navigator.maxTouchPoints>0
 const spot=new T.Vector3(),turn=new T.Euler(),spin=new T.Quaternion(),audience=[],stands=[]
 let people
 const rows=mobile?4:7
 for(let row=0;row<rows;row++)for(let k=0;k<10;k++){
  const n=row*10+k
  if((n*5+3)%11<2)continue
  audience.push({n,at:new T.Vector3((k-4.5)*3.65+sin(n)*.62,1.735+row*.44,4+row*1.19-.24),yaw:PI+.02*sin(n)})
 }
 // Instruments follow the players on the stage.
 for(let k=0;k<5;k++){
  const holder=new T.Group()
  holder.visible=false
  stage.add(holder)
  stands.push({holder,tool:accessory(holder,k)})
 }
 // World position and heading of a place on the stage or in a boat.
 function place(parent,local,yaw){
  parent.updateWorldMatrix(true,false)
  spot.copy(local).applyMatrix4(parent.matrixWorld)
  turn.setFromQuaternion(parent.getWorldQuaternion(spin),'YXZ')
  return {x:spot.x,y:spot.y,z:spot.z,yaw:turn.y+yaw}
 }
 const seat=new T.Vector3()
 return function update(t,show,summer,event,hour,camera){
  if(!people&&show&&typeof window!=='undefined')people=peopleCrowd(group,mobile,{capacity:12,name:'Старое озеро · люди'})
  group.visible=show
  for(const {holder} of stands)holder.visible=false
  if(!show||!people)return
  const shore=hour>6&&hour<22.5
  const water=shore&&summer&&hour<19
  const stageRange=camera.distanceTo(stage.position)
  const watching=event!=='quiet'&&stageRange<220
  // Sitting models rest on a seat 47 cm above their feet.
  const person=(p,n,clip,phase,color)=>people.draw(p,people.pick(n%2===0,(n*.37+.11)%1),clip,phase,
   {scale:.95+(n%4)*.02,range:Math.hypot(camera.x-p.x,camera.y-p.y,camera.z-p.z),color:color??(n%3?palette[n%6]:0xffffff)})
  if(watching){
   for(const {n,at,yaw} of audience)person(place(stage,seat.copy(at).setY(at.y-.47),yaw),n,'sit',t/6+n*.13)
   if(event!=='film')for(const [i,{holder,tool}] of stands.entries()){
    holder.visible=true
    holder.position.set((i-2)*4.15+.52*sin(t*.82+i),1.94,-13.2)
    tool.visible=event==='concert'
    person(place(stage,holder.position,0),i+1,event==='concert'?'play':'look',t*.45+i*.2)
   }
  }
  for(const [i,boat] of boats.entries()){
   if(!water||!boat.getObjectByName('Кильватер').visible||camera.distanceTo(boat.position)>=175)continue
   for(const side of [-1,1])person(place(boat,seat.set(side*.42,.09,-.24),0),2*i+(side===1?1:0),'sit',t/6+i,side===1?0xf0752e:0xffbf37)
  }
  if(water)for(let i=0;i<4;i++){
   const angle=t*.074+i*PI*.5
   person({x:-2255+sin(angle)*9,y:level+.02+.04*sin(t*3+i),z:-1525+i*21+cos(angle)*7,yaw:Math.atan2(9*cos(angle),-7*sin(angle))},i+1,'swim',t*.42+i*.3)
  }
  if(shore)for(let i=0;i<8;i++){
   const z=-1660+i*41+17*sin(t*.065+i)
   const x=-2311-(z+1495)*.037
   person({x,y:level+1.01,z,yaw:cos(t*.065+i)>0?0:PI},i,'walk',t*.8+i*.13)
  }
  people.finish()
 }
}

import {finishRide} from './surface-detail.js?v=21130'
import {truckPath} from './truck-chassis.js?v=21130'
import * as T from './three.module.min.js'

export const customRoad={
 taxi406:{length:4.835,width:2.092,height:1.603,eye:1.167,kph:40,limit:220},
 monster:{mass:4.7,length:5.319,width:3.859,height:3.429,eye:2.933,kph:30,limit:120},
 razor:{mass:10,length:4.84,width:2.212,height:1.742,eye:1.046,kph:60,limit:300},
 vespa:{length:1.847,width:.894,height:1.655,eye:1.5,kph:25,limit:100}
}
export const isDragon=id=>id==='ember'||id==='fell'
export const isSpecial=id=>isDragon(id)||Object.hasOwn(customRoad,id)
const loaders={
 taxi406:()=>import('./taxi406.js?v=21130'),
 monster:()=>import('./monster.js?v=21130'),
 razor:()=>import('./razor.js?v=21130'),
 vespa:()=>import('./vespa.js?v=21130'),
 fell:()=>import('./fell.js?v=21130'),
 ember:()=>import('./ember.js?v=21130')
}
const pending=new Map(),ready=new Map()
export function getRide(id){return ready.get(id)}
export async function thumbnail(id){
 const module=await loaders[id]()
 return module[id]()
}
export function disposeRide(model){
 const materials=new Set(),geometries=new Set()
 model.body.traverse(o=>{
  if(o.material)materials.add(o.material)
  if(o.geometry)geometries.add(o.geometry)
  o.skeleton?.dispose()
 })
 for(const g of geometries)g.dispose()
 for(const m of materials){m.map?.dispose();m.dispose()}
 model.body.removeFromParent()
}
export function releaseOthers(active){
 for(const [id,model] of ready)if(id!==active){
  disposeRide(model)
  pending.delete(id);ready.delete(id)
 }
}
export function loadSpecial(id){
 if(!pending.has(id))pending.set(id,loaders[id]().then(module=>{
  const model=finishRide(module[id](true),isDragon(id))
  model.update({time:0,dt:0,speed:0,steer:0,first:false,night:0,air:isDragon(id)?1:0,action:0,bank:0})
  ready.set(id,model)
  return model
 }).catch(e=>{pending.delete(id);throw e}))
 return pending.get(id)
}

const {sin,cos,hypot,min,max}=Math
const {clamp}=T.MathUtils
// Called by the existing trip camera after its speed, steering and view state update.
export function specialView(model,id,cam,p,yaw,gaze,ground,blocked,view){
 const {time,dt,zoom,first,turn,travel,fov,night}=view
 const flying=isDragon(id),spec=customRoad[id],body=model.body
 const speed=flying?p.velocity:dt?travel/dt:0
 let pitch=0,roll=0,base=p.y
 if(flying){
  pitch=clamp(Math.atan2(p.climb,18+Math.abs(speed))*.65,-.44,.44)*p.air
  pitch+=(p.restPitch??0)*(1-p.air)+((p.trim??0)+(p.dip??0))*p.air
  roll=p.bank+(p.restRoll??0)*(1-p.air)
 }else if(id==='monster'){
  base=ground(p.x,p.z)
 }else{
  const a=sin(yaw),b=cos(yaw),l=spec.length*.3,w=spec.width*.38
  const front=ground(p.x-a*l,p.z-b*l),rear=ground(p.x+a*l,p.z+b*l)
  const left=ground(p.x-b*w,p.z+a*w),right=ground(p.x+b*w,p.z-a*w)
  base=(front+rear)*.5
  pitch=clamp(Math.atan2(front-rear,l*2),-.55,.55)
  roll=clamp(Math.atan2(right-left,w*2),-.42,.42)
  if(id!=='vespa')roll-=turn*min(.055,Math.abs(speed)*.004)
 }
 body.visible=true
 body.position.set(p.x,base,p.z)
 body.rotation.set(pitch,yaw,roll+(flying?p.spin??0:0),'YXZ')
 if(flying&&p.spin){
  // Roll around the chest, not around the origin at the claws.
  const e=body.matrix.makeRotationFromEuler(body.rotation).elements
  body.position.x-=2.2*e[4];body.position.y+=2.2*(1-e[5]);body.position.z-=2.2*e[6]
 }
 model.illuminate?.(night)
 const road=id==='monster'?truckPath(p,yaw,speed,ground,view.vehicleAt):null
 // The monster and razor rigs use positive steer for a right turn.
 const steer=id==='monster'||id==='razor'?-turn:turn
 const ride=model.update({time:time*.001,dt,speed,steer,first,night,gait:p.gait,air:flying?p.air:0,action:flying?p.action:0,bank:flying?p.bank:roll,road})
 if(road){
  body.position.y=base+=ride.y
  view.setLift?.(ride.y)
 }
 cam.clearViewOffset()
 cam.near=first?.032:flying?.32:.29
 cam.fov=first?(flying?fov:fov+14):64
 cam.updateProjectionMatrix()
 if(first){
  cam.position.set(...model.eye)
  if(road)cam.position.applyQuaternion(ride.mount.quaternion).add(ride.mount.position)
  cam.position.applyQuaternion(body.quaternion).add(body.position)
  cam.rotation.set(gaze.pitch-(flying?.13:.31),gaze.yaw,0,'YXZ')
  if(road)cam.quaternion.premultiply(ride.mount.quaternion)
  cam.quaternion.premultiply(body.quaternion)
  return
 }
 // Only move aside for the plume when the rider has left the camera centred.
 const show=id==='ember'&&!gaze.yaw&&!gaze.pitch?p.show:0
 const az=yaw+gaze.yaw+show*.89
 const height=flying?2.45:spec.height*.78
 const r=(flying?24:spec.length*1.34+1.18)*max(.56,zoom)*max(1,1.04/cam.aspect)
 const angle=clamp((flying?.31:.23)-gaze.pitch-pitch*.6,-1.25,1.46)
 const dx=sin(az)*cos(angle),dz=cos(az)*cos(angle)
 let range=r,rise=sin(angle)*r
 for(let d=.4;d<=r;d+=flying?.9:.4){
  const x=p.x+dx*d,z=p.z+dz*d
  if(!flying&&blocked(x,z)){range=max(.1,d-.4);break}
  rise=max(rise,(ground(x,z)+.4-base-height)*r/d)
 }
 const lift=flying?0:max(0,spec.length*.74-range)*.66
 cam.position.set(p.x+dx*range,base+height+rise*range/r+lift,p.z+dz*range)
 const vx=dx*range+sin(yaw)*show*5,vz=dz*range+cos(yaw)*show*5
 cam.rotation.set(-Math.atan2(rise*range/r+lift,max(.1,hypot(vx,vz))),Math.atan2(vx,vz),roll*.12,'YXZ')
}

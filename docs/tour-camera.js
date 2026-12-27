import * as T from './three.module.min.js'
import {junction} from './honey-access.js?v=1'
import {position} from './jeep-routes.js?v=1'
import {driverCabin} from './cabins.js?v=375'

const {sin,cos,hypot}=Math
const {clamp,smoothstep}=T.MathUtils
// Centre of a right-hand lane, measured from the road axis. GPX is already a driven track.
const offsets={bermamyt:1.45,khasaut:1.25,gum:1.7,jily:1.65,lab:1.25,gpx:0}
export function roadPose(route,s,ground){
 const [x,z]=position(route,s)
 const heading=r=>{
  const [a,b]=position(route,s-r),[u,v]=position(route,s+r)
  return Math.atan2(a-u,b-v)
 }
 const yaw=heading(3)
 const lane=route.id==='honey'?1.6-.45*smoothstep(s,route.lengths[junction]-15,route.lengths[junction]):offsets[route.id]??1.6
 const px=x+lane*cos(yaw),pz=z-lane*sin(yaw)
 const level=d=>ground(px-d*sin(yaw),pz-d*cos(yaw))
 const slope=Math.atan2(level(1.3)-level(-1.3),2.6)
 const delta=heading(12)-yaw
 return {x:px,z:pz,y:level(0)+.04,yaw,slope,turn:clamp(4*sin(delta),-1,1)}
}

export function tourCamera(ground){
 let draw,extra=0,last=0,cabin
 const target=new T.Vector3(),eye=new T.Vector3(),orientation=new T.Quaternion()
 return {
  reset(){extra=last=0;cabin=null},
  view(cam,body,route,s,yaw,pitch,distance,turn,playing){
   const now=performance.now(),dt=Math.min(.25,(now-last)/1000)
   const blend=1-smoothstep(distance,3.55,5.8)
   const {x,y,z}=body.position
   target.set(x,y+1.15,z)
   // Follow a stretch of road rather than every bend of the van.
   const span=Math.min(distance*.38,900)
   if(span>7){
    const [a,b]=position(route,s-span),[c,d]=position(route,s+span)
    const dx=(a+c)*.5-x,dz=(b+d)*.5-z
    const weight=Math.min(.72,distance*.13/Math.max(1,hypot(dx,dz)))*smoothstep(span,7,14)
    target.x+=dx*weight;target.z+=dz*weight
   }
   const range=distance*cos(pitch),dx=range*sin(yaw),dz=range*cos(yaw)
   const rise=distance*sin(pitch)
   let lift=0
   // Sample the sightline to the van, lifting above intervening ridges.
   const n=clamp(Math.ceil(range/3),5,64)
   const cx=target.x+dx,cz=target.z+dz
   for(let i=1;i<=n;i++){
    const u=i/n
    const floor=ground(x+(cx-x)*u,z+(cz-z)*u)+.65
    lift=Math.max(lift,(floor-target.y)/u-rise)
   }
   extra=Math.min(distance*1.6,Math.max(lift,last?extra*Math.exp(-dt*2):0))
   last=now
   cam.position.set(cx,target.y+rise+extra,cz)
   cam.rotation.set(-Math.atan2(rise+extra,range),yaw,0,'YXZ')
   cam.fov=45+23*blend
   cam.updateProjectionMatrix()
   body.visible=blend<.32
   cabin=null
   if(!blend)return false
   orientation.copy(body.quaternion)
   eye.set(-.42,1.8,-1.15).applyQuaternion(orientation).add(body.position)
   cam.position.lerp(eye,blend)
   cam.quaternion.slerp(orientation,blend)
   cabin={key:'UAZ-452',orientation,opacity:blend,yaw:body.rotation.y,slope:body.rotation.x,
    speed:playing?50:0,turn,trip:s,reverse:false}
   return blend>.5
  },
  render(gl,cam,night,scene){
   if(!cabin)return
   draw??=driverCabin()
   draw(gl,cam,cabin,night,scene)
  }
 }
}
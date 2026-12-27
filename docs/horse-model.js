import {traveller} from './travellers.js?v=2721'
import {character} from './characters.js?v=2'
import {MathUtils} from './three.module.min.js'

const {smoothstep}=MathUtils
// Mountain rides share the paddock's animated horse and tack. Keep the
// trail hiker's mounting animation and the three original coat indices.
export function horseModel(coat=0,person){
 const hiker=person&&character(person)
 const model=traveller('horse',{coat:['bay','black','white'][coat],mounted:!hiker})
 const {body,paint}=model,{rider,sleeves}=body.userData
 if(hiker){
  hiker.mesh.rotation.y=Math.PI
  rider.add(hiker.mesh)
 }
 function showRider(show){
  rider.visible=show
  if(!show)sleeves.visible=false
 }
 function animate(dt,turn,phase,slope,travel,speed,mount=1){
  const pace=Math.abs(speed)
  model.animate(dt,turn,phase,slope,travel,pace>12?30:pace>7?18:6)
  const rise=smoothstep(mount,.1,.6),slide=smoothstep(mount,.16,.9)
  const swing=Math.sin(Math.PI*mount)
  rider.position.x=-.84*(1-slide)
  rider.position.z=-.1*slide
  rider.rotation.z=-.16*swing
  if(hiker){
   rider.position.y=-1.21+.95*rise+.33*swing
   rider.rotation.x=-.22*swing-.06*slide-.42*slope
   hiker.pose(0,'idle',0,'ride',0,slide)
   hiker.finish(1)
  }else rider.position.y-=.91*(1-rise)-.27*swing
 }
 return {body,paint,animate,showRider,rider}
}

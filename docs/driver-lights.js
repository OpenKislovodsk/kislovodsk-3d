import * as T from './three.module.min.js'
import {lampPositions} from './vehicles.js?v=21323'
import {language} from './language.js?v=21323'
const title={ru:'Фары',en:'Headlights',zh:'车灯',tr:'Farlar'}[language]

// The vehicle mesh faces -Z, while the shared fleet geometry faces +Z.
// Place lamps on the actual body surface rather than the bounding box.
function fittings(car,model){
 const mesh=model.body.children.find(m=>m.isInstancedMesh&&m.geometry.index)
 const spec=mesh?.geometry.attributes.lampPart?car.detail.spec:car.spec
 const anchors={
  BMW_X5_2020_e0cb9b7d5f:[.70,.829,2.28],
  Dodge_CHALLENGER_2018_25a0a63d9c:[.666,.717,2.31],
  Lamborghini_HURACAN_2021_196187b593:[.69,.55,1.84],
  'GAZ-24':[.687,.696,2.24],
  'VAZ-2101':[.58,.65,1.97],
  'UAZ-452':[.49,1.01,2.01]
 }
 const point=mesh?.geometry.attributes.lampPart&&anchors[car.key]
 if(point)return [-1,1].map(side=>({x:side*point[0],y:point[1],z:point[2]}))
 const result=mesh?lampPositions(mesh.geometry,spec):[]
 const front=result.filter(lamp=>lamp.front)
 if(front.length===2)return front
 return [-1,1].map(side=>({x:side*car.width*.34,y:Math.min(.95,car.height*.39),z:car.length*.5}))
}

export function driverLights(scene,buttons,refresh,save){
 const rig=new T.Group()
 rig.name='Фары автомобиля'
 const beams=[]
 for(let i=0;i<2;i++){
  const light=new T.SpotLight(0xffefd2,0,52,.32,.66,1.7)
  rig.add(light,light.target)
  beams.push(light)
 }
 rig.visible=false
 scene.add(rig)
 let body,signals,motorcycle,manual=null,enabled=false
 function toggle(){
  if(!body)return
  manual=!enabled
  refresh()
  save()
 }
 for(const button of buttons){
  button.onclick=toggle
  button.title=title
  button.setAttribute('aria-label',title+(button.id?' · L':''))
 }
 return {
  get choice(){return manual},
  restore(value){manual=typeof value==='boolean'?value:null},
  select(car,model){
   manual=null
   body=model?.body
   signals=model?.signals
   motorcycle=model?.motorcycle
   rig.visible=false
   for(const button of buttons)button.hidden=!body
   if(!body)return
   if(motorcycle){
    beams[0].position.set(0,.978,-.638)
    beams[0].target.position.set(0,.08,-16)
    return
   }
   const pair=fittings(car,model)
   for(let i=0;i<2;i++){
    const p=pair[i]??pair[0]
    const beam=beams[i]
    beam.position.set(-p.x,p.y,-p.z-.025)
    beam.target.position.set(-p.x*.8,p.y-.73,-p.z-16)
   }
  },
  update(night,braking){
   if(!body)return
   enabled=manual??night>.26
   rig.visible=enabled||braking
   rig.position.copy(body.position)
   rig.quaternion.copy(body.quaternion)
   for(const b of buttons)if(b.getAttribute('aria-pressed')!==String(enabled))b.setAttribute('aria-pressed',String(enabled))
   for(const [i,beam] of beams.entries()){
    beam.visible=enabled&&(!motorcycle||i===0)
    beam.intensity=beam.visible?85+night*280:0
   }
   if(motorcycle){
    motorcycle.front.visible=enabled
    motorcycle.rear.visible=enabled||braking
    motorcycle.rear.material.color.setHex(braking?0xff2315:0x9c120b)
   }
   if(signals){
    signals.setXY(0,enabled?1:0,braking?1:enabled?.45:0)
    signals.needsUpdate=true
   }
  }
 }
}

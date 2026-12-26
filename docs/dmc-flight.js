import * as T from './three.module.min.js'
import {delorean} from './delorean.js?v=521'

const {sin,cos,hypot,PI}=Math,{smoothstep:smooth,lerp,clamp}=T.MathUtils
export const garageId=4298
// The first edge runs from the right jamb to the left jamb in the linked view.
export function garageFront(studio,outline,ground,top){
 const [x,z,u,v]=outline,len=hypot(x-u,z-v),angle=Math.atan2(z-v,x-u)
 studio.level('other')
 const facade=studio.place((u+x)/2,top,(v+z)/2,angle)
 const width=len/3
 facade.box(0,.044,-3.63,len+.31,.154,7.64,'#625f5b')
 facade.box(0,-.074,.133,len+.34,.162,.116,'#504f4c')
 let home
 for(let i=0;i<3;i++){
  const offset=width*(i-1),[gx,,gz]=facade.world(offset,0,.24)
  const base=ground(gx,gz)-.07,depth=top-base
  const {box,rod}=facade.frame(offset,-depth,0)
  const w=4.82,h=depth-.44
  box(0,h/2,.055,w+.24,h+.18,.135,'#393c3a')
  const colour=['#686f6f','#886255','#46615d'][i]
  for(const s of [-1,1]){
   box(s*w/4,h/2,.14,w/2-.032,h,.069,colour)
   for(let j=0;j<12;j++)box(s*(j+.5)*w/24,h/2,.183,.041,h-.07,.023,colour)
   for(const y of [.22,h-.21]){
    box(s*w/4,y,.208,w/2,.066,.054,'#393e3e')
    box(s*(w/2-.055),y,.242,.11,.235,.07,'#272e30')
   }
   rod(s*.09,.24,.209,s*(w/2-.09),h-.23,.209,.057,'#495253')
   box(s*.105,1.14,.24,.052,.247,.067,'#272927')
  }
  box(0,h+.222,.146,.64,.119,.218,'#5e6060')
  box(0,h+.19,.229,.49,.083,.102,'#fff0bf',0,0,2)
  if(i===2){
   const [px,,pz]=facade.world(offset,0,3.54)
   home={x:px,y:ground(px,pz)+.026,z:pz,yaw:-angle-PI}
  }
 }
 return home
}

export function timeCar(scene,home,ground,wallHeight=()=>-Infinity){
 let model,origin,arrival=0,takeoff=null,zoom=1,goal=1,previous,initialNear
 const pivot=new T.Vector3(),eye=new T.Vector3(),target=new T.Vector3()
 const parkedTilt=Math.atan2(ground(home.x-1.3*sin(home.yaw),home.z-1.3*cos(home.yaw))-
  ground(home.x+1.3*sin(home.yaw),home.z+1.3*cos(home.yaw)),2.6)
 const airborne=()=>takeoff!==null&&takeoff>=3
 function load(){
  if(!model){model=delorean();model.body.visible=false;scene.add(model.body)}
  return model
 }
 function park(){
  model.body.position.set(home.x,home.y,home.z)
  model.body.rotation.set(parkedTilt,home.yaw,0,'YXZ')
  model.pose(0,0,0)
 }
 return {
  get active(){return !!origin},
  get inside(){return !!origin&&zoom<.38},
  get ready(){return airborne()},
  get position(){return previous},
  preview(draw){
   const clone=load().body.clone()
   clone.position.set(0,0,0);clone.rotation.set(0,0,0);clone.visible=true
   draw({body:clone})
  },
  parked(cam,enabled){
   if(origin)return
   const near=enabled&&cam.position.distanceToSquared(home)<180**2
   if(near&&!model?.body.visible){load();park()}
   if(model)model.body.visible=near
  },
  enter(cam){
   origin=cam.clone();initialNear=cam.near
   arrival=0;takeoff=null;previous=null;goal=zoom=1
   load();park();model.body.visible=true
   return {...home,turnFov:58,lens:1}
  },
  resume(view){
   if(!origin)return
   arrival=1
   takeoff=3
   zoom=goal=view?.driver?0:1
  },
  exit(cam){
   if(!origin)return
   origin=null;previous=null;park()
   cam.near=initialNear;cam.updateProjectionMatrix()
  },
  launch(code){
   if(arrival<1||takeoff!==null||!/^(Key[WASDRFQE]|Arrow(Up|Down|Left|Right)|Page(Up|Down))$/.test(code))return false
   takeoff=0
   return true
  },
  wheel(amount){
   if(arrival<1)return
   const next=goal+clamp(amount*.0018,-.52,.52)
   goal=amount<0&&(next<.44||goal===.73)?0:clamp(next,.73,3.9)
  },
  step(dt,p,safeY){
   arrival=Math.min(1,arrival+dt/3)
   if(takeoff!==null&&!airborne()){
    takeoff=Math.min(3,takeoff+dt)
    p.y=lerp(home.y,Math.max(home.y+13,safeY),smooth(takeoff,.67,3))
   }
   zoom=lerp(zoom,goal,1-Math.exp(-dt*9))
   if(Math.abs(zoom-goal)<.001)zoom=goal
  },
  view(cam,p,yaw,gaze,attitude,time,speed=0){
   const t=takeoff??0,chase=smooth(t,1.37,3)
   const up=p.contact?smooth(p.y-p.contact.y,.18,2.4):smooth(t,.69,1.83)
   const {body}=model
   previous={x:p.x,y:p.y,z:p.z}
   body.position.set(p.x,p.y+.043*up*sin(time*.0028),p.z)
   body.rotation.set(lerp(p.contact?.pitch??parkedTilt,-attitude.nose*.76,up),yaw,
    lerp(p.contact?.roll??0,-attitude.bank*.79,up),'YXZ')
   model.pose(smooth(arrival,.73,1)*(1-smooth(t,0,.68)),up,time*.001,
    attitude.bank,p.spin,p.contact?.twist)
   cam.clearViewOffset()
   cam.near=this.inside?.035:.18
   cam.fov=lerp(origin.fov,58,smooth(arrival,0,.85))+30*(1-smooth(zoom,0,.38))
   cam.updateProjectionMatrix()
   // Cross the engine and seat in one step so the camera never rests inside a panel.
   const inside=this.inside?1:0
   if(inside)model.readout(speed,p.y-(p.contact?.y??ground(p.x,p.z)))
   const az=yaw+gaze.yaw+2.42*(1-chase)*(1-inside)
   const down=clamp(.24-gaze.pitch+.29*sin(chase*PI),-1.42,1.42)
   const r=inside?0:Math.max(.61,zoom)*6.65*Math.max(1,1.29/cam.aspect)
   target.set(p.x,body.position.y+.72-.28*chase,p.z)
   eye.set(-.327,1.052,.245).applyQuaternion(body.quaternion).add(body.position)
   pivot.copy(target).lerp(eye,inside)
   cam.position.set(sin(az)*cos(down),sin(down),cos(az)*cos(down)).multiplyScalar(r).add(pivot)
   cam.position.y=Math.max(cam.position.y,ground(cam.position.x,cam.position.z)+.24)
   cam.rotation.set(-down+(.034+body.rotation.x)*inside,az,body.rotation.z*(.12+.88*inside),'YXZ')
   // A low chase camera can end up inside the garage on touchdown.
   if(p.contact&&!inside){
    const span=r*cos(down)
    for(let d=.35;d<=span+.35;d+=.35){
     const reach=Math.min(d,span),x=p.x+sin(az)*reach,z=p.z+cos(az)*reach
     const gap=wallHeight(x,z)-target.y-reach*Math.tan(down)
     if(gap<=0)continue
     // Swing up as the roof comes into view. Give the rear bumper
     // some extra space above the instrument panel when looking down.
     const back=lerp(span,Math.max(.08,reach-.35),smooth(gap,0,1.7))
     const rise=Math.sqrt(r*r-back*back)+2.25*(span-back)/r
     cam.position.set(p.x+sin(az)*back,target.y+rise,p.z+cos(az)*back)
     break
    }
    cam.lookAt(target)
   }
   if(arrival<1){
    const blend=smooth(arrival,0,1),distance=origin.position.distanceTo(target)
    cam.position.lerp(origin.position,1-blend)
    cam.position.y+=Math.min(700,20+.28*distance)*sin(PI*blend)**2
    const end=cam.quaternion.clone()
    cam.lookAt(target)
    cam.quaternion.slerp(origin.quaternion,1-smooth(arrival,0,.47)).slerp(end,smooth(arrival,.79,1))
   }
  }
 }
}

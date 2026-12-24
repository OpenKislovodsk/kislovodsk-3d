import * as T from './three.module.min.js'
import {boulevardSound,quietRange} from './boulevardSound.js?v=3'

const {smoothstep}=T.MathUtils
const up=new T.Vector3(0,1,0)
const turn=Math.PI/2+.04
const cycle=33
// Seconds in the scene's loop. A reply may overlap the other person's pause.
const timing=[
 {talk:[[2.1,4.4],[15.2,2.7],[26.7,3.5]],seeds:[.1,9.5,12.3,20.8,31]},
 {talk:[[7.2,3.2],[19.3,4.3],[30.4,1.6]],seeds:[1.7,5.1,11.6,16.1,24.6,27.9]}
]

function envelope(t,start,duration,fade){
 return smoothstep(t,start,start+fade)*(1-smoothstep(t,start+duration-fade,start+duration))
}

export function boulevardPair(scene,ground){
 const geometry={
  ball:new T.SphereGeometry(1,18,12),
  link:new T.CylinderGeometry(.88,1,1,12),
  cube:new T.BoxGeometry(1,1,1)
 }
 const materials=new Map()
 const pair=new T.Group()
 pair.name='Двое у Курортного бульвара'
 scene.add(pair)

 function mesh(parent,shape,color,x,y,z,w,h,d){
  if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.86}))
  const part=new T.Mesh(geometry[shape],materials.get(color))
  part.position.set(x,y,z)
  part.scale.set(w,h,d)
  parent.add(part)
  return part
 }
 const point=(x,y,z)=>new T.Vector3(x,y,z)
 const direction=point(0,0,0)
 function link(part,a,b){
  direction.subVectors(b,a)
  part.position.copy(a).lerp(b,.5)
  part.scale.y=direction.length()+.025
  part.quaternion.setFromUnitVectors(up,direction.normalize())
  return part
 }

 function figure(n,w,yaw,style,index){
  const {coat,trim,trousers,skin,hair,shoe}=style
  const person=new T.Group()
  const x=-257+(n-500)*Math.cos(turn)+w*Math.sin(turn)
  const z=-500-(n-500)*Math.sin(turn)+w*Math.cos(turn)
  person.position.set(x,ground(x,z)+.007,z)
  person.rotation.y=yaw
  pair.add(person)
  const ball=(color,x,y,z,w,h,d,parent=person)=>mesh(parent,'ball',color,x,y,z,w,h,d)
  const box=(color,x,y,z,w,h,d,parent=person)=>mesh(parent,'cube',color,x,y,z,w,h,d)
  const limb=(color,r,a,b)=>link(mesh(person,'link',color,0,0,0,r,1,r),a,b)

  // Hips below the knees and close to the heels. Both soles remain planted.
  const hipY=index?.282:.258
  const lean=index?.43:.53
  ball(trousers,0,hipY,-.154,.207,.123,.151)
  for(const side of [-1,1]){
   const hip=point(side*.117,hipY,-.15)
   const knee=point(side*(index?.249:.235),.465,.198)
   const ankle=point(side*.195,.098,-.018)
   limb(trousers,.109,hip,knee)
   limb(trousers,.084,knee,ankle)
   ball(trousers,knee.x,knee.y,knee.z,.101,.102,.104)
   ball(trousers,ankle.x,.119,.008,.082,.086,.086)
   const boot=new T.Group()
   boot.position.set(ankle.x,0,.028)
   boot.rotation.y=side*(index?.19:.27)
   person.add(boot)
   ball(0x252523,0,.025,.045,.078,.026,.151,boot)
   ball(shoe,0,.061,.049,.074,.053,.144,boot)
   ball(shoe,0,.096,-.03,.068,.057,.073,boot)
   for(let i=0;i<3;i++)box(0xa29b8b,0,.111-i*.005,.018+i*.016,.052,.004,.006,boot)
  }

  const body=new T.Group()
  body.position.set(0,hipY+.207,-.052)
  body.rotation.x=lean
  person.add(body)
  ball(coat,0,-.027,0,.186,.266,.139,body)
  ball(coat,0,.122,.014,.218,.134,.139,body)
  ball(trim,0,.213,.024,.106,.063,.096,body)
  box(trim,0,.025,.141,.012,.28,.01,body)
  box(0xaca28c,0,.137,.148,.022,.036,.012,body)
  for(const side of [-1,1]){
   box(trim,side*.102,-.045,.12,.069,.012,.012,body).rotation.z=side*.28
  }
  ball(skin,0,hipY+.413,.079,.06,.084,.067)
  const head=new T.Group()
  head.position.set(0,hipY+.421,.074)
  person.add(head)
  ball(skin,0,.132,.035,.096,.132,.097,head)
  ball(skin,0,.093,.072,.084,.087,.079,head)
  ball(hair,0,.206,.011,.103,.079,.105,head)
  ball(skin,0,.124,.127,.024,.029,.027,head)
  const mouth=ball(0x693a32,0,.073,.146,.032,.008,.006,head)
  const chin=ball(skin,0,.053,.09,.066,.046,.054,head)
  for(const side of [-1,1]){
   ball(skin,side*.094,.122,.025,.02,.033,.021,head)
   ball(0xeee6d6,side*.037,.153,.117,.017,.008,.008,head)
   ball(0x352c27,side*.037,.153,.124,.006,.007,.004,head)
   box(hair,side*.037,.172,.121,.029,.007,.007,head).rotation.z=side*.13
  }
  if(index)ball(0x50372d,0,.047,.112,.056,.031,.036,head)
  else for(let i=0;i<3;i++)ball(hair,-.036+i*.035,.221,.077,.048,.034,.047,head)

  const support=point(-.239,.537,.18)
  limb(coat,.075,point(-.185,hipY+.337,.04),point(-.257,.519,.104))
  limb(coat,.057,point(-.257,.519,.104),support)
  const bag=box(0xb99a67,-.239,.52,.254,.088,.107,.062)
  bag.rotation.x=-.30
  box(0x9f8256,-.239,.571,.268,.09,.014,.067).rotation.x=-.30
  ball(skin,-.233,.548,.225,.043,.03,.056)

  const shoulder=point(.177,hipY+.34,.043)
  const elbow=point(.276,.536,.085)
  const rest=point(.218,.539,.245)
  const toMouth=point(.035,head.position.y+.063,.219)
  const handAt=rest.clone()
  const upper=limb(coat,.074,shoulder,elbow)
  const fore=limb(coat,.058,elbow,handAt)
  const joint=ball(coat,0,0,0,.063,.068,.061)
  const hand=new T.Group()
  person.add(hand)
  ball(skin,0,0,0,.042,.028,.054,hand)
  ball(skin,-.026,.017,.025,.019,.017,.031,hand)
  for(let i=0;i<3;i++)ball(skin,-.016+i*.015,.002,.045,.01,.014,.028-i*.003,hand)
  const hull=ball(0x453528,0,0,0,.011,.008,.019,hand)
  const flake=ball(0x8a7861,0,0,0,.008,.005,.016)
  const spitOrigin=point(0,0,0)
  const mouthOffset=point(0,.074,.153)
  function pose(lift,glance,voice,gesture,spitAge){
   const sweep=gesture*Math.sin(voice*4.4+index)
   handAt.copy(rest).lerp(toMouth,lift)
   handAt.x+=.13*gesture
   handAt.y+=.10*gesture+.018*sweep
   handAt.z+=.085*gesture+.03*sweep
   elbow.set(.276-.039*lift+.04*gesture,.536+.097*lift+.039*gesture,.085+.034*lift)
   link(upper,shoulder,elbow)
   link(fore,elbow,handAt)
   joint.position.copy(elbow)
   hand.position.copy(handAt)
   hand.rotation.set(-.25-lift*1.05,.18-.42*gesture,-.14+.25*sweep)
   hull.visible=lift>.12&&lift<.96
   hull.position.set(.002,.014,.071)
   const jaw=voice>0?(.38+.62*Math.abs(Math.sin(voice*13)))*Math.min(1,voice*6):0
   const spit=spitAge>=0&&spitAge<.37
   const nod=spitAge>-.13&&spitAge<.15?Math.max(0,1-Math.abs(spitAge)/.15):0
   mouth.scale.y=.005+.016*jaw+.009*nod
   chin.position.y=.053-.014*jaw
   head.rotation.set(.12*nod+.035*jaw,glance,0)
   flake.visible=spit
   if(spit){
    spitOrigin.copy(mouthOffset).applyQuaternion(head.quaternion).add(head.position)
    flake.position.set(spitOrigin.x+spitAge*(index?.55:-.49),spitOrigin.y-spitAge*(.74+4.9*spitAge),spitOrigin.z+1.45*spitAge)
    flake.rotation.set(14*spitAge,6*spitAge,11*spitAge)
   }
  }
  const idle=()=>pose(0,index?.11:-.09,0,0,Infinity)
  idle()
  return {person,pose,idle}
 }

 const first=figure(213,11.85,-2.02,{coat:0x3e6265,trim:0x233b3e,trousers:0x353d47,skin:0xd2a382,hair:0x392e29,shoe:0x53483b},0)
 const second=figure(214.25,12.15,-1.08,{coat:0x87523e,trim:0x633a2d,trousers:0x35453a,skin:0xb98666,hair:0x292525,shoe:0x3e3b38},1)
 const actors=[first,second]
 const center=first.person.position.clone().lerp(second.person.position,.5)
 const sound=boulevardSound()
 const lastCracks=[-Infinity,-Infinity]
 let animated=false
 function update(t,camera,enabled=true,audible=true){
  const distance=camera.position.distanceToSquared(center)
  pair.visible=enabled&&distance<135**2
  const metres=Math.sqrt(distance)
  const audibleLine=sound.update(t,metres,enabled&&audible)
  if(pair.visible&&distance<26**2){
   const beat=t%cycle
   const silentGestures=metres>=quietRange||!sound.canSpeak
   for(const [i,actor] of actors.entries()){
    const {talk,seeds}=timing[i]
    const speaking=silentGestures?talk.find(([start,duration])=>beat>=start&&beat<start+duration):null
    const otherSpeaking=silentGestures?timing[1-i].talk.find(([start,duration])=>beat>=start+.35&&beat<start+duration+.2):null
    const audibleSpeaker=audibleLine?.speaker===i
    const voice=audibleSpeaker?t-audibleLine.start:speaking?beat-speaking[0]:0
    const attention=audibleLine?smoothstep(t-audibleLine.start,0,.4):speaking?envelope(beat,...speaking,.4):otherSpeaking?envelope(beat,otherSpeaking[0]+.35,otherSpeaking[1]-.15,.5):0
    const gesture=speaking||audibleSpeaker?attention*(.28+.72*Math.sin(voice*2.8)**4):0
    const seedStart=seeds.find(start=>beat>=start&&beat<start+2.15)
    const seedAge=seedStart===undefined?Infinity:beat-seedStart
    const eating=!speaking&&!audibleSpeaker
    const lift=eating?envelope(seedAge,0,1.27,.44):0
    if(eating&&seedAge>=.43&&seedAge<.72&&t-lastCracks[i]>1){
     sound.click(metres,i)
     lastCracks[i]=t
    }
    actor.pose(lift,(i?1:-1)*(.1+.53*attention)*(1-lift),voice,gesture,eating?seedAge-1.75:Infinity)
   }
   animated=true
  }else if(animated){
   for(const actor of actors)actor.idle()
   animated=false
  }
 }
 update.blocked=(x,z,feet,from)=>actors.some(({person})=>{
  const {x:u,y,z:v}=person.position
  if(Math.abs((feet??y)-y)>.92)return false
  const dx=x-u,dz=z-v,d=dx*dx+dz*dz
  if(d>=.46**2)return false
  if(!from)return true
  const bx=from.X-u,bz=from.Z-v
  return !(bx*bx+bz*bz<d&&bx*(x-from.X)+bz*(z-from.Z)>=0)
 })
 return update

}

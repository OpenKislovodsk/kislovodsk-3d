import * as T from './three.module.min.js'

const idleHand=new T.Vector3(.21,.49,.35)
const mouthHand=new T.Vector3(.042,.96,.21)
const up=new T.Vector3(0,1,0)
const turn=Math.PI/2+.04

export function boulevardPair(scene,ground){
 const geometry={
  ball:new T.SphereGeometry(1,10,7),
  link:new T.CylinderGeometry(.86,1,1,8),
  cube:new T.BoxGeometry(1,1,1)
 }
 const materials=new Map()
 const pair=new T.Group()
 pair.name='Двое у Курортного бульвара'
 scene.add(pair)

 function mesh(parent,shape,color,x,y,z,w,h,d){
  if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.85}))
  const part=new T.Mesh(geometry[shape],materials.get(color))
  part.position.set(x,y,z)
  part.scale.set(w,h,d)
  parent.add(part)
  return part
 }
 function point(x,y,z){return new T.Vector3(x,y,z)}
 const direction=new T.Vector3()
 function connect(part,a,b){
  direction.subVectors(b,a)
  part.position.copy(a).lerp(b,.5)
  part.scale.y=direction.length()
  part.quaternion.setFromUnitVectors(up,direction.normalize())
 }
 function limb(parent,color,r,a,b){
  const part=mesh(parent,'link',color,0,0,0,r,1,r)
  connect(part,a,b)
  return part
 }
 function figure(n,w,yaw,jacket,trousers,skin,hair){
  const person=new T.Group()
  const x=-257+(n-500)*Math.cos(turn)+w*Math.sin(turn)
  const z=-500-(n-500)*Math.sin(turn)+w*Math.cos(turn)
  person.position.set(x,ground(x,z)+.025,z)
  person.rotation.y=yaw
  pair.add(person)
  for(const side of [-1,1]){
   const hip=point(side*.13,.44,-.14)
   const knee=point(side*.21,.47,.25)
   const ankle=point(side*.2,.10,.10)
   limb(person,trousers,.109,hip,knee)
   limb(person,trousers,.085,knee,ankle)
   mesh(person,'ball',trousers,knee.x,knee.y,knee.z,.098,.098,.106)
   mesh(person,'ball',0x292d2b,ankle.x,.054,.18,.08,.052,.161)
  }
  mesh(person,'ball',jacket,0,.645,-.089,.211,.285,.137).rotation.x=.23
  mesh(person,'ball',jacket,0,.851,-.025,.192,.089,.12)
  const head=new T.Group()
  head.position.set(0,.89,.015)
  person.add(head)
  mesh(head,'ball',skin,0,.136,.051,.104,.135,.103)
  mesh(head,'ball',hair,0,.207,.036,.108,.081,.111)
  mesh(head,'ball',skin,0,.125,.147,.023,.031,.027)
  for(const side of [-1,1]){
   mesh(head,'ball',skin,side*.103,.133,.039,.022,.039,.027)
   mesh(head,'ball',0x342b29,side*.039,.161,.144,.012,.009,.006)
  }
  const support=point(-.23,.52,.275)
  limb(person,jacket,.068,point(-.185,.8,-.035),point(-.24,.54,.07))
  limb(person,jacket,.055,point(-.24,.54,.07),support)
  mesh(person,'ball',skin,support.x,support.y,support.z+.03,.044,.035,.061)
  const bag=mesh(person,'cube',0xb9a06a,-.23,.51,.348,.094,.115,.074)
  bag.rotation.x=-.27

  const shoulder=point(.178,.8,-.04)
  const elbow=point(.29,.56,.095)
  const handAt=idleHand.clone()
  const upper=limb(person,jacket,.069,shoulder,elbow)
  const fore=limb(person,jacket,.056,elbow,handAt)
  const hand=mesh(person,'ball',skin,0,0,0,.044,.043,.053)
  const seed=mesh(person,'ball',0x3a3025,0,0,0,.009,.015,.006)
  function pose(lift,glance,chew){
   handAt.copy(idleHand).lerp(mouthHand,lift)
   elbow.set(.28-.029*lift,.53+.122*lift,.09+.036*lift)
   connect(upper,shoulder,elbow)
   connect(fore,elbow,handAt)
   hand.position.copy(handAt)
   seed.position.copy(handAt).addScaledVector(up,.041)
   seed.visible=lift<.94
   head.rotation.set(chew*.027,glance,0)
  }
  pose(0,0,0)
  return {person,pose}
 }

 // Along the edge of the paved promenade, between benches.
 const first=figure(213,11.85,-2.02,0x3e6265,0x3d434b,0xd2a382,0x392e29)
 const second=figure(214.25,12.15,-1.08,0x87523e,0x35453a,0xb98666,0x292525)
 const actors=[first,second]
 const center=first.person.position.clone().lerp(second.person.position,.5)
 let active=false
 return function update(t,camera,enabled=true){
  const distanceSq=camera.position.distanceToSquared(center)
  pair.visible=enabled&&distanceSq<135*135
  if(pair.visible&&distanceSq<26*26){
   for(const [i,actor] of actors.entries()){
    const phase=(t+i*1.83)%(4.25+i*.65)
    const lift=T.MathUtils.smoothstep(phase,.57,1.23)*(1-T.MathUtils.smoothstep(phase,1.49,2.08))
    const conversation=(t+1.3)%11
    const glance=T.MathUtils.smoothstep(conversation,6.5,7.35)*(1-T.MathUtils.smoothstep(conversation,8.6,9.5))
    actor.pose(lift,glance*(i?.52:-.52)*(1-lift),Math.sin(t*22)*lift)
   }
   active=true
  }else if(active){
   for(const actor of actors)actor.pose(0,0,0)
   active=false
  }
 }
}

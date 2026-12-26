import * as T from './three.module.min.js'
import {character} from './characters.js?v=2'

const {sin,cos,PI}=Math
const {clamp,lerp,smoothstep}=T.MathUtils
const up=new T.Vector3(0,1,0)
const coats=[
 [0x92502d,0x342522,0x231e1b], // Bay
 [0x352e2b,0x211e1b,0x19191a], // Black
 [0xd2d0c7,0x8e8982,0x605850]  // Grey
]
const hide=0x513526,leather=0x301e19,metal=0xd6b779,boot=0x292329

// Metres, facing -Z. Batch each rigid part in local space so that the
// bridle, mane and saddle move with their joints without extra draw calls.
function kit(){
 const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.81})
 const parts=new Map()
 const ball=new T.SphereGeometry(1,12,8)
 const block=new T.BoxGeometry(1,1,1)
 function joint(parent,x=0,y=0,z=0){
  const node=new T.Group()
  parent.add(node)
  node.position.set(x,y,z)
  return node
 }
 function add(parent,shape,color,x,y,z,w,h,d,tilt=0,roll=0){
  if(!parts.has(parent))parts.set(parent,{points:[],normals:[],colors:[],indices:[]})
  const {points,normals,colors,indices}=parts.get(parent)
  const c=new T.Color(color)
  const g=shape.clone().scale(w,h,d).rotateX(tilt).rotateZ(roll).translate(x,y,z)
  const {position,normal}=g.attributes,offset=points.length/3
  for(let i=0;i<position.count;i++)colors.push(c.r,c.g,c.b)
  for(const i of g.index.array)indices.push(i+offset)
  points.push(...position.array)
  normals.push(...normal.array)
  g.dispose()
 }
 const oval=(o,...args)=>add(o,ball,...args)
 const box=(o,...args)=>add(o,block,...args)
 function taper(o,color,x,y,z,top,bottom,h,tilt=0,roll=0){
  const shape=new T.CylinderGeometry(top,bottom,h,10)
  add(o,shape,color,x,y,z,1,1,1,tilt,roll)
  shape.dispose()
 }
 function finish(){
  for(const [o,{points,normals,colors,indices}] of parts){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(points,3))
   g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   g.setIndex(indices)
   o.add(new T.Mesh(g,paint))
  }
  parts.clear()
  ball.dispose()
  block.dispose()
 }
 return {paint,joint,oval,box,taper,finish}
}

// A flexible strap or limb between two animated endpoints in the same space.
function link(parent,paint,color,radius,tip=radius){
 const g=new T.CylinderGeometry(tip,radius,1,8)
 const c=new T.Color(color),rgb=[]
 for(let i=0;i<g.attributes.position.count;i++)rgb.push(c.r,c.g,c.b)
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const mesh=new T.Mesh(g,paint),axis=new T.Vector3()
 parent.add(mesh)
 return (a,b)=>{
  axis.subVectors(b,a)
  mesh.position.lerpVectors(a,b,.5)
  mesh.scale.y=axis.length()
  mesh.quaternion.setFromUnitVectors(up,axis.normalize())
 }
}

export function horseModel(coat=0,asset,person){
 const [hair,mane,stocking]=coats[coat]??coats[0]
 const {joint,oval,box,taper,paint,finish}=kit()
 const body=new T.Group(),trunk=joint(body,0,1.33,0)
 const neck=joint(trunk,0,.09,-.59),head=joint(neck,0,.54,-.48)
 const tail=joint(trunk,0,.15,.95)
 const rider=joint(trunk),seat=joint(rider)
 const legs=[],arms=[]
 oval(trunk,hair,0,-.056,0,.36,.405,.86)
 oval(trunk,hair,0,.012,.59,.353,.391,.457)
 oval(trunk,hair,0,.016,-.53,.338,.41,.417)
 oval(trunk,hair,0,.205,-.36,.267,.244,.4)
 oval(neck,hair,0,.236,-.197,.243,.314,.54,-.75)
 oval(neck,hair,0,.434,-.369,.166,.208,.326,-.77)
 oval(neck,mane,0,.48,-.133,.119,.119,.45,-.77)
 oval(head,hair,0,-.115,-.15,.177,.2,.281,.72)
 oval(head,hair,0,-.242,-.287,.128,.126,.25,.78)
 oval(head,mane,0,.033,-.083,.13,.09,.137,.49)
 oval(head,stocking,0,-.405,-.444,.129,.113,.132)
 if(coat!==1)oval(head,0xf3e7d3,0,-.076,-.32,.031,.123,.031,.68)
 for(const s of [-1,1]){
  taper(head,hair,s*.093,.202,.024,.014,.053,.24,-.15,-s*.26)
  oval(head,mane,s*.096,.207,-.006,.024,.087,.021,-.15,-s*.26)
  oval(head,0x161313,s*.157,-.088,-.206,.029,.032,.038)
  oval(head,0xe5ceae,s*.18,-.078,-.217,.008,.009,.009)
  oval(head,0x161313,s*.079,-.381,-.538,.023,.027,.024)
  // Cheek pieces, bit rings and a browband.
  box(head,leather,s*.151,-.132,-.094,.021,.45,.037,.51)
  oval(head,metal,s*.135,-.344,-.214,.03,.037,.037)
  box(neck,mane,.11*s,.336,-.025,.083,.27,.35,-.71,.31*s)
 }
 box(head,hide,0,.023,-.217,.324,.032,.033,.58)
 oval(head,hide,0,-.317,-.338,.144,.13,.059,.73)
 oval(tail,mane,0,-.264,.084,.112,.35,.115,-.32)
 oval(tail,mane,0,-.62,.176,.104,.385,.105,-.18)
 taper(tail,mane,0,-.947,.244,.093,.017,.288,-.31)

 // Blanket, pommel, cantle, girth and stirrups.
 const cloth=0x28595b
 box(trunk,cloth,0,.341,.023,.57,.088,.72)
 oval(trunk,hide,0,.405,.02,.271,.087,.39)
 oval(trunk,leather,0,.467,.282,.271,.083,.095)
 oval(trunk,leather,0,.492,-.224,.211,.09,.094)
 for(const s of [-1,1]){
  box(trunk,cloth,.305*s,.198,.023,.035,.331,.699,0,s*.245)
  box(trunk,metal,.346*s,.058,.023,.02,.025,.692,0,s*.245)
  oval(trunk,hide,.345*s,.214,.01,.063,.2,.262)
  box(trunk,leather,.362*s,-.014,-.073,.034,.655,.056)
  box(trunk,metal,.392*s,-.347,-.07,.122,.023,.175)
  box(trunk,metal,.442*s,-.282,-.07,.022,.134,.022)
  box(trunk,leather,.294*s,-.232,-.133,.04,.41,.096,0,-s*.46)
  for(const front of [true,false]){
   const z=front?-.605:.606
   const upper=joint(trunk,.194*s,-.028,z),lower=joint(upper,0,-.636,0)
   const hoof=joint(lower,0,-.586,0)
   oval(upper,hair,0,-.184,0,.112,.352,.16)
   taper(upper,hair,0,-.441,0,.083,.057,.374)
   oval(lower,stocking,0,0,0,.076,.091,.076)
   taper(lower,stocking,0,-.27,0,.056,.042,.499)
   oval(lower,stocking,0,-.483,0,.055,.085,.05)
   taper(hoof,boot,0,-.036,-.014,.052,.077,.133,.13)
   legs.push({upper,lower,hoof,front,s})
  }
 }

 // The rider's pelvis follows an arc from the left stirrup to the saddle.
 // Boots and hands stay anchored independently as the right leg swings over.
 const jacket=0xc97a36,denim=0x30495b,skin=0xcf9063
 const torso=joint(seat)
 oval(torso,denim,0,.064,0,.202,.155,.148)
 oval(torso,jacket,0,.329,0,.221,.318,.149)
 box(torso,0x333337,0,.165,0,.376,.057,.224)
 oval(torso,skin,0,.738,0,.119,.168,.131)
 oval(torso,0x343138,0,.819,.029,.145,.143,.168)
 oval(torso,0x242830,0,.798,-.119,.135,.022,.106)
 box(torso,0x242830,0,.68,.079,.219,.053,.108)
 box(torso,0x324353,0,.362,.13,.278,.376,.113)
 box(torso,0xbfc4bd,0,.36,.19,.185,.025,.011)
 for(const s of [-1,1]){
  box(torso,0x34313a,.129*s,.679,-.021,.019,.144,.021,-.34)
  const hand=joint(rider)
  oval(hand,boot,0,0,0,.056,.062,.052)
  const shoe=joint(rider)
  box(shoe,boot,0,.038,-.062,.113,.119,.24)
  box(shoe,0x171717,0,-.026,-.072,.123,.035,.27)
  const leg={s,shoe,thigh:link(rider,paint,denim,.097,.078),calf:link(rider,paint,boot,.072,.056)}
  const arm={s,hand,leg,upper:link(rider,paint,jacket,.077,.062),lower:link(rider,paint,jacket,.062,.046),
   rein:link(trunk,paint,leather,.012)}
  arms.push(arm)
 }
 finish()
 const mountModel=asset&&character(asset)
 const riderModel=person&&mountModel&&character(person)
 if(mountModel){
  // The original saddle, bridle and reins are part of the rig.
  for(const item of trunk.children)if(item!==rider)item.visible=false
  if(riderModel){
   for(const item of rider.children)if(item!==seat)item.visible=false
   torso.visible=false
   riderModel.mesh.rotation.y=PI
   seat.add(riderModel.mesh)
  }
  mountModel.mesh.rotation.y=PI
  mountModel.mesh.scale.setScalar(1.12)
  mountModel.mesh.setColorAt(0,new T.Color([0xffffff,0x494142,0xf7eee1][coat]))
  body.add(mountModel.mesh)
 }
 const point=new T.Vector3(),knee=new T.Vector3(),bit=new T.Vector3()
 function reins({s,hand,rein}){
  bit.set(.135*s,-.344,-.214).applyQuaternion(head.quaternion).add(head.position)
  bit.applyQuaternion(neck.quaternion).add(neck.position)
  rein(bit,rider.visible?hand.position:point.set(.13*s,.51,-.24))
 }
 let stride=0,motion=0
 function animate(dt,turn,phase,slope,travel,speed,mount=1){
  const pace=Math.abs(speed),trot=smoothstep(pace,6,10),gallop=smoothstep(pace,11,15)
  const step=lerp(lerp(1.55,2.25,trot),3.65,gallop)
  stride+=travel*2*PI/step
  motion=lerp(motion,Math.min(1,Math.abs(travel)/Math.max(.001,dt)*2),1-Math.exp(-dt*12))
  if(mountModel){
   const cycle=stride/(PI*2)
   mountModel.pose(0,'idle',0,'walk',cycle,motion)
   mountModel.finish(1)
  }
  const bob=motion*(.02+.03*trot)*sin(2*stride)
  trunk.position.y=1.33+bob
  trunk.rotation.x=.066*gallop*motion*sin(stride)
  neck.rotation.x=motion*(.06-.04*trot)*sin(2*stride)
  neck.rotation.y=turn*.12
  head.rotation.x=-neck.rotation.x*.58
  tail.rotation.x=-.1*motion+.08*cos(stride)
  tail.rotation.z=.12*sin(stride)
  for(const {upper,lower,hoof,front,s} of legs){
   // Four beats at a walk, diagonal pairs at a trot, staggered pairs at a gallop.
   const diagonal=front===(s>0)?0:PI
   const offset=lerp(diagonal+(front?0:PI/2)*(1-trot),front?(s>0?0:.66):(s>0?PI:PI+.64),gallop)
   const u=stride+offset
   const reach=motion*(.28+.1*trot+.17*gallop)*cos(u)
   const lift=motion*(.11+.075*trot+.12*gallop)*Math.max(0,sin(u))
   const down=1.198+bob-lift,sign=front?1:-1
   const bend=Math.acos(clamp((down*down+reach*reach-.636**2-.586**2)/(2*.636*.586),-1,1))
   upper.rotation.x=Math.atan2(reach,down)+sign*Math.atan2(.586*sin(bend),.636+.586*cos(bend))
   lower.rotation.x=-sign*bend
   hoof.rotation.x=-upper.rotation.x-lower.rotation.x-trunk.rotation.x
  }
  const rise=smoothstep(mount,.1,.6),settle=smoothstep(mount,.55,1)
  const slide=smoothstep(mount,.16,.9),swing=sin(PI*mount)
  seat.position.set(lerp(-.84,0,slide),lerp(-.4,.522,rise)+.157*swing,-.013)
  torso.rotation.z=-.16*swing
  torso.rotation.x=-.22*swing-.06*motion-.42*slope
  seat.rotation.y=turn*.06
  for(const {s,hand,leg,upper,lower} of arms){
   const {shoe,thigh,calf}=leg
   const foot=s<0?smoothstep(mount,0,.25):settle
   shoe.position.set(lerp(-.84+.128*s,.39*s,foot),lerp(-1.27,-.295,foot),-.07)
   if(s>0){
    shoe.position.y+=1.79*swing
    shoe.position.z+=.86*swing
    shoe.position.x+=.48*swing
   }
   point.copy(seat.position)
   point.x+=.12*s
   knee.lerpVectors(point,shoe.position,.52)
   knee.x+=.124*s*slide
   knee.z-=.24*slide
   thigh(point,knee)
   calf(knee,shoe.position)
   point.set(.201*s,.49,0).applyQuaternion(torso.quaternion).add(seat.position)
   hand.position.set(lerp(-.61+.105*s,.14*s,slide),lerp(.13,.72,slide)+.09*swing,lerp(-.31,-.364,slide))
   knee.lerpVectors(point,hand.position,.48)
   knee.y-=.15
   knee.x+=.038*s
   upper(point,knee)
   lower(knee,hand.position)
  }
  if(riderModel){
   const height=lerp(0,-.38,rise)+.33*swing+bob*slide
   seat.position.set(-.84*(1-slide),height-bob-.028,-.1*slide)
   seat.rotation.z=-.16*swing
   seat.rotation.x=-.22*swing-.06*motion-.42*slope
   riderModel.pose(0,'idle',stride/(2*PI),'ride',0,slide)
   riderModel.finish(1)
  }
  if(!mountModel)arms.forEach(reins)
 }
 function showRider(show){
  if(rider.visible===show)return
  rider.visible=show
  if(!show&&mountModel){
   mountModel.pose(0,'idle',0)
   mountModel.finish(1)
  }
  if(!mountModel)arms.forEach(reins)
 }
 animate(0,0,0,0,0,0,0)
 return {body,paint,animate,showRider,rider}
}

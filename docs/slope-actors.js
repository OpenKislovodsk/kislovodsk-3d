import * as T from './three.module.min.js'
import {kit,traveller} from './travellers.js?v=2129'
import {character,hikerModel} from './characters.js?v=21323'
import {jointAt} from './people.js?v=21323'

const jackets=[0xed582f,0x238ac6,0xf5bd27,0x18a188,0x8245ac]
const dark=0x172331,light=0xf6f5eb,metal=0x899da8
const {sin,cos,PI}=Math

// Лыжи и доска идут по касательной к склону. Корпус и руки
// поворачиваются отдельно, когда спортсмен переносит вес на кант.
function snowSport(kind,index){
 const {root,joint,box,oval,rod,finish}=kit()
 const coat=jackets[index%jackets.length],board=kind==='board'
 const torso=joint(root,0,.79,0)
 const facing=board?(index%2?1:-1)*PI/2:0
 torso.rotation.y=facing
 const arms=[]
 if(board){
  box(root,coat,0,.038,0,.33,.055,1.56)
  for(const s of [-1,1]){
   box(root,light,0,.04,s*.44,.338,.056,.095)
   oval(root,coat,0,.073,s*.76,.165,.042,.16)
  }
 }else{
  for(const s of [-1,1]){
   box(root,coat,s*.16,.025,0,.106,.045,1.7)
   box(root,light,s*.16,.065,-.91,.105,.042,.2,.37)
   box(root,dark,s*.16,.073,0,.12,.06,.39)
  }
 }
  for(const side of [-1,1]){
  const foot=board?[0,.13,side*.31]:[side*.16,.14,0]
  const knee=board?[.14,.49,side*.26]:[side*.16,.51,-.19]
  const seat=board?[0,.79,side*.11]:[side*.11,.79,0]
  rod(root,dark,seat,knee,.108,.09)
  rod(root,dark,knee,foot,.09,.073)
  box(root,0x303740,foot[0],foot[1],foot[2]-.035,.16,.16,.27,0,facing)
  const arm=joint(torso,side*.2,.48,0)
  arms.push(arm)
  const elbow=[side*.12,-.23,-.03],hand=[side*.14,-.34,-.31]
  rod(arm,coat,[0,0,0],elbow,.084,.067)
  rod(arm,coat,elbow,hand,.071,.058)
  oval(arm,dark,...hand,.063,.069,.069)
  if(!board){
   rod(arm,metal,hand,[side*.28,-1.22,.62],.012)
   oval(arm,dark,side*.27,-1.14,.53,.054,.014,.05)
  }
 }
 oval(torso,coat,0,.29,0,.248,.35,.168)
 box(torso,light,0,.32,-.151,.32,.034,.022)
 box(torso,dark,0,.24,.164,.304,.39,.15)
 box(torso,coat,0,.28,.25,.21,.24,.035)
 const head=joint(torso,0,.67,-.02)
 head.rotation.y=-facing*.78
 oval(head,0xb47151,0,.04,0,.125,.143,.132)
 oval(head,dark,0,.12,.012,.15,.132,.16)
 oval(head,coat,0,.131,.01,.152,.105,.162)
 oval(head,0x21455a,0,.048,-.113,.137,.064,.054)
 box(head,0x8ecae2,0,.052,-.165,.164,.045,.016)
 const body=finish()
 return {body,animate(t,turn){
  torso.rotation.x=.27+.036*sin(t*3)
  torso.rotation.z=turn*(board?.16:.24)
  for(let i=0;i<arms.length;i++){
   arms[i].rotation.z=(i?1:-1)*(board?.94:.13)
   arms[i].rotation.x=.06+.13*sin(t*2+i*PI)
  }
 }}
}

// A visitor from the shared cast who raises a camera from time to time.
function guest(asset,index){
 const {mesh,paint,pose,finish}=character(asset),body=new T.Group(),camera=new T.Group()
 const material=new T.MeshLambertMaterial({color:0x202529})
 camera.add(new T.Mesh(new T.BoxGeometry(.14,.095,.07),material),new T.Mesh(new T.CylinderGeometry(.036,.04,.1,12).rotateX(PI/2).translate(0,0,-.08),material))
 mesh.rotation.y=PI
 mesh.setColorAt(0,new T.Color([0xe06b3a,0x3b8fc4,0xe0b53a][index%3]))
 body.add(mesh,camera)
 const high=[jointAt(asset,'photo',0,9),jointAt(asset,'photo',0,13)],low=[jointAt(asset,'camera',0,9),jointAt(asset,'camera',0,13)]
 const middle=p=>new T.Vector3(-(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2+.05,-(p[0][2]+p[1][2])/2-.07),a=middle(low),b=middle(high)
 return {body,paint,animate(t){
  const lift=T.MathUtils.smoothstep(sin(t*.76),-.46,.33)
  pose(0,'camera',t*.12,'photo',t*.12,lift)
  camera.position.copy(a).lerp(b,lift)
  finish(1)
 }}
}

function photographer(index){
 const {root,joint,rod,oval,box,finish}=kit()
 const coat=jackets[index%jackets.length]
 const head=joint(root,0,1.63,0)
 const camera=joint(root,0,1.41,-.32)
 oval(root,coat,0,1.17,0,.242,.376,.162)
 oval(head,0xc58b67,0,0,0,.122,.16,.134)
 oval(head,0x50352a,0,.09,.013,.134,.102,.145)
 box(camera,dark,0,0,0,.265,.155,.16)
 rod(camera,dark,[0,0,-.06],[0,0,-.215],.069)
 rod(camera,0x50a1bf,[0,0,-.214],[0,0,-.219],.052)
 const hands=[]
 for(const side of [-1,1]){
  rod(root,dark,[side*.108,.93,0],[side*.135,.1,.04],.107,.079)
  box(root,dark,side*.135,.09,-.014,.15,.17,.28)
  const arm=joint(root,side*.2,1.38,0)
  rod(arm,coat,[0,0,0],[side*.075,-.25,-.108],.088,.069)
  rod(arm,coat,[side*.075,-.25,-.108],[-side*.067,.02,-.31],.07,.055)
  oval(arm,0xc58b67,-side*.067,.02,-.31,.056,.055,.057)
  hands.push(arm)
 }
 return {body:finish(),animate(t){
  const lift=T.MathUtils.smoothstep(sin(t*.76),-.46,.33)
  camera.position.y=1.36+.25*lift
  head.rotation.x=-.32*(1-lift)
  for(const arm of hands)arm.rotation.x=.1+.71*lift
 }}
}

export function slopeActor(kind,index,hiker){
 if(kind==='hike'&&hiker){
  const model=hikerModel(hiker[index%hiker.length])
  return {body:model.body,paint:model.paint,animate(t,turn,dt,travel){model.animate(dt,turn,0,0,travel,dt?3.6*travel/dt:0)}}
 }
 if(kind==='photo')return hiker?guest(hiker[index%hiker.length],index):photographer(index)
 if(kind==='hike'||kind==='bike'){
  const model=traveller(kind==='bike'?'bike':'walk',undefined,index)
  let phase=0
  return {body:model.body,paint:model.paint,animate(t,turn,dt,travel){
   phase+=travel*(kind==='bike'?2.5:5)
   model.animate(dt,turn,phase,0,travel)
  }}
 }
 return snowSport(kind,index)
}

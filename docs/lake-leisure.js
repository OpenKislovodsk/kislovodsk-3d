import * as T from './three.module.min.js'
import {lakeCinema} from './lake-cinema.js?v=21323'
import {lakePeople} from './lake-people.js?v=21323'

const {sin,cos,PI,atan2,hypot}=Math
const white=0xfffcf2,steel=0x57616b,dark=0x263847
const hullColors=[0xf3b546,0xe4533c,0x46a7bb,0xe99547,0x51b7af,0xe25a53]

// A molded shell with a tapered bow, a raised lip and a cutout above
// each float. The hull, fittings and pedal housing are one draw per boat.
function boatBody(color){
 const positions=[],rgb=[],indices=[]
 function part(geometry,paint,x,y,z){
  const offset=positions.length/3
  const a=geometry.attributes.position
  const tint=new T.Color(paint)
  for(let i=0;i<a.count;i++){
   positions.push(a.getX(i)+x,a.getY(i)+y,a.getZ(i)+z)
   rgb.push(tint.r,tint.g,tint.b)
  }
  for(const index of geometry.index.array)indices.push(offset+index)
 }
 function box(x,y,z,w,h,d,paint,tilt=0){
  part(new T.BoxGeometry(w,h,d).rotateX(tilt),paint,x,y,z)
 }
 function beam(x,y,z,r,length,paint,axis='y'){
  const g=new T.CylinderGeometry(r,r,length,10)
  if(axis==='x')g.rotateZ(PI/2)
  if(axis==='z')g.rotateX(PI/2)
  part(g,paint,x,y,z)
 }
 for(const side of [-1,1]){
  const rings=[
   [-1.76,.05,.15,.36],[-1.62,.28,-.09,.39],[-1.1,.35,-.13,.4],
   [.66,.36,-.13,.42],[1.42,.32,-.08,.47],[1.85,.2,.06,.52],[2,.035,.38,.53]
  ]
  const start=positions.length/3
  const rim=new T.Color(color)
  for(const [z,w,low,high] of rings){
   for(let j=0;j<12;j++){
    const a=2*PI*j/12
    positions.push(side*.68+w*cos(a),(low+high)/2+(high-low)*sin(a)/2,z)
    if(j!==3)rgb.push(rim.r,rim.g,rim.b)
    else rgb.push(1,1,1)
   }
  }
  for(let i=1;i<rings.length;i++)for(let j=0;j<12;j++){
   const a=start+(i-1)*12+j,b=start+(i-1)*12+(j+1)%12
   indices.push(a,b,a+12,b,b+12,a+12)
  }
  const x=side*.42
  box(x,.48,-.24,.72,.15,.71,white)
  box(x,.75,-.62,.69,.55,.13,white,-.18)
  box(x,.82,-.55,.51,.37,.05,color,-.18)
  box(x,.435,.88,.67,.08,1.17,0xd5dadd)
  for(const dx of [-.12,.12])box(x+dx,.47,.96,.15,.06,.26,dark)
  beam(side*.93,.55,.18,.019,2.66,steel,'z')
  for(const z of [-1.15,.15,1.51])beam(side*.93,.45,z,.018,.2,steel)
  beam(side*.94,.31,-1.37,.08,.12,dark,'x')
  box(side*.63,.49,-1.38,.45,.08,.36,white)
 }
 box(0,.33,-.13,1.72,.21,2.86,white)
 box(0,.63,.77,.16,.45,.81,color)
 box(0,.61,-.05,.14,.12,.77,dark)
 beam(0,.72,.44,.03,.48,steel)
 beam(0,.99,.44,.04,.33,steel,'x')
 box(0,.5,1.46,1.35,.12,.44,color,.1)
 box(0,.2,-1.58,.17,.49,.24,dark)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

function makeFleet(scene){
 const fleet=new T.Group()
 fleet.visible=false
 fleet.name='Старое озеро · катамараны'
 scene.add(fleet)
 const hull=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const wake=new T.MeshBasicMaterial({color:0xd6f7ec,transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide})
 const foam=new T.BufferGeometry()
 foam.setAttribute('position',new T.Float32BufferAttribute([
  -.97,.018,-1.64,-.84,.018,-1.64,-2.04,.018,-5.95,
  .97,.018,-1.64,.84,.018,-1.64,2.04,.018,-5.95
 ],3))
 const boats=hullColors.map((paint,i)=>{
  const boat=new T.Group()
  boat.name='Катамаран '+(i+1)
  const shell=new T.Mesh(boatBody(paint),hull)
  const trail=new T.Mesh(foam,wake)
  boat.add(shell,trail)
  trail.name='Кильватер'
  fleet.add(boat)
  return boat
 })
 return {fleet,boats}
}

const trips=[
 [-2225,-1474,29,38,.016],[-2168,-1553,31,47,.012],
 [-2233,-1372,26,32,.017],[-2201,-1625,37,27,.013]
]

function stageShow(scene,level){
 const stage=new T.Group()
 stage.visible=false
 stage.position.set(-2105,level,-1433)
 stage.rotation.y=1.15
 scene.add(stage)
 const cinema=lakeCinema(stage)
 const gold=new T.MeshBasicMaterial({color:0xffbb42})
 const fork=new T.Group()
 fork.position.set(.35,2.92,-12.9)
 stage.add(fork)
 function staff(x,y,h){
  const part=new T.Mesh(new T.CylinderGeometry(.033,.033,h,8),gold)
  part.position.set(x,y,0)
  fork.add(part)
 }
 staff(0,.1,2.1)
 for(const side of [-1,1])staff(side*.21,.85,.57)
 const cross=new T.Mesh(new T.BoxGeometry(.46,.067,.07),gold)
 cross.position.y=.585
 fork.add(cross)
 const lamps=[]
 for(let i=0;i<9;i++){
  const lamp=new T.Mesh(new T.SphereGeometry(.18,8,6),new T.MeshBasicMaterial({color:0xffe8b0}))
  lamp.position.set((i-4)*3.15,7.5,-14.65)
  stage.add(lamp)
  lamps.push(lamp)
 }
 function update(t,event,near){
  cinema(t,event,near)
  fork.visible=event==='neptune'
  if(fork.visible)fork.position.x=.35+.52*sin(t*.82+2)
  for(const [i,lamp] of lamps.entries()){
   lamp.visible=event!=='quiet'
   if(lamp.visible)lamp.material.color.setHSL(.57+.18*sin(t*1.65+i*.47),.92,.77)
  }
 }
 return {stage,update}
}

export function lakeLeisure(scene,level){
 const {fleet,boats}=makeFleet(scene)
 const {stage,update:show}=stageShow(scene,level)
 const people=lakePeople(scene,level,stage,boats)
 let last=-1,state='',present=false
 return function update(t,season,hour,camera,enabled){
  const summer=season==='summer'
  const event=!summer||hour<11||hour>=22?'quiet':hour<14?'neptune':hour<18?'concert':'film'
  const near=hypot(camera.x+2184,camera.z+1482)<950&&camera.y<600
  const active=summer&&hour>6&&hour<19
  fleet.visible=near&&season!=='winter'
  stage.visible=near
  if(!near){
   if(present)people(t,false,summer,event,hour,camera)
   present=false
   return
  }
  present=true
  show(t,event,camera.distanceTo(stage.position)<380)
  const now=Math.floor(t*18)
  const key=season+event+enabled+active
  if(now===last&&state===key)return
  last=now
  state=key
  for(const [i,boat] of boats.entries()){
   const moving=active&&i<trips.length
   if(moving){
    const [cx,cz,w,d,speed]=trips[i],a=t*speed+i*1.66
    boat.position.set(cx+w*sin(a),level+.038*sin(t*1.8+i),cz+d*cos(a))
    boat.rotation.set(.016*sin(t+i),atan2(w*cos(a),-d*sin(a)),.029*sin(t*1.55+i),'YXZ')
   }else{
    boat.position.set(-2270.5,level,-1550+i*5.4)
    boat.rotation.set(0,PI/2,0)
   }
   boat.getObjectByName('Кильватер').visible=moving
  }
  people(t,enabled,summer,event,hour,camera)
 }
}

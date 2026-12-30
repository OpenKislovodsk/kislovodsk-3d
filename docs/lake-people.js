import * as T from './three.module.min.js'
import {readAsset} from './asset-store.js?v=2129'
import {character,loadCharacter} from './characters.js?v=2'
import {crowd,decodeWalks} from './walkers.js?v=3'

const {sin,cos,PI}=Math
const typesForWalk=[0,1,3,5,6,7]
const palette=[0x457c95,0xc35c45,0xede4d0,0x629174,0xecba45,0x854b65]
const skin=[0xd4a17b,0xe5b38a,0xc38d68,0xe8bc91]
const hair=[0x422e24,0x50372a,0x2d2322,0x9d7856]
const colors=(n,top)=>[skin[n%4],top,0x2c3850,hair[n%4],0x2a2329,0x3e3936,0xf5f0e7,0xd4ab76]

// Reuse the city's human meshes. Fold the legs around the seat or lay the
// body flat in the water. Keep the facial features above the waterline.
function figure(model,n,pose,frame,top){
 const {n:count,indices,poses,slots}=model
 const positions=new Float32Array(count*3),rgb=new Float32Array(count*3)
 const color=colors(n,top).map(value=>new T.Color(value))
 const source=poses[frame]
 for(let i=0;i<count;i++){
  const k=i*3
  const x=source[k]*.000057
  let y=source[k+1]*.000057,z=source[k+2]*.000057
  if(pose==='seated'){
   const thigh=Math.max(0,.88-y)
   y-=.88
   z+=Math.min(.41,thigh)
   y+=Math.min(.41,thigh)
   if(thigh>.41)z-=.17*(thigh-.41)
  }else if(pose==='swim'){
   const low=Math.max(0,1.4-y)
   z-=low*.87
   y=y-1.39+low*.87
   if(Math.abs(x)>.19&&slots[i]===0){
    const arm=Math.max(0,Math.min(1,(1.36-source[k+1]*.000057)*1.7))
    const stroke=frame*PI/10+(x>0?PI:0)
    z+=arm*(.51+.45*cos(stroke))
    y+=arm*(.18+.19*sin(stroke))
   }
  }
  positions.set([x,y,z],k)
  color[slots[i]].toArray(rgb,k)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.BufferAttribute(rgb,3))
 geometry.setIndex(new T.BufferAttribute(indices,1))
 geometry.computeVertexNormals()
 return geometry
}

function accessory(actor,index){
 const tool=new T.Group()
 tool.position.set(0,1.03,.19)
 actor.add(tool)
 const wood=new T.MeshLambertMaterial({color:0xb47137})
 const black=new T.MeshLambertMaterial({color:0x242732})
 function piece(geo,paint,x,y,z){
  const mesh=new T.Mesh(geo,paint)
  mesh.position.set(x,y,z)
  tool.add(mesh)
 }
 if(index===2){
  piece(new T.CylinderGeometry(.016,.016,1.46,8),black,0,-.3,.2)
  piece(new T.CylinderGeometry(.044,.033,.18,8).rotateX(1.1),black,0,.44,.13)
  piece(new T.SphereGeometry(.056,8,6),black,0,.47,.06)
 }else{
  tool.rotation.z=index<2?.62:-.62
  piece(new T.SphereGeometry(.21,12,8).scale(.86,1.12,.27),wood,0,-.1,0)
  piece(new T.SphereGeometry(.16,12,8).scale(.88,1,.28),wood,0,.1,0)
  piece(new T.BoxGeometry(.075,.57,.055),black,0,.42,0)
  piece(new T.BoxGeometry(.086,.12,.075),wood,0,.725,0)
  piece(new T.CylinderGeometry(.051,.051,.016,12).rotateX(PI/2),black,0,.02,.053)
 }
 return tool
}

export function lakePeople(scene,level,stage,boats){
 const group=new T.Group()
 group.visible=false
 group.name='Старое озеро · отдыхающие'
 scene.add(group)
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 let walkers,swimmers=[],models,performers=[],audience=[]
 const mobile=typeof navigator!=='undefined'&&navigator.maxTouchPoints>0
 const pose=new T.Object3D(),tint=new T.Color(),crew=[],tools=[]
 let hikers
 function setup(data){
  models=data
  walkers=crowd(group,mobile,models)
  function visitor(parent,n,pose,x,y,z,yaw,top=palette[n%6]){
   const model=models[typesForWalk[n%typesForWalk.length]]
   const mesh=new T.Mesh(figure(model,n,pose,0,top),material)
   mesh.position.set(x,y,z)
   mesh.rotation.y=yaw
   parent.add(mesh)
   return mesh
  }
  for(const [i,boat] of boats.entries()){
   const riders=new T.Group()
   boat.add(riders)
   for(const side of [-1,1]){
    const n=2*i+(side===1?1:0)
    visitor(riders,n,'seated',side*.42,.56,-.24,0,side===1?0xf0752e:0xffbf37)
   }
   riders.name='Экипаж'
   crew.push(riders)
  }
  const rows=mobile?4:7
  for(let row=0;row<rows;row++)for(let k=0;k<10;k++){
   const n=row*10+k
   if((n*5+3)%11<2)continue
   const x=(k-4.5)*3.65+sin(n)*.62
   const z=4+row*1.19
   const y=1.735+row*.44
   audience.push(visitor(stage,n,'seated',x,y,z-.24,PI+.02*sin(n)))
  }
  for(let k=0;k<5;k++){
   const actor=visitor(stage,k+1,'standing',(k-2)*4.15,1.94,-13.2,0)
   performers.push(actor)
   tools.push(accessory(actor,k))
  }
  for(let i=0;i<4;i++){
   const mesh=visitor(group,i+1,'swim',-2260,level,-1533,0)
   const frames=[mesh.geometry]
   for(let frame=1;frame<10;frame++)frames.push(figure(models[typesForWalk[(i+1)%6]],i+1,'swim',frame*2,palette[(i+1)%6]))
   swimmers.push({mesh,frames})
  }
 }
 let started=false
 return function update(t,show,summer,event,hour,camera){
  if(!started&&show&&typeof window!=='undefined'){
   started=true
   loadCharacter('hiker').then(asset=>{
    if(!asset)return
    hikers=character(asset,4)
    hikers.finish(0)
    group.add(hikers.mesh)
   })
   readAsset(new URL('./walk.bin?v=1',import.meta.url))
    .then(bytes=>setup(decodeWalks(bytes))).catch(error=>console.warn('Старое озеро',error))
  }
  group.visible=show
  if(!models)return
  if(!show){
   for(const figure of audience)figure.visible=false
   for(const figure of performers)figure.visible=false
   for(const riders of crew)riders.visible=false
   return
  }
  const shore=hour>6&&hour<22.5
  const water=shore&&summer&&hour<19
  const watching=event!=='quiet'&&camera.distanceTo(stage.position)<220
  for(const [i,mesh] of audience.entries()){
   mesh.visible=watching
   if(watching)mesh.rotation.z=.018*sin(t*1.7+i)
  }
  for(const [i,mesh] of performers.entries()){
   mesh.visible=watching&&event!=='film'
   if(mesh.visible){
    tools[i].visible=event==='concert'
    mesh.rotation.z=.065*sin(t*2.9+i)
    mesh.position.x=(i-2)*4.15+.52*sin(t*.82+i)
    mesh.position.y=1.94+.045*Math.max(0,sin(t*3+i))
   }
  }
  for(const [i,boat] of boats.entries())crew[i].visible=water&&boat.getObjectByName('Кильватер').visible&&camera.distanceTo(boat.position)<175
  for(const [i,{mesh,frames}] of swimmers.entries()){
   mesh.visible=water
   if(!water)continue
   const angle=t*.074+i*PI*.5
   mesh.position.set(-2255+sin(angle)*9,level+.04*sin(t*3+i),-1525+i*21+cos(angle)*7)
   mesh.rotation.y=Math.atan2(9*cos(angle),-7*sin(angle))
   mesh.geometry=frames[Math.floor(t*8+i*3)%frames.length]
  }
  let count=0
  if(shore)for(let i=0;i<8;i++){
   const z=-1660+i*41+17*sin(t*.065+i)
   const x=-2311-(z+1495)*.037
   const yaw=cos(t*.065+i)>0?0:PI
   if(hikers&&count<4&&Math.hypot(camera.x-x,camera.z-z)<30){
    pose.position.set(x,level+1.01,z)
    pose.rotation.y=yaw
    pose.updateMatrix()
    hikers.mesh.setMatrixAt(count,pose.matrix)
    hikers.mesh.setColorAt(count,tint.setHex(i%2?0xf7ffef:0xe9e1d7))
    hikers.pose(count,'walk',t*.75+i*.13)
    count++
    continue
   }
   const top=summer?palette[i%6]:[0x3e5772,0x7f5f52,0x2c374c,0x964a3d][i%4]
   walkers.draw({x,y:level+1.01,z,yaw,seed:i},typesForWalk[i%6],top,0x283746,skin[i%4],hair[i%4],0x423f36,1,t*.95+i*.13,0,0)
  }
  walkers.finish()
  hikers?.finish(count)
 }
}

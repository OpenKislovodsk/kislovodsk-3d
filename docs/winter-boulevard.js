import * as T from './three.module.min.js'
const {sin,cos,PI}=Math
const tau=2*PI

// The city's 15 m tree stands on the fountain deck, with a canopy of
// lights radiating from the star to the outer edge of the basin.
export function winterBoulevard(scene,y){
 const group=new T.Group()
 group.name='Новогодняя ёлка · Курортный бульвар'
 group.position.set(-190,y,-278)
 scene.add(group)
 const wood=new T.MeshLambertMaterial({color:0x47332d})
 const red=new T.MeshLambertMaterial({color:0x762039})
 const gold=new T.MeshBasicMaterial({color:0xffd984})
 const warm=new T.MeshBasicMaterial({color:0xffdc8e})
 const tmp=new T.Object3D(),tint=new T.Color()
 function solid(geometry,material,h){
  const part=new T.Mesh(geometry,material)
  part.position.y=h
  group.add(part)
  return part
 }
 function batch(geometry,material,n){
  const part=new T.InstancedMesh(geometry,material,n)
  part.count=0
  group.add(part)
  return part
 }
 function put(mesh,x,h,z,w,b,d,a,paint){
  tmp.position.set(x,h,z);tmp.rotation.set(0,a,0)
  tmp.scale.set(w,b,d);tmp.updateMatrix()
  mesh.setMatrixAt(mesh.count,tmp.matrix)
  if(paint)mesh.setColorAt(mesh.count,tint.set(paint))
  mesh.count++
 }
 solid(new T.CylinderGeometry(10.52,10.52,.19,96),red,.76)
 solid(new T.CylinderGeometry(10.58,10.58,1.54,96,1,true),red,.02)
 red.side=T.DoubleSide
 solid(new T.CylinderGeometry(.32,.45,3.8,16),wood,1.9)
 for(const h of [-.67,.71])solid(new T.TorusGeometry(10.6,.03,5,96).rotateX(PI/2),gold,h)
 const band=batch(new T.BoxGeometry(),gold,192)
 for(let i=0;i<96;i++){
  const a=tau*i/96
  for(const y of [-.5,.56])put(band,10.6*sin(a),y,10.6*cos(a),.12,.045,.05,a)
 }
 const needles=batch(new T.ConeGeometry(1,1,8),new T.MeshLambertMaterial(),384)
 const ornaments=batch(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:.34,metalness:.48}),220)
 for(let i=0;i<16;i++){
  const h=2.37+i*.75,r=(14.36-h)*.34
  solid(new T.ConeGeometry(r*.94,Math.min(4,15-h),28),new T.MeshLambertMaterial({color:0x0d4632}),h+Math.min(4,15-h)/2)
  for(let j=0;j<24;j++){
   const a=tau*j/24+i*.32
   const size=.59+r*.2
   put(needles,r*.85*sin(a),h+.46,r*.85*cos(a),size*.58,1.54,size*.48,a,j%2?0x10442e:0x1a583a)
   if((j+i)%2===0){
    const s=.11+.05*sin(i*7+j)
    put(ornaments,(r+.14)*sin(a),h+.48,(r+.14)*cos(a),s,s,s,a,[0xab2133,0xffc362,0xccd3d8][(j+i*2)%3])
   }
  }
 }
 const star=new T.Shape()
 for(let j=0;j<16;j++){
  const a=PI*j/8,r=j%2?.25:j%4?.61:.86
  if(j)star.lineTo(r*sin(a),r*cos(a))
  else star.moveTo(0,r)
 }
 star.closePath()
 const crown=solid(new T.ExtrudeGeometry(star,{depth:.11,bevelEnabled:false}),gold,14.48)
 crown.rotation.y=-.67
 const lights=batch(new T.OctahedronGeometry(1),warm,3600)
 for(let j=0;j<64;j++){
  const a=j*tau/64
  for(let i=0;i<51;i++){
   const u=(i+1)/52,r=.25+10.25*u
   const h=14.2-10*u-2.8*sin(PI*u)
   const x=r*sin(a),z=r*cos(a)
   const s=.033+.011*sin(j*7+i*5)
   put(lights,x,h,z,s,s,s,0)
  }
 }
 for(let i=0;i<288;i++){
  const a=i*.95,h=2.2+i*.041,r=(14.4-h)*.34+.25
  put(lights,r*sin(a),h,r*cos(a),.063,.063,.063,0)
 }
 // A pair of gold greetings on the curved front and rear of the plinth.
 if(typeof document!=='undefined'){
  const canvas=document.createElement('canvas')
  canvas.width=768;canvas.height=98
  const ctx=canvas.getContext('2d')
  ctx.font='italic 700 76px Georgia';ctx.textAlign='center'
  ctx.fillStyle='#ffda8a';ctx.fillText('С Новым годом!',384,76)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const label=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
  for(const angle of [-1.57,1.57]){
   const part=solid(new T.CylinderGeometry(10.62,10.62,1.16,36,1,true,-.48,.96),label,.07)
   part.rotation.y=angle
  }
 }
 const halo=solid(new T.SphereGeometry(.26,12,8),warm,14.53)
 return (winter,night,near,time)=>{
  group.visible=winter&&near
  if(!group.visible)return
  lights.visible=halo.visible=night>.05
  warm.color.setRGB(1,.67,.32).multiplyScalar((.86+.18*cos(time*1.4))*night*2.5)
  gold.color.setRGB(1,.64,.26).multiplyScalar(.7+1.34*night)
 }
}

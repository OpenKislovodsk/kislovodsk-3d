import * as T from './three.module.min.js'

// OpenStreetMap way 1593992928, from the Gastello slope to the dam.
export const zipStart=[-2070.71,-1081.33]
export const zipEnd=[-2251.38,-1769.26]
const dx=zipEnd[0]-zipStart[0],dz=zipEnd[1]-zipStart[1]
const span=Math.hypot(dx,dz),yaw=Math.atan2(dx,dz),sideX=dz/span,sideZ=-dx/span
const steel='#414951',beam='#5d5d61',boards='#b48a63',cable='#4b4d51'
const lanes=[{shift:-1.35,lift:0},{shift:1.35,lift:0},{shift:3.85,lift:.82}]

export function zipTreeClear(x,z){
 if(x< -2270||x> -2055||z< -1782||z> -1068)return false
 const u=x-zipStart[0],v=z-zipStart[1],s=(u*dx+v*dz)/span
 const side=u*sideX+v*sideZ
 return (s> -9&&s<132||s>span-30&&s<span+8)&&side> -7.5&&side<9.5
}

export function zipProfile(ground){
 const top=ground(...zipStart)+4.2,bottom=ground(...zipEnd)+4.35
 return (t,i)=>{
  const {shift,lift}=lanes[i]
  return [
   zipStart[0]+t*dx+shift*sideX,
   top+(bottom-top)*t-(i===2?7.3:9.6)*4*t*(1-t)+lift,
   zipStart[1]+t*dz+shift*sideZ
  ]
 }
}

function station(art,ground,location,upper){
 const [x,z]=location,y=ground(x,z)
 const rotate=Math.atan2(dz,dx)-Math.PI/2,f=art.place(x,y-.05,z,rotate)
 const width=10.4,length=upper?7.5:9.7,raise=upper?1.88:1.3
 f.box(.85,raise-.124,0,width,.25,length,boards)
 for(let row=0;row<Math.ceil(length/.25);row++){
  const v=-length/2+(row+.5)*.25
  f.box(.85,raise+.014,v,width,.034,.236,row%5===0?'#9b795a':boards)
 }
 for(const w of [-length/2+.24,length/2-.24])for(const u of [-4.06,5.75]){
  const [a,,b]=f.world(u,0,w)
  const base=ground(a,b)-y
  const topW=w>0?4.65:raise+.98
  f.rod(u,base-.17,w,u,topW,w,.165,steel)
  f.rod(u,base+.05,w,-u*.72,raise-.18,w,.108,beam)
 }
 f.rod(-4.24,4.35,.17,6.12,4.35,.17,.22,steel)
 for(const [a,b] of [[-4.24,-3.65],[6.02,5.75]]){
  for(const z of [-2.4,.15,2.4])f.rod(a,raise,z,b,4.35,.17,.107,steel)
 }
 for(const u of [-1.35,1.35,3.85]){
  f.box(u,4.33+(u>3?.82:0),.19,.385,.30,.34,steel)
  for(const v of [-1.8,-.4,1.15])f.box(u,raise+.035,v,.89,.036,.10,'#ddd8c9')
 }
 const steps=upper?10:7
 for(let i=0;i<steps;i++){
  const v=-length/2-(i+.55)*.32,h=raise*(1-i/steps)
  f.box(-2.16,h-.09,v,1.78,.16,.34,boards)
 }
 for(const u of [-3.02,-1.30]){
  f.rod(u,raise+.89,-length/2,u,.88,-length/2-steps*.32,.085,steel)
  for(let i=0;i<=steps;i+=3){
   const z=-length/2-i*.32,h=raise*(1-i/steps)
   f.rod(u,h,z,u,h+.91,z,.075,steel)
  }
 }
 for(const u of [-4.29,6]){
  const a=-length/2,b=length/2
  f.rod(u,raise+.93,a,u,raise+.93,b,.086,steel)
  f.rod(u,raise+.47,a,u,raise+.47,b,.056,steel)
  for(let i=0;i<=5;i++){
   const w=a+(b-a)*i/5
   f.rod(u,raise,w,u,raise+.96,w,.069,steel)
  }
 }
 f.box(.94,raise+1.23,-length/2+.12,3.12,.41,.13,steel)
 f.sign(.94,raise+1.23,-length/2+.192,2.99,.34,upper?'Зиплайн · старт':'Зиплайн · финиш','#e9e6d9',steel,true)
}

export function lakeZipline(scene,art,ground){
 const point=zipProfile(ground)
 art.level('land',1900)
 station(art,ground,zipStart,true)
 station(art,ground,zipEnd,false)
 const world=art.place(0,0,0)
 for(let i=0;i<lanes.length;i++){
  for(let j=0;j<56;j++){
   world.rod(...point(j/56,i),...point((j+1)/56,i),i===2?.077:.105,cable)
  }
 }
 art.level('land')
 const group=new T.Group()
 group.name='Старое озеро · зиплайн'
 scene.add(group)
 const geometry=new T.SphereGeometry(.5,8,7)
 const equipment=new T.MeshStandardMaterial({color:'#35383d',roughness:.7})
 const skin=new T.MeshStandardMaterial({color:'#b9896a',roughness:.9})
 const kits=['#d9a137','#4d83a4','#bb6151'].map(color=>new T.MeshStandardMaterial({color,roughness:.85}))
 function part(parent,material,x,y,z,w,h,d,angle=0){
  const m=new T.Mesh(geometry,material)
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.x=angle;parent.add(m)
 }
 const riders=kits.map((kit,i)=>{
  const h=new T.Group()
  h.rotation.y=i===2?yaw+Math.PI:yaw
  part(h,equipment,0,-.52,0,.051,.90,.056)
  part(h,kit,0,-1.45,.02,.36,.56,.27,-.32)
  part(h,skin,0,-1.08,.087,.19,.23,.19)
  part(h,equipment,0,-.996,.087,.233,.151,.22)
  for(const s of [-1,1]){
   part(h,kit,s*.186,-1.31,.054,.107,.52,.109,-.97)
   part(h,equipment,s*.104,-1.77,.16,.17,.44,.173,-.99)
   part(h,equipment,s*.123,-2.04,.291,.143,.36,.157,.41)
  }
  group.add(h)
  return h
 })
 const mx=(zipEnd[0]+zipStart[0])/2,mz=(zipEnd[1]+zipStart[1])/2
 function nearby(camera){
  return Math.hypot(camera.x-mx,camera.z-mz,camera.y+57)<940
 }
 return {
  nearby,
  update(t,camera,enabled){
   group.visible=enabled&&nearby(camera)
   if(!group.visible)return
   for(const [i,rider] of riders.entries()){
    const reverse=i===2
    const elapsed=(t+[8,9.3,96][i])%(reverse?296:87),duration=reverse?270:55
    rider.visible=elapsed<duration
    if(!rider.visible)continue
    const n=elapsed/duration,p=reverse?1-n:n*n*(2-n)
    rider.position.set(...point(p,i))
   }
  }
 }
}

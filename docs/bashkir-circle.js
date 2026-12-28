import * as T from './three.module.min.js'
import {bashkirName,gymSite,runningPosition} from './bashkir-route.js?v=1'

export function bashkirFitness(art,ground){
 const wood='#74543a',cut='#9a7850',steel='#3e5149',rust='#785343'
 const [x,z]=gymSite
 art.level('land',1000)
 const yard=art.place(x,ground(x,z),z,-.36)
 function station(u,w){
  const [a,,b]=yard.world(u,0,w)
  return art.place(a,ground(a,b),b,-.36)
 }
 for(const [u,w,width,top] of [[-5,-3,2.1,2.34],[-2.2,-3,2,1.96],[.6,-2.8,1.8,2.17]]){
  const f=station(u,w)
  for(const s of [-1,1]){
   f.cyl(s*width/2,top*.49,0,.18,top+.18,wood)
   f.cyl(s*width/2,top+.075,0,.182,.05,cut)
  }
  f.rod(-width/2,top,0,width/2,top,0,.041,steel)
 }
 const bars=station(4,1.8)
 for(const w of [-.32,.32]){
  for(const u of [-1.03,1.03])bars.cyl(u,.62,w,.086,1.45,rust)
  bars.rod(-1.28,1.32,w,1.28,1.32,w,.052,steel)
 }
 for(const [u,w,y] of [[-5,2,.34],[-2,3.8,.56],[1.5,2.8,.3]]){
  const f=station(u,w)
  for(const s of [-1,1])f.cyl(s*.98,y*.35,0,.24,y*.92,wood)
  f.part('cyl',0,y,0,.28,2.62,.28,wood,0,Math.PI/2)
  for(const s of [-1,1])f.part('cyl',s*1.314,y,0,.242,.013,.242,cut,0,Math.PI/2)
 }
 const bench=station(-.15,5.7)
 for(const u of [-.79,.79])bench.cyl(u,.18,0,.18,.5,wood)
 for(const w of [-.13,.02,.17])bench.box(0,.438,w,2.1,.063,.135,cut)
 const sign=station(6.6,-2.8)
 for(const u of [-.63,.63])sign.box(u,.76,0,.105,1.72,.1,wood)
 sign.box(0,1.47,0,1.62,.43,.075,cut)
 sign.sign(0,1.47,.042,1.52,.34,bashkirName,'#312a20','#d8bc8a',true)
 art.level('land')
}

// The groups hold one pace so they keep their spacing on the narrow trail.
// Cadence, lane position and clothing vary by athlete.
const packs=[
 [35,3],[163,3],[316,2],[462,3],[602,2],[792,3],[913,2]
]
const pace=3.65
const colours=[0xc84a3b,0x356e9e,0xe29b39,0x34766b,0xc45c84,0xebebe3,0x495567]
const skins=[0xc68866,0xe6b493,0x99624c,0xd4a180]

export function bashkirRunners(scene,ground,compact=false){
 const group=new T.Group()
 group.name='Башкирский круг · спортсмены'
 group.visible=false
 scene.add(group)
 const runners=packs.flatMap(([offset,count],p)=>
  Array.from({length:compact?Math.min(2,count):count},(_,i)=>({
   offset:offset-i*1.78,lane:[-.68,.57,.10][(p+i)%3],
   style:p*3+i,size:.91+((p*3+i)%6)*.031
  })))
 const material=new T.MeshStandardMaterial({roughness:.89})
 function batch(geometry,count){
  const mesh=new T.InstancedMesh(geometry,material,runners.length*count)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  group.add(mesh)
  return mesh
 }
 // Unit-diameter pieces, shared across every athlete.
 const ovals=batch(new T.SphereGeometry(.5,8,6),7)
 const limbs=batch(new T.CylinderGeometry(.42,.5,1,7),8)
 const temp=new T.Object3D(),root=new T.Object3D(),up=new T.Vector3(0,1,0),dir=new T.Vector3()
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),paint=new T.Color()
 let j,k
 function put(batch,i,color){
  temp.updateMatrix()
  temp.matrix.premultiply(root.matrix)
  batch.setMatrixAt(i,temp.matrix)
  batch.setColorAt(i,paint.setHex(color))
 }
 function oval(color,x,y,z,w,h,d,tilt=0){
  temp.position.set(x,y,z);temp.rotation.set(tilt,0,0);temp.scale.set(w,h,d)
  put(ovals,j++,color)
 }
 function link(color,p,q,d){
  dir.subVectors(q,p)
  temp.position.copy(p).lerp(q,.5)
  temp.scale.set(d,dir.length()+.018,d)
  temp.quaternion.setFromUnitVectors(up,dir.normalize())
  put(limbs,k++,color)
 }
 function pose(t,index,{offset,lane,style,size}){
  const phase=Math.PI*2*(t*(1.52+(style%7)*.035)+style*.211)
  const [x,z,yaw]=runningPosition(offset+t*pace,lane+.19*Math.sin(t*.8+style))
  const hip=.88+.072*Math.sin(phase)**2
  const shirt=colours[style%colours.length],skin=skins[style%skins.length]
  const shorts=style%4===0?0x425263:0x282e36,shoe=style%3===0?0xeed678:0xd9d8d1
  root.position.set(x,ground(x,z),z);root.rotation.y=yaw;root.scale.setScalar(size);root.updateMatrix()
  j=index*7;k=index*8
  oval(shorts,0,hip+.015,0,.29,.26,.218)
  oval(shirt,0,hip+.31,.055,.361,.512,.227,.2)
  oval(skin,0,hip+.666,.111,.169,.225,.171,.16)
  oval(style%5===0?0xe8e5de:0x3e3029,0,hip+.737,.102,.177,.106,.177)
  oval(skin,0,hip+.536,.106,.108,.13,.106)
  for(const side of [-1,1]){
   const stride=side*Math.sin(phase),lift=Math.max(0,side*Math.cos(phase))
   const kneeZ=.31*stride+.055,footZ=.48*stride-.12*lift
   a.set(side*.107,hip,0)
   b.set(side*.113,hip-.37+.15*Math.max(0,stride),kneeZ)
   c.set(side*.116,.065+.31*lift*lift,footZ)
   link(shorts,a,b,.137)
   link(skin,b,c,.089)
   oval(shoe,c.x,c.y-.007,c.z+.064,.115,.104,.235,-lift*.8)
   a.set(side*.169,hip+.476,.095)
   b.set(side*.207,hip+.232,-.19-.24*stride)
   c.set(side*.187,hip+.353+.091*-stride,.048-.28*stride)
   link(shirt,a,b,.079)
   link(skin,b,c,.065)
  }
 }
 const gymHeight=ground(...gymSite)
 function nearby(cam){
  return Math.hypot((cam.x-gymSite[0])*.77,cam.z-gymSite[1],cam.y-gymHeight)<850
 }
 return {
  nearby,
  update(t,cam,enabled){
   group.visible=enabled&&nearby(cam)
   if(!group.visible)return
   runners.forEach((runner,index)=>pose(t,index,runner))
   for(const mesh of [ovals,limbs]){
    mesh.instanceMatrix.needsUpdate=true
    mesh.instanceColor.needsUpdate=true
   }
  }
 }
}

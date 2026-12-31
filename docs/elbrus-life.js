import * as T from './three.module.min.js'
import {resortActivity} from './resort-activity.js?v=21323'
import {elbrusActivity} from './elbrus-activity.js?v=1'
import {character,loadTourists} from './characters.js?v=21323'
import {carGeometry} from './vehicles.js?v=21323'
import {readAsset} from './asset-store.js?v=2129'
import {services,serviceBody,sedan} from './serviceVehicles.js?v=2129'
import {valleyPaths,lifts} from './elbrus-sites.js?v=2'

const {sin,cos,atan2,hypot,PI}=Math
const approach=valleyPaths.find(([kind,p])=>kind==='tertiary'&&p[0][0]===-18917.4)[1]
const access=valleyPaths.find(([kind,p])=>kind==='tertiary'&&p[0][0]===-19291.8)[1]
const park=[-18167,71104],angle=.44
const toPark=(u,v)=>[park[0]+cos(angle)*u-sin(angle)*v,park[1]+sin(angle)*u+cos(angle)*v]

function parking(group,art,ground){
 const vertices=[],indices=[],spots=[]
 const length=31,width=10
 for(let j=0;j<=width;j++)for(let i=0;i<=length;i++){
  const [x,z]=toPark((i-length/2)*6,(j-width/2)*6)
  vertices.push(x,ground(x,z)+.25,z)
  const a=vertices.length/3-1
  if(i&&j)indices.push(a-length-2,a-1,a-length-1,a-length-1,a-1,a)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 const lot=new T.Mesh(geometry,new T.MeshLambertMaterial({color:'#585c60',side:T.DoubleSide}))
 lot.name='Парковка · Поляна Азау'
 group.add(lot)
 art.level('land',1300)
 for(let j=0;j<4;j++){
  const v=(j-1.5)*15
  for(let i=0;i<54;i++){
   const u=(i-26.5)*3.25
   const [x,z]=toPark(u,v)
   const h=ground(x,z)+.26
   if(i%7===0||i%13===0)continue
   spots.push([x,h,z,-angle+(j%2?PI:0)])
   const [a,b]=toPark(u-1.63,v)
   const mark=art.place(a,ground(a,b)+.32,b,angle)
   mark.box(0,0,0,.12,.04,5.7,'#e6e2cf')
  }
 }
 art.level('lamps',2300)
 for(let i=-4;i<=4;i++){
  const [x,z]=toPark(i*21,0)
  const f=art.place(x,ground(x,z),z,angle)
  f.cyl(0,3.8,0,.18,7.6,'#535859')
  f.box(0,7.6,0,.31,.23,2.3,'#65757e')
  for(const side of [-1,1])f.box(0,7.46,side*.85,.45,.14,.74,'#ffdfa2',0,0,2)
 }
 art.level('public',1700)
 const [x,z]=toPark(87,17)
 const f=art.place(x,ground(x,z)+.3,z,angle)
 f.box(0,1.5,0,7,3,3.2,'#bb9d78')
 f.box(0,3.1,0,7.6,.3,3.85,'#394c59')
 f.box(0,1.91,1.62,5,1.25,.13,'#466371',0,0,2)
 f.sign(0,2.96,1.98,6,.65,'АЗАУ · ШАТТЛ','#fff','#a32c25',true)
 return spots
}

function shuttleRoute(ground){
 const route=[...access.slice().reverse(),...approach.slice(1,16),toPark(75,-16)]
 const points=[{x:route[0][0],z:route[0][1],s:0}]
 for(let i=1;i<route.length;i++){
  const [x,z]=route[i],last=points.at(-1)
  points.push({x,z,s:last.s+hypot(last.x-x,last.z-z)})
 }
 const length=points.at(-1).s
 return time=>{
  const t=(time*7)%(2*length)
  const reverse=t>length,d=reverse?2*length-t:t
  let i=1
  while(i<points.length-1&&points[i].s<d)i++
  const a=points[i-1],b=points[i],f=(d-a.s)/(b.s-a.s)
  const dx=b.x-a.x,dz=b.z-a.z,dir=reverse?-1:1
  const x=a.x+dx*f-dir*dz/hypot(dx,dz)*1.2
  const z=a.z+dz*f+dir*dx/hypot(dx,dz)*1.2
  return [x,ground(x,z)+.24,z,atan2(dx*dir,dz*dir)]
 }
}

function vehicles(group,art,ground,refresh){
 const spots=parking(group,art,ground)
 const shuttle=shuttleRoute(ground)
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const bus=new T.Mesh(serviceBody(services.bus),material)
 // Вне долины обновление транспорта пропускается. До первого расчёта
 // маршрута у шаттла нет позиции, поэтому его нельзя показывать в (0,0,0).
 bus.name='Шаттл · Азау'
 bus.visible=false
 bus.scale.setScalar(services.bus[1])
 group.add(bus)
 const lights=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),4)
 lights.name='Фары шаттла'
 lights.visible=false
 bus.add(lights)
 const obj=new T.Object3D()
 for(let i=0;i<4;i++){
  obj.position.set((i%2?-.73:.73)/6.16,.85/6.16,(i<2?3.13:-3.13)/6.16)
  obj.scale.set(.061,.025,.016)
  obj.updateMatrix()
  lights.setMatrixAt(i,obj.matrix)
  lights.setColorAt(i,new T.Color(i<2?'#fff0c5':'#ff381c'))
 }
 const fleet=new T.Group()
 group.add(fleet)
 let started=false
 function cars(file,scale,offset){
  readAsset(new URL('./cars/'+file+'.glb?v=12',import.meta.url)).then(data=>{
   const mesh=new T.InstancedMesh(carGeometry(data),material,spots.length)
   mesh.name='Машины · Азау'
   let n=0
   const color=new T.Color()
   for(let i=offset;i<spots.length;i+=2){
    const [x,y,z,yaw]=spots[i]
    obj.position.set(x,y,z)
    const dx=Math.sin(yaw)*2,dz=Math.cos(yaw)*2
    const tilt=Math.atan2(ground(x-dx,z-dz)-ground(x+dx,z+dz),4)
    obj.rotation.set(tilt,yaw,0,'YXZ')
    obj.scale.setScalar(scale)
    obj.updateMatrix()
    mesh.setMatrixAt(n,obj.matrix)
    mesh.setColorAt(n++,color.set([0xeae9df,0x889ea6,0xedebd6,0xbde1ef,0xe2c1ae][i%5]))
   }
   mesh.count=n
   fleet.add(mesh)
   refresh()
  }).catch(error=>console.warn('Азау · '+file,error))
 }
 return (t,eye,on,night)=>{
  fleet.visible=bus.visible=!!on.cars
  if(!on.cars)return
  if(!started&&hypot(eye.x-park[0],eye.z-park[1])<2900){
   started=true
   cars(sedan,4.68,0)
   cars('BMW_X5_2020_e0cb9b7d5f',4.32,1)
  }
  const [x,y,z,yaw]=shuttle(t)
  bus.position.set(x,y,z)
  const dx=Math.sin(yaw)*2,dz=Math.cos(yaw)*2
  const tilt=Math.atan2(ground(x-dx,z-dz)-ground(x+dx,z+dz),4)
  bus.rotation.set(tilt,yaw,0,'YXZ')
  lights.visible=!!on.lights&&night>.12
 }
}

function people(group,ground,refresh){
 const sites=[]
 for(const [,kind,p] of lifts){
  if(kind!=='gondola')continue
  for(const [x,z] of p.filter((_,i)=>i===0||i===p.length-1)){
   for(let i=0;i<8;i++)sites.push([x+12+i*1.1,z+5+(i%3)*1.6,i%2===0])
  }
 }
 for(let i=0;i<12;i++)sites.push([-19267+i*4.2,70425-i*.47,true])
 let rigs,started=false
 const obj=new T.Object3D(),tint=new T.Color()
 return (time,eye,enabled)=>{
  if(!enabled){rigs?.forEach(rig=>rig.finish(0));return}
  if(!started&&sites.some(([x,z])=>hypot(eye.x-x,eye.z-z)<550)){
   started=true
   loadTourists().then(list=>{
    if(!list.length)return
    rigs=list.map(asset=>{
     const rig=character(asset,sites.length)
     rig.mesh.name='Посетители · Эльбрус'
     rig.finish(0)
     group.add(rig.mesh)
     return rig
    })
    refresh()
   })
  }
  if(!rigs)return
  const counts=rigs.map(()=>0)
  for(const [i,[x,z,walk]] of sites.entries()){
   if(hypot(eye.x-x,eye.z-z)>420)continue
   const d=walk?4*sin(time*.23+i):0
   const u=x+d,v=z-.12*d
   obj.position.set(u,ground(u,v)+.16,v)
   obj.rotation.y=walk?(cos(time*.23+i)>0?1.69:-1.45):-1.2+i%3*.25
   obj.scale.setScalar(.91+(i%6)*.025)
   obj.updateMatrix()
   const k=i%rigs.length,rig=rigs[k],count=counts[k]++
   rig.mesh.setMatrixAt(count,obj.matrix)
   rig.mesh.setColorAt(count,tint.set([0xffffff,0xe1ad9c,0xd4e6f0,0x93bec3,0xdcd1bb][i%5]))
   rig.pose(count,walk?'walk':'idle',walk?d/1.47:time*.19+i)
  }
  rigs.forEach((rig,k)=>rig.finish(counts[k]))
 }
}

// Approximate lines from the resort's piste diagram. The ribbons indicate
// the runs in the scene, not surveyed boundaries or navigable tracks.
export const runs=[
 ['1А','#449758',[[-19527,70367],[-19482,70399],[-19415,70412]]],
 ['1В','#3579bb',[[-20792,69563],[-20722,69613],[-20536,69684],[-20392,69732],[-20208,69831],[-20161,69929],[-20226,70019],[-20281,70131],[-20231,70204],[-20187,70255],[-20001,70289],[-19754,70342],[-19527,70367]]],
 ['1С','#cc3c31',[[-20792,69563],[-20662,69563],[-20482,69623],[-20320,69645],[-20130,69762],[-19958,69843],[-19882,69904],[-19953,69996],[-20027,70078],[-19976,70163],[-19766,70245],[-19527,70367]]],
 ['2А','#3579bb',[[-20824,67835],[-20895,68011],[-20930,68322],[-20981,68512],[-20912,68893],[-20867,69223],[-20814,69524]]],
 ['2В','#cc3c31',[[-20824,67835],[-20737,68207],[-20695,68532],[-20720,68880],[-20734,69131],[-20814,69524]]],
 ['3А','#cc3c31',[[-20835,66202],[-20903,66487],[-20940,66714],[-20951,66974],[-20895,67289],[-20846,67542],[-20800,67795]]],
 ['3В','#cc3c31',[[-20835,66202],[-20740,66492],[-20680,66649],[-20661,66948],[-20724,67305],[-20761,67555],[-20800,67795]]]
]
function pistes(group,art,ground){
 const snow=new T.Group()
 snow.name='Горнолыжные трассы · Эльбрус'
 group.add(snow)
 art.level('land',1500)
 for(const [name,color,points] of runs){
  const pos=[],indices=[]
  let count=0
  art.identify('Эльбрус · Трасса '+name)
  for(let i=1;i<points.length;i++){
   const [a,b]=points[i-1],[u,v]=points[i]
   const dx=u-a,dz=v-b,length=hypot(dx,dz),n=Math.ceil(length/6)
   for(let j=0;j<=n;j++){
    if(i>1&&!j)continue
    const x=a+dx*j/n,z=b+dz*j/n
    for(const side of [-1,0,1]){
     const xx=x-side*dz*11/length,zz=z+side*dx*11/length
     pos.push(xx,ground(xx,zz)+.38,zz)
     if(side&&count%8===0){
      const q=art.place(xx,ground(xx,zz),zz)
      q.cyl(0,1.1,0,.085,2.2,color)
      q.cyl(0,2.2,0,.22,.24,'#f0ede7')
     }
    }
    const k=count*3
    if(count)indices.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2)
    count++
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  const mesh=new T.Mesh(g,new T.MeshLambertMaterial({color:'#d6e3ee',side:T.DoubleSide}))
  mesh.name='Эльбрус · Трасса '+name
  mesh.userData.spring=name.startsWith('3')
  snow.add(mesh)
 }
 art.identify(null)
 return snow
}

export function elbrusLife(group,art,ground,refresh){
 const cars=vehicles(group,art,ground,refresh)
 const tourists=people(group,ground,refresh)
 const skiing=pistes(group,art,ground)
 const activity=resortActivity(group,ground,elbrusActivity(ground,runs))
 art.level('lamps',2300)
 for(const road of [access,approach]){
  for(let i=1;i<road.length;i++){
   const [a,b]=road[i-1],[x,z]=road[i],length=hypot(x-a,z-b)
   const n=Math.ceil(length/44)
   for(let j=0;j<n;j++){
    const u=a+(x-a)*j/n-(z-b)*4.5/length,v=b+(z-b)*j/n+(x-a)*4.5/length
    const q=art.place(u,ground(u,v),v,atan2(z-b,x-a))
    q.cyl(0,3.1,0,.14,6.2,'#394449')
    q.rod(0,5.5,0,0,6.2,-1.3,.11,'#394449')
    q.box(0,6.2,-1.4,.42,.12,.65,'#ffe4ac',0,0,2)
   }
  }
 }
 return (t,eye,on,enabled,season,night,day,near)=>{
  activity(t,eye,near&&enabled,day,season)
  if(!near)return
  skiing.visible=season==='winter'||season==='spring'
  for(const run of skiing.children)run.visible=season==='winter'||run.userData.spring
  cars(t,eye,on,night)
  tourists(t,eye,enabled)
 }
}

import * as T from './three.module.min.js'
import {character,loadTourists} from './characters.js?v=21323'
import {traveller} from './travellers.js?v=2129'
import {path974153408} from './bermamyt-road.js?v=1'
import {garageByKey} from './garage-cars.js?v=2129'
import {loadVehicle} from './garage.js?v=21323'

const x0=-22283,z0=21934,angle=.77
const c=Math.cos(angle),s=Math.sin(angle)
const point=(u,v)=>[x0+c*u-s*v,z0+s*u+c*v]
const parking=[
 ['UAZ-452',-22297,21797,-.24],
 ['niva',-22292,21797,.08],
 ['niva',-22287,21797,.32]
]

// The approach ends at the rock lip. The deck continues above the drop.
function platform(art,ground){
 const base=ground(...point(0,-4))
 const f=art.place(x0,base,z0,angle)
 const steel='#27536a',blue='#387e9f',wood='#845f40'
 for(const side of [-1,1]){
  const u=side*1.48
  f.box(u,-.19,0,.14,.28,8.1,steel)
  for(const v of [-3.9,-2,0,2,3.9]){
   f.box(u,.52,v,.065,1.12,.065,steel)
   f.box(u,.012,v,.18,.024,.18,steel)
  }
  for(const y of [.48,1.06])f.box(u,y,0,.065,.065,7.9,blue)
  f.rod(u,-.3,3.88,u,-1.8,-.35,.14,steel)
  f.rod(u,-.3,1.6,u,-1.8,-.35,.1,steel)
  for(const v of [-3.8,-.35]){
   const depth=base-ground(...point(u,v))+.25
   f.box(u,-depth/2-.23,v,.15,depth,.15,steel)
  }
 }
 for(const y of [.48,1.06])f.box(0,y,3.9,3.02,.065,.065,blue)
 for(let j=0;j<40;j++){
  const v=(j-19.5)*.2
  f.box(0,-.045,v,3.12,.09,.19,['#b99468','#b08b61','#c3a17a','#a9825d'][j%4])
  for(const side of [-1,1])f.box(side*1.32,.002,v,.028,.005,.028,wood)
 }
 for(const v of [-3.8,-2,0,2,3.8])f.box(0,-.14,v,3.02,.1,.12,steel)
 // Wind-worn stone at the trail head, clear of the walking line.
 for(let i=0;i<24;i++){
  const [x,z]=point((i%2?1:-1)*(2.1+(i%5)*.34),-4.5-i*.31)
  const rock=art.place(x,ground(x,z),z,i*1.72)
  rock.part('stone',0,0,0,.35+i%4*.13,.21+i%3*.09,.42,i%2?'#918577':'#b3a890')
 }
 function local(x,z){
  const dx=x-x0,dz=z-z0
  if(Math.abs(dx)>7||Math.abs(dz)>7)return
  return [c*dx+s*dz,c*dz-s*dx]
 }
 function deckHeight(x,z){
  const p=local(x,z)
  if(p&&Math.abs(p[0])<=1.56&&Math.abs(p[1])<=4)return base
 }
 function walkable(x,z){
  const p=local(x,z)
  if(p&&p[1]>=-4&&p[1]<=6&&Math.abs(p[0])<5)return Math.abs(p[0])<1.2&&p[1]<3.62
  if(Math.hypot(x+22280,z-21809)<5)return true
 }
 return {deckHeight,walkable}
}

// A worn pull-off follows the slope between the track and the parked cars.
function parkingSurface(road,ground){
 const vertices=[],colors=[],faces=[]
 const gravel=new T.Color(),soil=new T.Color('#a39070'),grass=new T.Color('#686d4d')
 for(let j=0;j<=22;j++)for(let i=0;i<=38;i++){
  const x=-22303+i,z=21788+j
  const edge=Math.min(i,38-i,j,22-j)
  const wear=1-Math.hypot((x+22291)/14,(z-21798)/8)
  const track=1-Math.abs(z-21799+.28*(x+22290))/4
  const noise=Math.sin(i*8.7+j*2.1)*.1
  const amount=T.MathUtils.clamp(Math.max(wear*1.8,track)+noise,0,1)
  gravel.copy(grass).lerp(soil,amount).multiplyScalar(1+noise)
  gravel.toArray(colors,colors.length)
  vertices.push(x,ground(x,z)+Math.min(.07,edge*.13-.19,amount*.65-.12),z)
  const n=j*39+i
  if(i&&j)faces.push(n-40,n-1,n,n-40,n,n-39)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(faces)
 geometry.computeVertexNormals()
 const patch=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true}))
 patch.name='Грунтовая стоянка · Бермамыт'
 road.add(patch)
}

function parkedCars(group,ground){
 for(const [key,x,z,yaw] of parking){
  const car=garageByKey.get(key)
  loadVehicle(car).then(({body})=>{
   const dx=Math.sin(yaw),dz=Math.cos(yaw)
   const grade=(a,b,d)=>(ground(x+a*d,z+b*d)-ground(x-a*d,z-b*d))/(2*d)
   body.position.set(x,ground(x,z)+.075,z)
   body.rotation.set(-Math.atan(grade(dx,dz,1.5)),yaw,Math.atan(grade(dz,-dx,.78)),'YXZ')
   body.name=car.label+' · Бермамыт'
   group.add(body)
  }).catch(error=>console.warn('Бермамыт',car.label,error))
 }
}

export function buildBermamyt(road,art,terrain){
 const ground=(x,z)=>terrain.surface(x,z,true)
 const {deckHeight,walkable}=platform(art,ground)
 parkingSurface(road,ground)
 const cars=new T.Group(),visitors=new T.Group()
 road.add(cars,visitors)
 cars.name='Стоянка · Бермамыт'
 visitors.name='Туристы · Бермамыт'
 let loaded=false,people,requestedCars=false
 const transform=new T.Object3D()
 const colors=[0xffc465,0x84bcd9,0xc14a39,0x6e9577,0xe9e5d6,0x9a86bb,0xc0d6f1,0xf18c59].map(value=>new T.Color(value))
 function update(time,camera,peopleOn,carsOn,day){
  const distance=Math.hypot(camera.x-x0,camera.z-z0)
  cars.visible=carsOn&&distance<850
  visitors.visible=peopleOn&&distance<320&&day>.08
  if(!cars.visible&&!visitors.visible)return
  if(cars.visible&&!requestedCars){
   requestedCars=true
   parkedCars(cars,ground)
  }
  if(!visitors.visible)return
  if(!loaded){
   loaded=true
   loadTourists().then(list=>{
    if(!list.length)return
    visitors.clear()
    people=list.map(asset=>character(asset,colors.length))
    for(const rig of people)visitors.add(rig.mesh)
   })
  }
  // A pair at the railing, a group looking north and walkers on the trail.
  const spots=[
   [...point(-.7,3.22),3.14],[...point(.66,2.92),2.85],
   [-22282,21808,-.8],[-22280.7,21807,-.65],[-22288,21799,1.55]
  ]
  for(let i=0;i<3;i++){
   const phase=time*.19+i*2.1
   const speed=Math.cos(phase)
   const z=21862+i*22+Math.sin(phase)*6
   const end=path974153408.findIndex(([,v])=>v<z)
   const [x0,z0]=path974153408[end-1],[x1,z1]=path974153408[end]
   const x=x0+(z-z0)*(x1-x0)/(z1-z0)
   const yaw=Math.atan2(x0-x1,z0-z1)+(speed>0?Math.PI:0)
   spots.push([x,z,yaw,speed])
  }
  for(const [i,[x,z,yaw,speed]] of spots.entries()){
   const y=deckHeight(x,z)??ground(x,z)+(speed==null?0:.1)
   if(!people){
    if(!visitors.children[i])visitors.add(traveller('walk',undefined,i).body)
    const body=visitors.children[i]
    body.position.set(x,y,z)
    body.rotation.y=yaw
    continue
   }
   transform.position.set(x,y,z)
   transform.rotation.y=yaw+Math.PI
   transform.scale.setScalar(.93+i%3*.045)
   transform.updateMatrix()
   const rig=people[i%people.length],n=Math.floor(i/people.length)
   rig.mesh.setMatrixAt(n,transform.matrix)
   rig.mesh.setColorAt(n,colors[i])
   if(speed!=null)rig.pose(n,'walk',time*.78+i)
   else rig.pose(n,'look',time*.16+i*.23)
  }
  people?.forEach((rig,k)=>rig.finish(Math.ceil((spots.length-k)/people.length)))
 }
 return {update,deckHeight,walkable}
}

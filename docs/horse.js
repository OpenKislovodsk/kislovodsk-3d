import * as T from './three.module.min.js'
import {saddle,inLodge,railHeight} from './narsana.js?v=523'
import {mountainRoutes} from './jily.js?v=35'
import {t,distance} from './language.js?v=11'

// These are playable bridle paths in the simulation. Each follows a surveyed
// ridge, with a lateral offset that keeps the horse off the carriageway.
const trails=[
 ['bermamyt','Подъём на Бермамыт',1810,2025,35],
 ['gum','Луга Гум-Баши',6200,6500,-25],
 ['jily','Над долиной Хасаута',1545,1760,35]
]
const {clamp,smoothstep}=T.MathUtils
const {hypot,sin,cos,atan2}=Math

export function horseTrails(terrains){
 const routes=[]
 for(const [key,name,first,last,offset] of trails){
  const terrain=terrains[key]
  if(!terrain)continue
  const road=mountainRoutes.find(r=>r.prefix===key+'-').points
  const points=[]
  for(let i=first;i<=last;i+=4){
   const [x,z]=road[i],a=road[i-4],b=road[i+4]
   const dx=b[0]-a[0],dz=b[1]-a[1],d=hypot(dx,dz)
   if(d)points.push([x+offset*dz/d,z-offset*dx/d])
  }
  const parts=[]
  let length=0
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],size=hypot(b[0]-a[0],b[1]-a[1])
   if(size>0){parts.push({a,b,start:length,size});length+=size}
  }
  function at(metres,side=0){
   const s=clamp(metres,0,length)
   const {a,b,start,size}=parts.find(p=>s<=p.start+p.size)??parts.at(-1)
   const f=(s-start)/size
   const dx=b[0]-a[0],dz=b[1]-a[1]
   const x=a[0]+dx*f,z=a[1]+dz*f
   if(!side)return [x,z]
   // The averaged tangent keeps the two edges joined around bends.
   const left=at(s-4),right=at(s+4)
   const u=right[0]-left[0],v=right[1]-left[1],d=hypot(u,v)
   return [x+side*v/d,z-side*u/d]
  }
  function pose(metres,side,sign){
   const [x,z]=at(metres,side)
   const a=at(metres-5),b=at(metres+5)
   return {X:x,Z:z,yaw:atan2(sign*(a[0]-b[0]),sign*(a[1]-b[1]))}
  }
  routes.push({name,key,length,at,pose,points,ground:(x,z)=>terrain.surface(x,z,true)})
 }
 return routes
}

// A narrow, terrain-following strip and trail posts are visible only on the
// active route. The guide and the minimap share the same centre line.
export function drawTrail(scene,route){
 const group=new T.Group(),pos=[],index=[]
 const count=Math.ceil(route.length/2),colors=[]
 const color=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const soil=new T.Color(0xa39170)
 const geometry=new T.BufferGeometry()
 for(let i=0;i<=count;i++){
  const s=i*route.length/count
  for(const side of [-1.2,0,1.2]){
   const [x,z]=route.at(s,side*(1+.12*sin(s*.17)+.09*cos(s*.77)))
   pos.push(x,route.ground(x,z)+.11,z)
   const shade=.94+.07*sin(s*.23)+.08*cos(s*1.54+side)
   colors.push(soil.r*shade,soil.g*shade,soil.b*shade)
  }
  const k=i*3
  if(i)index.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2)
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(index);geometry.computeVertexNormals()
 group.add(new T.Mesh(geometry,color))
 const posts=Math.ceil(route.length/120)+1
 const post=new T.InstancedMesh(new T.BoxGeometry(.14,1.05,.14),new T.MeshLambertMaterial({color:0x664932}),posts)
 const mark=new T.InstancedMesh(new T.BoxGeometry(.16,.27,.16),new T.MeshLambertMaterial({color:0xffc336}),posts)
 const matrix=new T.Matrix4()
 for(let i=0;i<posts;i++){
  const [x,z]=route.at(i*route.length/(posts-1),-2.9)
  const y=route.ground(x,z)
  post.setMatrixAt(i,matrix.makeTranslation(x,y+.49,z))
  mark.setMatrixAt(i,matrix.makeTranslation(x,y+.85,z))
 }
 group.add(post,mark)
 const tufts=new T.InstancedMesh(new T.ConeGeometry(.32,.8,5),new T.MeshLambertMaterial(),count*2)
 const stones=new T.InstancedMesh(new T.DodecahedronGeometry(.5),new T.MeshLambertMaterial(),Math.ceil(count/5))
 const clump=new T.Object3D(),green=new T.Color(),rock=new T.Color()
 for(let i=0;i<count;i++){
  const s=i*route.length/count
  for(const k of [-1,1]){
   const [x,z]=route.at(s,k*(2.2+8*(.5+.5*sin(i*2.41+k))))
   const h=.16+.44*(.5+.5*sin(i*1.31+k))
   clump.position.set(x,route.ground(x,z)+h*.22,z)
   clump.scale.set(.65+h,h*1.25,.65+h)
   clump.rotation.set(.2*sin(i),i,.14*cos(i))
   clump.updateMatrix()
   const j=i*2+(k+1)/2
   tufts.setMatrixAt(j,clump.matrix)
   tufts.setColorAt(j,green.set([0x7c873a,0x8b9657,0x667037,0x98a060][j%4]))
  }
  if(i%5===0){
   const [x,z]=route.at(s,(i%2?1:-1)*(4+5*sin(i*.29)**2))
   clump.position.set(x,route.ground(x,z)+.14,z)
   clump.scale.set(1+sin(i*.8)**2,.52,1.3)
   clump.updateMatrix()
   stones.setMatrixAt(i/5,clump.matrix)
   stones.setColorAt(i/5,rock.set(i%2?0x948675:0x766e62))
  }
 }
 group.add(tufts,stones)
 scene.add(group)
 return ()=>{
  scene.remove(group)
  for(const mesh of group.children){
   mesh.geometry.dispose();mesh.material.dispose()
   if(mesh.isInstancedMesh)mesh.dispose()
  }
 }
}

export function horseRide({camera,pilot},wall,land,rails){
 if(wall)return stableRide({camera,pilot},wall,land,rails)
 let route,along,side,sign,clock,stage,coat,turnFrom,auto=false
 const duration=1.65
 const position=()=>route.pose(along,side,sign)
 const update=()=>camera.write({...camera.read(),...position(),dist:60,pitch:0})
 const mount=()=>stage==='mount'?smoothstep(clock,0,duration):stage==='dismount'?1-smoothstep(clock,0,duration):1
 return {
  ground:true,
  prepare(trail,choice){
   route=trail;coat=choice
   along=side=clock=0;sign=1;stage='mount';auto=false
  },
  snapshot(){
   if(!route||stage==='done')return null
   // A reload during a turn settles facing the new direction.
   return {trail:route.key,coat,along,side,sign:stage==='turn'?-sign:sign}
  },
  resume(data,routes){
   const trail=routes.find(r=>r.key===data?.trail)
   if(!trail||![0,1,2].includes(data.coat)||![-1,1].includes(data.sign))return false
   if(!Number.isFinite(data.along)||data.along<0||data.along>trail.length||
      !Number.isFinite(data.side)||Math.abs(data.side)>2)return false
   route=trail;coat=data.coat
   along=data.along;side=data.side;sign=data.sign
   stage='ride';clock=0;auto=false
   return true
  },
  enter(){update()},
  get route(){return route},
  get coat(){return coat},
  get mount(){return stage==='done'?0:mount()},
  get stage(){return stage},
  get along(){return along},
  get auto(){return auto},
  toggleAuto(){
   if(stage==='ride'&&this.remaining>0)auto=!auto
  },
  get remaining(){return sign>0?route.length-along:along},
  onFoot(x,z){
   if(!route||stage!=='done')return false
   // Keep walking within the surveyed strip after dismounting.
   return route.points.some((p,i)=>{
    if(!i)return false
    const a=route.points[i-1],dx=p[0]-a[0],dz=p[1]-a[1]
    const f=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1)
    return hypot(x-a[0]-f*dx,z-a[1]-f*dz)<4.5
   })
  },
  get landing(){
   const {X,Z,yaw}=position()
   return {X:X-.84*cos(yaw),Z:Z+.84*sin(yaw),yaw}
  },
  reverse(){
   if(stage!=='ride')return
   turnFrom=camera.read().yaw
   stage='turn';clock=0;auto=false
  },
  dismount(){
   if(stage!=='ride')return
   stage='dismount';clock=0;auto=false
  },
  tick(dt){
   if(stage==='ride'&&auto){
    this.move({forward:dt,turn:0,dt})
    if(this.remaining===0)auto=false
    return true
   }
   if(stage==='ride'||stage==='done')return false
   clock+=dt
   if(stage==='turn'){
    camera.write({...camera.read(),yaw:turnFrom+Math.PI*smoothstep(clock,0,1.15)})
    if(clock>=1.15){sign*=-1;stage='ride';update()}
   }else if(clock>=duration)stage=stage==='mount'?'ride':'done'
   return true
  },
  move({forward,turn,dt,target}){
   if(stage!=='ride'||!dt)return
   if(target?.[1]<0){auto=false;return}
   if(auto&&target)forward=0
   const advance=Math.max(0,forward)*pilot.kph/3.6
   const next=clamp(along+sign*advance,0,route.length)
   const shift=clamp(turn*2.8,-1.75*dt,1.75*dt)
   side=clamp(side+sign*shift,-2,2)
   along=next
   update()
  }
 }
}

const {min,max,abs,PI}=Math
export const gaits=[
 {name:'Шаг',kph:6,stride:1.85,lift:.134,span:.38,offset:[0,.5,.75,.25]},
 {name:'Рысь',kph:18,stride:3.05,lift:.21,span:.53,offset:[0,.5,.5,0]},
 {name:'Галоп',kph:30,stride:4.84,lift:.32,span:.69,offset:[.47,.37,.12,0]}
]
function stableRide({camera,pilot},wall,land=()=>{},rails=railHeight){
 let lift=0,velocity=0,lastClear
 return {
  get lift(){return lift},
  canJump:true,
  get jumping(){return velocity!==0||lift>0},
  jump(){
   if(this.jumping)return
   velocity=6.25
   lastClear=camera.read()
  },
  tick(dt){
   if(!this.jumping)return false
   lift+=velocity*dt-4.905*dt*dt
   velocity-=9.81*dt
   const v=camera.read()
   // A short jump must finish on the approach side, never inside a rail.
   const rail=rails(v.X,v.Z)
   if(rail>0&&lift<rail&&velocity<0){
    camera.write({...v,X:lastClear.X,Z:lastClear.Z})
   }
   if(lift<=0&&velocity<0){
    lift=velocity=0
    land()
   }
   return true
  },
  ground:true,
  enter(){
   lift=velocity=0
   camera.write({...camera.read(),...saddle,dist:10,pitch:0})
  },
  move({forward=0,right=0,turn=0}){
   const v=camera.read(),d=forward*(forward<0?6:pilot.kph)/3.6
   const delta=(turn-right)*1.62
   const n=max(1,Math.ceil(abs(d)/.21))
   for(let i=0;i<n;i++){
    const a=v.yaw+delta*(i+.5)/n
    const x=v.X-sin(a)*d/n,z=v.Z-cos(a)*d/n
    const rail=rails(x,z)
    if(inLodge(x,z)||wall(x,z)||rail>lift)break
    if(!rail&&this.jumping)lastClear={X:x,Z:z}
    v.X=x;v.Z=z
   }
   v.yaw+=delta
   camera.write(v)
  }
 }
}

export function horsePanel(routes,start,startFree){
 const dialog=document.querySelector('#horseBriefing')
 const form=dialog.querySelector('form'),list=form.elements.trail
 const check=form.elements.confirm,button=form.querySelector('[type=submit]')
 const update=()=>{button.disabled=!check.checked||!list.value}
 form.onchange=update
 form.onsubmit=e=>{
  e.preventDefault()
  if(button.disabled)return
  if(list.value==='gunn'){
   dialog.close()
   startFree()
   return
  }
  const trail=routes.find(r=>r.key===list.value)
  if(!trail)return
  dialog.close()
  start(trail,Number(form.elements.coat.value))
 }
 dialog.querySelector('[data-close]').onclick=()=>dialog.close()
 return (x,z,free=false)=>{
  if(!free&&!routes.length){alert(t('Тропы недоступны'));return}
  form.elements.coat.closest('label').hidden=free
  form.querySelector('[data-free]').hidden=!free
  form.querySelector('[data-trails]').hidden=free
  form.reset()
  let nearest=Infinity
  list.replaceChildren()
  if(free)list.add(new Option('Прокат «Гунн» · Нарсана','gunn'))
  for(const route of free?[]:routes){
   const [u,v]=route.at(0)
   list.add(new Option(t(route.name)+' · '+distance(route.length/1000,'км'),route.key))
   const d=hypot(x-u,z-v)
   if(d<nearest){nearest=d;list.value=route.key}
  }
  update()
  dialog.showModal()
 }
}
// The joints are independent batches. The same horse stands by the rail until mounted.
export function steed({root,joint,oval,rod,box},{coat='black',mounted=true}={}){
 const [hide,shade,shine,hair]=({
  black:[0x252229,0x19191e,0x333139,0x111016],
  bay:[0x854229,0x592e22,0x9b5031,0x271c1b],
  white:[0xe7e1d3,0xbaafa5,0xf6f2e7,0xbeb9b1]
 })[coat]
 const leather=0x66371e,edge=0xa46937,brass=0xe6b963,hoof=0x413935,ink=0x141118
 const trunk=joint(root,0,1.21,0),neck=joint(trunk,0,.13,-.53)
 oval(trunk,hide,0,-.013,0,.346,.37,.832)
 oval(trunk,hide,0,.018,.55,.365,.382,.415)
 oval(trunk,hide,0,.02,-.52,.328,.405,.363)
 rod(neck,hide,[0,-.08,.04],[0,.58,-.35],.308,.159)
 oval(neck,hide,0,.25,-.16,.233,.326,.27)
 oval(neck,hide,0,.535,-.323,.165,.183,.204)
 for(let i=0;i<17;i++){
  const t=i/16,y=.245+t*.48,z=.144-.47*t
  rod(neck,i%3?hair:shade,[0,y,z],[-.21+.068*t,y-.268+.043*sin(i*7),z+.033],.066,.008)
  rod(neck,hair,[0,y,z],[.12,y-.138,z+.075],.052,.014)
 }
 const head=joint(neck,0,.55,-.415)
 oval(head,hide,0,-.014,-.05,.157,.194,.213)
 rod(head,hide,[0,.037,-.106],[0,-.313,-.365],.142,.092)
 oval(head,shade,0,-.304,-.365,.121,.11,.128)
 oval(head,shade,0,-.382,-.329,.1,.049,.097)
 rod(head,leather,[-.126,-.215,-.397],[.126,-.215,-.397],.019)
 rod(head,edge,[-.138,.067,-.212],[.138,.067,-.212],.018)
 const tail=joint(trunk,0,.198,.84)
 for(let i=0;i<13;i++){
  const x=.08*sin(i*2.4),z=.199+.065*cos(i*2.4)
  rod(tail,hair,[0,0,0],[x,-.35,z],.05,.044)
  rod(tail,i%3?hair:shade,[x,-.35,z],[x*1.41,-1.23+.085*cos(i*4),z+.122],.047,.008)
 }
 const limbs=[],reins=[]
 for(const front of [true,false])for(const side of [-1,1]){
  const x=side*.19,z=front?-.551:.57
  const arm=joint(root,x,1.16,z),shin=joint(arm,0,-.55,0)
  limbs.push({arm,shin,front})
  oval(arm,hide,0,.018,0,.151,.307,front?.208:.235)
  rod(arm,hide,[0,0,0],[0,-.55,0],front?.119:.164,.065)
  oval(arm,shade,0,-.548,0,.073,.102,.08)
  rod(shin,shade,[0,0,0],[0,-.376,0],.053,.038)
  oval(shin,shade,0,-.378,0,.06,.076,.057)
  rod(shin,shade,[0,-.38,0],[0,-.491,-.034],.044,.053)
  rod(shin,hoof,[0,-.461,-.035],[0,-.544,-.062],.057,.078)
  oval(shin,hoof,0,-.535,-.074,.078,.033,.093)
 }
 for(const d of [-1,1]){
  rod(head,hide,[d*.081,.115,-.024],[d*.124,.312,-.084],.064,.009)
  rod(head,hair,[d*.085,.15,-.078],[d*.12,.278,-.087],.032,.003)
  oval(head,ink,d*.127,.005,-.153,.035,.034,.045)
  oval(head,0xfdf6e3,d*.155,.018,-.165,.008,.009,.009)
  oval(head,ink,d*.079,-.292,-.453,.029,.03,.021)
  rod(head,leather,[d*.158,.122,0],[d*.125,-.312,-.32],.018)
  rod(head,leather,[d*.13,-.214,-.4],[d*.115,-.299,-.29],.019)
  oval(head,brass,d*.133,-.306,-.317,.018,.039,.037)
  const rein=joint(root,0,0,0)
  rod(rein,leather,[0,0,0],[0,0,1],.011)
  reins.push({d,rein,bit:joint(head,d*.133,-.306,-.317),end:joint(trunk,d*.17,.39,-.18)})
  oval(trunk,0x76232d,d*.267,.19,.042,.101,.21,.367)
  rod(trunk,brass,[d*.341,.09,-.235],[d*.345,.09,.294],.012)
  rod(trunk,leather,[d*.234,.387,-.173],[d*.371,-.148,-.12],.027)
  box(trunk,brass,d*.387,-.154,-.118,.15,.025,.092)
 }
 for(let i=-2;i<=2;i++)rod(head,hair,[0,.179,-.084],[i*.047,.061,-.239],.043,.005)
 oval(trunk,leather,0,.349,.049,.291,.11,.344)
 oval(trunk,edge,0,.404,.269,.253,.106,.08)
 const rider=joint(trunk,0,.42,0)
 root.userData.rider=rider
 if(mounted){
  const jacket=0x276270,trousers=0x393e50,skin=0xd39872
  oval(rider,trousers,0,.048,0,.211,.119,.162)
  oval(rider,jacket,0,.322,0,.206,.32,.153)
  oval(rider,skin,0,.716,-.035,.112,.148,.118)
  oval(rider,ink,0,.812,-.035,.138,.101,.148)
  oval(rider,ink,0,.781,-.131,.134,.021,.113)
  for(const d of [-1,1]){
   rod(rider,trousers,[d*.094,.054,0],[d*.337,-.208,-.259],.109,.079)
   rod(rider,ink,[d*.337,-.211,-.259],[d*.389,-.5,-.102],.077,.056)
   oval(rider,ink,d*.39,-.516,-.148,.067,.059,.127)
   rod(rider,jacket,[d*.164,.47,0],[d*.245,.219,-.08],.077,.067)
   rod(rider,jacket,[d*.245,.219,-.08],[d*.157,.153,-.304],.067,.049)
   oval(rider,leather,d*.157,.146,-.301,.054,.052,.068)
   reins.find(r=>r.d===d).end=joint(rider,d*.157,.146,-.301)
  }
 }
 const tip=root.position.clone()
 function updateReins(){
  for(const {rein,bit,end} of reins){
   // Find both attachment points in the horse's frame even when its head turns.
   const point=(v,node)=>{
    v.set(0,0,0)
    for(;node!==root;node=node.parent)v.applyQuaternion(node.quaternion).add(node.position)
   }
   point(rein.position,bit);point(tip,end);tip.sub(rein.position)
   rein.scale.z=tip.length()
   rein.rotation.set(-Math.atan2(tip.y,Math.hypot(tip.x,tip.z)),Math.atan2(tip.x,tip.z),0,'YXZ')
  }
 }
 updateReins()
 let cycle=0,time=coat==='white'?2:coat==='bay'?4:0,effort=0
 return (dt,turn,phase,pitch,travel=0,kph=6,lift=0,hoof)=>{
  const gait=travel<=0?gaits[0]:gaits.find(g=>g.kph===kph)||gaits[0]
  time+=dt
  const before=cycle,jump=min(1,lift/.95)
  cycle+=travel/gait.stride
  effort+=(min(1,abs(travel)/max(.001,dt*gait.kph/3.6))-effort)*(1-Math.exp(-dt*14))
  const gallop=gait===gaits[2],beat=cycle*2*PI
  const bounce=(1-jump)*effort*(gallop?.088:.036)*sin(beat*(gallop?1:2))
  trunk.position.y=1.21+bounce+.005*sin(time*2)
  trunk.rotation.x=effort*(gallop?.093:.013)*cos(beat)
  trunk.rotation.z=turn*.048
  neck.rotation.x=-.051+.047*sin(time*1.43)+effort*.074*sin(beat)
  neck.rotation.y=turn*.31+.056*sin(time*.95)
  head.rotation.x=-.056+.048*cos(time*1.53)
  tail.rotation.x=-.11-.48*effort+.064*sin(time*3)
  tail.rotation.z=.125*sin(time*3)+.2*turn
  rider.rotation.x=-.064-.33*jump-(gallop?.22:.05)*effort-.45*trunk.rotation.x
  rider.position.y=.42+max(0,bounce)*.54
  updateReins()
  for(const [i,{arm,shin,front}] of limbs.entries()){
   const t=cycle-gait.offset[i],p=t-Math.floor(t)
   const support=(1-gait.span)/2,flight=max(0,min(1,(p-support)/gait.span))
   // Report the instant each foot finishes swinging, including reverse steps.
   const contact=gait.offset[i]+support+gait.span
   if(!lift&&hoof&&Math.floor(before-contact)!==Math.floor(cycle-contact))hoof(i,gait.kph)
   const rise=sin(PI*flight)
   const swing=p<support?p/support:p>1-support?(p-1)/support:cos(PI*flight)
   const z=swing*min(.49,support*gait.stride)*effort*(1-jump)+jump*(front?-.11:.37)
   const h=1.16+bounce-effort*gait.lift*rise*(1-jump)-jump*(front?.55:.34)
   // Two-link inverse kinematics. Knees and hocks flex in opposite directions.
   const bend=(front?1:-1)*Math.acos(min(1,Math.hypot(z,h)/1.16))
   arm.position.y=1.16+bounce
   arm.rotation.x=-Math.atan2(z,h)+bend
   shin.rotation.x=-2*bend
  }
 }
}

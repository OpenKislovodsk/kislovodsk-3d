import {impacts} from './impact.js?v=21130'
import {pedestrianSpacing} from './pedestrianSpacing.js?v=356'
import {pedestrianContacts} from './pedestrianContacts.js?v=356'
import {crossingLights} from './walk-signals.js?v=2'
import {carriageway,crosswalks,stepCrossing} from './crosswalks.js?v=2125'
import * as T from './three.module.min.js'

import {party,companion} from './companions.js?v=5'
import {crowd,decodeWalks} from './walkers.js?v=3'
import {loadCharacter,character} from './characters.js?v=2'
import {readAsset} from './asset-store.js?v=2129'

const {abs,cos,sin,hypot,min,max,floor,ceil,PI}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const hash=i=>{const f=Math.sin(i*127.13+31.79)*43758.55;return f-floor(f)}
const sizeFor=(seed,child)=>(child?.59:.89)+hash(seed+1)*.17
const coats=[0xb04236,0x1d6571,0x425b84,0xe8b144,0x783756,0xe3d5ba,0x336853,0x495052,0x168d97,0xd37143]
const pants=[0x323a49,0x4a5051,0x405c7b,0x6b5950,0x282835,0x9e9076]
const hair=[0x372827,0x785340,0xb7875b,0x312424,0x55443b,0xb6afa6]
const skin=[0xe6ac88,0xf0bda1,0xf1c6ab,0xe2a783,0xeac0a2]

// Split long polylines into local sections. On roads, offset vertices to
// the pavement using the bisector so the route follows the bends.
const cell=128
const deckLevel=(deck,x,z)=>typeof deck==='function'?deck(x,z):deck
function routeIndex(map,entrance,controlled){
 const grid=new Map()
 let id=0
 function index(points,road,width,deck,spacing,loop=false,platform=false,terminal=false){
  const [x,z]=points[0]
  if(!terminal&&(abs(x)>7000||z< -7500||z>6400))return
  const key=floor(x/cell)*1024+floor(z/cell)
  if(!grid.has(key))grid.set(key,[])
  grid.get(key).push({points,road,width,deck,spacing,loop,platform,terminal,id:++id})
 }
 function add(a,offset,width,spacing){
  let x=a[0],z=a[1],nx,nz,chain=[],length=0
  function vertex(u,v){
   if(chain.length){
    const [px,pz]=chain.at(-1)
    const span=hypot(u-px,v-pz)
    if(span<.1)return
    if(length+span>cell&&length>20){
     index(chain,!!offset,width,undefined,spacing)
     chain=[[px,pz]];length=0
    }
    length+=span
   }
   chain.push([u,v])
  }
  for(let i=2;i<a.length;i+=2){
   const dx=a[i]-x,dz=a[i+1]-z,len=hypot(dx,dz)
   if(!len)continue
   const ix=dz/len,iz=-dx/len
   nx??=ix;nz??=iz
   const m=offset/max(1,1+ix*nx+iz*nz)
   vertex(x+(ix+nx)*m,z+(iz+nz)*m)
   const n=ceil(len/72)
   for(let j=1;j<n;j++)vertex(x+dx*j/n+ix*offset,z+dz*j/n+iz*offset)
   nx=ix;nz=iz;x=a[i];z=a[i+1]
  }
  if(nx===undefined)return
  vertex(x+nx*offset,z+nz*offset)
  if(length>=20)index(chain,!!offset,width,undefined,spacing)
 }
 for(const [w,,a,opts] of map.p)if(w>=1){
  if(opts?.terminal){
   const points=[]
   for(let i=0;i<a.length;i+=2)points.push([a[i],a[i+1]])
   index(points,false,w,opts.ground,opts.spacing,false,false,true)
  }else add(a,0,w,opts?.spacing)
 }
 for(const [w,name,a] of map.r)if(name==='Курортный бульвар'&&w<3.5){
  add(a,0,w,9)
 }else if(w>=5&&name){
  const offset=w/2+(controlled?1.29:.72)
  add(a,offset,w)
  add(a,-offset,w)
 }
 // Follow the edge of the paving, with chamfered corners and room
 // between the bowl and the side-by-side groups.
 const square=[[-203.5,-291.1],[-176.5,-291.1],[-174.6,-289.2],[-174.6,-266.8],
  [-176.5,-264.9],[-203.5,-264.9],[-205.4,-266.8],[-205.4,-289.2],[-203.5,-291.1]]
 index(square,false,3.1,undefined,6.5,true)
 add([-237,-263,-226,-262,-215,-263,-209,-267],0,3.1,9)
 add([-234,-278,-225,-281,-216,-281,-208,-280],0,3.3,8.5)
 if(entrance)index(entrance.map(p=>[p.x,p.z]),false,4,entrance[0].y)
 for(const {points,y,width=2.4,spacing,platform} of map.walkDecks||[])index(points,false,width,y,spacing,false,platform)
 return grid
}

// Only sample nearby sections. Invalid terrain, walls and steep drops
// end a walk; nobody teleports through a building to finish a route.
function sample(section,{blocked,ground},roads){
 const {points,road,id,width,deck}=section
 const walks=[]
 let path=[],length=0
 function finish(loop=false){
  if(length>=16){
   const [x,z]=path[0],park=x> -430&&x<3100&&z> -210&&z<2100
   const spacing=section.spacing??(road?126:park?26:49)
   const seed=id*317+walks.length
   const count=deck!=null&&!section.platform&&!section.terminal?5:floor(length/spacing+hash(seed))
   if(count)walks.push({path,length,count,seed,road,deck,loop,platform:section.platform,terminal:section.terminal,prom:section.spacing!=null,width:road?1.45:width,park:park&&deck==null,lane:road ? .12 : min(width*.19,.46)})
  }
  path=[];length=0
 }
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i],n=ceil(hypot(u-x,v-z))
  for(let j=i===1?0:1;j<=n;j++){
   const a=x+(u-x)*j/n,b=z+(v-z)*j/n
   if(deck==null&&(blocked(a,b)||roads?.(a,b))){finish();continue}
   const y=deckLevel(deck,a,b)??ground(a,b)
   if(path.length){
    const [px,pz,py]=path.at(-1),step=hypot(a-px,b-pz)
    if(abs(y-py)>step*.44)finish()
    else length+=step
   }
   path.push([a,b,y,length])
  }
 }
 finish(section.loop&&!walks.length&&hypot(path[0]?.[0]-path.at(-1)?.[0],path[0]?.[1]-path.at(-1)?.[1])<.05)
 return walks
}

function position(path,s,out){
 let lo=0,hi=path.length-1
 while(hi-lo>1){
  const k=(lo+hi)>>1
  if(path[k][3]<s)lo=k
  else hi=k
 }
 const a=path[lo],b=path[hi],t=(s-a[3])/(b[3]-a[3])
 out.set(a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t)
}

// All bodies share a single softly bevelled primitive and one draw call.
function shape(){
 const profile=[[0,-.5],[.29,-.48],[.45,-.36],[.50,.21],[.46,.38],[.31,.48],[0,.5]]
 return new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),8)
}
// Fixed local probabilities keep whole parties together and stable as the camera moves.
export function crowdDensity(records=[]){
 const sights=records.filter(p=>p.k==='sight'&&p.code!=='ikarus')
 function fade(distance,inner,outer){
  const u=clamp((distance-inner)/(outer-inner),0,1)
  return 1-u*u*(3-2*u)
 }
 return (x,z)=>{
  const base=.01+.49*fade(hypot(x+239,z+8),750,4200)
  let d=160
  for(const p of sights){
   if(abs(p.x-x)<d&&abs(p.z-z)<d)d=min(d,hypot(p.x-x,p.z-z))
  }
  return base+(1-base)*fade(d,45,160)
 }
}
export function pedestrians(scene,map,obstacles,touchDevice=false,entrance,control,zebras=[],benches=[],vehicle,records){
 const density=records?crowdDensity(records):()=>1
 let closePeople,hikers,hikerCount=0
 const hikerLimit=touchDevice?5:12
 const hikerPose=new T.Object3D()
 if(typeof Image!=='undefined'&&typeof DecompressionStream!=='undefined'){
  loadCharacter('hiker').then(asset=>{
   if(!asset)return
   hikers=character(asset,hikerLimit)
   hikers.mesh.name='Пешеходы · туристы'
   scene.add(hikers.mesh)
  })
 }
 // The map remains usable on slow connections or a failed model request.
 const ready=typeof window==='undefined'?null:readAsset(new URL('./walk.bin?v=1',import.meta.url))
  .then(bytes=>{closePeople=crowd(scene,touchDevice,decodeWalks(bytes))})
  .catch(error=>console.warn('Упрощённые модели пешеходов',error))
 const roads=control&&carriageway(map)
 const crossings=control?crosswalks(control,zebras,roads,obstacles):[]
 const benchDensity=benches.map(({x,z})=>density(x,z))
 for(const crossing of crossings)crossing.density=density(crossing.x,crossing.z)
 const signals=crossingLights(scene,crossings,control,obstacles)
 const grid=routeIndex(map,entrance,control),limit=touchDevice?108:210,radius=touchDevice?225:345
 const material=new T.MeshLambertMaterial()
 const bodies=new T.InstancedMesh(shape(),material,limit*72)
 const shadows=new T.InstancedMesh(new T.CircleGeometry(1,12).rotateX(-PI/2),
  new T.MeshBasicMaterial({color:0x2e241e,transparent:true,opacity:.26,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),limit*2)
 bodies.name='Пешеходы';shadows.name='Тени пешеходов'
 const color=new T.Color(),matrix=new T.Matrix4(),clip=new T.Frustum()
 const p=new T.Vector3(),before=new T.Vector3(),after=new T.Vector3(),sphere=new T.Sphere(p,1.22)
 const collide=impacts(scene)
 const visible=[],people=[],pool=[],cache=new Map(),contacts=pedestrianContacts(),spacing=pedestrianSpacing()
 bodies.setColorAt(0,color)
 bodies.instanceColor.setUsage(T.DynamicDrawUsage)
 for(const mesh of [bodies,shadows]){
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.count=0;mesh.frustumCulled=false;mesh.receiveShadow=mesh===bodies
  scene.add(mesh)
 }
 function modelType(w){
  const {walk,seed}=w
  let type=walk.deck!=null?[1,7,0,8,3][seed%5]:floor(hash(seed+27)*10)
  if(walk.park&&type===4)type=8
  if(w.mother||w.family===0)type=1
  if(w.family===2)type=7
  if(w.child)return [1,7,8][seed%3]
  return walk.terminal?w.type:type
 }
 function onScreen(range){return range>=.85&&range<=radius&&clip.intersectsSphere(sphere)}
 function candidate(key,motionId,strict=false){
  const w=pool[people.length]??={}
  w.key=key;w.motionId=motionId;w.strict=strict;w.available=true
  people.push(w)
  return w
 }
 function passable(w,x,z){
  const {walk}=w
  if(!w.strict&&abs((x-w.centerX)*w.sideX+(z-w.centerZ)*w.sideZ)>w.sideLimit)return NaN
  if(walk.deck==null&&(obstacles.blocked(x,z)||!w.strict&&roads?.(x,z)))return NaN
  return deckLevel(walk.deck,x,z)??obstacles.ground(x,z)
 }
 function draw(w,t,cold){
  const {x,y,z,yaw,speed,seed,range,walk}=w
  const dx=sin(yaw),dz=cos(yaw),size=sizeFor(seed,w.child)
  const pick=(a,i)=>a[floor(hash(seed+i)*a.length)]
  const top=pick(coats,2),legs=pick(pants,3),face=pick(skin,4),head=pick(hair,5)
  const phase=w.idle?.25:(w.elapsed??t)*speed/(1.33*size)+hash(seed+6)
  const bob=-.023*cos(4*PI*phase),hip=.878+bob
  const cap=cold||hash(seed+7)<.37,pack=hash(seed+8)<(walk.park?.57:.23)
  const trekking=w.solo&&walk.park&&hash(seed+12)<.19
  const shoe=cold?0x312d2b:hash(seed+9)<.42?0xf4eee7:0x342e2c
  // right, height, forward. Rotation about local X tilts limbs forward.
  function part(r,h,f,a,b,c,col,angle=0,lateral=0){
   const co=cos(angle),si=sin(angle)
   a*=size;b*=size;c*=size
   matrix.set(dz*a,dx*si*b+dz*lateral*size,dx*co*c,x+size*(dz*r+dx*f),
    0,co*b,-si*c,y+size*h,
    -dx*a,dz*si*b-dx*lateral*size,dz*co*c,z+size*(-dx*r+dz*f),
    0,0,0,1)
   const i=bodies.count++
   bodies.setMatrixAt(i,matrix);bodies.setColorAt(i,color.setHex(col))
  }
  if(w.seated){
   const sway=sin(t*.69+seed)*.014
   part(0,.49/size,0,.34,.17,.29,legs)
   part(0,.49/size+.29,.006,.43,.60,.31,top,-.08)
   part(sway,.49/size+.69,.046,.21,.26,.22,face)
   part(sway,.49/size+.80,.016,.25,.16,.25,cold?top:head)
   if(cold)part(0,.49/size+.55,.036,.24,.105,.24,legs)
   for(const side of [-1,1]){
    part(side*.112,.49/size,.19,.17,.16,.50,legs,0,side*.08)
    part(side*.135,.26/size,.39,.147,.48/size,.15,legs)
    part(side*.135,.063/size,.47,.15,.12/size,.24,shoe)
    part(side*.226,.49/size+.32,.045,.119,.36,.131,top,-.16)
    part(side*.17,.49/size+.125,.216,.108,.318,.123,top,-1.17)
    part(side*.137,.49/size+.068,.335,.086,.08,.136,cold?legs:face)
   }
   return
  }
  if(range>135){
   part(0,1.2,0,.48,.69,.31,top)
   part(0,1.64,.04,.25,.31,.24,cap?top:head)
   for(const side of [-1,1])part(side*.106,.47,0,.17,.94,.18,legs,side*.33*sin(2*PI*phase))
   return
  }
  const sx=walk.deck!=null?0:(obstacles.ground(x+.32,z)-obstacles.ground(x-.32,z))/.64
  const sz=walk.deck!=null?0:(obstacles.ground(x,z+.32)-obstacles.ground(x,z-.32))/.64
  matrix.set(.32,0,0,x,.32*sx,1,.32*sz,y+.022,0,0,.32,z,0,0,0,1)
  shadows.setMatrixAt(shadows.count++,matrix)
  if(hikers&&hikerCount<hikerLimit&&range<(touchDevice?19:28)&&!w.owner&&!trekking&&!w.child&&
   (walk.park||hash(seed+17)<.54)){
   hikerPose.position.set(x,y,z)
   hikerPose.rotation.y=yaw
   hikerPose.scale.setScalar(size)
   hikerPose.updateMatrix()
   hikers.mesh.setMatrixAt(hikerCount,hikerPose.matrix)
   hikers.mesh.setColorAt(hikerCount,color.setHex(pick([0xffffff,0xd9c5ee,0xf1dcb4,0xb9cece],12)))
   hikers.pose(hikerCount,w.idle?'idle':'walk',w.idle?t/5+hash(seed):phase)
   hikerCount++
   return
  }
  if(closePeople&&!cold&&!w.owner&&!trekking&&range<(touchDevice?54:83)){
   const type=modelType(w)
   if(closePeople.draw(w,type,top,legs,face,head,shoe,size,phase,sx,sz)){
    if(pack&&(walk.park||w.child)&&type!==3){
     const level=w.child?1.24+bob:(type<4?1.19:1.28)/size**.6+bob
     const fabric=pick([0x2d4d60,0x774636,0x455541,0x374153],13)
     part(0,level,-.174,.316,.43,.184,fabric,-.074)
     part(0,level-.073,-.253,.254,.185,.076,0x26323b)
     part(0,level+.109,-.25,.252,.032,.03,0xd1aa78)
     for(const side of [-1,1])part(side*.114,level+.17,-.075,.051,.065,.19,fabric)
    }
    return
   }
  }
  const close=range<53
  part(0,hip,0,.36,.24,.235,legs)
  part(0,hip+(cold?.237:.304),.015,cold?.48:.438,cold?.79:.63,cold?.34:.29,top,.065)
  part(0,hip+.731,.052,.212,.27,.222,face)
  part(0,hip+(cold?.844:.806),.026,cold?.255:.227,cold?.196:.165,cold?.25:.228,cap?top:head)
  if(cold){
   part(0,hip+.624,.036,.247,.115,.254,legs)
   part(.049,hip+.497,.175,.103,.199,.056,legs,-.08)
   part(0,hip+.952,.023,.082,.077,.078,top)
  }
  if(pack)part(0,hip+.316,-.164,.316,.421,.178,0x34414a)
  if(close){
   part(0,hip+.608,.035,.135,.135,.138,face)
   part(0,hip+.733,.165,.042,.053,.046,face)
   part(0,hip+.742,-.044,.201,.19,.094,head)
   if(cap&&!cold)part(0,hip+.811,.154,.214,.026,.152,top)
   else if(w.mother||!cold&&hash(seed+10)<.39)part(0,hip+.657,-.103,.114,.25,.09,head,.28)
   if(pack)part(0,hip+.255,-.249,.237,.158,.067,0x936c48)
  }
  for(const side of [-1,1]){
   // Stance lasts half a stride. The planted foot travels backwards
   // at walking speed, the trailing foot lifts and swings through.
   const u=(phase+(side<0?.5:0))%1,step=u*2-1
   const foot=w.idle?0:step<0?-.3325-step*.665:.665*(step*step*(6-4*step)-step-.5)
   const lift=w.idle||step<0?0:.145*sin(PI*step)
   const r=side*.096
   const fx=x+size*(dz*r+dx*foot),fz=z+size*(-dx*r+dz*foot)
   const fy=deckLevel(walk.deck,fx,fz)??obstacles.ground(fx,fz)
   const ankle=.096+lift+(fy-y)/size
   const reach=hypot(foot,hip-ankle)
   const bend=Math.acos(min(1,reach/.91)),angle=Math.atan2(foot,hip-ankle)
   const l=max(.455,reach*.5)
   const knee=l*sin(angle+bend),kh=hip-l*cos(angle+bend)
   part(r,(hip+kh)/2,knee/2,.18,l+.084,.193,legs,-angle-bend)
   part(r,(kh+ankle)/2,(knee+foot)/2,.137,l+.058,.148,legs,-angle+bend)
   part(r,ankle-(cold?.019:.035),foot+.049,.136,cold?.168:.118,.283,shoe)
   if(close)part(r,ankle-.078,foot+.049,.14,.046,.289,0xd6d2c9)
   const holding=w.owner&&side===1
   const swing=w.idle?0:holding?-.19+.06*sin(phase*4*PI):.43*cos(u*2*PI),arm=side*.237
   const elbowH=hip+.493-.305*cos(swing),elbowF=.021-.305*sin(swing)
   part(arm,(elbowH+hip+.493)/2,(elbowF+.021)/2,.142,.39,.155,top,swing)
   const low=swing-(holding?1.01:trekking?1.16:.43),handH=elbowH-.282*cos(low),handF=elbowF-.282*sin(low)
   part(arm,(handH+elbowH)/2,(handF+elbowF)/2,.115,.334,.128,top,low)
   part(arm,handH-.036,handF,.09,.13,.103,cold?legs:face,low)
   if(holding){
    const ground=(r,f)=>walk.deck!=null?0:(obstacles.ground(x+size*(dz*r+dx*f),z+size*(-dx*r+dz*f))-y)/size
    const safe=(r,f)=>Number.isFinite(passable(w,x+size*(dz*r+dx*f),z+size*(-dx*r+dz*f)))
    const {r,f}=companion(part,t,phase,seed,[arm,handH-.036,handF],ground,walk.width,safe)
    matrix.set(.23,0,0,x+size*(dz*r+dx*f),.23*sx,1,.23*sz,y+size*ground(r,f)+.022,0,0,.23,z+size*(-dx*r+dz*f),0,0,0,1)
    shadows.setMatrixAt(shadows.count++,matrix)
   }
   if(trekking){
    // The pole is planted during the rearward arm stroke. Let its tip
    // clear the path while the hand swings forward on the return stroke.
    const pole=side*.275,tipF=handF-.45+.10*sin(u*PI*2)
    const surface=obstacles.ground(x+size*(dz*pole+dx*tipF),z+size*(-dx*pole+dz*tipF))
    const tipH=(surface-y)/size+.009+.11*max(0,sin(2*PI*u))
    const length=hypot(handF-tipF,handH-tipH)
    const tilt=Math.atan2(handF-tipF,handH-tipH)
    part(pole,(tipH+handH)*.5,(tipF+handF)*.5,.024,length+.045,.024,0x303b42,tilt)
    if(close)part(pole,handH,handF,.043,.18,.043,0xb65031,tilt)
   }
   if(close){
    part(side*.044,hip+.759,.152,.021,.017,.016,0x352725)
    if(pack)part(side*.142,hip+.397,.117,.043,.425,.043,0x3c464b)
   }
  }

 }
 function update(t,camera,hour=13,cold=false,player=null,focus=player,driver,cry){
  contacts.begin(t,this.enabled?player:null,this.enabled?focus:null)
  visible.length=people.length=0
  const eye=camera.position
  const nearby=eye.y-obstacles.ground(eye.x,eye.z)<radius
  signals?.(t,eye,nearby&&this.enabled)
  if(this.enabled&&nearby){
   camera.updateMatrixWorld()
   clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   const daylight=clamp(min(hour-5,23-hour)/2,.09,1)
   for(const [i,{x,z,top,yaw}] of benches.entries()){
    const seed=5931+i*113
    if(hash(seed+11)>daylight*benchDensity[i]||(eye.x-x)**2+(eye.z-z)**2>138**2)continue
    const y=top-(.49-.085*sizeFor(seed))
    const w=candidate(null,0)
    Object.assign(w,{x,y,z,yaw,seed,seated:true,idle:true,child:false,solo:false,mother:false,owner:false,family:-1,walk:{park:true}})
   }
   for(const walk of crossings){
    if((walk.x-eye.x)**2+(walk.z-eye.z)**2>(radius+12)**2)continue
    for(const agent of walk.walkers){
     if(hash(agent.seed+11)>daylight*walk.density)continue
     const key=agent
     stepCrossing(walk,agent,control,t,contacts.held(key)?contacts.delay:0)
     const w=candidate(key,-agent.seed,true)
     Object.assign(w,{walk,x:agent.x,y:obstacles.ground(agent.x,agent.z),z:agent.z,seed:agent.seed,yaw:agent.yaw,speed:agent.speed,
      idle:agent.idle||contacts.held(key),elapsed:agent.elapsed,solo:true,child:false,owner:false,family:-1,seated:false,mother:false})
    }
   }
   const ix=floor(eye.x/cell),iz=floor(eye.z/cell),span=ceil(radius/cell)+1
   for(let i=ix-span;i<=ix+span;i++)for(let j=iz-span;j<=iz+span;j++){
    const sections=grid.get(i*1024+j)
    if(!sections)continue
    for(const section of sections){
     const [a,b]=section.points[0]
     if((a-eye.x)**2+(b-eye.z)**2>(radius+cell)**2)continue
     if(!cache.has(section)){
      if(cache.size>=1200)cache.delete(cache.keys().next().value)
      const walks=sample(section,obstacles,roads)
      for(const w of walks){
       const [x,z]=w.path[floor(w.path.length/2)]
       w.density=density(x,z)
      }
      cache.set(section,walks)
     }
     for(const walk of cache.get(section)){
      const {path,length,count,lane,loop}=walk
      const speed=1.07+hash(walk.seed+3)*.48
      for(let k=0;k<count;k++){
       const seed=walk.seed*37+k*13
       if(hash(seed+11)>daylight*walk.density)continue
       const group=party(walk,k,hash(seed+18))
       // Leave room to turn around with the dog or children in front.
       const margin=1.65
       const span=length-2*margin
       const cycle=loop?length:2*span
       const offset=cycle*(k+hash(walk.seed+7))/count
       const clock=contacts.stepTime(seed,t)
       const distance=(offset+clock*speed)%cycle
       const s=loop?distance:margin+min(distance,2*span-distance)
       position(path,s,p)
       if((eye.x-p.x)**2+(eye.z-p.z)**2>(radius+2)**2)continue
       position(path,loop?(s-.83+length)%length:max(0,s-.83),before)
       position(path,loop?(s+.83)%length:min(length,s+.83),after)
       const angle=Math.atan2(after.x-before.x,after.z-before.z)
       const turn=loop?0:clamp((distance-span+.9)/1.8,0,1)+clamp((distance-2*span+.9)/1.8,0,1)+clamp((distance-.9)/1.8,-.5,0)
       const yaw=angle-PI*turn,dir=cos(PI*turn)
       const half=group.length>1?abs(group[0][0]):0
       const gutter=min(walk.width/4,max(0,walk.width/2-half-.28))
       // All parties on this section share a clock and equal spacing.
       // Reflect the phase to find the closest oncoming party in O(1).
       const step=2*span/count
       const opposite=Math.round(2*distance/step)
       const gap=abs(2*distance-opposite*step)
       const pass=!loop&&opposite%count&&walk.width<3.95?clamp((5-gap)/2.2,0,1):0
       const normal=group.length>1?gutter:group[0][2]?gutter-.22:max(lane,min(.94,gutter))
       const file=min(.8,walk.width/4)
       const laneOffset=dir*(normal+(file-normal)*pass)
       for(let m=0;m<group.length;m++){
        const [side,lead,role]=group[m]
        const rank=group.length===4?[1,0,3,2][m]:group.length===3?[1,2,0][m]:m
        const front=(rank-(group.length-1)/2)*.85
        const along=s+dir*(lead+(front-lead)*pass+(role==='child'?.12*sin(clock*1.7+seed+m):0))
        position(path,loop?(along+length)%length:along,p)
        const centerX=p.x,centerZ=p.z
        const ox=cos(angle)*(laneOffset+side*(1-pass)),oz=-sin(angle)*(laneOffset+side*(1-pass))
        if(walk.deck==null&&(obstacles.blocked(p.x+ox,p.z+oz)||roads?.(p.x+ox,p.z+oz))){
         // File behind the leader if a wall takes up part of the pavement.
         if(m){
          const fileS=s-dir*m*.75
          position(path,loop?(fileS+length)%length:clamp(fileS,0,length),p)
         }
         if(obstacles.blocked(p.x,p.z)||roads?.(p.x,p.z))continue
        }else{p.x+=ox;p.z+=oz}
        p.y=deckLevel(walk.deck,p.x,p.z)??obstacles.ground(p.x,p.z)
        const w=candidate(seed,seed*4+m)
        w.centerX=centerX;w.centerZ=centerZ;w.sideX=cos(angle);w.sideZ=-sin(angle);w.sideLimit=max(.55,.5*walk.width-.16)
        w.idle=contacts.held(seed);w.elapsed=clock;w.seated=false
        if(walk.terminal)w.type=(walk.seed+k+m)%10
        w.x=p.x;w.y=p.y;w.z=p.z;w.yaw=yaw;w.speed=speed;w.seed=seed+m*101;w.walk=walk
        w.family=group.length===3&&group[1][2]==='child'?m:-1
        w.child=role==='child';w.owner=role==='owner';w.mother=role==='mother';w.solo=group.length===1&&!role
       }
      }
     }
    }
   }
  }
  spacing.update(t,people,player,passable,vehicle)
  const hit=collide(t,driver,people,cry,this.enabled)
  for(const w of people){
   if(!w.available)continue
   p.set(w.x,w.y+(w.seated?.75:.86),w.z)
   w.range=p.distanceTo(eye)
   if(onScreen(w.range))visible.push(w)
   contacts.observe(w,w.key,modelType(w)<4)
  }
  if(closePeople||visible.length>limit)visible.sort((a,b)=>a.range-b.range)
  bodies.count=shadows.count=hikerCount=0
  for(let i=0;i<min(limit,visible.length);i++)draw(visible[i],t,cold)
  for(const mesh of [bodies,shadows]){
   mesh.visible=mesh.count>0
   if(!mesh.visible)continue
   for(const a of [mesh.instanceMatrix,mesh.instanceColor])if(a){
    a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true
   }
  }
  hikers?.finish(hikerCount)
  this.active=closePeople?.finish()||bodies.visible||hikerCount>0||!!hit
 }
 return {update,ready,roads,enabled:true,active:false,
  blocked(x,z,feet,from){return this.enabled&&contacts.blocked(x,z,feet,from)},
  speaker:contacts.speak}
}

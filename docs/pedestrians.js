import * as T from './three.module.min.js'

import {crowd,decodeWalks} from './walkers.js?v=1'

const {abs,cos,sin,hypot,min,max,floor,ceil,PI}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const hash=i=>{const f=Math.sin(i*127.13+31.79)*43758.55;return f-floor(f)}
const coats=[0xb04236,0x1d6571,0x425b84,0xe8b144,0x783756,0xe3d5ba,0x336853,0x495052,0x168d97,0xd37143]
const pants=[0x323a49,0x4a5051,0x405c7b,0x6b5950,0x282835,0x9e9076]
const hair=[0x372827,0x785340,0xb7875b,0x312424,0x55443b,0xb6afa6]
const skin=[0xe6ac88,0xf0bda1,0xf1c6ab,0xe2a783,0xeac0a2]

// Split long polylines into local sections. On roads, offset vertices to
// the pavement using the bisector so the route follows the bends.
const cell=128
function routeIndex(map,entrance){
 const grid=new Map()
 let id=0
 function index(points,road,width,deck){
  const [x,z]=points[0]
  if(abs(x)>7000||z< -7500||z>6400)return
  const key=floor(x/cell)*1024+floor(z/cell)
  if(!grid.has(key))grid.set(key,[])
  grid.get(key).push({points,road,width,deck,id:++id})
 }
 function add(a,offset,width){
  let x=a[0],z=a[1],nx,nz,chain=[],length=0
  function vertex(u,v){
   if(chain.length){
    const [px,pz]=chain.at(-1)
    const span=hypot(u-px,v-pz)
    if(span<.1)return
    if(length+span>cell&&length>20){
     index(chain,!!offset,width)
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
  if(length>=20)index(chain,!!offset,width)
 }
 for(const [w,,a] of map.p)if(w>=1)add(a,0,w)
 for(const [w,name,a] of map.r)if(w>=5&&name){
  add(a,w/2+.72,w)
  add(a,-w/2-.72,w)
 }
 if(entrance)index(entrance.map(p=>[p.x,p.z]),false,4,entrance[0].y)
 return grid
}

// Only sample nearby sections. Invalid terrain, walls and steep drops
// end a walk; nobody teleports through a building to finish a route.
function sample(section,{blocked,ground}){
 const {points,road,id,width,deck}=section
 const walks=[]
 let path=[],length=0
 function finish(){
  if(length>=16){
   const [x,z]=path[0],park=x> -430&&x<3100&&z> -210&&z<2100
   const spacing=road?126:park?26:49
   const seed=id*317+walks.length
   const count=deck!=null?5:floor(length/spacing+hash(seed))
   if(count)walks.push({path,length,count,seed,road,deck,park:park&&deck==null,lane:road ? .12 : min(width*.19,.46)})
  }
  path=[];length=0
 }
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i],n=ceil(hypot(u-x,v-z))
  for(let j=i===1?0:1;j<=n;j++){
   const a=x+(u-x)*j/n,b=z+(v-z)*j/n
   if(deck==null&&blocked(a,b)){finish();continue}
   const y=deck??ground(a,b)
   if(path.length){
    const [px,pz,py]=path.at(-1),step=hypot(a-px,b-pz)
    if(abs(y-py)>step*.44)finish()
    else length+=step
   }
   path.push([a,b,y,length])
  }
 }
 finish()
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
export function pedestrians(scene,map,obstacles,touchDevice=false,entrance){
 let closePeople
 // The map remains usable on slow connections or a failed model request.
 const ready=typeof window==='undefined'?null:fetch(new URL('./walk.bin?v=1',import.meta.url))
  .then(response=>{if(!response.ok)throw Error(response.status);return response.arrayBuffer()})
  .then(bytes=>{closePeople=crowd(scene,touchDevice,decodeWalks(bytes))})
  .catch(error=>console.warn('Упрощённые модели пешеходов',error))
 const grid=routeIndex(map,entrance),limit=touchDevice?68:148,radius=touchDevice?225:345
 const material=new T.MeshLambertMaterial()
 const bodies=new T.InstancedMesh(shape(),material,limit*32)
 const shadows=new T.InstancedMesh(new T.CircleGeometry(1,12).rotateX(-PI/2),
  new T.MeshBasicMaterial({color:0x2e241e,transparent:true,opacity:.26,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),limit)
 bodies.name='Пешеходы';shadows.name='Тени пешеходов'
 const color=new T.Color(),matrix=new T.Matrix4(),clip=new T.Frustum()
 const p=new T.Vector3(),before=new T.Vector3(),after=new T.Vector3(),sphere=new T.Sphere(p,1.22)
 const visible=[],pool=[],cache=new Map()
 bodies.setColorAt(0,color)
 bodies.instanceColor.setUsage(T.DynamicDrawUsage)
 for(const mesh of [bodies,shadows]){
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.count=0;mesh.frustumCulled=false;mesh.receiveShadow=mesh===bodies
  scene.add(mesh)
 }
 function draw(w,t,cold){
  const {x,y,z,yaw,speed,seed,range,walk}=w
  const dx=sin(yaw),dz=cos(yaw),size=.89+hash(seed+1)*.17
  const pick=(a,i)=>a[floor(hash(seed+i)*a.length)]
  const top=pick(coats,2),legs=pick(pants,3),face=pick(skin,4),head=pick(hair,5)
  const phase=t*speed/(1.33*size)+hash(seed+6)
  const bob=-.023*cos(4*PI*phase),hip=.878+bob
  const cap=hash(seed+7)<.37,pack=hash(seed+8)<(walk.park?.57:.23)
  const trekking=walk.park&&hash(seed+12)<.19
  const shoe=hash(seed+9)<.42?0xf4eee7:0x342e2c
  // right, height, forward. Rotation about local X tilts limbs forward.
  function part(r,h,f,a,b,c,col,angle=0){
   const co=cos(angle),si=sin(angle)
   a*=size;b*=size;c*=size
   matrix.set(dz*a,dx*si*b,dx*co*c,x+size*(dz*r+dx*f),
    0,co*b,-si*c,y+size*h,
    -dx*a,dz*si*b,dz*co*c,z+size*(-dx*r+dz*f),
    0,0,0,1)
   const i=bodies.count++
   bodies.setMatrixAt(i,matrix);bodies.setColorAt(i,color.setHex(col))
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
  if(closePeople&&!trekking&&range<(touchDevice?54:83)){
   // Alternate models at the entrance. Summer outfits stay on the warm map.
   let type=walk.deck!=null?[1,7,0,8,3][seed%5]:floor(hash(seed+27)*10)
   if(walk.park&&type===4)type=8
   if(cold)type=type<4?1:type===4?4:7
   if(closePeople.draw(w,type,top,legs,face,head,shoe,size,phase,sx,sz)){
    if(pack&&walk.park&&type!==3){
     const level=(type<4?1.19:1.28)/size**.6+bob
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
  part(0,hip+.304,.015,.438,.63,.29,top,.065)
  part(0,hip+.731,.052,.212,.27,.222,face)
  part(0,hip+.806,.026,.227,.165,.228,cap?top:head)
  if(pack)part(0,hip+.316,-.164,.316,.421,.178,0x34414a)
  if(close){
   part(0,hip+.608,.035,.135,.135,.138,face)
   part(0,hip+.733,.165,.042,.053,.046,face)
   part(0,hip+.742,-.044,.201,.19,.094,head)
   if(cap)part(0,hip+.811,.154,.214,.026,.152,top)
   else if(hash(seed+10)<.39)part(0,hip+.657,-.103,.114,.25,.09,head,.28)
   if(pack)part(0,hip+.255,-.249,.237,.158,.067,0x936c48)
  }
  for(const side of [-1,1]){
   // Stance lasts half a stride. The planted foot travels backwards
   // at walking speed, the trailing foot lifts and swings through.
   const u=(phase+(side<0?.5:0))%1,step=u*2-1
   const foot=step<0?-.3325-step*.665:.665*(step*step*(6-4*step)-step-.5)
   const lift=step<0?0:.145*sin(PI*step)
   const r=side*.096
   const fy=walk.deck??obstacles.ground(x+size*(dz*r+dx*foot),z+size*(-dx*r+dz*foot))
   const ankle=.096+lift+(fy-y)/size
   const reach=hypot(foot,hip-ankle)
   const bend=Math.acos(min(1,reach/.91)),angle=Math.atan2(foot,hip-ankle)
   const l=max(.455,reach*.5)
   const knee=l*sin(angle+bend),kh=hip-l*cos(angle+bend)
   part(r,(hip+kh)/2,knee/2,.18,l+.084,.193,legs,-angle-bend)
   part(r,(kh+ankle)/2,(knee+foot)/2,.137,l+.058,.148,legs,-angle+bend)
   part(r,ankle-.035,foot+.049,.136,.118,.283,shoe)
   if(close)part(r,ankle-.078,foot+.049,.14,.046,.289,0xd6d2c9)
   const swing=.43*cos(u*2*PI),arm=side*.237
   const elbowH=hip+.493-.305*cos(swing),elbowF=.021-.305*sin(swing)
   part(arm,(elbowH+hip+.493)/2,(elbowF+.021)/2,.142,.39,.155,top,swing)
   const low=swing-(trekking?1.16:.43),handH=elbowH-.282*cos(low),handF=elbowF-.282*sin(low)
   part(arm,(handH+elbowH)/2,(handF+elbowF)/2,.115,.334,.128,top,low)
   part(arm,handH-.036,handF,.09,.13,.103,face,low)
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
 function update(t,camera,hour=13,cold=false){
  visible.length=0
  const eye=camera.position
  if(this.enabled&&eye.y-obstacles.ground(eye.x,eye.z)<radius){
   camera.updateMatrixWorld()
   clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   const daylight=clamp(min(hour-5,23-hour)/2,.09,1)
   const ix=floor(eye.x/cell),iz=floor(eye.z/cell),span=ceil(radius/cell)+1
   for(let i=ix-span;i<=ix+span;i++)for(let j=iz-span;j<=iz+span;j++){
    const sections=grid.get(i*1024+j)
    if(!sections)continue
    for(const section of sections){
     const [a,b]=section.points[0]
     if((a-eye.x)**2+(b-eye.z)**2>(radius+cell)**2)continue
     if(!cache.has(section)){
      if(cache.size>=1200)cache.delete(cache.keys().next().value)
      cache.set(section,sample(section,obstacles))
     }
     for(const walk of cache.get(section)){
      const {path,length,count,lane}=walk
      const speed=1.07+hash(walk.seed+3)*.48
      for(let k=0;k<count;k++){
       const seed=walk.seed*37+k*13
       if(hash(seed+11)>daylight)continue
       const offset=2*length*(k+hash(walk.seed+7))/count
       const distance=(offset+t*speed)%(2*length)
       const s=min(distance,2*length-distance)
       position(path,s,p)
       if((eye.x-p.x)**2+(eye.z-p.z)**2>radius*radius)continue
       position(path,max(0,s-.83),before)
       position(path,min(length,s+.83),after)
       const angle=Math.atan2(after.x-before.x,after.z-before.z)
       const turn=clamp((distance-length+.58)/1.16,0,1)+clamp((distance-2*length+.58)/1.16,0,1)+clamp((distance-.58)/1.16,-.5,0)
       const yaw=angle-PI*turn
       const ox=cos(yaw)*lane,oz=-sin(yaw)*lane
       // Use the centre line when a narrow corner brushes a building.
       if(walk.deck!=null||!obstacles.blocked(p.x+ox,p.z+oz)){p.x+=ox;p.z+=oz}
       else if(obstacles.blocked(p.x,p.z))continue
       p.y=(walk.deck??obstacles.ground(p.x,p.z))+.86
       const range=p.distanceTo(eye)
       if(range<.85||range>radius||!clip.intersectsSphere(sphere))continue
       const w=pool[visible.length]??={}
       w.x=p.x;w.y=p.y-.86;w.z=p.z;w.yaw=yaw;w.speed=speed;w.range=range;w.seed=seed;w.walk=walk
       visible.push(w)
      }
     }
    }
   }
  }
  if(closePeople||visible.length>limit)visible.sort((a,b)=>a.range-b.range)
  bodies.count=shadows.count=0
  for(let i=0;i<min(limit,visible.length);i++)draw(visible[i],t,cold)
  for(const mesh of [bodies,shadows]){
   mesh.visible=mesh.count>0
   if(!mesh.visible)continue
   for(const a of [mesh.instanceMatrix,mesh.instanceColor])if(a){
    a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true
   }
  }
  this.active=closePeople?.finish()||bodies.visible
 }
 return {update,ready,enabled:true,active:false}
}

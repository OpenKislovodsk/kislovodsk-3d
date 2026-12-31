import {crumpleShader} from './vehicle-impact.js?v=21323'
import {readAsset} from './asset-store.js?v=2129'
import {paintIkarus,articulateIkarus,bindIkarusWheels} from './ikarus.js?v=2129'
import * as T from './three.module.min.js'
import {farFleet} from './vehicle-far.js?v=2129'
import {serviceBody,services,sedan} from './serviceVehicles.js?v=2129'
import {detailKamazCab} from './kamaz-cab.js?v=1'
import {chineseCars,exoticFamily,isChineseCar,yardAssets,yardModels} from './yard-assets.js?v=3'
import {showcaseNearby,showcaseRadius} from './bus-yard.js?v=21310'
import {installOptics,lensFor} from './vehicle-optics.js?v=2113'
import {cars,garageByKey} from './garage-cars.js?v=2129'
import {markGlazing,tintGlazing,vehicleDetails,vehicleTrim,plateMounts} from './vehicle-details.js?v=2129'
import {animateVehicleWheels,bindVehicleWheels} from './vehicle-wheels.js?v=2112'

// The traffic GLBs use a single indexed primitive with baked vertex colours.
// The separate library includes other formats which never enter this loader.
export function carGeometry(data){
 const view=new DataView(data)
 const word=i=>view.getUint32(i,true)
 if(word(0)!==0x46546c67||word(4)!==2||word(8)!==data.byteLength||word(16)!==0x4e4f534a)throw Error('GLB')
 const header=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,word(12))))
 const start=28+word(12)
 if(word(start-4)!==0x004e4942)throw Error('BIN')
 const g=new T.BufferGeometry()
 const axles=header.meshes[0].extras?.axles
 if(axles)g.userData.axles=axles
 function attr(i,Type,n,normalized=false){
  const a=header.accessors[i],b=header.bufferViews[a.bufferView]
  if(a.count*n*Type.BYTES_PER_ELEMENT!==b.byteLength||b.byteStride||a.byteOffset)throw Error('Vehicle layout')
  return new T.BufferAttribute(new Type(data,start+b.byteOffset,a.count*n),n,normalized)
 }
 g.setAttribute('position',attr(0,Float32Array,3))
 g.setAttribute('color',attr(1,Uint8Array,4,true))
 const IndexType=header.accessors[2].componentType===5125?Uint32Array:Uint16Array
 g.setIndex(attr(2,IndexType,1))
 const extra=header.meshes[0].extras
 if(extra?.driver){
  g.setAttribute('normal',attr(3,Int8Array,3,true))
  g.setAttribute('lampPart',attr(extra.lights,Uint8Array,1))
  if(extra.texture!=null){
   const a=header.meshes[0].primitives[0].attributes
   g.setAttribute('uv',attr(a.TEXCOORD_0,Float32Array,2))
   const image=header.bufferViews[extra.texture]
   g.userData.image=new Uint8Array(data,start+image.byteOffset,image.byteLength)
  }
 }else g.computeVertexNormals()
 return g
}

const roadPools=new WeakMap()
function fleetPools(list){
 if(!roadPools.has(list)){
  const exotic=new Map(),infrequent=[]
  for(const model of list.rare){
   const family=exoticFamily(model[0])
   if(family){
    if(!exotic.has(family))exotic.set(family,model)
   }else infrequent.push(model)
  }
  const display=['Bugatti_CHIRON','Lamborghini_HURACAN'].map(family=>exotic.get(family)).filter(Boolean)
  roadPools.set(list,{exotic:display,infrequent})
 }
 return roadPools.get(list)
}
export function chooseModel(list,rank){
 const {exotic,infrequent}=fleetPools(list)
 const bands=[[.43,list.local],[.951,list.city],[.971,chineseCars],[.997,infrequent],[1,exotic]]
 let start=0
 for(const [end,pool] of bands){
  if(rank<end&&pool.length)return pool[Math.floor((rank-start)/(end-start)*pool.length)]
  if(rank<end)break
  start=end
 }
 return list.city.at(-1)??list.local.at(-1)
}

// Intersect the four lamp centres with the actual body, including recessed
// boot lids and tapered noses. Done once per mesh on load, not per frame.
export function lampPositions(geometry,[name,length,height,width]){
 const p=geometry.attributes.position.array,indices=geometry.index.array
 function surface(x,y,end){
  x/=length;y/=length
  let best=-Infinity
  for(let i=0;i<indices.length;i+=3){
   const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2]
   const ax=p[a],ay=p[a+1],bx=p[b]-ax,by=p[b+1]-ay,cx=p[c]-ax,cy=p[c+1]-ay
   const det=bx*cy-by*cx
   if(Math.abs(det)<1e-12)continue
   const u=((x-ax)*cy-(y-ay)*cx)/det
   if(u<0||u>1)continue
   const v=((y-ay)*bx-(x-ax)*by)/det
   if(v<0||u+v>1)continue
   const d=p[a+2]+u*(p[b+2]-p[a+2])+v*(p[c+2]-p[a+2])
   best=Math.max(best,end*d)
  }
  return best*length
 }
 const result=[]
 for(const sign of [-1,1])for(const end of [-1,1]){
  const service=name==='minibus'||name==='delivery'
  const anchor=lensFor(name)?.[end===1?0:1]
  const x=sign*(anchor?.[0]??width*(service?.35:.31))
  const h=anchor?.[1]??(service?(end===1?1:.63):Math.min(.97,height*(end===1?.39:.47)))
  let lamp
  for(const dh of [0,-.09,.09,-.17]){
   const y=h+dh,depth=surface(x,y,end)
   if(depth<length*.285)continue
   lamp={x,y,z:end*(depth+.007),front:end===1}
   if(depth>length*.391)break
  }
  if(lamp)result.push(lamp)
 }
 return result
}

// Street bodies built by tools/build-traffic-cars.mjs.
const rebuilt=new Set(['Lada-Priora','Volga-3110','VAZ-2101','Lada-Niva','GAZelle-Next','delivery'])
const authoredRims=new Set([
 'Volga-3110','VAZ-2101','Lada-Niva','minibus','delivery',
 'GAZ-24','GAZ-66','niva',
 'Lada-Priora','Lamborghini_HURACAN_2021_196187b593','GMC_SIERRA_2020_c276c8a322',
 'Ford_BRONCO_2021_858c4407ac','Chevrolet_MALIBU_2022_55aa80115e','Buick_REGAL_2018_f1543a3060',
 'Porsche_TAYCAN_2020_875072396e','Hyundai_KONA_2022_7d1d7fda8e','Volkswagen_PASSAT_2020_b6c08f2339',
 'Honda_ACCORD_2020_fea3914433','Tesla_MODEL_3_2018_5ef9b845aa'
])
const labels={
 'VAZ-2104':'ВАЗ-2104 «Жигули»','VAZ-2101':'ВАЗ-2101 «Жигули»','VAZ-2107':'ВАЗ-2107 «Жигули»',
 'UAZ-452':'УАЗ-452 «Буханка»','UAZ-469':'УАЗ-469','Volga-3110':'ГАЗ-3110 «Волга»',
 'GAZelle-Next':'ГАЗель NEXT','Lada-Priora':'LADA Priora','Lada-Niva':'LADA Niva',
 minibus:'Маршрутка · ГАЗель NEXT',delivery:'Грузовик · ГАЗель с фургоном',taxi:'Такси · Volkswagen Passat'
}
export function carLabel(id){
 if(yardAssets[id])return yardAssets[id][0]
 if(labels[id])return labels[id]
 if(garageByKey.has(id))return garageByKey.get(id).label
 const clean=id.replace(/_[a-f\d]{10}$/,'').replaceAll('_',' ').replace(' check','')
 return clean.replace(/\b[A-Z]{4,}\b/g,m=>m[0]+m.slice(1).toLowerCase())
}

export function vehicles(parent,mobile,prepareFade){
 const retiring=[],cache=new Map(),pending=new Map(),failed=new Map(),requested=new Map()
 const failureDelay=[1400,5200,15000]
 const budget=mobile?10:24,radius=mobile?58:90
 const details=vehicleDetails(parent),far=farFleet(parent,prepareFade,mobile?48:96)
 const clip=new T.Frustum(),matrix=new T.Matrix4(),bounds=new T.Sphere(new T.Vector3(),3.4)
 const scale=new T.Vector3(),rotation=new T.Euler(0,0,0,'YXZ')
 let list,frame=0,hits=0,keepShowcase=false
 const picks=[],pickRay=new T.Ray(),pickBox=new T.Box3(),pickPoint=new T.Vector3()
 const surfaceHits=[]
 const surfaceProbe=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({side:T.DoubleSide}))
 function inspectionDistance(slot,raycaster,limit){
  const {mesh,index,model}=slot
  const length=model[1],geometry=mesh.geometry
  mesh.getMatrixAt(index,surfaceProbe.matrixWorld)
  matrix.copy(surfaceProbe.matrixWorld).invert()
  pickRay.copy(raycaster.ray).applyMatrix4(matrix)
  if(!pickRay.intersectBox(geometry.boundingBox,pickPoint))return Infinity
  if(!geometry.boundingBox.containsPoint(pickRay.origin)&&pickPoint.distanceTo(pickRay.origin)*length>=limit)return Infinity
  surfaceProbe.geometry=geometry
  surfaceHits.length=0
  surfaceProbe.raycast(raycaster,surfaceHits)
  surfaceProbe.geometry=null
  let distance=Infinity
  for(const hit of surfaceHits)distance=Math.min(distance,hit.distance)
  return distance
 }
 function pick(raycaster){
  if(!parent.visible)return null
  let best=null
  for(let i=0;i<hits;i++){
   const slot=picks[i],{x,y,z,yaw,slope,roll,model,parked,mesh}=slot
   const [name,length,h,w]=model
   let distance
   if(mesh)distance=inspectionDistance(slot,raycaster,best?.distance??raycaster.far)
   else{
    matrix.makeRotationFromEuler(rotation.set(-slope,yaw,roll,'YXZ')).setPosition(x,y,z).invert()
    pickRay.copy(raycaster.ray).applyMatrix4(matrix)
    pickBox.min.set(-w/2,0,-length/2);pickBox.max.set(w/2,h,length/2)
    if(!pickRay.intersectBox(pickBox,pickPoint))continue
    distance=pickPoint.distanceTo(pickRay.origin)
   }
   if(!Number.isFinite(distance)||distance<raycaster.near||distance>raycaster.far||best&&distance>=best.distance)continue
   best={id:name,name:carLabel(name),x,y,z,parked,distance,rental:slot.rental}
  }
  return best
 }
 async function get(path){
  const r=await fetch(new URL('./cars/'+path,import.meta.url))
  if(!r.ok)throw Error(path)
  return r
 }
 const ready=get('fleet.json?v=8').then(r=>r.json()).then(data=>{list=data})
  .catch(error=>console.warn('Упрощённые машины',error))
 async function load(model,showcase){
  const [name]=model
  pending.set(name,showcase)
  try{
   const asset=yardAssets[name],spec=asset?null:Object.values(services).find(a=>a[0]===name)
   const garageCar=garageByKey.get(name)
   const file=garageCar?.file??(asset?'yard/'+asset[1]:name==='taxi'?sedan:name)
   let base=null
   try{base=carGeometry(await readAsset(new URL('./cars/'+file+'.glb?v='+(rebuilt.has(file)?13:garageCar?.version??12),import.meta.url)))}
   catch(error){if(name!=='minibus'&&name!=='delivery')throw error}
   const geometry=spec?serviceBody(spec,base):name==='KamAZ-54901'?detailKamazCab(base,model[1]):base
   if(name==='Ikarus-280')paintIkarus(geometry)
   markGlazing(geometry,model)
   const roadCar=isChineseCar(name)
   const surface={vertexColors:true,side:T.DoubleSide}
   const material=roadCar
    ?new T.MeshPhongMaterial({...surface,shininess:40,specular:0x444444})
    :new T.MeshLambertMaterial({...surface,flatShading:!!spec&&!base})
   material.forceSinglePass=true
   const mesh=new T.InstancedMesh(geometry,material,32)
   mesh.name=name;mesh.count=0;mesh.visible=false;mesh.frustumCulled=false
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   prepareFade(mesh)
   tintGlazing(material,model)
   if(!asset||roadCar||name==='Ikarus-280'){
    const wheels=name==='Ikarus-280'?bindIkarusWheels(mesh.geometry):bindVehicleWheels(mesh.geometry,model)
    if(wheels.some(Boolean)){
     mesh.geometry.setAttribute('wheelTravel',new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count),1).setUsage(T.DynamicDrawUsage))
     animateVehicleWheels(material)
    }
    if(details&&name!=='Ikarus-280'){
     const trim=vehicleTrim(geometry,model)
     trim.authoredRims=roadCar||authoredRims.has(name)
     trim.wheels=trim.wheels.filter((_,i)=>!wheels[i])
     mesh.userData.trim=trim
    }
    model.lights=lampPositions(geometry,model)
   }
   if(details&&!mesh.userData.trim)mesh.userData.trim={wheels:[],end:plateMounts(geometry,model)}
   if(name==='Ikarus-280'){
    mesh.geometry.setAttribute('rearAngle',new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count),1).setUsage(T.DynamicDrawUsage))
    articulateIkarus(material)
   }
   mesh.userData.signals=installOptics(mesh,model)
   const compile=material.onBeforeCompile,key=material.customProgramCacheKey()
   material.onBeforeCompile=shader=>{
    compile.call(material,shader)
    shader.vertexShader=crumpleShader(shader.vertexShader)
   }
   material.customProgramCacheKey=()=>key+'-crumple'
   geometry.setAttribute('carDamage',new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*4),4).setUsage(T.DynamicDrawUsage))
   model.optics=!!mesh.userData.signals
   mesh.geometry.computeBoundingBox()
   mesh.userData.last=frame;mesh.userData.showcase=showcase
   parent.add(mesh);cache.set(name,mesh);failed.delete(name)
  }catch(error){
   const attempts=(failed.get(name)?.attempts??0)+1
   failed.set(name,{attempts,retryAt:Date.now()+(failureDelay[attempts-1]??Infinity)})
   console.warn('Модель автомобиля',name,error)
  }
  finally{pending.delete(name)}
 }
 function begin(camera){
  details?.begin();far.begin()
  for(const old of retiring){
   parent.remove(old)
   old.geometry.dispose();old.material.dispose();old.dispose()
  }
  retiring.length=0
  frame++;hits=0
  keepShowcase=showcaseNearby(camera.position.x,camera.position.z)
  requested.clear()
  clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(const mesh of cache.values())mesh.count=0
 }
 function modelOf(car){
  return car.model??(car.bus?services.bus:car.truck?services.truck:car.taxi?services.taxi:list?chooseModel(list,car.rankModel):null)
 }
 function parkedFootprint(car){
  const model=modelOf(car)
  if(car.inspection)return [model[1]/2,model[3]/2,model[2]]
  return [Math.max(2.2,(model?.[1]??0)/2),Math.max(.97,(model?.[3]??0)/2),model?.[2]??1.42]
 }
 // Reuse the camera frustum for distant proxy vehicles as well.
 function visible(x,y,z,length){
  bounds.center.set(x,y+1.5,z)
  bounds.radius=length*.55+3
  return clip.intersectsSphere(bounds)
 }
 // The light body stands in for a distant car and for one still loading.
 function drawFar(model,x,y,z,yaw,slope,roll,alpha,vertical){
  matrix.makeRotationFromEuler(rotation.set(-slope,yaw,roll,'YXZ')).scale(scale.set(model[1],model[1]*vertical,model[1]))
  matrix.setPosition(x,y,z)
  return far.draw(model,matrix,alpha)
 }
 function draw(car,eye,x,y,z,yaw,slope,alpha,night=0,lean=0){
  if(!list)return
  const model=modelOf(car)
  const [name,length,height]=model
  bounds.center.set(x,y+height/2,z)
  bounds.radius=Math.max(3.4,length*.55)
  const dist=bounds.center.distanceToSquared(eye)
  if(!clip.intersectsSphere(bounds))return
  const damaged=car.dent!==undefined
  const roll=car.parked||damaged?car.roll||0:lean
  function registerPick(mesh,index){
   const slot=picks[hits++]??={}
   slot.x=x;slot.y=y;slot.z=z;slot.yaw=yaw;slot.slope=slope;slot.roll=roll
   slot.model=model;slot.rental=car.rental;slot.parked=!!car.parked;slot.mesh=mesh;slot.index=index
  }
  if(alpha>.2&&!car.inspection&&!damaged&&dist<350*350)registerPick()
  const modelRadius=car.showcase?showcaseRadius:radius
  if(dist>modelRadius*modelRadius||(failed.get(name)?.retryAt??0)>Date.now())return drawFar(model,x,y,z,yaw,slope,roll,alpha,damaged?car.scale:1)
  // Give priority to the three service silhouettes and moving traffic.
  const closeInspection=car.inspection&&dist<18*18
  const priority=car.tour||car.pose?.ridden?-1:dist*(closeInspection?.018:car.inspection?(yardAssets[name]?.04:.26):car.parked?1.8:(car.bus||car.taxi||car.truck) ? .1 : 1)
  const request=requested.get(name)
  if(request){
   request.priority=Math.min(priority,request.priority)
   request.showcase||=car.showcase
  }else requested.set(name,{priority,model,showcase:car.showcase})
  const mesh=cache.get(name)
  if(!mesh||mesh.count>=mesh.instanceMatrix.count){
   if(!damaged&&details&&dist<65*65&&!yardAssets[name]){
    const length=car.inspection?model[1]:car.parked?4.38:car.length
    details.draw(car,x,y,z,yaw,slope,{wheels:[],end:[[-1,.56,-length/2-.018],[1,.56,length/2+.018]]},eye,alpha,name,roll)
   }
   return drawFar(model,x,y,z,yaw,slope,roll,alpha,damaged?car.scale:1)
  }
  if(!damaged&&mesh.userData.trim)details.draw(car,x,y,z,yaw,slope,mesh.userData.trim,eye,alpha,name,roll)
  const damage=mesh.geometry.attributes.carDamage
  if(damaged)damage.setXYZW(mesh.count,car.crush,car.dent,car.xHit,car.zHit)
  else damage.setXYZW(mesh.count,0,0,0,0)
  matrix.makeRotationFromEuler(rotation.set(-slope,yaw,roll,'YXZ')).scale(scale.set(length,length*(damaged?car.scale:1),length))
  matrix.setPosition(x,y,z)
  if(car.inspection&&alpha>.2)registerPick(mesh,mesh.count)
  mesh.userData.showcase||=car.showcase
  mesh.geometry.attributes.carOpacity.setX(mesh.count,alpha)
  const signals=mesh.userData.signals
  if(signals)signals.setXY(mesh.count,night,car.braking?1:night*.45)
  mesh.geometry.attributes.wheelTravel?.setX(mesh.count,car.parked?0:car.wheelTravel||0)
  mesh.geometry.attributes.rearAngle?.setX(mesh.count,car.rearAngle||0)
  mesh.setMatrixAt(mesh.count++,matrix)
  mesh.userData.last=frame
  return model
 }
 function finish(){
  details?.finish();far.finish()
  const ranked=[...requested].sort(([,a],[,b])=>a.priority-b.priority)
  const showcase=new Set(ranked.filter(([,request])=>request.showcase).map(([name])=>name))
  if(keepShowcase){
   // Turning away should neither unload the exhibits already visited nor
   // force new ones outside the view to load.
   for(const [name,mesh] of cache)if(mesh.userData.showcase)showcase.add(name)
   for(const [name,isShowcase] of pending)if(isShowcase)showcase.add(name)
  }
  const road=ranked.filter(([name])=>!showcase.has(name)).slice(0,budget)
  const wanted=new Set([...showcase,...road.map(([name])=>name)])
  const limit=budget+showcase.size
  const evictable=[...cache.values()].filter(mesh=>!wanted.has(mesh.name)).sort((a,b)=>b.userData.last-a.userData.last)
  function evict(){
   const old=evictable.pop()
   if(!old)return false
   cache.delete(old.name);retiring.push(old)
   return true
  }
  const surplus=Math.min(evictable.length,cache.size+pending.size-limit)
  for(let i=0;i<surplus;i++)evict()
  for(const [name,mesh] of cache){
   mesh.visible=mesh.count>0
   if(mesh.visible){
    const {carOpacity,wheelTravel,rearAngle,signals,carDamage}=mesh.geometry.attributes
    for(const a of [mesh.instanceMatrix,carOpacity,wheelTravel,rearAngle,signals,carDamage]){
     if(!a)continue
     a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true
    }
   }
  }
  for(const [name,request] of ranked){
   if(pending.size>=(mobile?1:2))break
   if(!wanted.has(name)||cache.has(name)||pending.has(name))continue
   if(cache.size+pending.size>=limit&&!evict())break
   load(request.model,request.showcase)
  }
 }
 function inspectionModels(){
  if(!list)return []
  const models=[...list.local,...list.city,...list.rare,...Object.values(services),...yardModels,...cars.map(car=>car.spec)]
  return [...new Map(models.map(spec=>[spec[0],spec])).values()]
 }
 return {begin,draw,visible,tone:car=>far.tone(modelOf(car)?.[0]),finish,ready,pick,parkedFootprint,inspectionModels,
  bodyHeight:car=>modelOf(car)?.[2]??(car.bus?2.72:car.truck?3.04:1.66)}
}

// Fit the heading to a wheelbase either side of the centre. Averaging
// the two contact points rounds angular map vertices and keeps both
// directions on parallel curves, even with short intermediate segments.
export function roadPose(segments,s,lane,reverse,out){
 let i=0,j=segments.length-1
 while(i<j){
  const mid=(i+j)>>1
  if(segments[mid].end<s)i=mid+1
  else j=mid
 }
 const g=segments[i],span=Math.max(5.8,Math.abs(lane)*2.2)
 let x=g.x+(s-g.start)*g.dx,z=g.z+(s-g.start)*g.dz
 let dx=g.dx,dz=g.dz
 if(s-span<g.start||s+span>g.end){
  let a=i,b=i
  while(a>0&&segments[a].start>s-span)a--
  while(b<segments.length-1&&segments[b].end<s+span)b++
  const u=segments[a],v=segments[b]
  const ax=u.x+(s-span-u.start)*u.dx,az=u.z+(s-span-u.start)*u.dz
  const bx=v.x+(s+span-v.start)*v.dx,bz=v.z+(s+span-v.start)*v.dz
  const d=Math.hypot(bx-ax,bz-az)
  if(a!==b&&d>1e-6){
   dx=(bx-ax)/d;dz=(bz-az)/d
   // Integrate the centreline over the wheelbase. The derivative
   // matches the chord heading, including on multi-vertex turns.
   x=0;z=0
   for(let k=a;k<=b;k++){
    const h=segments[k],lo=k===a?s-span:h.start,hi=k===b?s+span:h.end
    const mid=(hi+lo)*.5-h.start,w=(hi-lo)/(2*span)
    x+=(h.x+h.dx*mid)*w;z+=(h.z+h.dz*mid)*w
   }
  }
 }
 if(reverse){dx=-dx;dz=-dz}
 const merge=segments.merge
 lane=g.lane??lane
 if(merge&&(lane<1.2||lane>merge.offset+.3)){
  const u=Math.min(1,Math.max(0,((reverse?-1:1)*(s-merge.at)+6)/12))
  lane+=(merge.offset-lane)*u*u*(3-2*u)
 }
 const join=segments.laneJoin
 if(join){
  const remaining=reverse?s-join.end:join.end-s
  const u=Math.min(1,Math.max(0,1-remaining/12))
  lane+=join.lateral*u*u*(3-2*u)
 }
 out.x=x-dz*lane;out.z=z+dx*lane
 out.dx=dx;out.dz=dz
 return out
}

import * as T from './three.module.min.js'
import {serviceBody,services,sedan} from './serviceVehicles.js?v=3'
import {detailKamazCab} from './kamaz-cab.js?v=1'
import {chineseCars,exoticFamily,isChineseCar,yardAssets,yardModels} from './yard-assets.js?v=3'
import {driverGlazing,vehicleDetails,vehicleTrim} from './vehicle-details.js?v=4'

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
 function attr(i,Type,n,normalized=false){
  const a=header.accessors[i],b=header.bufferViews[a.bufferView]
  if(a.count*n*Type.BYTES_PER_ELEMENT!==b.byteLength||b.byteStride||a.byteOffset)throw Error('Vehicle layout')
  return new T.BufferAttribute(new Type(data,start+b.byteOffset,a.count*n),n,normalized)
 }
 g.setAttribute('position',attr(0,Float32Array,3))
 g.setAttribute('color',attr(1,Uint8Array,4,true))
 const IndexType=header.accessors[2].componentType===5125?Uint32Array:Uint16Array
 g.setIndex(attr(2,IndexType,1))
 g.computeVertexNormals()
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
  const x=sign*width*(service?.35:.31)
  const h=service?(end===1?1:.63):Math.min(.97,height*(end===1?.39:.47))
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

const authoredRims=new Set([
 'Lada-Priora','Lamborghini_HURACAN_2021_196187b593','GMC_SIERRA_2020_c276c8a322',
 'Ford_BRONCO_2021_858c4407ac','Chevrolet_MALIBU_2022_55aa80115e','Buick_REGAL_2018_f1543a3060',
 'Porsche_TAYCAN_2020_875072396e','Hyundai_KONA_2022_7d1d7fda8e','Volkswagen_PASSAT_2020_b6c08f2339',
 'Honda_ACCORD_2020_fea3914433','Tesla_MODEL_3_2018_5ef9b845aa'
])
const labels={
 'VAZ-2104':'ВАЗ-2104 «Жигули»','VAZ-2101':'ВАЗ-2101 «Жигули»','VAZ-2107':'ВАЗ-2107 «Жигули»',
 'UAZ-452':'УАЗ-452 «Буханка»','UAZ-469':'УАЗ-469','Volga-3102':'ГАЗ-3102 «Волга»',
 'GAZelle-Next':'ГАЗель NEXT','Lada-Priora':'LADA Priora','Lada-Niva':'LADA Niva',
 minibus:'Маршрутка · ГАЗель NEXT',delivery:'Грузовик · ГАЗель с фургоном',taxi:'Такси · Volkswagen Passat'
}
export function carLabel(id){
 if(yardAssets[id])return yardAssets[id][0]
 if(labels[id])return labels[id]
 const clean=id.replace(/_[a-f\d]{10}$/,'').replaceAll('_',' ').replace(' check','')
 return clean.replace(/\b[A-Z]{4,}\b/g,m=>m[0]+m.slice(1).toLowerCase())
}

export function vehicles(parent,mobile,prepareFade){
 const retiring=[],cache=new Map(),pending=new Set(),failed=new Set(),requested=new Map()
 const budget=mobile?10:24,radius=mobile?76:125
 const details=vehicleDetails(parent)
 const clip=new T.Frustum(),matrix=new T.Matrix4(),bounds=new T.Sphere(new T.Vector3(),3.4)
 const scale=new T.Vector3(),rotation=new T.Euler(0,0,0,'YXZ')
 let list,frame=0,hits=0
 const picks=[]
 function pick(raycaster){
  if(!parent.visible)return null
  let best=null
  const ray=new T.Ray(),box=new T.Box3(),point=new T.Vector3()
  for(let i=0;i<hits;i++){
   const {x,y,z,yaw,slope,roll,model,parked}=picks[i]
   const [name,length,h,w]=model
   matrix.makeRotationFromEuler(rotation.set(-slope,yaw,roll,'YXZ')).setPosition(x,y,z).invert()
   ray.copy(raycaster.ray).applyMatrix4(matrix)
   box.min.set(-w/2,0,-length/2);box.max.set(w/2,h,length/2)
   if(!ray.intersectBox(box,point))continue
   const distance=point.distanceTo(ray.origin)
   if(distance<raycaster.near||distance>raycaster.far||best&&distance>=best.distance)continue
   best={id:name,name:carLabel(name),x,y,z,parked,distance}
  }
  return best
 }
 async function get(path){
  const r=await fetch(new URL('./cars/'+path,import.meta.url))
  if(!r.ok)throw Error(path)
  return r
 }
 const ready=get('fleet.json?v=6').then(r=>r.json()).then(data=>{list=data})
  .catch(error=>console.warn('Упрощённые машины',error))
 async function load(model){
  const [name]=model
  pending.add(name)
  try{
   const asset=yardAssets[name],spec=asset?null:Object.values(services).find(a=>a[0]===name)
   const file=asset?'yard/'+asset[1]:spec?sedan:name
   const base=spec&&name!=='taxi'?null:carGeometry(await (await get(file+'.glb?v=9')).arrayBuffer())
   const geometry=spec?serviceBody(spec,base):name==='KamAZ-54901'?detailKamazCab(base,model[1]):base
   const roadCar=isChineseCar(name)
   const surface={vertexColors:true,side:T.DoubleSide}
   const material=roadCar
    ?new T.MeshPhongMaterial({...surface,shininess:40,specular:0x444444})
    :new T.MeshLambertMaterial({...surface,flatShading:!!spec})
   material.forceSinglePass=true
   const mesh=new T.InstancedMesh(geometry,material,32)
   mesh.name=name;mesh.count=0;mesh.visible=false;mesh.frustumCulled=false
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   prepareFade(mesh)
   mesh.geometry.setAttribute('cabinVisible',new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count),1))
   driverGlazing(material,model)
   if(!asset||roadCar){
    if(details){
     const trim=vehicleTrim(geometry,model)
     trim.authoredRims=roadCar||authoredRims.has(name)
     mesh.userData.trim=trim
    }
    model.lights=lampPositions(geometry,model)
   }
   mesh.userData.last=frame
   parent.add(mesh);cache.set(name,mesh)
  }catch(error){failed.add(name);console.warn('Модель автомобиля',name,error)}
  finally{pending.delete(name)}
 }
 function begin(camera){
  details?.begin()
  for(const old of retiring){
   parent.remove(old)
   old.geometry.dispose();old.material.dispose();old.dispose()
  }
  retiring.length=0
  frame++;hits=0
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
 function draw(car,eye,x,y,z,yaw,slope,alpha){
  if(!list)return
  const model=modelOf(car)
  const [name,length,height]=model
  bounds.center.set(x,y+height/2,z)
  bounds.radius=Math.max(3.4,length*.55)
  const dist=bounds.center.distanceToSquared(eye)
  if(dist>350*350||!clip.intersectsSphere(bounds))return
  const roll=car.parked?car.roll||0:0
  if(alpha>.2){
   const slot=picks[hits++]??={}
   slot.x=x;slot.y=y;slot.z=z;slot.yaw=yaw;slot.slope=slope;slot.roll=roll;slot.model=model;slot.parked=!!car.parked
  }
  if(dist>radius*radius||failed.has(name))return
  // Give priority to the three service silhouettes and moving traffic.
  const closeInspection=car.inspection&&dist<18*18
  const priority=dist*(closeInspection?.018:car.inspection?(yardAssets[name]?.04:.26):car.parked?1.8:(car.bus||car.taxi||car.truck) ? .1 : 1)
  if(priority<(requested.get(name)?.priority??Infinity))requested.set(name,{priority,model})
  const mesh=cache.get(name)
  if(!mesh||mesh.count>=mesh.instanceMatrix.count){
   if(details&&!car.inspection&&dist<52*52){
    const length=car.parked?4.38:car.length
    const width=car.parked?.945:car.bus||car.truck?1.08:length>4.6?1.045:.945
    const axle=length*(car.parked?.315:.32)
    const wheels=[[-width,.35,axle,.205,-1],[width,.35,axle,.205,1],
     [-width,.35,-axle,.205,-1],[width,.35,-axle,.205,1]]
    details.draw(car,x,y,z,yaw,slope,{wheels,end:[[-1,.56,-length/2-.018],[1,.56,length/2+.018]]},eye,alpha)
   }
   return
  }
  const occupant=mesh.userData.trim&&details.draw(car,x,y,z,yaw,slope,mesh.userData.trim,eye,alpha)
  mesh.geometry.attributes.cabinVisible.setX(mesh.count,+!!occupant)
  matrix.makeRotationFromEuler(rotation.set(-slope,yaw,roll,'YXZ')).scale(scale.setScalar(length))
  matrix.setPosition(x,y,z)
  mesh.geometry.attributes.carOpacity.setX(mesh.count,alpha)
  mesh.setMatrixAt(mesh.count++,matrix)
  mesh.userData.last=frame
  return model
 }
 function finish(){
  details?.finish()
  const wanted=[...requested.keys()].sort((a,b)=>requested.get(a).priority-requested.get(b).priority).slice(0,budget)
  for(const [name,mesh] of cache){
   mesh.visible=mesh.count>0
   if(mesh.visible){
    for(const a of [mesh.instanceMatrix,mesh.geometry.attributes.carOpacity,mesh.geometry.attributes.cabinVisible]){
     a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true
    }
   }
  }
  for(const name of wanted){
   if(pending.size>=(mobile?1:2))break
   if(cache.has(name)||pending.has(name))continue
   if(cache.size+pending.size>=budget){
    const old=[...cache.values()].filter(m=>!wanted.includes(m.name)).sort((a,b)=>a.userData.last-b.userData.last)[0]
    if(!old)break
    cache.delete(old.name);retiring.push(old)
   }
   load(requested.get(name).model)
  }
 }
 return {begin,draw,finish,ready,pick,parkedFootprint,inspectionModels:()=>list?[...list.local,...list.city,...fleetPools(list).infrequent,...fleetPools(list).exotic,services.bus,...yardModels.filter(([id])=>id!=='KamAZ-5320')]:[],bodyHeight:car=>modelOf(car)?.[2]??(car.bus?2.72:car.truck?3.04:1.66)}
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
 if(merge&&(lane<1.2||lane>merge.offset+.3)){
  const u=Math.min(1,Math.max(0,((reverse?-1:1)*(s-merge.at)+6)/12))
  lane+=(merge.offset-lane)*u*u*(3-2*u)
 }
 out.x=x-dz*lane;out.z=z+dx*lane
 out.dx=dx;out.dz=dz
 return out
}

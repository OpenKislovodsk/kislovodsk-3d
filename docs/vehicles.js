import * as T from './three.module.min.js'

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
 g.setIndex(attr(2,Uint16Array,1))
 g.computeVertexNormals()
 return g
}

export function chooseModel(list,rank){
 const pool=rank<.37?list.local:rank<.93?list.city:list.rare
 const fraction=rank<.37?rank/.37:rank<.93?(rank-.37)/.56:(rank-.93)/.07
 return pool[Math.min(pool.length-1,Math.floor(fraction*pool.length))]
}

export function vehicles(parent,mobile,prepareFade){
 const retiring=[],cache=new Map(),pending=new Set(),failed=new Set(),requested=new Map()
 const budget=mobile?10:24,radius=mobile?76:125
 const clip=new T.Frustum(),matrix=new T.Matrix4(),bounds=new T.Sphere(new T.Vector3(),3.4)
 const scale=new T.Vector3(),rotation=new T.Euler(0,0,0,'YXZ')
 let list,frame=0
 async function get(path){
  const r=await fetch(new URL('./cars/'+path,import.meta.url))
  if(!r.ok)throw Error(path)
  return r
 }
 const ready=get('fleet.json?v=2').then(r=>r.json()).then(data=>{list=data})
  .catch(error=>console.warn('Упрощённые машины',error))
 async function load(name){
  pending.add(name)
  try{
   const geometry=carGeometry(await (await get(name+'.glb?v=2')).arrayBuffer())
   const material=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide})
   material.forceSinglePass=true
   const mesh=new T.InstancedMesh(geometry,material,32)
   mesh.name=name;mesh.count=0;mesh.visible=false;mesh.frustumCulled=false
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   prepareFade(mesh)
   mesh.userData.last=frame
   parent.add(mesh);cache.set(name,mesh)
  }catch(error){failed.add(name);console.warn('Модель автомобиля',name,error)}
  finally{pending.delete(name)}
 }
 function begin(camera){
  for(const old of retiring){
   parent.remove(old)
   old.geometry.dispose();old.material.dispose();old.dispose()
  }
  retiring.length=0
  frame++
  requested.clear()
  clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(const mesh of cache.values())mesh.count=0
 }
 function draw(car,eye,x,y,z,yaw,slope,alpha){
  if(!list||car.bus||car.truck||car.taxi)return
  bounds.center.set(x,y+.85,z)
  const dist=bounds.center.distanceToSquared(eye)
  if(dist>radius*radius||!clip.intersectsSphere(bounds))return
  const model=chooseModel(list,car.rankModel)
  const [name,length]=model
  if(failed.has(name))return
  if(dist<(requested.get(name)??Infinity))requested.set(name,dist)
  const mesh=cache.get(name)
  if(!mesh||mesh.count>=mesh.instanceMatrix.count)return
  matrix.makeRotationFromEuler(rotation.set(-slope,yaw,0,'YXZ')).scale(scale.setScalar(length))
  matrix.setPosition(x,y,z)
  mesh.geometry.attributes.carOpacity.setX(mesh.count,alpha)
  mesh.setMatrixAt(mesh.count++,matrix)
  mesh.userData.last=frame
  return model
 }
 function finish(){
  const wanted=[...requested.keys()].sort((a,b)=>requested.get(a)-requested.get(b)).slice(0,budget)
  for(const [name,mesh] of cache){
   mesh.visible=mesh.count>0
   if(mesh.visible){
    for(const a of [mesh.instanceMatrix,mesh.geometry.attributes.carOpacity]){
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
   load(name)
  }
 }
 return {begin,draw,finish,ready}
}

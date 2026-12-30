import * as T from './three.module.min.js'
import {readAsset} from './asset-store.js?v=2129'
import {tintGlazing} from './vehicle-details.js?v=2129'
import {lensFor} from './vehicle-optics.js?v=2113'
const {max}=Math

// Light bodies of every street car in one file (tools/build-traffic-cars.mjs far).
// They stand in beyond the detail radius and while a full model is loading, so a
// car keeps its shape and paint from the first moment it can be seen.
export function parseFar(data){
 const size=new DataView(data).getUint32(0,true),base=4+size
 const list=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,size)))
 return new Map(list.map(([id,vertices,indices,offset])=>{
  const g=new T.BufferGeometry(),at=base+offset
  g.setAttribute('position',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int16Array(data,at,vertices*4),4),3,0,true))
  g.setAttribute('color',new T.BufferAttribute(new Uint8Array(data,at+vertices*8,vertices*4),4,true))
  g.setIndex(new T.BufferAttribute(new Uint16Array(data,at+vertices*12,indices),1))
  return [id,g]
 }))
}

// The prevailing body colour, for the dots that stand for cars from high above.
function paint(geometry){
 const {position,color}=geometry.attributes,index=geometry.index.array,c=color.array,votes=new Map()
 const [a,b,d]=[0,1,2].map(()=>new T.Vector3())
 for(let t=0;t<index.length;t+=3){
  const i=index[t]*4
  a.fromBufferAttribute(position,index[t]);b.fromBufferAttribute(position,index[t+1]);d.fromBufferAttribute(position,index[t+2])
  // Leave out glass, tyres and the underbody.
  if(c[i+3]<128||(a.y+b.y+d.y)/3<.1)continue
  const area=b.sub(a).cross(d.sub(a)).length(),key=(c[i]>>4)*256+(c[i+1]>>4)*16+(c[i+2]>>4),v=votes.get(key)
  if(v)v.area+=area;else votes.set(key,{area,i})
 }
 const ranked=[...votes.values()].sort((a,b)=>b.area-a.area)
 // Trim and shadows are dark on every car. Prefer a real colour if there is one.
 const best=ranked.find(v=>max(c[v.i],c[v.i+1],c[v.i+2])>=16&&v.area>ranked[0].area*.3)??ranked[0]
 return best?new T.Color(c[best.i]/255,c[best.i+1]/255,c[best.i+2]/255):null
}

function farLights([id,length,height,width]){
 const profile=lensFor(id)??[[width*.33,Math.min(.75,height*.45)],[width*.33,Math.min(.85,height*.52)]]
 return profile.flatMap(([x,y],end)=>[-1,1].map(side=>({x:side*x,y,z:(end?-1:1)*(length*.49),front:!end})))
}

export function farFleet(parent,prepareFade,capacity=96){
 let shapes
 const meshes=new Map(),lit=new Map(),group=new T.Group()
 group.name='Автомобили · вдали'
 parent.add(group)
 const ready=readAsset(new URL('./cars/fleet-far.bin?v=1',import.meta.url)).then(data=>{shapes=parseFar(data)})
  .catch(error=>console.warn('Дальние машины',error))
 function meshFor(model){
  const [id]=model
  let mesh=meshes.get(id)
  if(mesh)return mesh
  const geometry=shapes.get(id)
  if(!geometry)return null
  geometry.computeVertexNormals()
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  material.forceSinglePass=true
  mesh=new T.InstancedMesh(geometry,material,capacity)
  mesh.name=id+' · вдали';mesh.count=0;mesh.visible=false;mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  prepareFade(mesh);tintGlazing(material,model)
  group.add(mesh);meshes.set(id,mesh)
  lit.set(id,Object.assign([...model],{optics:false,lights:farLights(model)}))
  return mesh
 }
 const tones=new Map()
 return {
  ready,
  tone(id){
   if(!shapes)return null
   if(!tones.has(id))tones.set(id,shapes.has(id)?paint(shapes.get(id)):null)
   return tones.get(id)
  },
  begin(){for(const mesh of meshes.values())mesh.count=0},
  // Returns the model with its lamp positions, or nothing when the caller has to
  // fall back to a plain box.
  draw(model,matrix,alpha){
   if(!shapes)return
   const mesh=meshFor(model)
   if(!mesh||mesh.count>=capacity)return
   mesh.geometry.attributes.carOpacity?.setX(mesh.count,alpha)
   mesh.setMatrixAt(mesh.count++,matrix)
   return lit.get(model[0])
  },
  finish(){
   for(const mesh of meshes.values()){
    mesh.visible=mesh.count>0
    if(!mesh.visible)continue
    for(const a of [mesh.instanceMatrix,mesh.geometry.attributes.carOpacity]){
     if(!a)continue
     a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true
    }
   }
  }
 }
}

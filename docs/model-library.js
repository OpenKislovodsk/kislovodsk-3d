import * as T from './three.module.min.js'
import {readAsset} from './asset-store.js?v=20'

// Read our instanced GLB subset. Reuse studio's unit shapes, lighting,
// layer switches and collision grid instead of creating one draw per node.
export function decodeModel(buffer){
 const v=new DataView(buffer),uint=i=>v.getUint32(i,true)
 const end=20+uint(12),start=end+8
 if(uint(0)!==0x46546c67||uint(4)!==2||uint(8)!==buffer.byteLength||uint(16)!==0x4e4f534a||uint(end+4)!==0x004e4942)throw Error('GLB')
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,end-20)))
 function values(index,width){
  const a=doc.accessors[index],b=doc.bufferViews[a.bufferView]
  if(a.componentType!==5126||b.byteLength!==a.count*width*4)throw Error('Invalid instance buffer')
  return new Float32Array(buffer,start+b.byteOffset,a.count*width)
 }
 const groups=doc.nodes.map(node=>{
  const attr=node.extensions.EXT_mesh_gpu_instancing.attributes
  const mesh=doc.meshes[node.mesh],info=mesh.extras
  const color=new T.Color().fromArray(doc.materials[mesh.primitives[0].material].pbrMetallicRoughness.baseColorFactor)
  const pos=values(attr.TRANSLATION,3),rot=values(attr.ROTATION,4),size=values(attr.SCALE,3)
  if(pos.length!==size.length||pos.length*4!==rot.length*3)throw Error('Inconsistent transforms')
  return {info,color,pos,rot,size}
 })
 return {groups,signs:doc.extras.signs}
}

export async function loadModels(sites){
 const assets=new Map()
 let next=0
 async function load(){
  while(next<sites.length){
   const [name]=sites[next++]
   try{
    const url=new URL('./monuments/'+name+'.glb?v='+(name==='krugozor'?6:name==='station'?5:name==='circus'?4:name==='cathedral'?3:['colonnade','narzan','emergency'].includes(name)?3:2),import.meta.url)
    const bytes=await readAsset(url,{signal:AbortSignal.timeout(6500)})
    assets.set(name,decodeModel(bytes))
   }catch(e){console.warn('Встроенная модель',name,e)}
  }
 }
 await Promise.all([load(),load(),load()])
 return assets
}
export function restoreModel(studio,asset,x,y,z,cathedralSDF){
 const point=new T.Vector3(),scale=new T.Vector3(),q=new T.Quaternion(),matrix=new T.Matrix4()
 for(const {info,color,pos,rot,size} of asset.groups){
  studio.level(info.layer,info.far)
  for(let i=0;i<pos.length/3;i++){
   point.fromArray(pos,3*i);point.x+=x;point.y+=y;point.z+=z
   matrix.compose(point,q.fromArray(rot,4*i),scale.fromArray(size,3*i))
   studio.insert(info.geo,matrix.elements,color,info.lit,info.detail?cathedralSDF:null)
  }
 }
 for(const [layer,far,u,v,w,a,...label] of asset.signs){
  studio.level(layer,far)
  studio.place(x+u,y+v,z+w,a).sign(0,0,0,...label)
 }
}

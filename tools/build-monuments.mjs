// Run with Node from any directory. The generated files are standalone GLBs.
import {readFileSync,writeFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {sites} from '../docs/landmarks.js'
import {forecourtHeight} from '../docs/vokzalnaya.js'
import {krugozorGrade} from '../docs/krugozor.js'
const dem=new Int16Array(Uint8Array.from(readFileSync(new URL('../docs/elevation.bin',import.meta.url))).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const y=((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880
 if(z<=-382||z>=-109)return y
 const edge=Math.max(Math.abs(x-34-(z+210)*.31)-39,Math.abs(z+241)-98)
 return y+(-45.15+(z+210)*.009-y)*(1-T.MathUtils.smoothstep(edge,0,30))
}
const selected=process.argv.slice(2)
for(const [name,x,z,build] of sites){
 if(selected.length&&!selected.includes(name))continue
 const terrain=name==='station'?(x,z)=>forecourtHeight(x,z,height(x,z))
  :name==='krugozor'?(x,z)=>krugozorGrade(x,z,height(x,z)):height
 const y=terrain(x,z),groups=new Map(),signs=[],chunks=[],shapes=new Map()
 const v=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),m=new T.Matrix4()
 build(studio(null,{
  part(geo,geometry,matrix,col,layer,far,lit,detail){
   const key=[geo,col,layer,far,lit,detail].join('/')
   if(!groups.has(key))groups.set(key,{geometry,col,extras:{geo,layer,far,lit,detail},pos:[],rot:[],size:[]})
   const g=groups.get(key)
   m.fromArray(matrix).decompose(v,q,s)
   g.pos.push(v.x-x,v.y-y,v.z-z);g.rot.push(...q.toArray());g.size.push(...s.toArray())
  },
  sign(layer,far,u,h,w,...data){signs.push([layer,far,u-x,h-y,w-z,...data])}
 }),terrain)
 const doc={asset:{version:'2.0',generator:'Kislovodsk 3D'},scene:0,scenes:[{name,nodes:[]}],extensionsUsed:['EXT_mesh_gpu_instancing'],extensionsRequired:['EXT_mesh_gpu_instancing'],nodes:[],materials:[],meshes:[],bufferViews:[],accessors:[],extras:{signs}}
 let offset=0
 function access(array,n,bounds=false){
  const i=doc.bufferViews.length,b=Buffer.from(array.buffer,array.byteOffset,array.byteLength)
  doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:b.length})
  const a={bufferView:i,componentType:array instanceof Float32Array?5126:5123,count:array.length/n,type:['','SCALAR','VEC2','VEC3','VEC4'][n]}
  if(bounds){
   const box=new T.Box3().setFromArray(array)
   a.min=box.min.toArray();a.max=box.max.toArray()
  }
  doc.accessors.push(a)
  const pad=(-b.length)&3
  chunks.push(b,Buffer.alloc(pad));offset+=b.length+pad
  return i
 }
 for(const {geometry:g,extras,col,pos,rot,size} of groups.values()){
  if(!shapes.has(g)){
   const primitive={attributes:{POSITION:access(g.attributes.position.array,3,true),NORMAL:access(g.attributes.normal.array,3)}}
   if(g.index)primitive.indices=access(g.index.array,1)
   shapes.set(g,primitive)
  }
  const material=doc.materials.length
  const rgb=new T.Color(col).toArray()
  doc.materials.push({pbrMetallicRoughness:{baseColorFactor:[...rgb,1],metallicFactor:0,roughnessFactor:.78}})
  doc.meshes.push({extras,primitives:[{...shapes.get(g),material}]})
  const attributes={TRANSLATION:access(new Float32Array(pos),3,true),ROTATION:access(new Float32Array(rot),4),SCALE:access(new Float32Array(size),3)}
  doc.nodes.push({mesh:material,extensions:{EXT_mesh_gpu_instancing:{attributes}}})
  doc.scenes[0].nodes.push(material)
 }
 doc.buffers=[{byteLength:offset}]
 const json=Buffer.from(JSON.stringify(doc)),header=Buffer.alloc(20+json.length+((-json.length)&3)+8,32)
 json.copy(header,20)
 for(const [i,value] of [[0,0x46546c67],[4,2],[8,header.length+offset],[12,header.length-28],[16,0x4e4f534a],[header.length-8,offset],[header.length-4,0x004e4942]])header.writeUInt32LE(value,i)
 writeFileSync(new URL('../docs/monuments/'+name+'.glb',import.meta.url),Buffer.concat([header,...chunks]))
 console.log(name,offset,groups.size)
}

// Indexed, vertex-colour GLB encoder shared by the vehicle generators.
import * as T from '../docs/three.module.min.js'

export function encode({p,c,faces}){
 const views=[],pieces=[]
 let offset=0
 for(const [array,target] of [[p,34962],[c,34962],[faces,34963]]){
  const bytes=Buffer.from(array.buffer)
  views.push({buffer:0,byteOffset:offset,byteLength:bytes.length,target})
  pieces.push(bytes,Buffer.alloc((4-bytes.length%4)%4))
  offset+=bytes.length+(4-bytes.length%4)%4
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3));g.computeBoundingBox()
 const j=JSON.stringify({asset:{version:'2.0',generator:'Kislovodsk 3D'},scene:0,scenes:[{nodes:[0]}],
  nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,COLOR_0:1},indices:2}]}],
  buffers:[{byteLength:offset}],bufferViews:views,accessors:[
   {bufferView:0,type:'VEC3',componentType:5126,count:p.length/3,min:g.boundingBox.min.toArray(),max:g.boundingBox.max.toArray()},
   {bufferView:1,type:'VEC4',componentType:5121,count:c.length/4,normalized:true},
   {bufferView:2,type:'SCALAR',componentType:5123,count:faces.length}]})
 const json=Buffer.from(j+' '.repeat((4-Buffer.byteLength(j)%4)%4))
 const head=Buffer.alloc(20),bin=Buffer.alloc(8)
 ;[0x46546c67,2,28+json.length+offset,json.length,0x4e4f534a].forEach((value,i)=>head.writeUInt32LE(value,i*4))
 bin.writeUInt32LE(offset);bin.writeUInt32LE(0x004e4942,4)
 return Buffer.concat([head,json,bin,...pieces])
}

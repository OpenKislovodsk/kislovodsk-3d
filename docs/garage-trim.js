import * as T from './three.module.min.js'

// Close-up trim is made in metres, facing +Z like the source vehicle.
// Batch the separate mouldings into one draw. The cars made by
// tools/build-drive-cars.mjs carry their own trim.
export function garageTrim(car,body){
 const vertices=[],colors=[],normals=[]
 const chrome=0xc2c8ca
 const p=new T.Vector3(),normal=new T.Vector3()
 const box=new T.BoxGeometry()
 function add(shape,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz))
  matrix.scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
  const nm=new T.Matrix3().getNormalMatrix(matrix),c=new T.Color(color)
  const {position,normal:direction}=shape.attributes
  for(const j of shape.index.array){
   p.fromBufferAttribute(position,j).applyMatrix4(matrix)
   normal.fromBufferAttribute(direction,j).applyNormalMatrix(nm)
   vertices.push(p.x,p.y,p.z)
   normals.push(normal.x,normal.y,normal.z)
   colors.push(c.r,c.g,c.b)
  }
 }
 const bar=(color,...args)=>add(box,color,...args)
 const ring=new T.TorusGeometry(1,.06,10,48)
 const {key}=car
 if(key==='GAZ-24'){
  // The first-series grille carries a narrow enamel badge.
  bar(0xc9cace,0,.728,2.313,.075,.122,.018)
  bar(0x981420,0,.728,2.324,.062,.11,.008)
  bar(0xebd7c5,0,.719,2.329,.044,.007,.003)
  for(const side of [-1,1]){
   add(ring,chrome,side*.695,.698,2.247,.105,.105,.09)
   for(const z of [-1.19,1.59]){
    const cap=new T.TorusGeometry(.129,.006,8,40)
    add(cap,0xb7bdc0,side*.83,.324,z,1,1,1,0,Math.PI/2)
   }
  }
 }
 if(!vertices.length)return
 const geometry=new T.BufferGeometry()
 for(const [key,array] of [['position',vertices],['normal',normals],['color',colors]]){
  geometry.setAttribute(key,new T.Float32BufferAttribute(array,3))
 }
 const trim=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true}))
 trim.rotation.y=Math.PI
 body.add(trim)
}

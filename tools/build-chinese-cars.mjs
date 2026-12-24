// Run with node tools/build-chinese-cars.mjs. The output uses the map's
// indexed, vertex-colour GLB layout. dimensions and stations are in metres.
import {writeFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'

const cars=[
 {
  id:'Haval-H6',length:4.703,width:1.886,height:1.73,base:2.738,front:1.4,r:.37,
  paint:0x827563,roofRail:true,grille:'haval',stem:true,tail:'split',
  shell:[[-1,.86,.99,.61],[-.82,.99,1.11,.93],[-.57,1,1.21,.96],[-.12,1,1.2,.96],[.31,1,1.17,.96],[.66,.99,1.13,.95],[.88,.95,1.06,.9],[1,.83,.95,.62]],
  greenhouse:[[-.91,.73,1.19],[-.76,.84,1.53],[-.58,.86,1.71],[-.17,.86,1.73],[.15,.85,1.69],[.36,.82,1.57],[.61,.82,1.15]]
 },
 {
  id:'Chery-Tiggo-8-Pro',length:4.722,width:1.86,height:1.745,base:2.71,front:1.34,r:.36,
  paint:0x25485c,roofRail:true,grille:'chery',tail:'bar',
  shell:[[-1,.87,1.02,.62],[-.89,.96,1.15,.89],[-.62,1,1.22,.98],[-.17,.98,1.2,.95],[.28,.99,1.21,.97],[.6,1,1.18,.97],[.86,.95,1.1,.92],[1,.83,.97,.64]],
  greenhouse:[[-.92,.8,1.19],[-.81,.86,1.57],[-.67,.87,1.715],[-.18,.87,1.745],[.1,.86,1.72],[.37,.84,1.6],[.6,.82,1.18]]
 },
 {
  id:'Geely-Emgrand',length:4.638,width:1.822,height:1.46,base:2.65,front:1.32,r:.325,
  paint:0x7c8387,grille:'geely',tail:'bar',
  shell:[[-1,.85,.85,.63],[-.88,.96,.96,.84],[-.7,.98,.99,.92],[-.28,1,1.0,.97],[.24,1,.99,.96],[.64,.98,.96,.94],[.86,.95,.88,.84],[1,.82,.8,.59]],
  greenhouse:[[-.78,.8,.96],[-.58,.81,1.08],[-.40,.85,1.34],[-.17,.85,1.46],[.11,.84,1.447],[.29,.81,1.35],[.56,.8,.97]]
 }
]

const rubber=0x191b20,black=0x252a30,glass=0x273d49,chrome=0xc8cdd0,red=0xc71928,white=0xdce7e8
const boxShape=new T.BoxGeometry(),wheelShape=new T.CylinderGeometry(.5,.5,1,28).rotateZ(Math.PI/2)
const tint=new T.Color()

function build(m){
 const points=[],colors=[],faces=[],tmp=new T.Vector3(),rotation=new T.Euler()
 const nose=m.length/2,suv=m.grille!=='geely'
 const widthAt=(fraction)=>m.width*fraction/2
 function vertex([x,y,z],color){
  tint.setHex(color)
  points.push(x,y,z);colors.push(tint.r,tint.g,tint.b)
  return points.length/3-1
 }
 function patch(rows,color){
  const ids=rows.map(row=>row.map(p=>vertex(p,color)))
  for(let i=1;i<ids.length;i++)for(let j=1;j<ids[i].length;j++){
   const a=ids[i-1][j-1],b=ids[i-1][j],c=ids[i][j-1],d=ids[i][j]
   faces.push(a,b,d,a,d,c)
  }
 }
 function poly(outline,z,color){
  const first=points.length/3
  const flat=outline.map(([x,y])=>new T.Vector2(x,y))
  for(const p of outline)vertex([...p,z],color)
  for(const triangle of T.ShapeUtils.triangulateShape(flat,[]))faces.push(...triangle.map(i=>first+i))
 }
 function part(shape,x,y,z,w,h,d,color,pitch=0,roll=0){
  const start=points.length/3,p=shape.getAttribute('position')
  rotation.set(pitch,0,roll)
  for(let i=0;i<p.count;i++){
   tmp.fromBufferAttribute(p,i)
   tmp.set(tmp.x*w,tmp.y*h,tmp.z*d).applyEuler(rotation)
   vertex([x+tmp.x,y+tmp.y,z+tmp.z],color)
  }
  for(const i of shape.index.array)faces.push(start+i)
 }
 const box=(...args)=>part(boxShape,...args)
 function rod(a,b,w,color){
  if(Math.abs(a[2]-b[2])>.01){
   const delta=new T.Vector3(...b).sub(new T.Vector3(...a))
   const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),delta.clone().normalize())
   const start=points.length/3
   for(let i=0;i<boxShape.attributes.position.count;i++){
    tmp.fromBufferAttribute(boxShape.attributes.position,i)
    tmp.set(tmp.x*delta.length(),tmp.y*w,tmp.z*w).applyQuaternion(q)
    vertex([tmp.x+(a[0]+b[0])/2,tmp.y+(a[1]+b[1])/2,tmp.z+(a[2]+b[2])/2],color)
   }
   for(const i of boxShape.index.array)faces.push(start+i)
  }else{
   const dx=b[0]-a[0],dy=b[1]-a[1]
   box((a[0]+b[0])/2,(a[1]+b[1])/2,a[2],Math.hypot(dx,dy),w,w,color,0,Math.atan2(dy,dx))
  }
 }
 function interp(table,f){
  const j=table.findIndex(row=>row[0]>=f)
  if(j<1)return table[j===0?0:table.length-1].slice(1)
  const a=table[j-1],b=table[j],t=(f-a[0])/(b[0]-a[0])
  return a.slice(1).map((v,i)=>v+(b[i+1]-v)*t)
 }
 const axles=[m.front-m.base,m.front]
 const arch=m.r+.045
 const breaks=new Set(m.shell.map(row=>row[0]))
 for(let i=-40;i<=40;i++)breaks.add(i/40)
 for(const a of axles)for(const s of [-1,1])breaks.add((a+s*arch)/nose)
 const zs=[...breaks].filter(f=>Math.abs(f)<=1).sort((a,b)=>a-b)
 const sill=suv?.29:.24
 function hole(z){
  const distance=Math.min(...axles.map(a=>Math.abs(a-z)))
  return distance<arch?Math.max(sill,m.r+Math.sqrt(arch**2-distance**2)):sill
 }
 const cap=f=>{
  const [w,y,lip]=interp(m.shell,f)
  return {w:widthAt(w),y,lip:widthAt(lip),z:f*nose}
 }
 for(const side of [-1,1]){
  patch(zs.map(f=>{
   const {w,y,lip,z}=cap(f),floor=hole(z)
   const edge=Math.min(floor,y-.12)
   return [[side*w*.89,edge,z],[side*w,Math.max(edge+.025,y-.30),z],[side*w*.99,y-.14,z],[side*lip,y,z]]
  }),m.paint)
  if(suv)patch(zs.map(f=>{
   const {w,z}=cap(f),low=hole(z)
   return [[side*w*.89,low+.001,z],[side*(w*.906+.003),low+.037,z]]
  }),black)
 }
 patch(zs.map(f=>{
  const {y,lip,z}=cap(f)
  return [[-lip,y,z],[-lip*.8,y+.018,z],[0,y+.034,z],[lip*.8,y+.018,z],[lip,y,z]]
 }),m.paint)
 for(const end of [-1,1]){
  const {w,y,lip,z}=cap(end)
  patch([[[-w*.91,.25,z-end*.05],[w*.91,.25,z-end*.05]],[[-w,.43,z],[w,.43,z]],[[-lip,y,z],[lip,y,z]]],m.paint)
 }
 const canopy=m.greenhouse.map(([f,w,y])=>{
  const z=f*nose,y0=cap(f).y
  return {z,w:widthAt(w),y,y0}
 })
 const baseX=g=>g.w*1.055,topX=g=>g.w*.85
 patch(canopy.map(g=>[[-topX(g),g.y-.038,g.z],[-topX(g)*.76,g.y-.008,g.z],
  [0,g.y,g.z],[topX(g)*.76,g.y-.008,g.z],[topX(g),g.y-.038,g.z]]),m.paint)
 for(const side of [-1,1]){
  const panel=g=>[[side*baseX(g),g.y0-.018,g.z],[side*(g.w+.003),g.y-.065,g.z],[side*topX(g),g.y-.038,g.z]]
  patch(canopy.map(panel),glass)
  const edge=canopy.map(g=>[side*baseX(g),g.y0+.006,g.z])
  for(let i=1;i<edge.length;i++)rod(edge[i-1],edge[i],.022,suv?black:chrome)
  for(const i of [0,1,3,5,6]){
   const g=canopy[i]
   rod([side*baseX(g),g.y0,g.z],[side*(g.w+.005),g.y-.05,g.z],i===3?.067:.034,black)
  }
  for(const z of [-.86,.03,.79]){
   const {w,y}=cap(z/nose)
   const seam=new T.Color(m.paint).multiplyScalar(.57).getHex()
   rod([side*(w*.991+.003),y-.15,z],[side*(w*.966+.004),y-.53,z-.036],.012,seam)
  }
  for(const z of [-.61,.42]){
   const {w,y}=cap(z/nose)
   box(side*(w+.008),y-.158,z,.024,.038,.17,suv?m.paint:chrome)
  }
  const mirrorZ=.77,{w,y}=cap(mirrorZ/nose)
  box(side*w,y+.075,mirrorZ,.17,.08,.12,black)
  box(side*(w+.105),y+.113,mirrorZ,.13,.12,.235,m.paint)
  box(side*(w+.108),y+.12,mirrorZ-.116,.105,.082,.014,glass)
  if(m.roofRail)rod([side*.57,m.height-.015,-1.3],[side*.57,m.height-.014,.54],.045,black)
  for(const z of axles){
   const x=side*(m.width/2-.108)
   part(wheelShape,x,m.r,z,.208,2*m.r,2*m.r,rubber)
   part(wheelShape,x+side*.104,m.r,z,.022,1.43*m.r,1.43*m.r,black)
   part(wheelShape,x+side*.129,m.r,z,.018,m.r*.42,m.r*.42,chrome)
  }
 }
 for(const [a,b] of [[canopy[0],canopy[2]],[canopy[5],canopy[6]]]){
  patch([a,b].map(g=>[[-topX(g),g.y+.009,g.z],[0,g.y+.012,g.z],[topX(g),g.y+.009,g.z]]),glass)
 }
 const front=nose+.006,back=-front
 const grille=m.grille==='haval'?[.79,.56,.91]:m.grille==='chery'?[.72,.5,.96]:[.55,.51,.8]
 const [gw,low,high]=grille
 const outline=[[-gw*.73,low],[gw*.73,low],[gw,high-.05],[gw*.84,high],[-gw*.84,high],[-gw,high-.05]]
 poly(outline,front,black)
 if(m.grille==='geely'){
  for(let i=-9;i<=9;i++)box(i*.046,.66,front+.006,.012,.236,.014,chrome)
  for(let i=0;i<outline.length;i++)rod([...outline[i],front+.013],[...outline[(i+1)%outline.length],front+.013],.027,chrome)
 }else{
  for(let row=0;row<6;row++)for(let k=-10;k<=10;k++){
   const y=low+.05+row*(high-low-.08)/6,x=(k+(row%2)*.5)*.064
   if(Math.abs(x)>gw*(.76+.033*row)-.025)continue
   if(m.grille==='chery')box(x,y,front+.01,.034,.034,.014,chrome,0,Math.PI/4)
   else box(x,y,front+.009,.041,.016,.016,chrome)
  }
 }
 box(0,high-.053,front+.024,m.grille==='haval'?.205:.11,.055,.013,m.grille==='geely'?0x547780:chrome)
 for(const side of [-1,1]){
  const bulbY=suv?1.008:.835
  const x0=suv?.47:.43,x1=suv?.83:.82
  poly([[x0*side,bulbY-.048],[x1*side,bulbY-.008],[x1*side,bulbY+.044],[x0*side,bulbY+.006]],front-.012,black)
  rod([x0*side,bulbY-.008,front+.013],[x1*side,bulbY+.023,front+.013],.022,white)
  if(m.stem)box(.796*side,.784,front+.015,.03,.289,.022,white)
  const y=suv?.985:.835
  const o=suv?.82:.81
  poly([[side*.44,y-.058],[side*o,y-.087],[side*o,y+.01],[side*.44,y+.027]],back-.012,black)
  rod([side*(m.tail==='bar'?0:.44),y-.002,back-.025],[side*o,y-.039,back-.025],.027,red)
  box(.65*side,.385,back-.003,.15,.039,.035,red)
 }
 box(0,.352,0,m.width*.76,.075,m.length*.88,black)
 const axis=[[],[],[]]
 for(let i=0;i<points.length;i++)axis[i%3].push(points[i])
 const centre=(Math.max(...axis[2])+Math.min(...axis[2]))/2
 const scale=[m.width/(Math.max(...axis[0])-Math.min(...axis[0])),m.height/Math.max(...axis[1]),
  m.length/(Math.max(...axis[2])-Math.min(...axis[2]))]
 const p=new Float32Array(points.map((v,i)=>(v-(i%3===2?centre:0))*scale[i%3]/m.length))
 const c=new Uint8Array(colors.length/3*4)
 for(let i=0;i<colors.length/3;i++)c.set([Math.round(colors[i*3]*255),Math.round(colors[i*3+1]*255),Math.round(colors[i*3+2]*255),255],i*4)
 return {p,c,faces:Uint16Array.from(faces)}
}
function encode({p,c,faces}){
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
for(const car of cars){
 const model=build(car)
 if(model.p.length/3>=65536)throw Error('Too many vertices for '+car.id)
 writeFileSync(new URL('../docs/cars/yard/'+car.id+'.glb',import.meta.url),encode(model))
 console.log(car.id,[car.length,car.height,car.width].join(' × '),model.faces.length/3+' triangles')
}

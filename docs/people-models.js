import * as T from './three.module.min.js'
import {animate,jointCount} from './people-motion.js?v=21323'

// People from the VALID library (MIT), reduced by tools/bake-people.mjs.
// The children, 14 and 15, and the adults from 16 on come from Microsoft
// Rocketbox (MIT).
export const female=[1,2,3,4,5,6,21,22,23,24],male=[7,8,9,10,11,12,13,16,17,18,19]
export const girl=14,boy=15,suited=10,gardener=20,doctor=25
export const isWoman=n=>female.includes(n)||n===girl||n===doctor,isChild=n=>n===girl||n===boy
// Shared by everyone, set once per frame with the season.
export const winter={value:0}
export function decodePerson(data){
 const headerSize=new DataView(data).getUint32(0,true)
 const info=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,headerSize)))
 const n=info.vertices
 let offset=4+Math.ceil(headerSize/4)*4
 function read(Type,count){const a=new Type(data,offset,count);offset+=Math.ceil(a.byteLength/4)*4;return a}
 const pos=read(Int16Array,n*4),nor=read(Int8Array,n*4),uv=read(Uint16Array,n*2),joints=read(Uint8Array,n*4),weights=read(Uint8Array,n*4)
 const near=read(Uint16Array,info.near),far=read(Uint16Array,info.far)
 if(offset!==data.byteLength||near.some(i=>i>=n)||far.some(i=>i>=n)||joints.some(j=>j>=jointCount))throw Error('Person geometry')
 const position=new Float32Array(n*3),normal=new Float32Array(n*3),dress=new Uint8Array(n)
 for(let i=0;i<n;i++){
  for(let c=0;c<3;c++){position[i*3+c]=pos[i*4+c]/12000;normal[i*3+c]=nor[i*4+c]/127}
  dress[i]=nor[i*4+3]
 }
 return {info,position,normal,uv,joints,weights,dress,near,far}
}

// A rucksack that follows the upper back, in the vertex format above.
function rucksack(person){
 const back=person.info.rest[3],parts=[]
 const add=(x,y,z,w,h,d,tilt=0)=>parts.push(new T.SphereGeometry(.5,10,8).applyMatrix4(new T.Matrix4().makeRotationX(tilt)).scale(w,h,d).translate(x,y,z))
 const y=back[1]+.02,z=back[2]-.2
 add(0,y+.02,z,.34,.56,.24);add(0,y-.08,z-.11,.26,.3,.15);add(0,y+.27,z+.01,.3,.16,.22)
 for(const s of [-1,1]){add(s*.18,y-.1,z,.1,.27,.15);add(s*.105,y+.1,back[2]+.125,.05,.42,.05,.1);add(s*.105,y+.27,back[2]+.02,.05,.09,.27)}
 const count=parts.reduce((s,g)=>s+g.attributes.position.count,0),old=person.position.length/3,n=old+count
 const grow=(a,size)=>{const b=new a.constructor(n*size);b.set(a);return b}
 const out={...person,position:grow(person.position,3),normal:grow(person.normal,3),uv:grow(person.uv,2),joints:grow(person.joints,4),weights:grow(person.weights,4),dress:grow(person.dress,1)}
 const extra=[]
 let at=old
 for(const g of parts){
  out.position.set(g.attributes.position.array,at*3);out.normal.set(g.attributes.normal.array,at*3)
  for(const i of g.index.array)extra.push(i+at)
  at+=g.attributes.position.count
 }
 for(let i=old;i<n;i++){out.joints[i*4]=3;out.weights[i*4]=255;out.dress[i]=4}
 out.near=Uint16Array.from([...person.near,...extra]);out.far=Uint16Array.from([...person.far,...extra])
 return out
}

export function personAsset(person,woman,map,child=false){
 const {info}=person,attribute=(a,size,normalized=false)=>new T.BufferAttribute(a,size,normalized)
 const luminance=c=>{const k=new T.Color().setRGB(...c.map(x=>x/255),T.SRGBColorSpace);return Math.max(.012,.3*k.r+.59*k.g+.11*k.b)}
 return {...animate(info.rest,woman,child),info,woman,map,person:true,height:info.height,topLight:luminance(info.top),
  topColor:new T.Color().setRGB(...info.top.map(x=>x/255),T.SRGBColorSpace),winter,
  attributes:{position:attribute(person.position,3),normal:attribute(person.normal,3),uv:attribute(person.uv,2,true),
   joints:attribute(person.joints,4),weights:attribute(person.weights,4,true),dress:attribute(person.dress,1)},
  index:attribute(person.near,1),farIndex:attribute(person.far,1)}
}

const loaded=new Map()
export function loadPerson(number,pack=false){
 const key=number+(pack?'p':'')
 if(loaded.has(key))return loaded.get(key)
 if(typeof DecompressionStream==='undefined')return Promise.resolve(null)
 const url=e=>new URL('./people-assets/'+String(number).padStart(2,'0')+e+'?v=2',import.meta.url)
 const task=(async()=>{
  const response=await fetch(url('.bin.gz'))
  if(!response.ok)throw Error(response.status)
  const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const person=decodePerson(bytes)
  const map=await new T.TextureLoader().loadAsync(url('.webp').href)
  map.flipY=false
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return personAsset(pack?rucksack(person):person,isWoman(number),map,isChild(number))
 })().catch(error=>{
  loaded.delete(key)
  console.warn('Модель человека '+number,error)
  return null
 })
 loaded.set(key,task)
 return task
}

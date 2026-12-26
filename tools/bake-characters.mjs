// Offline conversion of the sources credited in NOTICE.md.
// Copy this script into a scratch directory with three@0.180.0 and meshoptimizer.
// Save the Tevy v1/lod1.glb files and the Objaverse GLBs under the names below.
// Run node bake-characters.mjs <mode> for each key. Copy the .bin.gz files
// to docs/characters. Convert each 1024 x 1024 RGBA image and horse.png
// to RGB WebP (quality 90). The saddle uses per-vertex colors instead.
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'meshoptimizer'
import {createRequire} from 'node:module'
import {gzipSync} from 'node:zlib'
const require=createRequire(import.meta.url)
const folder='./node_modules/three/examples/jsm/libs/basis/'
fs.copyFileSync(folder+'basis_transcoder.js','basis.cjs')
const basis=await require('./basis.cjs')({wasmBinary:fs.readFileSync(folder+'basis_transcoder.wasm')})
basis.initializeBasis()
globalThis.self=globalThis
const files={hiker:'hiker-lod',sheep:'sheep-lod',cow:'dairy-cow-lod',horse:'6b16309',saddle:'b08743c'}
const mode=process.argv[2],mount=mode==='saddle',horse=mount||mode==='horse'
const f=fs.readFileSync(files[mode]+'.glb')
const length=f.readUInt32LE(12),json=JSON.parse(f.subarray(20,20+length)),buffer=f.subarray(28+length)
const materials=json.materials
const tex=horse?0:json.textures[materials[0].pbrMetallicRoughness.baseColorTexture.index].extensions.KHR_texture_basisu.source
const view=json.bufferViews[json.images[tex].bufferView]
const image=buffer.subarray(view.byteOffset,view.byteOffset+view.byteLength)
if(!horse){
 const file=new basis.KTX2File(image)
 const size=file.getImageTranscodedSizeInBytes(0,0,0,13),raw=new Uint8Array(size)
 file.startTranscoding()
 if(!file.transcodeImage(raw,0,0,0,13,0,-1,-1))throw Error('transcode')
 fs.writeFileSync(mode+'.rgba',raw)
 file.close();file.delete()
}else fs.writeFileSync(mode+'.png',image)
delete json.images;delete json.textures;delete json.materials
for(const m of json.meshes)for(const p of m.primitives)delete p.material
const header=Buffer.from(JSON.stringify(json))
const data=Buffer.from(f)
data.fill(32,20,20+length)
header.copy(data,20)
const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
const meshes=[]
gltf.scene.traverse(m=>{if(m.isSkinnedMesh)meshes.push(m)})
const mesh=meshes[0],bones=mesh.skeleton.bones
const mixer=new T.AnimationMixer(gltf.scene)
const normalise=new T.Matrix4()
if(horse){
 const scale=mount?.324:.306
 normalise.makeRotationY(Math.PI/2).scale(new T.Vector3(scale,scale,scale))
 normalise.setPosition(0,scale*(mount?2.24:2.99),scale*(mount?.05:.85))
}
const pos=[],nor=[],uv=[],skin=[],weight=[],indices=[],colors=[]
for(const [j,m] of meshes.entries()){
 const g=m.geometry,offset=pos.length/3
 const {position,normal,skinIndex,skinWeight}=g.attributes
 const c=new T.Color()
 if(mount)c.setHex([0x573728,0x8f693d,0x9b5631,0x171311,0x171311,0x251b18,0x241810,0x422f2b,0x181618][j])
 for(let i=0;i<position.count;i++){
  pos.push(position.getX(i),position.getY(i),position.getZ(i))
  nor.push(normal.getX(i),normal.getY(i),normal.getZ(i))
  if(!mount)uv.push(g.attributes.uv.getX(i),g.attributes.uv.getY(i))
  else colors.push(c.r,c.g,c.b)
  skin.push(skinIndex.getX(i),skinIndex.getY(i),skinIndex.getZ(i),skinIndex.getW(i))
  weight.push(skinWeight.getX(i),skinWeight.getY(i),skinWeight.getZ(i),skinWeight.getW(i))
 }
 for(const index of g.index.array)indices.push(index+offset)
}
const clips={},matrices=[]
const byName=Object.fromEntries(bones.map(b=>[b.name,b]))
const point=new T.Vector3()
const matrix=new T.Matrix4()
function capture(clip,name,count,pose){
 const start=matrices.length/(bones.length*16)
 const action=clip&&mixer.clipAction(clip).play()
 clips[name]={start,count,duration:clip?.duration??1}
 const bounds=new T.Box3()
 for(let i=0;i<count;i++){
  const t=i/count
  if(action)mixer.setTime(t*clip.duration)
  pose?.(t)
  gltf.scene.updateMatrixWorld(true)
  const root=normalise.clone()
  if(horse){
   const hip=mount?byName.spine008_50:byName.spine004_30
   const p=hip.getWorldPosition(point).applyMatrix4(normalise)
   root.elements[12]-=p.x
   root.elements[14]-=p.z
  }
  if(mode==='hiker'&&name==='run'){
   const height=Math.min(...['foot_L','foot_R'].map(k=>byName[k].getWorldPosition(new T.Vector3()).y))
   root.elements[13]+=Math.max(-.125,Math.min(.12,.084-height))+.035*Math.abs(Math.sin(t*Math.PI*2))
  }
  if(horse&&name==='walk'){
   const foot=mount?['footL_54','footR_59']:['f_hoofL_14','f_hoofR_21']
   const height=Math.min(...foot.map(k=>byName[k].getWorldPosition(new T.Vector3()).y))
   if(mount)root.elements[13]+=Math.max(-.24,Math.min(.24,(-.91-height)*.324))
  }
  for(let j=0;j<bones.length;j++){
   matrix.copy(root).multiply(mesh.matrixWorld).multiply(mesh.bindMatrixInverse)
   matrix.multiply(bones[j].matrixWorld).multiply(mesh.skeleton.boneInverses[j]).multiply(mesh.bindMatrix)
   matrices.push(...matrix.elements)
  }
  if(i===0){
   const p=new T.Vector3()
   for(const m of meshes){
    const a=m.geometry.attributes.position
    for(let j=0;j<a.count;j+=3){
     p.fromBufferAttribute(a,j)
     m.applyBoneTransform(j,p).applyMatrix4(m.matrixWorld).applyMatrix4(root)
     bounds.expandByPoint(p)
    }
   }
  }
 }
 console.log(name, ...[bounds.min,bounds.max].map(v=>v.toArray().map(x=>x.toFixed(2)).join(',')))
 action?.stop()
}
const source=name=>gltf.animations.find(c=>c.name===name)
if(horse){
 capture(null,'idle',1)
 capture(gltf.animations[0],'walk',mount?32:64)
}else{
 capture(source('idle'),'idle',28)
 capture(source('walk'),'walk',32)
 if(mode==='hiker'){
  capture(source('look_around'),'look',32)
  capture(source('idle'),'jump',1,()=>{
   byName.spine.rotation.x+=.18
   byName.head.rotation.x-=.16
   for(const [s,side] of [[1,'L'],[-1,'R']]){
    byName['thigh_'+side].rotation.x-=s>0?.7:.28
    byName['calf_'+side].rotation.x-=s>0?1.02:.71
    byName['foot_'+side].rotation.x+=.35
    byName['upperarm_'+side].rotation.z-=s*.45
    byName['forearm_'+side].rotation.x+=.59
   }
  })
  capture(source('idle'),'ride',1,()=>{
   byName.spine.rotation.x+=.07
   byName.head.rotation.x-=.08
   for(const [s,side] of [[1,'L'],[-1,'R']]){
    byName['thigh_'+side].rotation.set(-.98,0,-s*2.68)
    byName['calf_'+side].rotation.x=-1.23
    byName['foot_'+side].rotation.x=1.17
    byName['upperarm_'+side].rotation.set(.16,-.69*s,-1.53*s)
    byName['forearm_'+side].rotation.x=1.15
   }
  })
  capture(source('walk'),'run',32,t=>{
   const a=t*2*Math.PI
   byName.spine.rotation.x+=.12
   byName.head.rotation.x-=.105
   for(const [s,side] of [[1,'L'],[-1,'R']]){
    const u=a+(s<0?Math.PI:0)
    const swing=Math.max(0,Math.sin(u))
    byName['thigh_'+side].rotation.x-=.21+.31*Math.cos(u)
    byName['calf_'+side].rotation.x-=.56*swing+.11
    byName['foot_'+side].rotation.x+=.28*swing
    byName['upperarm_'+side].rotation.y+=.28*Math.cos(u)*s
    byName['forearm_'+side].rotation.x+=.68+.21*Math.sin(u)
   }
  })
 }else capture(source('graze'),'graze',32)
}
const counts={vertices:pos.length/3,indices:indices.length,bones:bones.length,frames:matrices.length/(bones.length*16),clips,painted:mount}
const info=Buffer.from(JSON.stringify(counts))
const prefix=Buffer.alloc(4)
prefix.writeUInt32LE(info.length)
const arrays=[new Float32Array(pos),new Float32Array(nor),new Float32Array(mount?colors:uv),new Uint8Array(skin),new Float32Array(weight),new Uint16Array(indices),new Float32Array(matrices)]
const result=Buffer.concat([prefix,info,Buffer.alloc((4-info.length%4)%4),...arrays.flatMap(a=>[Buffer.from(a.buffer),Buffer.alloc((4-a.byteLength%4)%4)])])
fs.writeFileSync(mode+'.bin.gz',gzipSync(result,{level:6}))
console.log(mode,counts.vertices,counts.bones,counts.frames)

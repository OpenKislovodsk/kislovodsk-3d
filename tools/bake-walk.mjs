// Run with three@0.180.0 from a local directory containing the CC0 source GLBs
// named by Poly Pizza model ID. Output is a little-endian walk-only mesh atlas.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import * as T from 'three'
import fs from 'node:fs'
const ids='jpKRgGDxhk AQsd9ngvKU XqzeZGB7iU zMyPlQXBzq mQnGoME1ez HMnuH5geEG fjHyMd5Wxw DLptRuewTn gKLBoRsyKe kZ3DmIoGip'.split(' ')
const slots={Skin:0,Skin_Darker:0,Shirt:1,Shirt2:6,LightBrown:1,Dress:1,Purple:1,LightBlue:2,Pants:2,Hair:3,Hair2:3,HairBase:3,Eye:4,Eyes:4,Eyebrows:4,Shoes:5,Socks:6,White:6,Jacket:1,LightJacket:7,Red_Dark:5,Details:6,TieTexture:7}
const frames=20,out=[]
const put=a=>out.push(Buffer.from(a.buffer))
put(new Uint16Array([0x574b,1,ids.length,frames]))
for(const [type,id] of ids.entries()){
 const g=await new GLTFLoader().parseAsync(Uint8Array.from(fs.readFileSync(id+'.glb')).buffer,'')
 const clip=g.animations.find(a=>/Walk$/.test(a.name)),mixer=new T.AnimationMixer(g.scene)
 mixer.clipAction(clip).play()
 const verts=[],indices=[],colors=[],remap=new Map(),v=new T.Vector3()
 g.scene.traverse(m=>{
  if(!m.isSkinnedMesh)return
  const geo=m.geometry,attrs=geo.attributes
  const slot=type===1&&m.material.name==='Shirt'?6:slots[m.material.name]
  if(slot===undefined)throw Error(m.material.name)
  for(const i of geo.index.array){
   const key=[slot,...['position','skinIndex','skinWeight'].flatMap(k=>Array.from(attrs[k].array.subarray(i*attrs[k].itemSize,(i+1)*attrs[k].itemSize)))].join(',')
   if(!remap.has(key)){
    remap.set(key,verts.length)
    verts.push([m,i])
    colors.push(slot)
   }
   indices.push(remap.get(key))
  }
 })
 const poses=[]
 let height=0
 for(let k=0;k<frames;k++){
  mixer.setTime(clip.duration*k/frames)
  g.scene.updateMatrixWorld(true)
  const pose=verts.map(([m,i])=>m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld).toArray())
  const base=Math.min(...pose.map(p=>p[1]))
  for(const p of pose){p[1]-=base;height=Math.max(height,p[1])}
  poses.push(pose)
 }
 if(!height||verts.length>=65536||indices.length>=65536)throw Error(id)
 put(new Uint16Array([verts.length,indices.length]))
 put(new Uint8Array([...colors,...(colors.length%2?[0]:[])]))
 put(new Uint16Array(indices))
 for(const pose of poses)put(Int16Array.from(pose.flat(),v=>Math.round(v*30000/height)))
 console.log(id,verts.length,indices.length,height.toFixed(2))
}
fs.writeFileSync('walk.bin',Buffer.concat(out))

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {krugozorGrade} from '../docs/krugozor.js'
import {forecourtHeight} from '../docs/vokzalnaya.js'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {landmarks,sites} from '../docs/landmarks.js'
import {decodeModel,restoreModel,loadModels} from '../docs/model-library.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const dem=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 const y=((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880
 if(z<=-382||z>=-109)return y
 const edge=Math.max(Math.abs(x-34-(z+210)*.31)-39,Math.abs(z+241)-98)
 return y+(-45.15+(z+210)*.009-y)*(1-T.MathUtils.smoothstep(edge,0,30))
}
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places)
// The flower calendar uses a separate canvas as a mask for planted text.
globalThis.document={createElement:()=>({getContext(){return {
 canvas:this,fillText(){},fillRect(){},clearRect(){},drawImage(){},
 save(){},restore(){},translate(){},rotate(){},beginPath(){},ellipse(){},fill(){},
 getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}}
}}})}
globalThis.fetch=async url=>({ok:true,arrayBuffer:async()=>Uint8Array.from(readFileSync(url)).buffer})
const data=await loadModels(sites)
assert.equal(data.size,sites.length)
assert.throws(()=>decodeModel(new ArrayBuffer(20)))
for(const [name,x,z,build] of sites){
 const record=run=>{
  let points=[],n=0
  const art=studio(null,{part(geo,g,m){
   assert.ok(g&&m.every(Number.isFinite))
   points.push(m[12],m[13],m[14])
   n++
  },sign(){}})
  run(art)
  return {n,box:new T.Box3().setFromArray(points)}
 }
 const terrain=name==='station'?(x,z)=>forecourtHeight(x,z,height(x,z))
  :name==='krugozor'?(x,z)=>krugozorGrade(x,z,height(x,z)):height
 const original=record(art=>build(art,terrain))
 const loaded=record(art=>restoreModel(art,data.get(name),x,terrain(x,z),z))
 assert.equal(original.n,loaded.n,name)
 assert.ok(loaded.n>50)
 for(const side of ['min','max'])assert.ok(original.box[side].distanceTo(loaded.box[side])<.001,name)
}
const scene=new T.Scene(),art=studio(scene)
landmarks(art,atlas,height,scene,data)
art.finish()
const labels=new Set(scene.children.flatMap(o=>o.userData.labels||[]).filter(Boolean))
for(const id of ['s132','s44','post','r43','p0','p1','p2','p5','p9','p14','p15','s16','mosque','smallCascade','congress','r6','lower','cityhall','p17','baisad','narzanWorks'])
 assert.ok(labels.has(atlas.keys.get(id).n),id)
console.log('All',data.size,'GLBs, fallback dimensions, catalog and selection passed')
// The former generic villa was drawn across the bend on Volodarskogo.
assert.ok(atlas.keys.get('s96').n.includes('Манташева'))
const instance=new T.Matrix4()
for(const mesh of scene.children)if(mesh.isInstancedMesh){
 for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,instance)
  const x=instance.elements[12],z=instance.elements[14]
  assert.ok(Math.hypot(x-342,z-162)>2.75,'Landmark blocks the Volodarskogo bend')
 }
}

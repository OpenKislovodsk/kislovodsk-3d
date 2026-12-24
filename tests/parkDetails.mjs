import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {sites} from '../docs/landmarks.js'
import {decodeModel,restoreModel} from '../docs/model-library.js'
import {chessHouse,parkWater,parkWalkable,parkGrade} from '../docs/parkDetails.js'

const angle=Math.PI/2+.34
const center=(u,v)=>[-264+u*Math.cos(angle)-v*Math.sin(angle),151+u*Math.sin(angle)+v*Math.cos(angle)]
const height=()=>0
const point=new T.Vector3(),matrix=new T.Matrix4()
for(const [name,x,z,build] of sites){
 if(!['colonnade','narzan'].includes(name))continue
 const asset=decodeModel(Uint8Array.from(readFileSync(new URL('../docs/monuments/'+name+'.glb',import.meta.url))).buffer)
 function measure(run){
  const shafts=[]
  let count=0
  const art=studio(null,{
   part(shape,geo,m){
    assert.ok(geo&&m.every(Number.isFinite))
    count++
    if(name==='colonnade'&&shape==='cyl'&&m[5]>4&&m[5]<4.5&&m[0]**2+m[2]**2<.4){
     const dx=m[12]-x,dz=m[14]-z
     const u=dx*Math.cos(angle)+dz*Math.sin(angle)
     const v=dz*Math.cos(angle)-dx*Math.sin(angle)
     if(Math.abs(u)<2)shafts.push([u,v])
    }
    if(name==='colonnade'&&m[13]>=.9&&m[13]<2.2&&Math.abs(m[12]+264)<27&&Math.abs(m[14]-151)<27){
     const inverse=matrix.fromArray(m).invert()
     for(let d=6;d<26;d+=.5)for(const u of [-.45,0,.45]){
      const [a,b]=center(u,-d)
      point.set(a,1.65,b).applyMatrix4(inverse)
      assert.ok(Math.max(...point.toArray().map(Math.abs))>.5,'The arcade is obstructed at '+[a,b])
     }
    }
   },
   sign(){}
  })
  run(art)
  return {count,shafts:shafts.map(row=>row.map(n=>n.toFixed(1))).sort()}
 }
 const fallback=measure(art=>build(art,height))
 const glb=measure(art=>restoreModel(art,asset,x,0,z))
 assert.deepEqual(fallback,glb)
 if(name==='colonnade')assert.equal(fallback.shafts.length,4)
}
for(let d=5.8;d<26;d+=.2)assert.equal(parkWalkable(...center(0,-d)),true)
for(const c of [[-264,151],[-261,-2],[-264,149]])assert.equal(parkWalkable(...c),false)
assert.equal(parkWalkable(-275,10),undefined)
assert.equal(parkGrade(-264,151,-50),parkGrade(-280,160,-54))
assert.equal(parkGrade(-240,170,-54),parkGrade(-264,151,-50))
const scene=new T.Scene()
const update=parkWater(scene,height)
update(0)
const [frogs,colon]=scene.children
assert.equal(frogs.children.filter(c=>c.isMesh).length,30)
assert.equal(colon.children.filter(c=>c.isMesh).length,31)
const glints=frogs.children.at(-1).geometry.attributes.position.array
const snapshot=glints.slice()
update(760)
assert.notDeepEqual(snapshot,glints)
assert.ok(glints.every(Number.isFinite))
update(780,true)
assert.ok(scene.children.every(c=>!c.visible))
const headings=[]
const studioHouse=studio(null,{
 part(shape,geo,m){assert.ok(geo&&m.every(Number.isFinite))},
 sign(...args){headings.push(args[8])}
})
chessHouse(studioHouse,(x,z,a)=>studioHouse.place(x,0,z,a))
assert.deepEqual(headings,['СПОРТ-БАР','Шахматный домик'])
console.log('Fountains, winter mode, central arcade in GLB and fallback, Chess House passed')

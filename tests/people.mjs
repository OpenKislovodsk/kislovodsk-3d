import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {boy,decodePerson,doctor,female,gardener,girl,isWoman,male,personAsset} from '../docs/people-models.js'
import {clipNames} from '../docs/people-motion.js'

const file=(i,e)=>new URL('../docs/people-assets/'+String(i).padStart(2,'0')+e,import.meta.url)
const read=i=>{
 const b=gunzipSync(readFileSync(file(i,'.bin.gz')))
 return decodePerson(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))
}
const numbers=[...female,...male,gardener,doctor].sort((a,b)=>a-b),cast=numbers.map(read)
// Applies one stored pose to the mesh, the way the shader does.
function skin(asset,clip,frame){
 const {position,joints,weights}=asset.attributes,m=asset.poses.image.data,row=(asset.clips[clip].start+frame)*22*16,out=[]
 for(let i=0;i<position.count;i++){
  const p=[0,0,0],[x,y,z]=[position.getX(i),position.getY(i),position.getZ(i)]
  for(let k=0;k<4;k++){
   const w=weights.array[i*4+k]/255;if(!w)continue
   const o=row+joints.array[i*4+k]*16
   for(let c=0;c<3;c++)p[c]+=w*(m[o+c]*x+m[o+4+c]*y+m[o+8+c]*z+m[o+12+c])
  }
  out.push(p)
 }
 return out
}
test('every person is light, complete and has a texture',()=>{
 let bytes=0
 for(const [i,p] of cast.entries()){
  assert.ok(existsSync(file(numbers[i],'.webp')));bytes+=readFileSync(file(numbers[i],'.webp')).length+readFileSync(file(numbers[i],'.bin.gz')).length
  assert.ok(p.near.length<=4900*3&&p.far.length<=900*3)
  assert.ok(p.info.height>1.65&&p.info.height<1.9)
  assert.equal(/_F_|Female/.test(p.info.name),isWoman(numbers[i]),p.info.name)
 }
 assert.ok(bytes<2.6e6,String(bytes))
 assert.equal(new Set(cast.map(p=>p.info.name)).size,23)
})
test('feet meet the ground, planted feet do not slide and loops close',()=>{
 for(const [i,p] of cast.entries()){
  const t=performance.now(),asset=personAsset(p,isWoman(numbers[i])),spent=performance.now()-t
  assert.ok(spent<250,'poses '+spent)
  assert.ok(asset.poses.image.data.every(Number.isFinite))
  for(const clip of clipNames)assert.ok(asset.clips[clip],clip)
  for(const clip of ['walk','idle','lead','kidWalk'])for(let f=0;f<asset.clips[clip].count;f+=3){
   const low=Math.min(...skin(asset,clip,f).map(q=>q[1]))
   assert.ok(low>-.045&&low<.035,p.info.name+' '+clip+f+' '+low.toFixed(3))
  }
  const m=asset.poses.image.data,{start,count}=asset.clips.walk,rest=p.info.rest[16]
  const ankle=f=>{const o=(start+f%count)*22*16+16*16;return [0,1,2].map(c=>m[o+c]*rest[0]+m[o+4+c]*rest[1]+m[o+8+c]*rest[2]+m[o+12+c])}
  // Mid-stance: the ankle moves back by exactly the distance walked.
  for(let f=3;f<8;f++)assert.ok(Math.abs(ankle(f)[2]-ankle(f+1)[2]-asset.stride/count)<.012,p.info.name+' '+f)
  for(let f=0;f<count;f++)assert.ok(Math.hypot(...ankle(f).map((x,c)=>x-ankle(f+1)[c]))<.22)
 }
})
test('children are children: light, with their own proportions and a steady walk',()=>{
 for(const [number,name] of [[girl,'Female_Child_01'],[boy,'Male_Child_01']]){
  const p=read(number),asset=personAsset(p,number===girl,null,true)
  assert.equal(p.info.name,name)
  assert.ok(readFileSync(file(number,'.webp')).length+readFileSync(file(number,'.bin.gz')).length<150e3)
  assert.ok(p.info.height>1.3&&p.info.height<1.5&&p.near.length<=4000*3&&p.far.length<=900*3)
  // The head is a larger share of the body than an adult's.
  const share=q=>(q.info.height-q.info.rest[5][1])/q.info.height
  assert.ok(share(p)>share(cast[6])*1.1,share(p)+' '+share(cast[6]))
  for(const clip of ['kidWalk','kidIdle','play'])for(let f=0;f<asset.clips[clip].count;f+=2){
   const points=skin(asset,clip,f),low=Math.min(...points.map(q=>q[1])),high=Math.max(...points.map(q=>q[1]))
   assert.ok(low>-.045&&low<.035,name+' '+clip+f+' '+low.toFixed(3))
   assert.ok(high>p.info.height-.09&&high<p.info.height+.03,name+' '+clip+f+' '+high.toFixed(3))
  }
 }
})

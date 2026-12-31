import * as T from './three.module.min.js'
import {character} from './characters.js?v=21323'
import {boy,doctor,female,gardener,girl,loadPerson,male,suited,winter} from './people-models.js?v=21323'

// Everyone who walks, sits or swims on the map. Each person has a near and
// a far mesh with shared vertices, and the graphics card moves the joints,
// so a crowd costs one small matrix per walker and frame.
// A phone gets fewer faces of every age.
const few=[1,4,21,24,7,8,suited,16,18]
// Position of a joint in a stored pose, in the figure's own axes.
export function jointAt(asset,clip,phase,joint,out=[]){
 const {start,count}=asset.clips[clip],frame=Math.floor((phase-Math.floor(phase))*count)
 const m=asset.poses.image.data,o=((start+frame)*22+joint)*16,[x,y,z]=asset.info.rest[joint]
 for(let c=0;c<3;c++)out[c]=m[o+c]*x+m[o+4+c]*y+m[o+8+c]*z+m[o+12+c]
 return out
}
export function peopleCrowd(scene,mobile,{capacity=mobile?26:44,near=mobile?8:15,load=loadPerson,children=false,staff=false,name='Пешеходы · VALID'}={}){
 const cast=[...mobile?few:[...female,...male],...children?[girl,boy]:[],...staff&&!mobile?[gardener,doctor]:[]]
 const models=new Map(),matrix=new T.Matrix4(),tint=new T.Color()
 const ready=Promise.all(cast.map(async number=>{
  const asset=await load(number)
  if(!asset)return
  const levels=[false,true].map(far=>{
   const model=character(asset,capacity,far)
   model.mesh.name=name
   model.mesh.receiveShadow=true
   model.used=0
   model.mesh.setColorAt(0,tint.set(0xffffff))
   model.mesh.instanceColor.setUsage(T.DynamicDrawUsage)
   model.finish(0)
   scene.add(model.mesh)
   return model
  })
  models.set(number,{asset,levels})
 }))
 // kind: 0..1 picks a person, `suit` asks for the man in a suit.
 function pick(woman,kind,suit){
  if(suit&&models.has(suited))return suited
  const list=(woman?female:male).filter(n=>n!==suited&&models.has(n))
  return list[Math.floor(kind*list.length)]
 }
 const kid=isGirl=>[girl,boy].filter(n=>models.has(n))[isGirl?0:1]
 // p: {x,y,z,yaw}. Returns the source figure, or null when there is no room.
 function draw(p,number,clip,phase,{scale=1,range=0,color=0xffffff,sx=0,sz=0,other,otherPhase,weight}={}){
  const person=models.get(number)
  if(!person)return null
  let model=person.levels[range<near?0:1]
  if(model.used>=capacity)model=person.levels[1]
  if(model.used>=capacity)return null
  const c=Math.cos(p.yaw)*scale,s=Math.sin(p.yaw)*scale,i=model.used++
  // The slope tilts the soles through a shear, the body stays upright.
  matrix.set(c,0,s,p.x,sx*c-sz*s,scale,sx*s+sz*c,p.y,-s,0,c,p.z,0,0,0,1)
  model.mesh.setMatrixAt(i,matrix)
  model.mesh.setColorAt(i,tint.setHex(color))
  model.pose(i,clip,phase,other,otherPhase,weight)
  return person.asset
 }
 function finish(cold){
  let drawn=0
  if(cold!==undefined)winter.value=cold?1:0
  for(const {levels} of models.values()){
   for(const model of levels){
    const n=model.used
    drawn+=n
    for(const a of [model.mesh.instanceMatrix,model.mesh.instanceColor]){a.clearUpdateRanges();if(n)a.addUpdateRange(0,n*a.itemSize)}
    model.finish(n)
    model.used=0
   }
  }
  return drawn>0
 }
 return {ready,draw,finish,pick,kid,get count(){return models.size},models}
}

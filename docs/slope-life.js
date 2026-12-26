import * as T from './three.module.min.js'
import {inHighlands,inGum,roadAt} from './jily.js?v=35'
import {inElbrus} from './elbrus-places.js?v=4'
import {resortHouses,resortLakes} from './resort-data.js?v=4'
import {groundWalls} from './ground-walls.js?v=216'

// Reuse the same local population as the camera moves. The seed comes
// from the terrain cell, so returning to it restores the same vegetation.
export function slopeLife(scene,height,mobile){
 const side=mobile?13:19,capacity=side*side
 const object=new T.Object3D(),tint=new T.Color()
 const trees=new T.InstancedMesh(new T.ConeGeometry(.5,1,7),new T.MeshLambertMaterial(),capacity*2)
 const shrubs=new T.InstancedMesh(new T.IcosahedronGeometry(.5,0),new T.MeshLambertMaterial(),capacity)
 const flowers=new T.InstancedMesh(new T.IcosahedronGeometry(.5,0),new T.MeshLambertMaterial(),capacity*4)
 const layers=[trees,shrubs,flowers]
 const lakes=groundWalls([],resortLakes.map(([, ,ring])=>[...ring.flat(),...ring[0]]),undefined,4).footprint
 const buildings=new Set()
 for(const [x,z,w,d] of resortHouses){
  for(let i=Math.floor((x-w)/22);i<=Math.floor((x+w)/22);i++){
   for(let j=Math.floor((z-d)/22);j<=Math.floor((z+d)/22);j++)buildings.add(i+','+j)
  }
 }
 for(const mesh of layers){
  mesh.frustumCulled=false
  mesh.visible=false
  mesh.count=0
  scene.add(mesh)
 }
 function put(mesh,x,y,z,w,h,color){
  object.position.set(x,y,z)
  object.scale.set(w,h,w)
  object.updateMatrix()
  mesh.setMatrixAt(mesh.count,object.matrix)
  mesh.setColorAt(mesh.count++,tint.set(color))
 }
 let last=''
 return (cam,season,enabled)=>{
  const {x,z,y}=cam.position
  const visible=enabled&&(inHighlands(x,z)||inGum(x,z)||inElbrus(x,z))&&y-height(x,z)<1150
  for(const mesh of layers)mesh.visible=visible&&mesh.count>0
  if(!visible)return
  const i=Math.round(x/75),j=Math.round(z/75)
  const key=i+','+j+season
  if(key===last)return
  last=key
  for(const mesh of layers)mesh.count=0
  const winter=season==='winter',fall=season==='fall'
  for(let a=i-side/2+.5;a<i+side/2;a++){
   for(let b=j-side/2+.5;b<j+side/2;b++){
    const seed=Math.imul(a,7717)^Math.imul(b,491)
    const u=a*75+29*Math.sin(seed*23),v=b*75+29*Math.cos(seed*7)
    if(roadAt(u,v,24,true)||lakes(u,v)||buildings.has(Math.floor(u/22)+','+Math.floor(v/22)))continue
    const h=height(u,v)
    if(!Number.isFinite(h)||h>1520||Math.abs(height(u+3,v)-h)>2.7||Math.abs(height(u,v+3)-h)>2.7)continue
    const cover=Math.sin(u*.009+Math.cos(v*.023))+Math.cos(v*.012)
    const size=.55+.45*Math.abs(Math.sin(seed))
    if(h<1230&&cover>.5){
     const green=fall&&seed%3===0?'#a57538':'#344e38'
     put(trees,u,h+4*size,v,6*size,9*size,green)
     put(trees,u,h+8.4*size,v,4*size,6*size,winter?'#e0e9e8':green)
    }else{
     put(shrubs,u,h+.31,v,2.2*size,1.2*size,winter?'#cbdbdd':fall?'#a87035':'#70833c')
     if(!winter&&!fall&&Math.hypot(u-x,v-z)<250){
      for(let k=0;k<4;k++){
       const s=u+Math.sin(seed+k)*1.7,t=v+Math.cos(seed+k)*1.7
       put(flowers,s,height(s,t)+.19,t,.22,.36,k%2?'#ffcd39':'#df96b2')
      }
     }
    }
   }
  }
  for(const mesh of layers){
   mesh.visible=mesh.count>0
   mesh.instanceMatrix.needsUpdate=true
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  }
 }
}

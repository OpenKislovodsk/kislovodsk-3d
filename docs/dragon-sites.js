import * as T from './three.module.min.js'
import {landingSite} from './dragon-flight.js?v=21112'
import {inMap} from './jily.js?v=35'

// Use the conservative obstacle map while moving. For the last metre
// intersect the real roof faces so a bounding box cannot serve as a perch.
export function dragonSites(obstacles,blocks,complex,water,trees,sportsGround){
 const down=new T.Vector3(0,-1,0),ray=new T.Raycaster()
 const origin=new T.Vector3()
 const surface=(x,z)=>Math.max(obstacles.ground(x,z),obstacles.support(x,z,trees()))
 const hits=[]
 function sample(x,z){
  if(!inMap(x,z))return null
  const y=obstacles.ground(x,z),cap=obstacles.support(x,z)
  if(trees()&&obstacles.support(x,z,true)>Math.max(y,cap)+.4)return null
  // The raised turf and painted lines share a flat pitch. Ignore the
  // extra height of markings, but keep the posts and stands solid.
  if(cap>y+.4&&cap<=y+.85&&sportsGround?.(x,z))return water(x,z)?null:y+.515
  if(cap<=y+.6)return water(x,z)?null:y
  hits.length=0
  ray.set(origin.set(x,cap+3,z),down)
  ray.far=cap+3-y
  ray.intersectObjects(blocks,false,hits)
  const hit=hits[0]
  return hit&&Math.abs(hit.face.normal.y)>.86&&hit.point.y>=cap-2?hit.point.y:null
 }
 let last
 function site(x,z,yaw){
  if(last&&last.trees===trees()&&Math.hypot(x-last.x,z-last.z)<.02&&Math.abs(yaw-last.yaw)<.01)return last.y
  const y=complex.roofSurface(x,z,yaw)??landingSite(x,z,yaw,sample)
  last={x,z,yaw,y,trees:trees()}
  return y
 }
 return {surface,site}
}

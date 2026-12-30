import {carriageway} from './crosswalks.js?v=2125'
import {groundWalls} from './ground-walls.js?v=216'

// Share the road and stripe data with the traffic system. A painted crossing
// includes its landings, so the pedestrian can get off the road at either end.
export function walkingAccess(roads,zebras,lakes=[]){
 const road=carriageway({r:roads},.1,3.3)
 const pools=groundWalls([],lakes.map(ring=>[...ring,ring[0],ring[1]]),undefined,0)
 const stripes=zebras.map(([x,z,width,angle])=>({
  x,z,c:Math.cos(angle),s:Math.sin(angle),reach:width/2+1.35,
  boulevard:x===-243&&z===-334
 }))
 function crossing(x,z){
  for(const a of stripes){
   const dx=x-a.x,dz=z-a.z
   if(Math.abs(dx)>(a.boulevard?21:a.reach+3)||Math.abs(dz)>a.reach+3)continue
   const along=dx*a.c+dz*a.s,across=dz*a.c-dx*a.s
   if(Math.abs(across)>a.reach)continue
   if(a.boulevard?along>=-2&&along<=19:Math.abs(along)<=1.9)return true
  }
  return false
 }
 return {road,crossing,water:pools.footprint,blocked:(x,z)=>road(x,z)&&!crossing(x,z)}
}

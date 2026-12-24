import {demand} from './traffic.js?v=14'
import {roadPose} from './vehicles.js?v=21'

const key=c=>c.seed+':'+c.reverse+':'+c.lane
function arm(g,reverse){
 const d=reverse?g.end-g.start:0,k=reverse?-1:1
 return [g.x+d*g.dx,g.z+d*g.dz,k*g.dx,k*g.dz].map(n=>Math.round(n*1e6)).join()
}
function pose(c,t){
 return roadPose(c.segments,c.reverse?c.len-t:t,c.lane,c.reverse,{})
}

export function roadLinks(routes){
 // Match the directed centreline, not the nearest carriageway. A final
 // extension may stop partway along an edge or traverse several streets.
 const arms=new Map(),links=new Map(),merges=new Map()
 const lanes=new Map(demand(routes,18,5).map(c=>[key(c),c]))
 for(const c of lanes.values()){
  for(const g of routes[c.seed-1].segments){
   const id=arm(g,c.reverse)
   if(!arms.has(id))arms.set(id,[])
   arms.get(id).push({c,g})
  }
 }
 for(const [id,c] of lanes){
  if(c.end<=c.len)continue
  const last=c.reverse?c.segments[0]:c.segments.at(-1)
  const length=last.end-last.start,p=pose(c,c.end)
  let best=Infinity,nearest=Infinity
  for(const {c:b,g} of arms.get(arm(last,c.reverse))||[]){
   if(b.seed===c.seed||length>g.end-g.start+1e-6)continue
   const travel=Math.min(b.len,(b.reverse?b.len-g.end:g.start)+length)
   if(b.end-travel<1e-6)continue
   const stops=routes[b.seed-1].controls?.[+b.reverse]||[]
   // Leave stopping space for the longest vehicle before the next signal.
   if(stops.some(s=>s.s>=travel-1e-6&&s.s-travel<s.gap+3.24))continue
   const q=pose(b,travel),error=Math.hypot(p.x-q.x,p.z-q.z)
   if(p.dx*q.dx+p.dz*q.dz<.99)continue
   if(error>.5){
    // A two-way road can split into a pair of one-way carriageways.
    // Only follow the same directed arm, smoothly joining its lane.
    const lateral=(p.x-q.x)*p.dz-(p.z-q.z)*p.dx
    const along=(p.x-q.x)*p.dx+(p.z-q.z)*p.dz
    if(error>3.4||Math.abs(along)>.25||error>=nearest||c.end-c.len<12)continue
    nearest=error
    merges.set(id,{seed:b.seed,reverse:b.reverse,lane:b.lane,travel,lateral})
    continue
   }
   const score=error-b.lane*1e-6
   if(score>=best)continue
   best=score
   links.set(id,{seed:b.seed,reverse:b.reverse,lane:b.lane,travel})
  }
 }
 return (c,allowMerge=false)=>links.get(key(c))||(allowMerge&&merges.get(key(c)))||null
}

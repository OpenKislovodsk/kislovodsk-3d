// City footprints are closed OSM rings. Emit eaves, pitches and gable ends
// into the existing facade batch so picking, shadowing and clearance agree.
import {Vector2,ShapeUtils} from './three.module.min.js'
const {min,max,abs,floor}=Math
const mid=(a,b,t=.5)=>new Vector2().lerpVectors(a,b,t)
const fallback=['#876457','#757c80','#8d5348','#667579','#8e8b80','#805350','#597171','#977560']

// roofs.json contains direct Sentinel-2 colour estimates for larger surfaces.
// Smaller roofs reuse a sample from the same district, not an asserted survey.
export function roofPalette(buildings,samples){
 const tiles=new Map()
 const key=a=>floor(a[0]/300)*1024+floor(a[1]/300)
 for(const [id,tint] of Object.entries(samples)){
  const a=buildings[id]?.[5]
  if(!a)continue
  const k=key(a)
  if(!tiles.has(k))tiles.set(k,[])
  tiles.get(k).push(tint)
 }
 return (id,a)=>{
  if(samples[id])return samples[id]
  const local=tiles.get(key(a))
  const pool=local?.length>=3&&id%4?local:fallback
  return pool[(Math.imul(id+1,2654435761)>>>8)%pool.length]
 }
}

// Intersect consecutive parallel offsets. At a re-entrant corner the two
// inner faces meet at the same vertex, with no overlap across the courtyard.
function insetRing(pts,side,width){
 const n=pts.length,dirs=[],normals=[],ring=[]
 for(let i=0;i<n;i++){
  const d=pts[(i+1)%n].clone().sub(pts[i])
  if(d.length()<width*2)return
  d.normalize()
  dirs.push(d)
  normals.push(new Vector2(-d.y*side,d.x*side))
 }
 for(let i=0;i<n;i++){
  const a=normals[(i+n-1)%n],b=normals[i]
  const divisor=1+a.dot(b)
  if(divisor<.2)return
  ring.push(pts[i].clone().addScaledVector(a,width/divisor).addScaledVector(b,width/divisor))
 }
 // Very narrow wings can collapse under an offset. Reject a reversed edge
 // or an inner edge passing too close to a non-adjacent exterior wall.
 for(let i=0;i<n;i++){
  const a=ring[i],b=ring[(i+1)%n]
  if(b.clone().sub(a).dot(dirs[i])<=0)return
  for(let j=0;j<n;j++){
   const u=pts[j],v=pts[(j+1)%n],d=dirs[j]
   const t=max(0,min(u.distanceTo(v),(a.x-u.x)*d.x+(a.y-u.y)*d.y))
   if(Math.hypot(a.x-u.x-d.x*t,a.y-u.y-d.y*t)<width-.001)return
   // Check the reverse projection as well, for a corner facing a long wall.
   const x=b.x-a.x,z=b.y-a.y
   const f=max(0,min(1,((u.x-a.x)*x+(u.y-a.y)*z)/(x*x+z*z)))
   if(Math.hypot(u.x-a.x-f*x,u.y-a.y-f*z)<width-.001)return
  }
 }
 return ring
}

function terrace(pts,tris,emit){
 const n=pts.length,side=Math.sign(ShapeUtils.area(pts))
 const width=.18,cap=.38
 const inside=insetRing(pts,side,width)
 // A flat deck with a folded coping. Keep both faces inside the surveyed
 // footprint, and preserve the existing height limit of the parapet.
 function band(a,b,c,d,low,high){
  if(side>0)[a,b,c,d]=[b,a,d,c]
  emit(a,low);emit(b,low);emit(c,high)
  emit(a,low);emit(c,high);emit(d,high)
 }
 let best=0,center
 for(const [i,j,k] of tris){
  const a=pts[i],b=pts[j],c=pts[k]
  emit(a,0);emit(c,0);emit(b,0)
  const u=b.distanceTo(c),v=a.distanceTo(c),w=a.distanceTo(b)
  const r=abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/(u+v+w)
  if(r>best){
   center=a.clone().multiplyScalar(u).addScaledVector(b,v).addScaledVector(c,w).divideScalar(u+v+w)
   best=r
  }
 }
 for(let i=0;i<n;i++){
  const j=(i+1)%n,a=pts[i],b=pts[j]
  band(a,b,b,a,0,cap)
  if(!inside)continue
  const c=inside[j],d=inside[i]
  band(a,b,c,d,cap,cap-.025)
  band(c,d,d,c,0,cap-.025)
 }
 if(best<=1.7)return
 // Keep the stair enclosure and its overhang inside the incircle of the
 // widest interior triangle, even when the roof has a concave footprint.
 const dx=pts[1].clone().sub(pts[0]).normalize()
 const dz=new Vector2(-dx.y,dx.x)
 // Each enclosure has its own outward winding, independent of the footprint.
 function panel(a,b,low,high,c=b,d=a){
  emit(b,low);emit(a,low);emit(d,high)
  emit(b,low);emit(d,high);emit(c,high)
 }
 function doorway(a,b,rim){
  const half=min(.48,a.distanceTo(b)*.2)
  const left=mid(a,b).addScaledVector(dx,-half)
  const right=mid(a,b).addScaledVector(dx,half)
  const innerLeft=left.clone().addScaledVector(dz,.21)
  const innerRight=right.clone().addScaledVector(dz,.21)
  const lintel=rim-.12
  panel(a,left,0,rim)
  panel(right,b,0,rim)
  panel(left,right,lintel,rim)
  panel(innerLeft,innerRight,0,lintel)
  panel(left,innerLeft,0,lintel)
  panel(innerRight,right,0,lintel)
  // The underside of the header closes the opening when viewed from below.
  panel(left,innerLeft,lintel,lintel,innerRight,right)
 }
 function louvers(a,b,rim){
  const innerLeft=a.clone().addScaledVector(dz,-.14)
  const innerRight=b.clone().addScaledVector(dz,-.14)
  const step=rim/3
  for(let i=0;i<3;i++){
   const bottom=i*step,top=bottom+step
   panel(a,b,bottom,top,innerRight,innerLeft)
   panel(innerLeft,innerRight,top,top,b,a)
   // Close the two ends of each blade against the shaft walls.
   emit(a,bottom);emit(innerLeft,top);emit(a,top)
   emit(b,bottom);emit(b,top);emit(innerRight,top)
  }
 }
 function enclosure(offset,halfSpan,halfDepth,height,vent){
  const corners=scale=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>
   center.clone().addScaledVector(dx,x*halfSpan*scale).addScaledVector(dz,offset+z*halfDepth*scale))
  const walls=corners(.91),lid=corners(1),rim=height-.16
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   const a=walls[i],b=walls[j],c=lid[j],d=lid[i]
   if(i===0&&!vent)doorway(a,b,rim)
   else if(i===2&&vent)louvers(a,b,rim)
   else panel(a,b,0,rim)
   panel(b,a,rim,rim,d,c)
   panel(d,c,rim,height)
  }
  for(const i of [0,2,1,0,3,2])emit(lid[i],height)
 }
 const span=min(2.35,(best-width)*.74)
 enclosure(0,span,span*.7,1.6)
 // A vent bank needs a clear gap from the stairwell as well as a margin
 // at the parapet. Fit its farthest corner in the same inscribed circle.
 const offset=span*.7+1.1
 if(Math.hypot(1.24,offset+.42)<best-width)enclosure(offset,1.24,.42,.93,true)

}

export function roofscape(pts,tris,id,kind,floors,emit,ridge){
 const n=pts.length
 function slope(a,b,c,d,h){
  emit(a,0);emit(b,0);emit(c,h)
  emit(a,0);emit(c,h);emit(d,h)
 }
 function end(a,b,c,h){
  emit(a,0);emit(b,0);emit(c,h)
 }
 // Колос. Коньки идут от середины торцевых стен вдоль корпусов.
 // В большом корпусе скаты продолжаются за поворотом внутреннего двора.
 if(id===7967||id===7968){
  const rise=id===7967?3.45:3.91
  const start=mid(pts[0],pts[1])
  const bend=mid(pts[2],pts[n-1])
  ridge?.(start,bend,rise)
  end(pts[0],pts[1],start,rise)
  slope(pts[1],pts[2],bend,start,rise)
  slope(pts[n-1],pts[0],start,bend,rise)
  if(id===7967)end(pts[2],pts[3],bend,rise)
  else{
   const turn=mid(pts[3],pts[7]),finish=mid(pts[5],pts[6])
   ridge?.(bend,turn,rise)
   ridge?.(turn,finish,rise)
   slope(pts[2],pts[3],turn,bend,rise)
   slope(pts[7],pts[8],bend,turn,rise)
   slope(pts[3],pts[4],finish,turn,rise)
   end(pts[4],pts[5],finish,rise)
   slope(pts[6],pts[7],turn,finish,rise)
   end(pts[5],pts[6],finish,rise)
  }
  return 'gable'
 }
 const flat=id===4275||floors>=5||kind==='apart'&&floors>=4
 if(flat){
  terrace(pts,tris,emit)
  return 'terrace'
 }
 // For the common four-sided footprint run the ridge parallel to the
 // long walls. Hips taper in from both ends; gables use the whole span.
 if(n===4&&tris.length===2){
  const convex=pts.every((p,i)=>{
   const b=pts[(i+1)%4],c=pts[(i+2)%4],d=pts[(i+3)%4]
   const side=q=>(b.x-p.x)*(q.y-p.y)-(b.y-p.y)*(q.x-p.x)
   return side(c)*side(d)>0
  })
  if(convex){
   let [a,b,c,d]=pts
   if(a.distanceTo(b)+c.distanceTo(d)<a.distanceTo(d)+b.distanceTo(c))[a,b,c,d]=[b,c,d,a]
   const l=mid(a,d),r=mid(b,c),width=mid(a,b).distanceTo(mid(c,d))
   const h=min(3.85,width*(.16+.018*(id%5)))
   const t=id%3?min(.44,width*.42/l.distanceTo(r)):0
   const p=mid(l,r,t),q=mid(r,l,t)
   ridge?.(p,q,h,t?[a,d,b,c]:null,[a,b,c,d])
   slope(a,b,q,p,h);end(b,c,q,h);slope(c,d,p,q,h);end(d,a,p,h)
   return t?'hip':'gable'
  }
 }
 // Follow L-shaped wings and re-entrant corners. Subdivide each constrained
 // triangle along the same edge midpoints as its neighbour. Shared midpoints
 // use distance to the exterior so ridges meet without cracks or overhangs.
 const edges=new Map()
 function height(p){
  let sq=16
  for(let i=0;i<n;i++){
   const a=pts[i],b=pts[(i+1)%n],x=b.x-a.x,z=b.y-a.y
   const t=min(1,max(0,((p.x-a.x)*x+(p.y-a.y)*z)/(x*x+z*z||1)))
   sq=min(sq,(p.x-a.x-t*x)**2+(p.y-a.y-t*z)**2)
  }
  return Math.sqrt(sq)*.53
 }
 function edge(i,j){
  const key=min(i,j)*n+max(i,j)
  if(!edges.has(key)){
   const point=mid(pts[i],pts[j])
   edges.set(key,[point,height(point)])
  }
  return edges.get(key)
 }
 for(const [i,j,k] of tris){
  const a=edge(i,j),b=edge(j,k),c=edge(k,i)
  if(a[1]+b[1]+c[1]<.001){
   const center=mid(mid(pts[i],pts[j]),pts[k],1/3),h=height(center)
   end(pts[i],pts[j],center,h);end(pts[j],pts[k],center,h);end(pts[k],pts[i],center,h)
  }else{
   emit(pts[i],0);emit(...a);emit(...c)
   emit(pts[j],0);emit(...b);emit(...a)
   emit(pts[k],0);emit(...c);emit(...b)
   emit(...a);emit(...b);emit(...c)
  }
 }
 return 'wings'
}

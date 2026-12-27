// City footprints are closed OSM rings. Emit eaves, pitches and gable ends
// into the existing facade batch so picking, shadowing and clearance agree.
import {Vector2} from './three.module.min.js'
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

export function roofscape(pts,tris,id,kind,floors,emit){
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
  end(pts[0],pts[1],start,rise)
  slope(pts[1],pts[2],bend,start,rise)
  slope(pts[n-1],pts[0],start,bend,rise)
  if(id===7967)end(pts[2],pts[3],bend,rise)
  else{
   const turn=mid(pts[3],pts[7]),finish=mid(pts[5],pts[6])
   slope(pts[2],pts[3],turn,bend,rise)
   slope(pts[7],pts[8],bend,turn,rise)
   slope(pts[3],pts[4],finish,turn,rise)
   end(pts[4],pts[5],finish,rise)
   slope(pts[6],pts[7],turn,finish,rise)
   end(pts[5],pts[6],finish,rise)
  }
  return 'gable'
 }
 // Block roofs keep their flat deck. A shallow raised coping and a
 // stairwell on the widest interior triangle break up the silhouette.
 const flat=id===4275||floors>=5||kind==='apart'&&floors>=4
 if(flat){
  let best=0,center
  for(const [i,j,k] of tris){
   const a=pts[i],b=pts[j],c=pts[k]
   emit(a,0);emit(b,0);emit(c,0)
   const u=b.distanceTo(c),v=a.distanceTo(c),w=a.distanceTo(b)
   const r=abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/(u+v+w)
   if(r>best){
    center=a.clone().multiplyScalar(u).addScaledVector(b,v).addScaledVector(c,w).divideScalar(u+v+w)
    best=r
   }
  }
  for(let i=0;i<n;i++){
   const a=pts[i],b=pts[(i+1)%n]
   slope(a,b,b,a,.38)
  }
  if(best>1.7){
   let dx=pts[1].clone().sub(pts[0]).normalize().multiplyScalar(min(2.35,best*.74))
   const dz=new Vector2(-dx.y*.7,dx.x*.7)
   const corners=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([x,z])=>center.clone().addScaledVector(dx,x).addScaledVector(dz,z))
   for(let i=0;i<4;i++){
    const a=corners[i],b=corners[(i+1)%4]
    slope(a,b,b,a,1.6)
   }
   for(const i of [0,1,2,0,2,3])emit(corners[i],1.6)
  }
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

import * as T from './three.module.min.js'
import {landingSite} from './dragon-flight.js?v=21130'
import {inMap} from './jily.js?v=37'

const {abs,min,max,hypot,sin,cos,atan2,floor}=Math

// Index the actual roof faces around the current approach. A footprint
// search then needs only a few point-in-triangle tests per probe, including
// for custom buildings made from thousands of rotated instances.
function localRoofs(meshes){
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 const matrix=new T.Matrix4(),bounds=new T.Box3(),sphere=new T.Sphere()
 const bins=new Map(),key=(u,v)=>u*65536+v
 let cx=Infinity,cz=Infinity
 function add(g,m){
  const pos=g.attributes.position,idx=g.index
  const get=(p,i)=>p.fromBufferAttribute(pos,idx?idx.getX(i):i).applyMatrix4(m)
  for(let i=0;i<(idx?.count??pos.count);i+=3){
   get(a,i);get(b,i+1);get(c,i+2)
   const left=max(cx-16,min(a.x,b.x,c.x)),right=min(cx+16,max(a.x,b.x,c.x))
   const top=max(cz-16,min(a.z,b.z,c.z)),bottom=min(cz+16,max(a.z,b.z,c.z))
   if(left>right||top>bottom)continue
   b.sub(a);c.sub(a)
   const det=b.x*c.z-b.z*c.x
   if(abs(det)<1e-6)continue
   const face={x:a.x,y:a.y,z:a.z,ux:c.z/det,uz:-c.x/det,vx:-b.z/det,vz:b.x/det,dy:b.y,ey:c.y}
   for(let u=floor(left/4);u<=floor(right/4);u++)for(let v=floor(top/4);v<=floor(bottom/4);v++){
    const k=key(u,v)
    if(!bins.has(k))bins.set(k,[])
    bins.get(k).push(face)
   }
  }
 }
 function collect(x,z){
  cx=x;cz=z;bins.clear()
  for(const obj of meshes){
   const g=obj.geometry,source=obj.isInstancedMesh?obj:g
   if(!source.boundingSphere)source.computeBoundingSphere()
   sphere.copy(source.boundingSphere).applyMatrix4(obj.matrixWorld)
   if(hypot(sphere.center.x-x,sphere.center.z-z)>sphere.radius+23)continue
   if(!obj.isInstancedMesh){add(g,obj.matrixWorld);continue}
   if(!g.boundingBox)g.computeBoundingBox()
   for(let i=0;i<obj.count;i++){
    obj.getMatrixAt(i,matrix);matrix.premultiply(obj.matrixWorld)
    bounds.copy(g.boundingBox).applyMatrix4(matrix)
    if(bounds.max.x<x-16||bounds.min.x>x+16||bounds.max.z<z-16||bounds.min.z>z+16)continue
    add(g,matrix)
   }
  }
 }
 return (x,z)=>{
  if(abs(x-cx)>14||abs(z-cz)>14)collect(x,z)
  const faces=bins.get(key(floor(x/4),floor(z/4)))
  let high=-Infinity
  if(faces)for(const f of faces){
   const dx=x-f.x,dz=z-f.z
   const u=dx*f.ux+dz*f.uz,v=dx*f.vx+dz*f.vz
   if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)high=max(high,f.y+u*f.dy+v*f.ey)
  }
  return high
 }
}

export function dragonSites(obstacles,blocks,complex,water,trees,sportsGround,parts=[]){
 const meshes=[...blocks,...parts]
 complex.house?.traverse(o=>{if(o.isMesh&&!o.material.transparent)meshes.push(o)})
 const roofY=localRoofs(meshes)
 const surface=(x,z)=>max(obstacles.ground(x,z),obstacles.support(x,z,trees()))
 function crown(x,z,y,cap){
  return trees()&&obstacles.support(x,z,true)>max(y,cap)+.4
 }
 function ground(x,z){
  if(!inMap(x,z)||water(x,z))return null
  const y=obstacles.ground(x,z),cap=obstacles.support(x,z)
  if(crown(x,z,y,cap))return null
  if(cap>y+.4&&cap<=y+.85&&sportsGround?.(x,z))return y+.515
  return cap<=y+.6?y:null
 }
 function roof(x,z){
  if(!inMap(x,z))return null
  const base=obstacles.ground(x,z),cap=obstacles.support(x,z)
  if(cap<=base+.6||crown(x,z,base,cap))return null
  const y=roofY(x,z)
  return y>base+.6?y:null
 }
 // Fit a stance to the slope rather than requiring a level terrace.
 // Reject a drop through an eave, an opening, or an adjacent lower roof.
 function stance(x,z,yaw){
  const a=sin(yaw),b=cos(yaw),y=roof(x,z)
  if(y==null)return null
  const level=(u,v)=>roof(x+u*b+v*a,z-u*a+v*b)
  let width=1.63,reach=1.7,offset=.6,narrow=false
  let left=level(-width,offset),right=level(width,offset),front=level(0,-reach),back=level(0,reach)
  if(left==null||right==null||front==null||back==null){
   // Fold the legs inward only on a short or narrow roof with opposite
   // eaves. A single missing probe on a large roof is still a hard stop.
   if((front!=null||back!=null)&&(level(-1.7,0)!=null||level(1.7,0)!=null))return null
   narrow=true;width=.81;reach=.84;offset=.21
   left=level(-width,offset);right=level(width,offset);front=level(0,-reach);back=level(0,reach)
   if(left==null||right==null||front==null||back==null)return null
  }
  const across=(right-left)/(2*width),along=(back-front)/(2*reach)
  if(hypot(across,along)>1.15||abs((left+right)*.5-y-offset*along)>1.05||
     abs((front+back)*.5-y)>reach*.86)return null
  const tilt=v=>max(-.62,min(.62,v))
  const slope=tilt(along),bank=tilt(across)
  const height=max(y,left+width*bank-offset*slope,right-width*bank-offset*slope,front+reach*slope,back-reach*slope)
  return {x,z,y:height,narrow,pitch:-atan2(slope,1),roll:atan2(bank,1)}
 }
 let last
 function site(x,z,yaw){
  if(last&&last.trees===trees()&&hypot(x-last.x,z-last.z)<.02&&abs(yaw-last.yaw)<.01)return last.y
  const pad=stance(x,z,yaw)
  const y=pad?.y??landingSite(x,z,yaw,ground)
  last={x,z,yaw,y,trees:trees(),pad}
  return y
 }
 site.pose=(x,z,yaw)=>{site(x,z,yaw);return last.pad}
 // Only assist an actual descent over a roof. Walking never snaps across
 // an edge, and an approach above the street cannot climb onto a building.
 site.approach=(x,z,yaw)=>{
  const y=roof(x,z)
  if(y==null)return null
  const direct=stance(x,z,yaw)
  if(direct)return direct
  for(const r of [.32,.65,1.3,2,3,4.2,5.5]){
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    const pad=stance(x+r*sin(a),z+r*cos(a),yaw)
    if(pad&&abs(pad.y-y)<1.9+r*.65)return pad
   }
  }
  return null
 }
 return {surface,site}
}

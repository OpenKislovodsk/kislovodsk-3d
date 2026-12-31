import {inGum,inMap,roadAt} from './jily.js?v=37'
import {luchPassage} from './luch-passage.js?v=1'
import {Matrix4} from './three.module.min.js'

// Additional ground-floor volumes from custom buildings, including Plaza.
// Ignore elevated walkways, facade trim, small props and non-building layers.
export function buildingParts(scene,house,ground,vehicleParts){
 const outlines=[],m=new Matrix4()
 for(const obj of [...scene.children,...house.children]){
  if(!obj.isInstancedMesh)continue
  const round=vehicleParts&&obj.userData.roofParts&&obj.geometry.type==='CylinderGeometry'&&
   obj.geometry.parameters.radiusTop===obj.geometry.parameters.radiusBottom
  if(!round&&(obj.geometry.type!=='BoxGeometry'||!(obj.userData.buildingParts||obj.parent===house)))continue
  const attr=obj.instanceMatrix
  const data=attr.peek?attr.peek(new Float32Array(attr.count*16)):attr.array
  for(let i=0;i<obj.count;i++){
   if(data[i*16+5]<2.45)continue
   m.fromArray(data,i*16).premultiply(obj.matrixWorld)
   const e=m.elements
   if(abs(e[1])+abs(e[9])>.001)continue
   const a=e[0]/2,b=e[2]/2,c=e[8]/2,d=e[10]/2,x=e[12],z=e[14]
   const w=a*a+b*b,h=c*c+d*d,thin=min(w,h)<1.44
   if(thin&&(!vehicleParts||max(w,h)<1.44||min(w,h)<.0016))continue
   const y=ground(x,z)
   if(e[13]-e[5]/2>y+1.3||e[13]+e[5]/2<y+1.8)continue
   // Include ground-floor wall panels and rotundas in vehicle tests only.
   if(round){
    const ring=[]
    for(let j=0;j<16;j++){
     const u=Math.sin(j*Math.PI/8),v=Math.cos(j*Math.PI/8)
     ring.push(x+a*u+c*v,z+b*u+d*v)
    }
    ring.push(ring[0],ring[1])
    vehicleParts.push(ring)
   }else{
    const outline=[x-a-c,z-b-d,x+a-c,z+b-d,x+a+c,z+b+d,x-a+c,z-b+d,x-a-c,z-b-d]
    if(thin)vehicleParts.push(outline)
    else outlines.push(outline)
   }
  }
 }
 return outlines
}

// The flight clearance grid includes roofs, foliage and street furniture.
// Ground travel tests actual outlines. Buckets only limit the search.
const {min,max,floor,hypot,abs}=Math
const key=(x,z)=>floor(x/32)*65536+floor(z/32)
function passage(id,x,z,pad){
 if(id===2684)return luchPassage(x,z,pad)
 // Portals in the two facades cut by buildings() in scene.js.
 if(id===3572)return abs(.8*(x+421)+.6*(z-683))<1.22&&abs(-.6*(x+424)+.8*(z-687))<6
 if(id===1655)return abs(14*(x-607)+4*(z+1128))<2.35*hypot(14,4)&&abs(z+1119)<11
 return false
}
// Project each outline edge onto the two body axes and its own normal.
// Testing edge crossings also catches thin walls between all four corners.
function overlaps(a,x,z,c,s,halfWidth,halfLength){
 let inside=false
 let u=a[0]-x,v=a[1]-z,p=c*u-s*v,q=s*u+c*v
 for(let i=2;i<a.length;i+=2){
  const dx=a[i]-x,dz=a[i+1]-z,r=c*dx-s*dz,t=s*dx+c*dz
  if(min(p,r)<=halfWidth&&max(p,r)>=-halfWidth&&min(q,t)<=halfLength&&max(q,t)>=-halfLength&&
   abs(p*t-q*r)<=halfWidth*abs(t-q)+halfLength*abs(r-p))return true
  if((v>0)!==(dz>0)&&u>v*(dx-u)/(dz-v))inside=!inside
  u=dx;v=dz;p=r;q=t
 }
 return inside
}
export function groundWalls(buildings,extras=[],gate=()=>false,pad=.28,shoulder=()=>undefined,vehicleParts=[]){
 const cells=new Map()
 function add(a,id,vehicleOnly=false){
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
  for(let i=0;i<a.length;i+=2){
   l=min(l,a[i]);r=max(r,a[i]);t=min(t,a[i+1]);b=max(b,a[i+1])
  }
  if(!(r>l&&b>t))return
  const wall={a,id,vehicleOnly,l:l-pad,r:r+pad,t:t-pad,b:b+pad}
  for(let x=floor(wall.l/32);x<=floor(wall.r/32);x++)for(let z=floor(wall.t/32);z<=floor(wall.b/32);z++){
   const k=x*65536+z
   if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(wall)
  }
 }
 // На Замковой эти контуры относятся к открытому полю с колеями.
 const openFrames=new Set([17494,17495,17496,2887,
  17628,17629,17630,17631,17632,17633,17634,17635,17637,17638])
 buildings.forEach((row,id)=>{if(!openFrames.has(id))add(row[5],id)})
 for(const a of extras)add(a,-1)
 for(const a of vehicleParts)add(a,-1,true)
 function hit(x,z){
  if(!inMap(x,z)||inGum(x,z)&&!roadAt(x,z,5.5,true)&&shoulder(x,z)==null)return true
  return footprint(x,z)
 }
 function footprint(x,z){
  const candidates=cells.get(key(x,z))
  if(!candidates||gate(x,z))return false
  for(const w of candidates){
   if(w.vehicleOnly||x<w.l||x>w.r||z<w.t||z>w.b||passage(w.id,x,z,pad))continue
   let inside=false,best=Infinity,edge=0
   const a=w.a
   for(let i=0;i<a.length-2;i+=2){
    const u=a[i],v=a[i+1],dx=a[i+2]-u,dz=a[i+3]-v,len=dx*dx+dz*dz
    if(!len)continue
    if((v>z)!==(a[i+3]>z)&&x<u+(z-v)*dx/dz)inside=!inside
    const f=max(0,min(1,((x-u)*dx+(z-v)*dz)/len))
    const d=(x-u-f*dx)**2+(z-v-f*dz)**2
    if(d<best){best=d;edge=i}
   }
   if(inside||best<pad*pad)return {a,edge}
  }
  return false
 }
 const blocked=(x,z)=>!!hit(x,z)
 blocked.footprint=(x,z)=>!!footprint(x,z)
 blocked.vehicle=(x,z,heading,vehicle)=>{
  const c=Math.cos(heading),s=Math.sin(heading)
  const w=vehicle.width*.5+.12,h=vehicle.length*.5+.12
  const rx=abs(c)*w+abs(s)*h,rz=abs(s)*w+abs(c)*h
  for(let i=floor((x-rx)/32);i<=floor((x+rx)/32);i++)for(let j=floor((z-rz)/32);j<=floor((z+rz)/32);j++){
   const walls=cells.get(i*65536+j)
   if(!walls)continue
   for(const wall of walls){
    if(x+rx<wall.l||x-rx>wall.r||z+rz<wall.t||z-rz>wall.b)continue
    if(!overlaps(wall.a,x,z,c,s,w,h))continue
    if(wall.vehicleOnly||!(wall.id===2684||wall.id===3572||wall.id===1655||gate(x,z)))return true
    // At actual archways check the width along the entire car. The point
    // test includes a 28 cm margin, greater than half a sample diagonal.
    const nx=Math.ceil(w*6),nz=Math.ceil(h*6)
    for(let a=0;a<=nx;a++)for(let b=0;b<=nz;b++){
     const u=w*(2*a/nx-1),v=h*(2*b/nz-1)
     if(footprint(x+c*u+s*v,z-s*u+c*v))return true
    }
   }
  }
  return false
 }
 blocked.slide=(x,z,dx,dz)=>{
  const wall=hit(x+dx,z+dz)
  if(!wall)return [dx,dz]
  if(wall===true)return [0,0]
  const {a,edge:i}=wall,u=a[i+2]-a[i],v=a[i+3]-a[i+1]
  const f=(dx*u+dz*v)/(u*u+v*v)
  return blocked(x+f*u,z+f*v)?[0,0]:[f*u,f*v]
 }
 return blocked
}

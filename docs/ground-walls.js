import {inGum,inMap,roadAt} from './jily.js?v=37'
import {luchPassage} from './luch-passage.js?v=1'
import {Matrix4} from './three.module.min.js'

// Additional ground-floor volumes from custom buildings, including Plaza.
// Ignore elevated walkways, facade trim, small props and non-building layers.
export function buildingParts(scene,house,ground){
 const outlines=[],m=new Matrix4()
 for(const obj of [...scene.children,...house.children]){
  if(!obj.isInstancedMesh||obj.geometry.type!=='BoxGeometry'||!(obj.userData.buildingParts||obj.parent===house))continue
  const data=obj.instanceMatrix.array
  for(let i=0;i<obj.count;i++){
   if(data[i*16+5]<2.45)continue
   obj.getMatrixAt(i,m);m.premultiply(obj.matrixWorld)
   const e=m.elements
   if(abs(e[1])+abs(e[9])>.001)continue
   const a=e[0]/2,b=e[2]/2,c=e[8]/2,d=e[10]/2,x=e[12],z=e[14]
   if(a*a+b*b<1.44||c*c+d*d<1.44)continue
   const y=ground(x,z)
   if(e[13]-e[5]/2>y+1.3||e[13]+e[5]/2<y+1.8)continue
   outlines.push([x-a-c,z-b-d,x+a-c,z+b-d,x+a+c,z+b+d,x-a+c,z-b+d,x-a-c,z-b-d])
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
export function groundWalls(buildings,extras=[],gate=()=>false,pad=.28,shoulder=()=>undefined){
 const cells=new Map()
 function add(a,id){
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
  for(let i=0;i<a.length;i+=2){
   l=min(l,a[i]);r=max(r,a[i]);t=min(t,a[i+1]);b=max(b,a[i+1])
  }
  if(!(r>l&&b>t))return
  const wall={a,id,l:l-pad,r:r+pad,t:t-pad,b:b+pad}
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
 function hit(x,z){
  if(!inMap(x,z)||inGum(x,z)&&!roadAt(x,z,5.5,true)&&shoulder(x,z)==null)return true
  return footprint(x,z)
 }
 function footprint(x,z){
  const candidates=cells.get(key(x,z))
  if(!candidates||gate(x,z))return false
  for(const w of candidates){
   if(x<w.l||x>w.r||z<w.t||z>w.b||passage(w.id,x,z,pad))continue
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

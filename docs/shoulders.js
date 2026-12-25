import {line,gravel,bridges} from './jily-road.js?v=4'
import {gumLine,gumBridges,lookout} from './gum-road.js?v=2'
import {airportLine,airportBridges} from './airport-data.js?v=1'

// Only the three signed highways get a wider driving strip. Include closed
// segments in the nearest-segment search so a neighbouring shoulder cannot
// extend across a bridge. Side-specific guardrails come from the road builder.
const width=7.5
const key=(x,z)=>Math.floor(x/64)*65536+Math.floor(z/64)
export function shoulders(rails){
 const cells=new Map()
 function add(points,first,last,edgeWidth,fall,closed){
  let along=0
  for(let i=first;i<last;i++){
   const [x,z,y]=points[i],[u,v,h]=points[i+1],dx=u-x,dz=v-z
   const len=Math.hypot(dx,dz)
   if(!len)continue
   along+=len
   const edge={x,z,y,dx,dz,dy:h-y,len,edgeWidth,fall,bridge:closed(i,along),rail:points===line?i:null}
   const right=Math.floor((Math.max(x,u)+width)/64),bottom=Math.floor((Math.max(z,v)+width)/64)
   for(let a=Math.floor((Math.min(x,u)-width)/64);a<=right;a++)
    for(let b=Math.floor((Math.min(z,v)-width)/64);b<=bottom;b++){
     const k=a*65536+b
     if(!cells.has(k))cells.set(k,[])
     cells.get(k).push(edge)
    }
  }
 }
 add(line,gravel,line.length-2,3.67,.27,i=>bridges.some(([a,b])=>i>=a&&i<b))
 add(gumLine,4,lookout,3.9,.48,i=>gumBridges.some(([a,b])=>i>=a&&i<b))
 add(airportLine,0,airportLine.length-1,3.8,.65,(i,s)=>airportLine[i][1]<-35050||airportBridges.some(([a,b])=>s>=a&&s<=b))
 return (x,z)=>{
  const candidates=cells.get(key(x,z))
  if(!candidates)return
  let best=width*width,level
  for(const e of candidates){
   const u=x-e.x,v=z-e.z
   const t=Math.max(0,Math.min(1,(u*e.dx+v*e.dz)/(e.len*e.len)))
   const d=(u-t*e.dx)**2+(v-t*e.dz)**2
   if(d>best)continue
   best=d
   const side=e.dx*v-e.dz*u>0?1:-1
   const closed=e.bridge||e.rail!=null&&rails.has(side*e.rail)
   level=closed?undefined:e.y+e.dy*t-880-Math.max(0,Math.sqrt(d)-e.edgeWidth)*e.fall
  }
  return level
 }
}

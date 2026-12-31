// Round a road inside its own carriageway. Hairpins and road ends stay put.
// The parabola matches roadPose(), so cars follow the painted curve and the
// routing graph can retain its original coordinates.
//   reach — longest distance trimmed off each arm, in metres
//   drift — how far the apex may leave the surveyed vertex, in road widths
export function roundRoad(points,width,nodes,reach=14,drift=.22){
 const result=points.slice(0,2)
 for(let i=2;i<points.length-2;i+=2){
  const x=points[i],z=points[i+1]
  const ax=points[i-2]-x,az=points[i-1]-z,bx=points[i+2]-x,bz=points[i+3]-z
  const a=Math.hypot(ax,az),b=Math.hypot(bx,bz)
  const bend=1+(ax*bx+az*bz)/(a*b)
  if(!a||!b||bend<.0015||bend>1.82){
   result.push(x,z)
   continue
  }
  // A side street still has to end inside the through road at a junction.
  const limit=nodes?.get(x+','+z)?.degree>2?Math.min(drift,.12):drift
  const sine=Math.sqrt(bend*.5)
  const cut=Math.min(a*.48,b*.48,reach,2*limit*width/sine)
  const divisions=Math.ceil(2+sine*9)
  for(let k=0;k<=divisions;k++){
   const t=k/divisions,u=(1-t)**2*cut/a,v=t*t*cut/b
   result.push(x+ax*u+bx*v,z+az*u+bz*v)
  }
 }
 result.push(...points.slice(-2))
 return result
}

// Mountain roads are separate meshes with no traffic model attached, so
// their turns can be wider. Heights of the trimmed segments are kept and
// interpolated inside the bend. `keep(i)` pins the vertices under a bridge;
// `apex` receives the middle of every rounded vertex for roadside objects.
export function roundRibbon(points,width,{reach=38,drift=.5,keep,apex}={}){
 const result=[points[0]]
 if(apex)apex[0]=points[0]
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],p=points[i],b=points[i+1]
  const curve=keep?.(i)?[]:roundRoad([a[0],a[1],p[0],p[1],b[0],b[1]],width,null,reach,drift)
  if(curve.length<=6){result.push(p);if(apex)apex[i]=p;continue}
  const cut=Math.hypot(curve[2]-p[0],curve[3]-p[1])
  const start=cut/Math.hypot(a[0]-p[0],a[1]-p[1])
  const end=cut/Math.hypot(b[0]-p[0],b[1]-p[1])
  const at=t=>{
   const u=start*(1-t)**2,v=end*t*t
   return [0,1,2].map(k=>p[k]+(a[k]-p[k])*u+(b[k]-p[k])*v)
  }
  const last=(curve.length-6)/2
  for(let j=0;j<=last;j++){
   // Adjacent bends almost meet. Skip slivers below float precision there.
   const q=at(j/last),r=result.at(-1)
   if(Math.hypot(q[0]-r[0],q[1]-r[1])>.06)result.push(q)
  }
  if(apex)apex[i]=at(.5)
 }
 result.push(points.at(-1))
 if(apex)apex[points.length-1]=points.at(-1)
 return result
}

// Kerb returns. Adjacent arms of a junction meet at a sharp inner corner;
// fill it up to a curve tangent to both road edges. `extra` widens the road
// for each kerb layer, so the layers stay parallel around the corner.
export function kerbReturns(arms,extra=0){
 const corners=[]
 if(arms.length<2)return corners
 const sorted=arms.slice().sort((a,b)=>a.angle-b.angle)
 for(let i=0;i<sorted.length;i++){
  const a=sorted[i],b=sorted[(i+1)%sorted.length]
  if(a===b||!a.plain||!b.plain)continue
  let gap=b.angle-a.angle
  if(gap<=0)gap+=Math.PI*2
  if(gap<.6||gap>2.9)continue
  const p=(a.w+extra)/2,q=(b.w+extra)/2,s=Math.sin(gap),c=Math.cos(gap)
  // Distances along both arms to the crossing of their facing edges.
  const u=(q+p*c)/s,v=(p+q*c)/s
  const radius=Math.min(7,(a.w+b.w)*.42,a.length*.45-u,b.length*.45-v)
  if(radius<.8||u<-p||v<-q)continue
  // The facing edge lies to the left of arm a and to the right of arm b.
  const point=(arm,along,side)=>[arm.x+arm.dx*along-arm.dz*side,arm.z+arm.dz*along+arm.dx*side]
  corners.push([point(a,u,p),point(a,u+radius,p),point(b,v+radius,-q)])
 }
 return corners
}

// A single repeatable tile in world metres. The gravel stays in place
// as the camera moves between the aerial and street-level textures.
export function gravelSurface(ctx){
 const tile=typeof document==='undefined'?new OffscreenCanvas(256,256):document.createElement('canvas')
 tile.width=tile.height=256
 const c=tile.getContext('2d')
 c.fillStyle='#a69578'
 c.fillRect(0,0,256,256)
 let seed=74
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<4300;i++){
  const size=i<140?6+random()*10:.7+random()*2.4
  c.fillStyle=random()>.48?'#69563d30':'#f6e5c431'
  c.fillRect(random()*256,random()*256,size,size*.73)
 }
 const pattern=ctx.createPattern(tile,'repeat')
 pattern.setTransform(new DOMMatrix().scale(8/256))
 return pattern
}

// Round the painted centreline inside its own carriageway. Preserve network
// nodes, ends and hairpins. The routing graph retains its original coordinates.
export function roundRoad(points,width,nodes){
 const result=points.slice(0,2)
 for(let i=2;i<points.length-2;i+=2){
  const x=points[i],z=points[i+1]
  const ax=points[i-2]-x,az=points[i-1]-z,bx=points[i+2]-x,bz=points[i+3]-z
  const a=Math.hypot(ax,az),b=Math.hypot(bx,bz)
  const bend=1+(ax*bx+az*bz)/(a*b)
  if(!a||!b||bend<.006||bend>1.82||nodes?.get(x+','+z)?.degree>2){
   result.push(x,z)
   continue
  }
  const reach=Math.min(a*.43,b*.43,width*.75,4,width*.29/Math.sqrt(bend*.5))
  const divisions=Math.ceil(3+Math.sqrt(bend)*4)
  for(let k=0;k<=divisions;k++){
   const t=k/divisions,u=(1-t)**2*reach/a,v=t*t*reach/b
   result.push(x+ax*u+bx*v,z+az*u+bz*v)
  }
 }
 result.push(...points.slice(-2))
 return result
}

// Three-dimensional roads share the same turn radius. Keep the heights
// of the trimmed segments and interpolate inside the bend.
export function roundRibbon(points,width){
 const result=[points[0]]
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],p=points[i],b=points[i+1]
  const curve=roundRoad([a[0],a[1],p[0],p[1],b[0],b[1]],width)
  if(curve.length===6){result.push(p);continue}
  const cut=Math.hypot(curve[2]-p[0],curve[3]-p[1])
  const start=cut/Math.hypot(a[0]-p[0],a[1]-p[1])
  const end=cut/Math.hypot(b[0]-p[0],b[1]-p[1])
  for(let j=2;j<curve.length-2;j+=2){
   const t=(j-2)/(curve.length-6)
   const h=p[2]+(a[2]-p[2])*start*(1-t)**2+(b[2]-p[2])*end*t*t
   result.push([curve[j],curve[j+1],h])
  }
 }
 result.push(points.at(-1))
 return result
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

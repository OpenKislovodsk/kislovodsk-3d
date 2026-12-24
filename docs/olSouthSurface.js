// Weathered asphalt and a gravel spur on the south reach of Olkhovskaya.
export const olSouthSurfaceIds=new Set([2917,522,1397])

export function isOlSouthSurface(line,roads){
 for(const id of olSouthSurfaceIds)if(roads[id][2]===line)return true
 return false
}

const gravelRoad=2917
const gravelColors={real:{edge:'#8e816b',ground:'#a3967f'},map:{edge:'#af9e83',ground:'#bfad90'}}
const surfaceColors={
 real:{ground:'#918570',edge:'#9b927f',asphalt:'#85817a',patch:'#67655f38'},
 map:{ground:'#b3a58d',edge:'#b6ab99',asphalt:'#a19c92',patch:'#7c77743c'},
}

export function addOlSouthBase(add,roads){
 for(const id of olSouthSurfaceIds){
  const [width,,line]=roads[id]
  if(id===gravelRoad){
   add(line,gravelColors.real.edge,width-.2)
   add(line,gravelColors.real.ground,width-.65)
   continue
  }
  add(line,surfaceColors.real.ground,width+.75)
  if(id===522)add(line.slice(-8),surfaceColors.real.ground,width+1.09)
  add(line,surfaceColors.real.asphalt,width)
 }
}

function trace(line){
 const p=new Path2D()
 p.moveTo(line[0],line[1])
 for(let i=2;i<line.length;i+=2)p.lineTo(line[i],line[i+1])
 return p
}

// Short repairs of varying shape, offset from both the center and the verge.
const wear=[
 [0,.62,-.40,.51,.21],[1,.62,.82,.72,.15],[3,.80,-1.02,.52,.23],
 [5,.60,.26,.92,.18],[6,.57,-.72,.28,.18],[8,.26,.52,.64,.13],
]

function paintWear(c,line,color){
 c.fillStyle=color
 for(const [i,t,offset,rx,rz] of wear){
  const a=i*2,b=a+2
  if(b>=line.length)continue
  const dx=line[b]-line[a],dz=line[b+1]-line[a+1],length=Math.hypot(dx,dz)
  if(!length)continue
  c.beginPath()
  c.ellipse(line[a]+t*dx-offset*dz/length,line[a+1]+t*dz+offset*dx/length,
   rx,rz,Math.atan2(dz,dx)+.14,0,Math.PI*2)
  c.fill()
 }
}

export function paintOlSouthSurface(c,roads,real,fine){
 const theme=real?'real':'map'
 const {ground,edge,asphalt,patch}=surfaceColors[theme]
 c.save()
 c.lineCap='round'
 c.lineJoin='round'
 c.setLineDash([])
 for(const id of olSouthSurfaceIds){
  const [width,,line]=roads[id],p=trace(line)
  if(id===gravelRoad){
   c.lineWidth=width-.2
   c.strokeStyle=gravelColors[theme].edge
   c.stroke(p)
   c.lineWidth=width-.65
   c.strokeStyle=gravelColors[theme].ground
   c.stroke(p)
   continue
  }
  if(id===522){
   c.lineWidth=width+1.09
   c.strokeStyle=ground
   c.stroke(trace(line.slice(-8)))
  }
  for(const [w,color] of [[width+.75,ground],[width+.27,edge],[width,asphalt]]){
   c.lineWidth=w
   c.strokeStyle=color
   c.stroke(p)
  }
  if(fine)paintWear(c,line,patch)
 }
 c.restore()
}

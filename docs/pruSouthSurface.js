// Weathered asphalt, dusty gravel and jointed concrete along surveyed Prudnaya.
export const pruSouthSurfaceIds=new Set([1432,293])
const slabRoad=1093
const blendStart=1607,blendEnd=1622
const themes={
 real:{asphalt:'#89857d',asphaltEdge:'#9e937e',gravel:'#a89a80',gravelEdge:'#8f826a',slabs:'#a39c8c',slabEdge:'#91846e',seam:'#655e535c'},
 map:{asphalt:'#a19b8f',asphaltEdge:'#b4a88e',gravel:'#bcad92',gravelEdge:'#a89b83',slabs:'#b7af9f',slabEdge:'#aa9d86',seam:'#7d75675c'},
}

export function isPruSouthSurface(line,roads){
 for(const id of pruSouthSurfaceIds)if(roads[id][2]===line)return true
 return false
}

function sliceAt(line,x){
 for(let i=2;i<line.length;i+=2){
  const next=line[i],previous=line[i-2]
  if(next>x||previous<x)continue
  const y=line[i-1]+(line[i+1]-line[i-1])*(previous-x)/(previous-next)
  return [i,y]
 }
}

export function pruSouthDefaultLine(line){
 const [i,z]=sliceAt(line,blendStart)
 return [...line.slice(0,i),blendStart,z]
}

function concreteLine(line){
 const [i,z]=sliceAt(line,blendEnd)
 return [blendEnd,z,...line.slice(i)]
}

export function addPruSouthBase(add,roads){
 const {asphalt,asphaltEdge,gravel,gravelEdge,slabs,slabEdge}=themes.real
 for(const id of pruSouthSurfaceIds){
  const [width,,line]=roads[id]
  const asphaltRoad=id===1432
  add(line,asphaltRoad?asphaltEdge:gravelEdge,width+(asphaltRoad?.61:.25))
  add(line,asphaltRoad?asphalt:gravel,width-(asphaltRoad?0:.5))
 }
 const [width,,line]=roads[slabRoad]
 const ground=concreteLine(line)
 add(ground,slabEdge,width+.34)
 add(ground,slabs,width-.21)
}

function trace(line){
 const p=new Path2D()
 p.moveTo(line[0],line[1])
 for(let i=2;i<line.length;i+=2)p.lineTo(line[i],line[i+1])
 return p
}

// Interpolate by travelled distance to keep the slab joints even around curves.
function sample(line,distances,draw){
 let consumed=0,cursor=0
 for(let i=2;i<line.length&&cursor<distances.length;i+=2){
  const x0=line[i-2],z0=line[i-1],dx=line[i]-x0,dz=line[i+1]-z0,length=Math.hypot(dx,dz)
  if(!length)continue
  while(cursor<distances.length&&distances[cursor]<consumed+length){
   const u=(distances[cursor]-consumed)/length
   draw(x0+dx*u,z0+dz*u,dx/length,dz/length,cursor++)
  }
  consumed+=length
 }
}

function wear(c,line,color){
 const repairSpans=[[14,17,23,24],[58,60,65,68,71],[112,116,122],[138,140,143],[180,184,187,193],[244,248,251,255],[285,288,290]]
 c.strokeStyle=color;c.lineWidth=.071
 repairSpans.forEach((span,patch)=>{
  c.beginPath()
  sample(line,span,(x,z,dx,dz,i)=>{
   const offset=(patch%2?.22:-.24)+.13*Math.sin(i*2.2+patch)
   const u=x-dz*offset,v=z+dx*offset
   if(i)c.lineTo(u,v)
   else c.moveTo(u,v)
  })
  c.stroke()
 })
 c.fillStyle='#6c625227'
 sample(line,[34,79,102,163,197,220,277],(x,z,dx,dz,i)=>{
  const offset=(i%3-1)*.98
  c.beginPath()
  c.ellipse(x-dz*offset,z+dx*offset,.29+(i%3)*.16,.17,Math.atan2(dz,dx),0,Math.PI*2)
  c.fill()
 })
}

function slabJoints(c,line,width,color){
 const joints=Array.from({length:29},(_,i)=>15+i*5.3)
 c.beginPath()
 sample(line,joints,(x,z,dx,dz,i)=>{
  const t=width*.44-(i%4)*.09
  c.moveTo(x-dz*t,z+dx*t)
  c.lineTo(x+dz*t+dx*.16,z-dx*t+dz*.16)
 })
 c.strokeStyle=color;c.lineWidth=.058;c.stroke()
}

export function paintPruSouthSurface(c,roads,real,fine){
 const {asphalt,asphaltEdge,gravel,gravelEdge,slabs,slabEdge,seam}=themes[real?'real':'map']
 c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([])
 function stroke(p,w,color){
  c.lineWidth=w;c.strokeStyle=color;c.stroke(p)
 }
 for(const id of pruSouthSurfaceIds){
  const [width,,line]=roads[id],p=trace(line)
  if(id===1432){
   stroke(p,width+.61,asphaltEdge)
   stroke(p,width,asphalt)
   if(fine)wear(c,line,seam)
  }else{
   stroke(p,width+.25,gravelEdge)
   stroke(p,width-.5,gravel)
  }
 }
 const [width,,line]=roads[slabRoad],ground=concreteLine(line),p=trace(ground)
 function fade(color){
  const gradient=c.createLinearGradient(blendStart,0,blendEnd,0)
  gradient.addColorStop(0,color);gradient.addColorStop(1,color.slice(0,7)+'00')
  return gradient
 }
 stroke(p,width+.34,fade(slabEdge))
 stroke(p,width-.21,fade(slabs))
 if(fine)slabJoints(c,ground,width,fade(seam))
 c.restore()
}

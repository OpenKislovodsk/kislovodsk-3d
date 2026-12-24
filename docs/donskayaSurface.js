export const donskayaSurfaceIds=new Set([2919,513,515,2918])

// Use the mapped road axis for both levels of detail. Only the rendered
// asphalt and its weathered shoulder change.
export function isDonskayaSurface(line,roads){
 for(const id of donskayaSurfaceIds)if(roads[id][2]===line)return true
 return false
}

function trace(line,offset=0){
 const path=new Path2D()
 for(let i=0;i<line.length;i+=2){
  const a=Math.max(0,i-2),b=Math.min(line.length-2,i+2)
  const dx=line[b]-line[a],dz=line[b+1]-line[a+1],length=Math.hypot(dx,dz)
  path.lineTo(line[i]-offset*dz/length,line[i+1]+offset*dx/length)
 }
 return path
}

export function addDonskayaBase(add,roads){
 for(const id of donskayaSurfaceIds){
  const [width,,line]=roads[id]
  if(id===2918){
   add(line,'#a69478',width-.10)
   add(line,'#b9a88b',width-.75)
   continue
  }
  add(line,id===513?'#b4a58d':'#a89d89',width+(id===513?.96:.68))
  add(line,'#959083',width)
 }
}

export function paintDonskayaSurface(c,roads,real,fine){
 c.save()
 c.lineCap='round'
 c.lineJoin='round'
 c.setLineDash([])
 function stroke(path,width,color){
  c.lineWidth=width
  c.strokeStyle=color
  c.stroke(path)
 }
 for(const id of donskayaSurfaceIds){
  const [width,,line]=roads[id]
  const center=trace(line),half=width/2
  if(id===2918){
   stroke(center,width-.1,real?'#a09279':'#b7a589')
   stroke(center,width-.75,real?'#afa18a':'#c3b194')
   if(fine){
    stroke(trace(line,.94),.72,'#81715916')
    stroke(trace(line,-.98),.66,'#81715916')
   }
   continue
  }
  const gravel=id===513
  stroke(center,width+(gravel?.96:.68),gravel
   ?(real?'#a39780':'#beb097'):(real?'#928876':'#ae9e86'))
  stroke(center,width,id===515
   ?(real?'#85847e':'#9a9991'):(real?'#8a857b':'#a09a8e'))
  if(!fine)continue
  // Break up the dirt at the verge instead of painting a continuous curb.
  c.lineCap='butt'
  c.setLineDash([4.2,9.3,2.7,12.8])
  stroke(trace(line,-half),.56,real?'#ab9b825c':'#b09d7e66')
  c.setLineDash([7.9,3.4,3.5,11.6])
  stroke(trace(line,half),.43,real?'#a3957e7a':'#b09d7e77')
  c.setLineDash([2.1,12,4.8,18.2])
  stroke(trace(line,-.68),.48,'#645f5528')
  c.setLineDash([])
  c.lineCap='round'
 }
 c.restore()
}

// Unmarked residential asphalt and the gravel continuation beyond Sirenevaya.
export const upperDonSurfaceIds=new Set([1395,1396,2577,1117])
const gravelRoad=1117
const eastEntrance=[695.1,2424.5,700.8,2425.1,699.6,2431.5,694.1,2432]
const themes={
 real:{asphalt:'#8d8981',gravel:'#a89b85',earth:'#9a8c76',edging:'#aaa498',repair:'#6e696354',tracks:'#695c4318'},
 map:{asphalt:'#a19b90',gravel:'#c1b196',earth:'#ad9f86',edging:'#bfb7a8',repair:'#827a6f54',tracks:'#7b6d5318'},
}

export function isUpperDonSurface(line,roads){
 for(const id of upperDonSurfaceIds)if(roads[id][2]===line)return true
 return false
}

export function addUpperDonBase(add,roads){
 const {asphalt,gravel,earth}=themes.real
 add(eastEntrance,earth)
 for(const id of upperDonSurfaceIds){
  const [width,,line]=roads[id],unpaved=id===gravelRoad
  add(line,earth,width+(unpaved?.35:.63))
  add(line,unpaved?gravel:asphalt,width-(unpaved?.55:0))
 }
}

function trace(line,offset=0,drift=0){
 const path=new Path2D()
 for(let i=0;i<line.length;i+=2){
  const a=Math.max(0,i-2),b=Math.min(line.length-2,i+2)
  const dx=line[b]-line[a],dz=line[b+1]-line[a+1],length=Math.hypot(dx,dz)
  const edge=offset+drift*Math.sin(i*1.7+offset)
  const x=line[i]-edge*dz/length,z=line[i+1]+edge*dx/length
  if(i)path.lineTo(x,z)
  else path.moveTo(x,z)
 }
 return path
}

function sliceByZ(line,low,high){
 const part=[]
 for(let i=2;i<line.length;i+=2){
  const z=line[i-1],next=line[i+1],top=Math.min(z,high),bottom=Math.max(next,low)
  if(top<=bottom)continue
  const at=t=>line[i-2]+(line[i]-line[i-2])*(t-z)/(next-z)
  if(!part.length)part.push(at(top),top)
  part.push(at(bottom),bottom)
 }
 return part
}

function repairs(c,line,color){
 c.fillStyle=color
 for(let i=2;i<line.length;i+=2){
  const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
  const length=Math.hypot(dx,dz)
  const count=Math.ceil(length/18)
  for(let j=0;j<count;j++){
   const along=(j+.28+.11*Math.cos(i+j))/count,offset=.95*Math.sin(i*1.4+j*3.7)
   c.beginPath()
   c.ellipse(x+along*dx-offset*dz/length,z+along*dz+offset*dx/length,
    .32+.36*Math.abs(Math.sin(i+j)),.12+.08*Math.abs(Math.cos(i+j)),Math.atan2(dz,dx)+.14,0,2*Math.PI)
   c.fill()
  }
 }
}

export function paintUpperDonSurface(c,roads,real,fine){
 const {asphalt,gravel,earth,edging,repair,tracks}=themes[real?'real':'map']
 c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([])
 function stroke(path,width,color){
  c.lineWidth=width
  c.strokeStyle=color
  c.stroke(path)
 }
 c.fillStyle=earth
 c.fill(trace(eastEntrance))
 for(const id of upperDonSurfaceIds){
  const [width,,line]=roads[id],path=trace(line),unpaved=id===gravelRoad
  c.lineCap=unpaved||id===2577?'butt':'round'
  stroke(path,width+(unpaved?.35:.63),earth)
  stroke(path,width-(unpaved?.55:0),unpaved?gravel:asphalt)
  if(id===2577){
   const gradient=c.createLinearGradient(0,2702,0,2713)
   gradient.addColorStop(0,gravel+'00')
   gradient.addColorStop(1,gravel)
   stroke(trace(sliceByZ(line,2702,2713)),width,gradient)
  }
  if(fine){
   if(unpaved){
    stroke(trace(line,-.96,.19),.58,tracks)
    stroke(trace(line,1.04,.14),.51,tracks)
   }else repairs(c,line,repair)
  }
 }
 const [width,,axis]=roads[1395],half=width/2
 c.lineCap='butt'
 for(const [start,end] of [[2415,2424],[2432,2458]]){
  stroke(trace(sliceByZ(axis,start,end),half+.16),.17,edging)
 }
 stroke(trace(sliceByZ(axis,2421,2450),-half-.13),.15,edging)
 stroke(trace(sliceByZ(axis,2590,2607),-half-.12),.13,edging)
 if(fine){
  c.fillStyle=repair
  c.beginPath()
  c.ellipse(773.7,2391.5,2.9,.29,.62,0,2*Math.PI)
  c.fill()
 }
 c.restore()
}

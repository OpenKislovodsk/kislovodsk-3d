// Road finishes scoped to the observed stretches either side of Oktyabrskaya.
const commercialIds=new Set([2016,68])
const drivewayId=932
const drivewayWidth=3.35
export function narrowAdjarskayaDriveway(roads){
 const road=roads[drivewayId]
 if(road?.[2].join()==='1535,-2569,1609,-2508,1632,-2494')road[0]=drivewayWidth
}

export const adjarskayaSurfaceIds=new Set([...commercialIds,276,274,drivewayId])
const garageApron=[1437,-2167,1444,-2209,1451,-2252]
const palette={
 real:{commercial:'#888075',residential:'#79766e',kerb:'#a09b8e',apron:'#9b8d78'},
 map:{commercial:'#a59d91',residential:'#9b978d',kerb:'#bab3a5',apron:'#b6aa95'},
}

export function isAdjarskayaSurface(line,roads){
 for(const id of adjarskayaSurfaceIds)if(roads[id][2]===line)return true
 return false
}

export function addAdjarskayaBase(add,roads){
 const {commercial,residential,kerb,apron}=palette.map
 add(garageApron,apron,5.1)
 for(const id of adjarskayaSurfaceIds){
  const [width,,line]=roads[id]
  if(id!==drivewayId)add(line,kerb,width+.37)
  add(line,commercialIds.has(id)?commercial:residential,width)
 }
}

export function paintAdjarskayaSurface(c,roads,junctions,real,fine){
 const {commercial,residential,kerb,apron}=palette[real?'real':'map']
 function stroke(line,width,color){
  c.lineWidth=width
  c.strokeStyle=color
  c.beginPath()
  c.moveTo(line[0],line[1])
  for(let i=2;i<line.length;i+=2)c.lineTo(line[i],line[i+1])
  c.stroke()
 }
 c.save()
 c.lineJoin='round'
 c.lineCap='butt'
 c.setLineDash([])
 stroke(garageApron,5.1,apron)
 for(const id of adjarskayaSurfaceIds){
  const [width,,line]=roads[id]
  if(id!==drivewayId)stroke(line,width+.37,kerb)
 }
 for(const id of adjarskayaSurfaceIds){
  const [width,,line]=roads[id]
  stroke(line,width,commercialIds.has(id)?commercial:residential)
  if(!fine||id===drivewayId)continue
  c.fillStyle='#665f5237'
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const length=Math.hypot(dx,dz),count=Math.floor(length/18),angle=Math.atan2(dz,dx)
   for(let j=0;j<count;j++){
    const fraction=(j+.5)/count,shift=.96*Math.sin(i+j*4.7)
    const u=x+fraction*dx-dz*shift/length,v=z+fraction*dz+dx*shift/length
    if(junctions.some(n=>Math.abs(n.x-u)<7&&Math.abs(n.z-v)<7))continue
    c.beginPath()
    c.ellipse(u,v,.38+.25*Math.abs(shift),.12,angle,0,2*Math.PI)
    c.fill()
   }
  }
 }
 if(fine){
  // Modular rubber hump on the climb north of Tselinnaya.
  c.save()
  c.translate(1459.7,-2293)
  c.rotate(Math.atan2(-110,33))
  c.fillStyle='#494640'
  c.fillRect(-.23,-2.65,.46,5.3)
  c.fillStyle='#c7a13a'
  for(let i=0;i<7;i++)c.fillRect(-.16,-2.43+i*.74,.32,.38)
  c.restore()
 }
 c.restore()
}

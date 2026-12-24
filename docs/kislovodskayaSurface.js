// Residential asphalt and unpaved strips between the curbs and frontages.
export const kislovodskayaSurfaceIds=new Set([2314,1099,2320,1098,425,2625,178])
const bridgeRoad=178
const shades={
 real:{asphalt:'#888075',earth:'#a4967f',kerb:'#a49d90',patch:'#655f5740'},
 map:{asphalt:'#a59d91',earth:'#c2b499',kerb:'#c4bcab',patch:'#7a716540'},
}

export function isKislovodskayaSurface(line,roads){
 for(const id of kislovodskayaSurfaceIds)if(roads[id][2]===line)return true
 return false
}

export function addKislovodskayaBase(add,roads){
 const {earth,kerb,asphalt}=shades.map
 for(const id of kislovodskayaSurfaceIds){
  const [width,,line]=roads[id]
  if(id!==bridgeRoad)add(line,earth,width+2.5)
  add(line,kerb,width+.34)
  add(line,asphalt,width)
 }
}

export function paintKislovodskayaSurface(c,roads,junctions,real,fine){
 const {earth,kerb,asphalt,patch}=shades[real?'real':'map']
 c.save()
 c.lineJoin='round'
 c.setLineDash([])
 const paths=[]
 for(const id of kislovodskayaSurfaceIds){
  const [width,,line]=roads[id],path=new Path2D()
  path.moveTo(line[0],line[1])
  for(let i=2;i<line.length;i+=2)path.lineTo(line[i],line[i+1])
  paths.push({width,line,path,bridge:id===bridgeRoad})
 }
 for(const [extra,color] of [[2.5,earth],[.34,kerb],[0,asphalt]]){
  c.strokeStyle=color
  for(const {width,path,bridge} of paths){
   if(bridge&&extra===2.5)continue
   c.lineCap=bridge||extra?'butt':'round'
   c.lineWidth=width+extra
   c.stroke(path)
  }
 }
 if(fine){
  c.fillStyle=patch
  for(const {line,bridge} of paths){
   if(bridge)continue
   for(let i=2;i<line.length;i+=2){
    const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
    const len=Math.hypot(dx,dz),count=Math.floor(len/18),angle=Math.atan2(dz,dx)
    for(let j=0;j<count;j++){
     const along=(j+.5)/count,offset=1.1*Math.sin(i+4.7*j)
     const u=x+along*dx-offset*dz/len,v=z+along*dz+offset*dx/len
     if(junctions.some(n=>Math.abs(n.x-u)<7&&Math.abs(n.z-v)<7))continue
     c.beginPath()
     c.ellipse(u,v,.42+.22*Math.abs(offset),.12,angle+.11,0,2*Math.PI)
     c.fill()
    }
   }
  }
 }
 c.restore()
}

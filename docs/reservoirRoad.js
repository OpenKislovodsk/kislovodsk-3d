// Rezervuarnaya has a paved residential approach in the north. Its mapped
// southern continuation is a field track, with wheel ruts visible from above.
export const reservoirPavedEnd=1988

export function reservoirPavedPath(path,end=reservoirPavedEnd){
 for(let i=2;i<path.length;i+=2){
  const z=path[i+1],lastZ=path[i-1]
  if(lastZ<end||z>end)continue
  if(z===end)return path.slice(i)
  const t=(end-lastZ)/(z-lastZ)
  return [path[i-2]+(path[i]-path[i-2])*t,end,...path.slice(i)]
 }
 return path
}

export function addReservoirBase(add,roads){
 const [,name,line]=roads[530]
 if(name!=='Резервуарная улица')return
 add(line,'#807458',2.36)
 const pave=reservoirPavedPath(line,reservoirPavedEnd-4)
 add(pave,'#9c9687',6.1)
 add(pave,'#89847c',5.5)
}

function trace(path,offset=0){
 const p=new Path2D()
 for(let i=0;i<path.length;i+=2){
  const a=Math.max(0,i-2),b=Math.min(path.length-2,i+2)
  const dx=path[b]-path[a],dz=path[b+1]-path[a+1],len=Math.hypot(dx,dz)
  p.lineTo(path[i]-(dz/len)*offset,path[i+1]+(dx/len)*offset)
 }
 return p
}
function draw(c,path,width,color){
 c.lineWidth=width;c.strokeStyle=color;c.stroke(path)
}
export function paintReservoir(c,roads,real,fine){
 const [,name,line]=roads[530]
 if(name!=='Резервуарная улица')return
 const center=trace(line)
 c.save()
 c.lineJoin='round';c.lineCap='round';c.setLineDash([])
 c.beginPath();c.rect(-340,1640,240,reservoirPavedEnd-1640);c.clip()
 const join=reservoirPavedEnd-4
 const shoulder=real?'#a39b8a':'#beb29f',asphalt=real?'#858177':'#a29a8c'
 c.save()
 c.beginPath();c.rect(-340,1640,240,join-1640);c.clip()
 draw(c,center,6.24,shoulder)
 draw(c,center,5.52,asphalt)
 c.restore()
 const [tip]=reservoirPavedPath(line),[start]=reservoirPavedPath(line,join)
 for(const [width,endWidth,color] of [[3.12,1.38,shoulder],[2.76,1.11,asphalt]]){
  c.beginPath();c.moveTo(start-width,join-0.35);c.lineTo(start+width,join-0.35)
  c.lineTo(tip+endWidth,reservoirPavedEnd);c.lineTo(tip-endWidth,reservoirPavedEnd)
  c.closePath();c.fillStyle=color;c.fill()
 }
 c.save()
 c.beginPath();c.rect(-180,1640,70,88);c.clip()
 const walk=trace(line,-3.84)
 draw(c,walk,2.15,'#c0b8a8')
 draw(c,walk,1.63,real?'#777470':'#96918a')
 c.restore()
 c.restore()

 c.save()
 c.lineJoin='round';c.lineCap='round';c.setLineDash([])
 c.beginPath();c.rect(-340,reservoirPavedEnd,240,670);c.clip()
 paintFieldTrack(c,line,real,fine)
 c.restore()
}
export function paintFieldTrack(c,line,real,fine){
 c.save()
 c.lineJoin='round';c.lineCap='round';c.setLineDash([])
 draw(c,trace(line),2.74,real?'#887a5d78':'#aa967475')
 for(const side of [-1,1]){
  draw(c,trace(line,.72*side),.47,real?'#a69575ab':'#bdab8c9f')
  if(fine){
   c.setLineDash([7.1,2.8,15.4,3.9,4,1.9])
   draw(c,trace(line,.77*side),.29,'#b7a58784')
   c.setLineDash([])
  }
 }
 c.restore()
}
export function paintReservoirCenter(c,road){
 c.save()
 c.beginPath();c.rect(-181,1640,75,91);c.clip()
 c.lineCap='butt';c.setLineDash([2.7,3.1])
 draw(c,trace(road),.12,'#e7e3d6')
 c.restore()
}

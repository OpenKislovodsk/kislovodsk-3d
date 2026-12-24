// Official GPX tracks are a guide layer. Paths on the ground keep their
// existing alignment and access rules from the map database.
import {officialTracks} from './terrenkur-data.js?v=1'
import {parkLane} from './parkLane.js?v=2'
import {fitnessLane} from './dvushka.js?v=1'
import {parkClimbLane} from './parkClimb.js?v=1'
import {valleyLane} from './valleyLane.js?v=1'

const base='https://kispark.ru'
const numbers={'1':'1','2':'2','2a':'2А','2b':'2Б','3':'3'}
const colors={'1':'#ffda44','2':'#ff6841','2a':'#4ddcff','2b':'#76eb67','3':'#eb77ee',trail:'#f0efff'}
const {hypot,min,max,floor,ceil,round,abs}=Math
const mapLimit=16,cellSize=38,maxGPSGap=70
const clamp=(n,a,b)=>min(b,max(a,n))
const routeName=id=>numbers[id]?'Терренкур № '+numbers[id]:'Туристическая тропа'

export const terrenkurRoutes=officialTracks.map(([id,slug,km,gpx,tracks])=>{
 const bounds=[Infinity,Infinity,-Infinity,-Infinity]
 for(const line of tracks)for(let i=0;i<line.length;i+=2){
  bounds[0]=min(bounds[0],line[i]);bounds[1]=min(bounds[1],line[i+1])
  bounds[2]=max(bounds[2],line[i]);bounds[3]=max(bounds[3],line[i+1])
 }
 return {id,name:routeName(id),color:colors[id],km,tracks,bounds,source:base+'/routes/'+slug+'/',gpx:base+'/upload/iblock/'+gpx+'.gpx'}
})
const routeById=new Map(terrenkurRoutes.map(r=>[r.id,r]))
const envelope=terrenkurRoutes.reduce(([l,t,r,b],{bounds:[x,z,X,Z]})=>[min(l,x),min(t,z),max(r,X),max(b,Z)],[Infinity,Infinity,-Infinity,-Infinity])

// These riverside approaches are stored in the road table despite being
// part of the pedestrian park. Include only verified connections and the
// already designated car-free park lane.
const parkWalks=new Set([389,391,1073,1074,9,72,82,1070,1076,73,1069,1071,1072,419,169,410,409,1056])
export function terrenkurWalkPaths({p,r}){
 return [...p,...r.filter((road,id)=>parkWalks.has(id)||parkLane(id)||fitnessLane(id)||parkClimbLane(id)||valleyLane(id))]
}

function boundsCross(a,b){
 return a[0]<=b[2]&&a[2]>=b[0]&&a[1]<=b[3]&&a[3]>=b[1]
}

function edgeIndex(paths){
 const cells=new Map(),nodes=new Map(),[left,top,right,bottom]=envelope
 for(const [,,line] of paths){
  for(let i=2;i<line.length;i+=2){
   const [x,z,X,Z]=line.slice(i-2,i+2),dx=X-x,dz=Z-z,len=hypot(dx,dz)
   if(!len)continue
   const l=min(x,X)-32,t=min(z,Z)-32,r=max(x,X)+32,b=max(z,Z)+32
   if(l>right||t>bottom||r<left||b<top)continue
   function node(x,z){
    const key=x+','+z
    if(!nodes.has(key))nodes.set(key,{x,z,edges:[]})
    return nodes.get(key)
   }
   const a=node(x,z),end=node(X,Z)
   const edge={x,z,dx,dz,len,line,a,b:end}
   a.edges.push({node:end,edge})
   end.edges.push({node:a,edge})
   for(let row=floor(t/cellSize);row<=floor(b/cellSize);row++){
    for(let col=floor(l/cellSize);col<=floor(r/cellSize);col++){
     const key=col+','+row
     if(!cells.has(key))cells.set(key,[])
     cells.get(key).push(edge)
    }
   }
  }
 }
 return cells
}

function nearest(index,x,z,dx,dz,limit=mapLimit){
 let match,score=Infinity
 const edges=index.get(floor(x/cellSize)+','+floor(z/cellSize))||[]
 for(const edge of edges){
  const alignment=dx==null?1:abs(dx*edge.dx+dz*edge.dz)/edge.len
  if(alignment<.66)continue
  const t=clamp(((x-edge.x)*edge.dx+(z-edge.z)*edge.dz)/(edge.len**2),0,1)
  const error=hypot(x-edge.x-t*edge.dx,z-edge.z-t*edge.dz)
  const cost=error+4*(1-alignment)
  if(error>limit||cost>=score)continue
  score=cost;match={edge,t}
 }
 return match
}

function commonJunction(a,b){
 // Join highlights on the mapped paths themselves at shared endpoints.
 for(const i of [0,1])for(const j of [0,1]){
  const x=a.x+i*a.dx,z=a.z+i*a.dz
  if(hypot(x-b.x-j*b.dx,z-b.z-j*b.dz)<1.25)return [x,z]
 }
}

function segment(out,x,z,X,Z,line){
 if(hypot(x-X,z-Z)<.15)return
 out.push({x,z,X,Z,line,bounds:[min(x,X),min(z,Z),max(x,X),max(z,Z)]})
}

function mappedSegment(out,ways,x,z,X,Z,line){
 segment(out,x,z,X,Z,line)
 ways.set(line,(ways.get(line)||0)+hypot(X-x,Z-z))
}

function alignStep(out,ways,old,match){
 const a=old.edge,b=match.edge
 const x=a.x+old.t*a.dx,z=a.z+old.t*a.dz,X=b.x+match.t*b.dx,Z=b.z+match.t*b.dz
 if(hypot(x-X,z-Z)>16)return false
 if(a!==b){
  const junction=commonJunction(a,b)
  if(!junction||hypot(junction[0]-x,junction[1]-z)+hypot(junction[0]-X,junction[1]-Z)>20)return false
  mappedSegment(out,ways,x,z,junction[0],junction[1],a.line)
  mappedSegment(out,ways,junction[0],junction[1],X,Z,b.line)
 }else mappedSegment(out,ways,x,z,X,Z,a.line)
 return true
}

function bridgeGPS(index,solid,ways,x,z,X,Z,startMatch,endMatch){
 const len=hypot(X-x,Z-z),dx=(X-x)/len,dz=(Z-z)/len
 const a=startMatch??nearest(index,x,z,dx,dz,24)??nearest(index,x,z,null,null,16)
 const b=endMatch??nearest(index,X,Z,dx,dz,24)??nearest(index,X,Z,null,null,16)
 if(!a||!b)return false
 const start={x:a.edge.x+a.edge.dx*a.t,z:a.edge.z+a.edge.dz*a.t}
 const end={x:b.edge.x+b.edge.dx*b.t,z:b.edge.z+b.edge.dz*b.t}
 if(a.edge===b.edge){
  mappedSegment(solid,ways,start.x,start.z,end.x,end.z,a.edge.line)
  return true
 }
 const ceiling=len*1.42+23,deviation=max(16,min(48,len*.25))
 const dist=n=>hypot(n.x-end.x,n.z-end.z)
 const setback=n=>abs((n.x-x)*dz-(n.z-z)*dx)
 const previous=new Map(),queue=[]
 function discover(node,cost,travel,from,edge){
  const distance=dist(node)
  if(travel+distance>ceiling||setback(node)>deviation||cost>=(previous.get(node)?.cost??Infinity))return
  const mark={node,cost,travel,from,edge,rank:cost+distance}
  previous.set(node,mark);queue.push(mark)
 }
 for(const n of [a.edge.a,a.edge.b]){
  const travel=hypot(n.x-start.x,n.z-start.z)
  discover(n,travel,travel,start,a.edge)
 }
 let finish
 while(queue.length){
  queue.sort((a,b)=>b.rank-a.rank)
  const next=queue.pop()
  if(next!==previous.get(next.node))continue
  if(next.node===b.edge.a||next.node===b.edge.b){finish=next;break}
  for(const {node,edge} of next.node.edges){
   const travel=next.travel+edge.len
   const cost=next.cost+edge.len*(1+.027*setback(node))
   discover(node,cost,travel,next,edge)
  }
 }
 if(!finish)return false
 const route=[{...end,edge:b.edge}]
 for(let n=finish;n?.node;n=n.from)route.push({...n.node,edge:n.edge})
 route.push(start);route.reverse()
 for(let i=1;i<route.length;i++){
  const p=route[i-1],q=route[i]
  mappedSegment(solid,ways,p.x,p.z,q.x,q.z,q.edge.line)
 }
 return true
}

// Reconnect only short interruptions between confirmed paths. The graph
// search stays in a corridor around the survey, so a shortcut across a
// lawn or a gap between independent GPX tracks is never displayed.
function reconnect(index,solid,gps,ways){
 const pending=[]
 for(let i=0;i<gps.length;){
  const start=gps[i]
  let end=start,j=i+1
  while(j<gps.length&&hypot(end.X-gps[j].x,end.Z-gps[j].z)<.1)end=gps[j++]
  const {x,z}=start,{X,Z}=end
  const length=hypot(x-X,z-Z)
  const a=nearest(index,x,z,null,null,25),b=nearest(index,X,Z,null,null,25)
  if(length<3||length>250||!a||!b||!bridgeGPS(index,solid,ways,x,z,X,Z,a,b)){
   for(;i<j;i++)pending.push(gps[i])
  }
  i=j
 }
 return pending
}

function align(route,index){
 // The lower circuit follows the valley walk, turns at the pond, then
 // climbs back along the upper alley. Use the same junctions as the
 // physical park paths instead of the noisy fixes around the river.
 if(route.id==='1'){
  const stops=[[-226,66],[-209,129],[-174,209],[-177,265],[-197,262],[-164,369],[-62,540],[-50,541],[-63,555],[-35,584],[18,623],[7,683],[-1,757],[13,786],[28,766],[34,730],[18,623],[25,616],[76,516],[64,501],[58,494],[-42,368],[-145,285],[-151,270],[-174,209],[-209,129]]
  const solid=[],ways=new Map()
  for(let i=1;i<stops.length;i++){
   const [x,z]=stops[i-1],[X,Z]=stops[i]
   const a=nearest(index,x,z,null,null,.1),b=nearest(index,X,Z,null,null,.1)
   if(!a||!b||!bridgeGPS(index,solid,ways,x,z,X,Z,a,b))break
   if(i===stops.length-1)return {solid,gps:[],ways}
  }
 }
 const solid=[],gps=[],ways=new Map()
 for(const line of route.tracks){
  let previous
  for(let i=2;i<line.length;i+=2){
   const [x,z,X,Z]=line.slice(i-2,i+2),dx=X-x,dz=Z-z,len=hypot(dx,dz)
   if(!len){previous=null;continue}
   if(len>maxGPSGap){
    if(!bridgeGPS(index,solid,ways,x,z,X,Z)&&len<95)segment(gps,x,z,X,Z)
    previous=null;continue
   }
   const steps=ceil(len/5.5)
   for(let j=previous?1:0;j<=steps;j++){
    const t=j/steps,sx=x+t*dx,sz=z+t*dz
    const match=nearest(index,sx,sz,dx/len,dz/len)
    if(previous){
     if(!(match&&previous.match&&alignStep(solid,ways,previous.match,match)))segment(gps,previous.x,previous.z,sx,sz)
    }
    previous={x:sx,z:sz,match}
   }
  }
 }
 return {solid,gps:reconnect(index,solid,gps,ways),ways}
}

const cache=new WeakMap()
export function terrenkurPathMatches(paths){
 if(cache.has(paths))return cache.get(paths)
 const index=edgeIndex(paths),byRoute=new Map(),byPath=new Map()
 for(const route of terrenkurRoutes){
  const match=align(route,index)
  byRoute.set(route.id,match)
  for(const [line,length] of match.ways){
   let total=0
   for(let i=2;i<line.length;i+=2)total+=hypot(line[i]-line[i-2],line[i+1]-line[i-1])
   if(length<max(5,total*.34))continue
   if(!byPath.has(line))byPath.set(line,new Set())
   byPath.get(line).add(route.id)
  }
 }
 const result={byRoute,byPath}
 cache.set(paths,result)
 return result
}

function routeLines(id,paths,tile){
 const ids=id==='all'?terrenkurRoutes.map(route=>route.id):[id]
 const selected=ids.map(id=>routeById.get(id)).filter(route=>route&&boundsCross(route.bounds,tile))
 if(!selected.length)return []
 const {byRoute,byPath}=terrenkurPathMatches(paths)
 const lines=[]
 for(const route of selected){
  const pieces=byRoute.get(route.id).solid
  const plain=[],shared=[]
  let endX=Infinity,endZ=Infinity,previous
  for(const piece of pieces){
   if(!boundsCross(piece.bounds,tile)){endX=Infinity;continue}
   const owners=byPath.get(piece.line)
   const combined=id==='all'&&owners?.size>1&&owners.has(route.id)&&owners.values().next().value!==route.id
   const segments=combined?shared:plain
   if(segments!==previous||hypot(piece.x-endX,piece.z-endZ)>.16)segments.push([piece.x,piece.z])
   segments.at(-1).push(piece.X,piece.Z)
   endX=piece.X;endZ=piece.Z;previous=segments
  }
  lines.push({route,segments:plain})
  if(shared.length)lines.push({route,segments:shared,shared:true})
 }
 return lines
}
function drawLines(c,lines,width){
 c.save();c.lineJoin='round';c.lineCap='round'
 function stroke(segments){
  c.beginPath()
  for(const line of segments){
   c.moveTo(line[0],line[1])
   for(let i=2;i<line.length;i+=2)c.lineTo(line[i],line[i+1])
  }
  c.stroke()
 }
 c.setLineDash([]);c.strokeStyle='#1d2227ec';c.lineWidth=width*1.65
 for(const {segments} of lines)stroke(segments)
 c.lineWidth=width
 for(const [i,{route,segments,shared}] of lines.entries()){
  c.strokeStyle=route.color
  c.setLineDash([]);c.lineCap='round'
  if(shared){
   // Keep the underlying colour visible where routes share a walkway.
   c.lineCap='butt'
   c.setLineDash([width*2.6,width*1.6])
   c.lineDashOffset=i*width*1.5
  }
  stroke(segments)
 }
 c.restore()
}

export function paintTerrenkur(c,id,paths,x,z,b,span){
 const lines=routeLines(id,paths,[x-b-24,z-b-24,x+b+24,z+b+24])
 if(lines.length)drawLines(c,lines,clamp(span/570,1.15,20))
}

// Keep route selection independent of road textures. Project the snapped
// path onto the camera so its screen width stays legible above the canopy.
export function routeOverlay(paths,height){
 const canvas=document.createElement('canvas')
 canvas.id='routeOverlay';canvas.hidden=true
 canvas.setAttribute('aria-hidden','true')
 document.querySelector('canvas').after(canvas)
 const c=canvas.getContext('2d'),cache=new Map()
 function prepare(id){
  if(cache.has(id))return cache.get(id)
  const lines=routeLines(id,paths,envelope)
  for(const route of lines)route.segments=route.segments.map(line=>{
   const points=[]
   for(let i=2;i<line.length;i+=2){
    const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
    const n=ceil(hypot(dx,dz)/6)
    for(let j=0;j<n;j++){
     const a=x+j*dx/n,b=z+j*dz/n
     points.push(a,height(a,b)+.3,b)
    }
   }
   const x=line.at(-2),z=line.at(-1)
   points.push(x,height(x,z)+.3,z)
   return points
  })
  cache.set(id,lines)
  return lines
 }
 return (id,camera,dist,walking)=>{
  canvas.hidden=!id||walking||dist>9500
  if(canvas.hidden)return
  const w=innerWidth,h=innerHeight,ratio=min(devicePixelRatio,1.5)
  if(canvas.width!==round(w*ratio)||canvas.height!==round(h*ratio)){
   canvas.width=round(w*ratio);canvas.height=round(h*ratio)
  }
  c.setTransform(ratio,0,0,ratio,0,0)
  c.clearRect(0,0,w,h)
  const v=camera.matrixWorldInverse.elements,p=camera.projectionMatrix.elements
  const lines=prepare(id).map(({route,segments,shared})=>{
   const projected=[]
   for(const line of segments){
    let row=null
    for(let i=0;i<line.length;i+=3){
     const x=line[i],y=line[i+1],z=line[i+2]
     const depth=-(v[2]*x+v[6]*y+v[10]*z+v[14])
     if(depth<camera.near||depth>camera.far){row=null;continue}
     const sx=(v[0]*x+v[4]*y+v[8]*z+v[12])*p[0]/depth-p[8]
     const sy=(v[1]*x+v[5]*y+v[9]*z+v[13])*p[5]/depth-p[9]
     if(abs(sx)>1.5||abs(sy)>1.5){row=null;continue}
     if(!row){row=[];projected.push(row)}
     row.push((sx+1)*w/2,(1-sy)*h/2)
    }
   }
   return {route,segments:projected,shared}
  })
  drawLines(c,lines,clamp(h/170,4.5,7.5))
 }
}

export function routeView(id,width,height){
 const [x,z,X,Z]=routeById.get(id)?.bounds||envelope
 const turn=width<height&&X-x>Z-z
 const spanX=turn?Z-z:X-x,spanZ=turn?X-x:Z-z
 const scale=max(spanX*height/max(180,width-82),spanZ)
 return [(x+X)/2,(z+Z)/2,clamp(scale*1.47,700,6800),turn?Math.PI/2:0,1.54]
}

export function setupTerrenkurExplorer(container,{select,focus}){
 const section=document.createElement('section')
 section.className='terrenkur-control'
 const head=document.createElement('h3')
 head.textContent='Терренкуры и тропы'
 const controls=document.createElement('div')
 controls.className='routeActions'
 const all=document.createElement('button')
 all.type='button';all.className='ds-button';all.dataset.variant='tertiary'
 all.textContent='Все маршруты';all.dataset.route='all'
 const clear=document.createElement('button')
 clear.type='button';clear.className='ds-button';clear.dataset.variant='tertiary'
 clear.textContent='Скрыть';clear.dataset.route=''
 controls.append(all,clear)
 const list=document.createElement('div')
 list.className='routeList'
 const output=document.createElement('div')
 output.className='terrenkur-details';output.hidden=true
 const source=document.createElement('a')
 source.textContent='Описание на сайте парка';source.target='_blank';source.rel='noopener noreferrer'
 const focusButton=document.createElement('button')
 focusButton.type='button';focusButton.className='ds-button';focusButton.dataset.variant='tertiary'
 focusButton.textContent='Показать целиком'
 output.append(focusButton,source)
 section.append(head,controls,list,output)
 container.append(section)
 for(const route of terrenkurRoutes){
  const button=document.createElement('button')
  button.type='button';button.className='ds-button';button.dataset.variant='tertiary'
  button.dataset.route=route.id
  const chip=document.createElement('i')
  chip.style.background=route.color
  const name=document.createElement('span')
  name.textContent=route.name
  const km=document.createElement('span')
  km.textContent=new Intl.NumberFormat('ru').format(route.km)+' км'
  button.append(chip,name,km)
  list.append(button)
 }
 const buttons=[...section.querySelectorAll('[data-route]')]
 let selected=''
 function setRoute(id){
  selected=id==='all'||routeById.has(id)?id:''
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.route===selected))
  clear.disabled=!selected
  output.hidden=!selected
  source.href=routeById.get(selected)?.source||base+'/routes/'
  select(selected)
 }
 function show(){
  if(!selected)return
  focus(routeView(selected,innerWidth,innerHeight))
 }
 focusButton.onclick=show
 for(const b of buttons)b.onclick=()=>{
  setRoute(b.dataset.route)
  if(selected)show()
 }
 setRoute('')
 return setRoute
}

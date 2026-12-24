// Official GPX tracks are a guide layer. Paths on the ground keep their
// existing alignment and access rules from the map database.
import {officialTracks} from './terrenkur-data.js?v=1'
import {parkLane} from './parkLane.js?v=2'

const base='https://kispark.ru'
const numbers={'1':'1','2':'2','2a':'2А','2b':'2Б','3':'3'}
const colors={'1':'#ffd34f','2':'#ff8238','2a':'#83dcff','2b':'#89dc71','3':'#f39bf2',trail:'#e2deff'}
const {hypot,min,max,floor,ceil,abs}=Math
const mapLimit=14,cellSize=28,maxGPSGap=70
const clamp=(n,a,b)=>min(b,max(a,n))
const routeName=id=>numbers[id]?'Терренкур № '+numbers[id]:'Туристическая тропа'

export const terrenkurRoutes=officialTracks.map(([id,slug,km,gpx,tracks])=>{
 const bounds=[Infinity,Infinity,-Infinity,-Infinity]
 for(const line of tracks)for(let i=0;i<line.length;i+=2){
  bounds[0]=min(bounds[0],line[i]);bounds[1]=min(bounds[1],line[i+1])
  bounds[2]=max(bounds[2],line[i]);bounds[3]=max(bounds[3],line[i+1])
 }
 const [l,t,r,b]=bounds
 return {id,name:routeName(id),color:colors[id],km,tracks,bounds,source:base+'/routes/'+slug+'/',gpx:base+'/upload/iblock/'+gpx+'.gpx',
  view:[(l+r)/2,(t+b)/2,max(700,hypot(r-l,b-t)*1.45),0,1.34]}
})
const routeById=new Map(terrenkurRoutes.map(r=>[r.id,r]))
const envelope=terrenkurRoutes.reduce(([l,t,r,b],{bounds:[x,z,X,Z]})=>[min(l,x),min(t,z),max(r,X),max(b,Z)],[Infinity,Infinity,-Infinity,-Infinity])

// These riverside approaches are stored in the road table despite being
// part of the pedestrian park. Include only verified connections and the
// already designated car-free park lane.
const lowerParkWalks=new Set([389,391,1073,1074])
export function terrenkurWalkPaths({p,r}){
 return [...p,...r.filter((road,id)=>lowerParkWalks.has(id)||parkLane(id))]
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
   const l=min(x,X)-mapLimit,t=min(z,Z)-mapLimit,r=max(x,X)+mapLimit,b=max(z,Z)+mapLimit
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

function segment(out,x,z,X,Z){
 if(hypot(x-X,z-Z)<.15)return
 out.push({x,z,X,Z,bounds:[min(x,X),min(z,Z),max(x,X),max(z,Z)]})
}

function mappedSegment(out,ways,x,z,X,Z,line){
 segment(out,x,z,X,Z)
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

function bridgeGPS(index,solid,ways,x,z,X,Z){
 const len=hypot(X-x,Z-z),dx=(X-x)/len,dz=(Z-z)/len
 const a=nearest(index,x,z,dx,dz)??nearest(index,x,z,null,null,10)
 const b=nearest(index,X,Z,dx,dz)??nearest(index,X,Z,null,null,10)
 if(!a||!b)return false
 const start={x:a.edge.x+a.edge.dx*a.t,z:a.edge.z+a.edge.dz*a.t}
 const end={x:b.edge.x+b.edge.dx*b.t,z:b.edge.z+b.edge.dz*b.t}
 if(a.edge===b.edge){
  mappedSegment(solid,ways,start.x,start.z,end.x,end.z,a.edge.line)
  return true
 }
 const ceiling=len*1.51+34,deviation=max(16,min(63,len*.28))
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

function align(route,index){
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
 return {solid,gps,ways}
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

export function paintTerrenkur(c,id,paths,x,z,b,span){
 const route=routeById.get(id)
 const tile=[x-b-18,z-b-18,x+b+18,z+b+18]
 if(!route||!boundsCross(route.bounds,tile))return
 const {solid,gps}=terrenkurPathMatches(paths).byRoute.get(id)
 const width=clamp(span/625,.48,18)
 c.save();c.lineJoin='round';c.lineCap='round'
 function stroke(parts){
  c.beginPath()
  let endX=Infinity,endZ=Infinity
  for(const piece of parts){
   if(!boundsCross(piece.bounds,tile)){endX=Infinity;continue}
   if(hypot(piece.x-endX,piece.z-endZ)>.16)c.moveTo(piece.x,piece.z)
   c.lineTo(piece.X,piece.Z)
   endX=piece.X;endZ=piece.Z
  }
  c.stroke()
 }
 c.setLineDash([]);c.strokeStyle='#262630bd';c.lineWidth=width+clamp(width*.62,.31,1.7)
 stroke(solid)
 c.strokeStyle=route.color;c.lineWidth=width
 stroke(solid)
 // GPS fixes can sit off the physical centreline. At walking scale,
 // keep only the parts tied to the walkway, steps or bridge.
 if(span>=180){
  c.setLineDash([4*max(1,width*.65),3*max(1,width*.65)])
  c.lineWidth=width*.71;c.strokeStyle=route.color;c.globalAlpha=.88
  stroke(gps)
 }
 c.restore()
}

export function setupTerrenkurExplorer(container,{select,focus}){
 const section=document.createElement('details')
 section.className='terrenkur-control'
 const summary=document.createElement('summary')
 summary.textContent='Терренкуры'
 const input=document.createElement('select')
 input.id='terrenkurRoute';input.className='ds-input';input.setAttribute('aria-label','Маршрут терренкура')
 const none=document.createElement('option')
 none.value='';none.textContent='Без маршрута';input.append(none)
 for(const route of terrenkurRoutes){
  const option=document.createElement('option')
  option.value=route.id;option.textContent=route.name;input.append(option)
 }
 const button=document.createElement('button')
 button.type='button';button.className='ds-button';button.dataset.variant='tertiary'
 button.textContent='К маршруту';button.disabled=true
 const output=document.createElement('p');output.className='terrenkur-details';output.hidden=true
 const description=document.createElement('span')
 const links=document.createElement('span');links.className='terrenkur-sources'
 const source=document.createElement('a'),gpx=document.createElement('a')
 source.textContent='Сайт парка';gpx.textContent='GPX с координатами'
 for(const anchor of [source,gpx]){anchor.target='_blank';anchor.rel='noopener noreferrer'}
 links.append(source,gpx)
 output.append(description,links)
 section.append(summary,input,button,output)
 container.append(section)
 function sync(){
  const route=routeById.get(input.value)
  button.disabled=!route;output.hidden=!route
  if(route){
   description.textContent=new Intl.NumberFormat('ru').format(route.km)+' км по описанию парка. На общем плане пунктир показывает GPS-трек без надёжной привязки к дорожке.'
   source.href=route.source;gpx.href=route.gpx
  }
  select(route?.id||'')
 }
 input.addEventListener('change',sync)
 button.addEventListener('click',()=>{
  const route=routeById.get(input.value)
  if(route)focus(route.view)
 })
}

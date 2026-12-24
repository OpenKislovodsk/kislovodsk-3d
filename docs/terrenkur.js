// Official GPX tracks are a guide layer. Paths on the ground keep their
// existing alignment and access rules from the map database.
import {officialTracks} from './terrenkur-data.js?v=1'
import {parkLane} from './parkLane.js?v=2'
import {fitnessLane} from './dvushka.js?v=1'
import {parkClimbLane} from './parkClimb.js?v=1'
import {valleyLane} from './valleyLane.js?v=1'
import {sanLane} from './sanTrail.js?v=1'

const base='https://kispark.ru'
const numbers={'1':'1','2':'2','2a':'2А','2b':'2Б','3':'3'}
const colors={'1':'#ffda44','2':'#ff6841','2a':'#4ddcff','2b':'#76eb67','3':'#eb77ee',trail:'#f0efff'}
const {hypot,min,max,floor,ceil,round,abs}=Math
const mapLimit=16,cellSize=38,maxGPSGap=70
const clamp=(n,a,b)=>min(b,max(a,n))
const routeName=id=>numbers[id]?'Терренкур № '+numbers[id]:'Туристическая тропа'

// These riverside approaches are stored in the road table despite being
// part of the pedestrian park. Include only verified connections and the
// already designated car-free park lane.
const parkWalks=new Set([389,391,1073,1074,9,72,82,1070,2127,419,169,410,409,1056])
export function terrenkurWalkPaths({p,r}){
 return [...p,...r.filter((road,id)=>parkWalks.has(id)||parkLane(id)||fitnessLane(id)||parkClimbLane(id)||valleyLane(id)||sanLane(id))]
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

// Surveyed junctions on the park paths. The station sequence in places.json
// disambiguates parallel alleys and separates the ascent from the bypass.
const lower=[[-248,67],[-255,91],[-235,140],[-218,176],[-197,262],[-164,369],[-62,540],
  [-50,541],[-63,555],[-35,584],[18,623],[7,683],[-1,757],[13,786],[28,766],[34,730],[18,623],[25,616],
  [76,516],[64,501],[58,494],[-42,368],[-145,285],[-151,270],[-174,209],[-209,129],[-226,66],[-248,67]]
const entrance=[[-248,67],[-226,66],[-209,129],[-174,209],[-177,265],[-90,493],[-60,515],[-26,521],[76,516]]
// № 2 идёт по северной аллее, № 3 по параллельной южной.
const secondAlley=[[1471,142],[1586,143],[1590,143],[1703,151],[1795,113],[1861,128],
  [1888,153],[1916,164],[1895,143],[1951,150],[1990,128],[1965,126],[2023,101],[2032,103]]
const thirdAlley=[[1471,142],[1586,143],[1588,167],[1924,184],[2032,103]]
const sharedAscent=[[2059,67],[2087,87],[2149,98],
  [2210,125],[2136,51],[2261,111],[2208,76],[2195,39],[2202,25],[2234,70],[2232,16],[2248,59],[2253,23],
  [2300,-9],[2274,38],[2305,61],[2338,57],[2364,28],[2441,23],[2661,-22]]
// Routes 2 and 2B both use the park staircase and the path by the tea house.
// https://kispark.ru/upload/iblock/7bb/b1f9bjdvz3y1f2seao9cxl2qnjlgofj3.pdf
// https://kispark.ru/upload/iblock/360/67rnngve0qcmsquaqd3dw72lvb4cepti.pdf
// Узлы 7–9 у Царской площадки и подъём по 400 ступеням.
// https://www.openstreetmap.org/relation/7185230
// https://www.openstreetmap.org/relation/7185231
const stairs=[[77,593],[83,615],[93,624],[106,623],[120,618],[132,614],[168,625],[197,603],
  [218,590],[242,570],[249,572],[281,566],[290,592],[273,597],[280,625],[290,627],[284,634],
  [230,685],[168,760],[164,788],[157,796],[255,770],[272,744],[313,705],[378,691],[417,675],[418,632],[588,529],
  [627,488],[746,451],[746,416],[838,268],[878,255],[952,268],[996,274],[1032,300]]
const upperAscent=[[1131,268],[1220,176],
  [1282,181],[1323,294],[1328,369],[1340,334]]
// The GPS samples miss the trail's final climb to Maloye Sedlo. The
// route passport supplies the destination, the map supplies its paths.
// https://kispark.ru/upload/iblock/0a2/tdywuzr4g9cnxm21xe6mhcdcw0iop9i8.pdf
const checkpoints={
 'trail':[[2261,111],[2346,123],[2472,104],[2577,87],[2658,63],[2766,133],[2836,131],[2831,153],[2813,171],
  [2844,210],[2833,213],[2797,200],[2784,222],[2758,259],[2691,351],[2653,417],[2694,468],[2768,541],
  [2881,585],[3031,616],[3140,633],[3281,653],[3383,676],[3379,692],[3350,746],[3419,816],[3481,861],
  [3439,871],[3370,883],[3222,925],[3193,952],[3234,1011],[3267,1027],[3200,1055],[3160,1091],
  [3103,1103],[3050,1130],[2972,1149],[2906,1153],[2810,1174],[2757,1185],[2692,1198],[2731,1208],
  [2821,1221],[2919,1205],[2933,1204],[3050,1213],[3176,1230],[3285,1269],[3335,1272],[3387,1246],
  [3512,1300],[3690,1350],[3735,1426],[3759,1513],[3775,1564],[3823,1606],[3816,1642],[3796,1722]],
 '2b':[...entrance,...stairs,[1109,361],[1174,423],[1243,482],[1322,540],[1368,574],[1403,746],
  [1401,818],[1401,823],[1397,902],[1369,961],[1404,1141],[1380,1200],[1288,1216],[1291,1250],
  [1309,1274],[1401,1321],[1409,1340],[1400,1361],[1390,1402],[1366,1472],[1240,1631],[1356,1659],
  [1494,1656],[1606,1635],[1769,1668],[1908,1629],[2019,1601],[2186,1542],[2222,1563],[2216,1608],
  [2350,1644],[2558,1624],[2632,1654],[2724,1649],[2805,1631],[2870,1615],[2890,1603],[2911,1596],
  [2917,1596],[2935,1585],[2935,1582],[2925,1569],[2690,1477],[2617,1436],[2530,1283],[2456,1196],
  [2419,1055],[2424,1029],[2446,1031],[2558,1033],[2665,1018],[2766,997],[2866,1021],[2922,997],
  [3038,938],[3085,889],[3162,813],[3171,790],[3139,763],[3118,754],[3081,758],[3040,778],[2996,784],
  [2902,760],[2817,733],[2656,700],[2552,664],[2501,637],[2486,613],[2377,553],[2234,508],[2192,460],
  [2168,492],[2025,532],[1823,533],[1570,572],[1368,574]],
 '1':lower,
 '2':[...entrance,...stairs,...upperAscent,[1349,281],...secondAlley,...sharedAscent],
 '2a':[[959,-31],[960,-26],[985,1],[1044,25],[1011,42],[1052,59],[989,85],[1066,102],[1024,116],
  [1068,122],[1038,136],[1138,158],[1145,154],[1253,139],[1318,145],[1327,147],[1349,281],[1340,334],
  [1334,417]],
 '3':[...entrance,[95,490],[275,554],[513,362],[603,330],[724,331],[683,286],[699,259],[734,216],
  [804,238],[878,255],[952,268],[975,261],[1077,179],[1138,158],[1145,154],[1253,139],
  [1318,145],...thirdAlley,...sharedAscent,[2817,45],[2849,58],[2839,42],[2812,15],[2805,-4],[2862,32],[2833,8],
  [2836,-13],[2860,-12],[2876,-26],[2890,-29],[2874,7],[2904,-16],[2913,-6],[2926,-16],[2942,-24],
  [2939,-17],[2921,6],[2938,35],[2958,49],[2994,73],[3063,122],[3119,183]]
}
export const terrenkurRoutes=officialTracks.map(([id,slug,km,gpx,tracks])=>{
 const bounds=[Infinity,Infinity,-Infinity,-Infinity]
 const guide=checkpoints[id].flat()
 for(const line of [...tracks,guide])for(let i=0;i<line.length;i+=2){
  bounds[0]=min(bounds[0],line[i]);bounds[1]=min(bounds[1],line[i+1])
  bounds[2]=max(bounds[2],line[i]);bounds[3]=max(bounds[3],line[i+1])
 }
 // Между опорными точками дорожка может выходить за их прямоугольник.
 bounds[0]-=mapLimit;bounds[1]-=mapLimit
 bounds[2]+=mapLimit;bounds[3]+=mapLimit
 return {id,name:routeName(id),color:colors[id],km,tracks,bounds,source:base+'/routes/'+slug+'/',gpx:base+'/upload/iblock/'+gpx+'.gpx'}
})
const routeById=new Map(terrenkurRoutes.map(r=>[r.id,r]))
const envelope=terrenkurRoutes.reduce(([l,t,r,b],{bounds:[x,z,X,Z]})=>[min(l,x),min(t,z),max(r,X),max(b,Z)],[Infinity,Infinity,-Infinity,-Infinity])

function guidedRoute(index,stops){
 const solid=[],ways=new Map()
 for(let i=1;i<stops.length;i++){
  const [x,z]=stops[i-1],[X,Z]=stops[i]
  const a=nearest(index,x,z,null,null,.1),b=nearest(index,X,Z,null,null,.1)
  if(!a||!b||!bridgeGPS(index,solid,ways,x,z,X,Z,a,b))return null
 }
 return {solid,gps:[],ways}
}

function align(route,index){
 const stops=checkpoints[route.id]
 if(stops){
  const exact=guidedRoute(index,stops)
  if(exact)return exact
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
// Station coordinates are independent observations. Only show a number on
// its own route and only where the recorded position is near that route.
export function routeStations(paths,places){
 const signs=new Map(),{byRoute}=terrenkurPathMatches(paths)
 for(const [name,x,z] of places){
  const match=name.match(/^Ст\. (\d+), терренкур (2Б|2|3)$/)
  if(!match)continue
  const id=match[2]==='2Б'?'2b':match[2]
  let best=mapLimit,point
  for(const a of byRoute.get(id).solid){
   const dx=a.X-a.x,dz=a.Z-a.z
   const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1)
   const u=a.x+t*dx,v=a.z+t*dz,dist=hypot(x-u,z-v)
   if(dist>=best)continue
   best=dist;point={x:u,z:v,number:match[1]}
  }
  if(!point)continue
  if(!signs.has(id))signs.set(id,[])
  signs.get(id).push(point)
 }
 return signs
}

export function routeOverlay(paths,height,places=[]){
 const canvas=document.createElement('canvas')
 canvas.id='routeOverlay';canvas.hidden=true
 canvas.setAttribute('aria-hidden','true')
 document.querySelector('canvas').after(canvas)
 const c=canvas.getContext('2d'),cache=new Map()
 const signs=routeStations(paths,places)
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
  function project(x,y,z){
   const depth=-(v[2]*x+v[6]*y+v[10]*z+v[14])
   if(depth<camera.near||depth>camera.far)return
   const sx=(v[0]*x+v[4]*y+v[8]*z+v[12])*p[0]/depth-p[8]
   const sy=(v[1]*x+v[5]*y+v[9]*z+v[13])*p[5]/depth-p[9]
   if(abs(sx)>1.5||abs(sy)>1.5)return
   return [(sx+1)*w/2,(1-sy)*h/2]
  }
  const lines=prepare(id).map(({route,segments,shared})=>{
   const projected=[]
   for(const line of segments){
    let row=null
    for(let i=0;i<line.length;i+=3){
     const x=line[i],y=line[i+1],z=line[i+2]
     const screen=project(x,y,z)
     if(!screen){row=null;continue}
     if(!row){row=[];projected.push(row)}
     row.push(...screen)
    }
   }
   return {route,segments:projected,shared}
  })
  drawLines(c,lines,clamp(h/170,4.5,7.5))
  // Station numbers are read from the map. Show them on a single route,
  // only at walking scale, where they have enough room to be legible.
  if(dist>1800||!signs.has(id))return
  const shown=[]
  c.font='bold 12px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle'
  for(const {x,z,number} of signs.get(id)){
   const point=project(x,height(x,z)+1.5,z)
   if(!point)continue
   const [u,v]=point
   if(shown.some(([a,b])=>hypot(a-u,b-v)<32))continue
   shown.push(point)
   c.beginPath();c.arc(u,v,11,0,Math.PI*2)
   c.fillStyle=routeById.get(id).color;c.fill()
   c.strokeStyle='#212429';c.lineWidth=2;c.stroke()
   c.fillStyle='#141515';c.fillText(number,u,v+.5)
  }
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

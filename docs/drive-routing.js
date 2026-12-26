// Directed road graph. Keep separate carriageways and grade-separated crossings
// disconnected unless the actual road polylines share a junction.
const {hypot,atan2,sin,cos,abs,min,max}=Math
const key=(x,z)=>Math.round(x*10)+','+Math.round(z*10)
const clamp=(n,a,b)=>max(a,min(n,b))
const turn=(a,b)=>atan2(a.dx*b.dz-a.dz*b.dx,a.dx*b.dx+a.dz*b.dz)

function queue(){
 const data=[]
 return {
  push(node,cost){
   let i=data.length
   while(i){
    const j=(i-1)>>1
    if(data[j].cost<=cost)break
    data[i]=data[j]
    i=j
   }
   data[i]={node,cost}
  },
  take(){
   const first=data[0],last=data.pop()
   if(data.length){
    let i=0
    while(i*2+1<data.length){
     let j=i*2+1
     if(j+1<data.length&&data[j+1].cost<data[j].cost)j++
     if(data[j].cost>=last.cost)break
     data[i]=data[j]
     i=j
    }
    data[i]=last
   }
   return first
  }
 }
}

function projection(segment,x,z){
 const {a,dx,dz,length}=segment
 const s=clamp((x-a.x)*dx+(z-a.z)*dz,0,length)
 const u=a.x+dx*s,v=a.z+dz*s
 return {segment,s,x:u,z:v,d:hypot(u-x,v-z)}
}

export function driveNetwork(cityRoutes,roads,vehicleWidth=2){
 const nodes=new Map(),segments=[]
 function node(x,z){
  const id=key(x,z)
  if(!nodes.has(id))nodes.set(id,{x,z,edges:[],degree:0})
  return nodes.get(id)
 }
 function add(x,z,u,v,name,one){
  const a=node(x,z),b=node(u,v)
  const length=hypot(b.x-a.x,b.z-a.z)
  if(length<.08)return
  if(a.edges.some(e=>e.b===b))return
  const dx=(b.x-a.x)/length,dz=(b.z-a.z)/length
  const edge={a,b,dx,dz,length,name,one}
  a.edges.push(edge)
  a.degree++;b.degree++
  segments.push(edge)
  if(!one)b.edges.push({a:b,b:a,dx:-dx,dz:-dz,length,name,one})
 }
 for(const {name,one,footOnly,road,segments:line} of cityRoutes){
  if(footOnly||(road?.w??6)<vehicleWidth+.6)continue
  for(const {x,z,dx,dz,start,end} of line)add(x,z,x+dx*(end-start),z+dz*(end-start),name,one)
 }
 for(const [width,name,line,one=false] of roads){
  if(width<vehicleWidth+.6)continue
  for(let i=2;i<line.length;i+=2)add(line[i-2],line[i-1],line[i],line[i+1],name,one)
 }
 // Short gaps at the edges of the same asphalt junction, and the join
 // between the urban and regional surveys on the outbound carriageway.
 for(const [x,z,u,v,name,one] of [
  [638,-301,645,-299,'улица Софьи Перовской',false],
  [4611,-7315,4618.65,-7315.4,'Ессентукская улица',true]
 ]){
  if(nodes.has(key(x,z))&&nodes.has(key(u,v)))add(x,z,u,v,name,one)
 }
 function closest(x,z,limit,reachable){
  let best
  for(const segment of segments){
   const {a,b}=segment
   if(x<min(a.x,b.x)-limit||x>max(a.x,b.x)+limit||z<min(a.z,b.z)-limit||z>max(a.z,b.z)+limit)continue
   if(reachable&&!reachable.has(a)&& (segment.one||!reachable.has(b)))continue
   const hit=projection(segment,x,z)
   if(hit.d<limit){limit=hit.d;best=hit}
  }
  return best
 }
 function plan(from,to){
  const start=closest(from.x,from.z,65)
  let end=closest(to.x,to.z,320)
  if(!start||!end)return
  const first=start.segment
  let last=end.segment
  const costs=new Map(),parents=new Map(),pending=queue()
  function relax(n,cost,prev){
   if(cost>=(costs.get(n)??Infinity))return
   pending.push(n,cost)
   costs.set(n,cost);parents.set(n,prev)
  }
  // Allow a turn-around, but prefer the currently occupied lane.
  const forward=-sin(from.yaw)*first.dx-cos(from.yaw)*first.dz
  const penalty=Number.isFinite(forward)&&abs(forward)>.4?65:0
  relax(first.b,first.length-start.s+(forward<0?penalty:0),null)
  if(!first.one)relax(first.a,start.s+(forward>0?penalty:0),null)
  let best=Infinity,tail=null
  if(first===last&&(!first.one||end.s>=start.s))best=abs(start.s-end.s)
  for(let item=pending.take();item&&item.cost<best;item=pending.take()){
   const {node,cost}=item
   if(cost!==costs.get(node))continue
   if(node===last.a||!last.one&&node===last.b){
    const total=cost+(node===last.a?end.s:last.length-end.s)
    if(total<best){best=total;tail=node}
   }
   for(const edge of node.edges)relax(edge.b,cost+edge.length,edge)
  }
  if(!Number.isFinite(best)){
   // Some addresses are closest to a disconnected service road. Only
   // use a reachable approach when it is still near the requested place.
   end=closest(to.x,to.z,320,costs)
   if(!end)return
   last=end.segment
   const a=(costs.get(last.a)??Infinity)+end.s
   const b=last.one?Infinity:(costs.get(last.b)??Infinity)+last.length-end.s
   tail=a<=b?last.a:last.b
  }
  const path=[]
  for(let n=tail;n;){
   const edge=parents.get(n)
   path.push({x:n.x,z:n.z,degree:n.degree,name:edge?.name??first.name})
   n=edge?.a
  }
  path.reverse()
  path.unshift({x:start.x,z:start.z})
  path.push({x:end.x,z:end.z,name:last.name})
  return itinerary(path,end.d)
 }
 return {plan,closest}
}

function itinerary(path,offset){
 const parts=[],turns=[]
 let length=0
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],l=hypot(b.x-a.x,b.z-a.z)
  if(l<.01)continue
  const edge={a,b,dx:(b.x-a.x)/l,dz:(b.z-a.z)/l,length:l,start:length,name:b.name}
  const previous=parts.at(-1)
  if(previous&&a.degree>2){
   const angle=turn(previous,edge)
   if(abs(angle)>.48||previous.name!==edge.name&&abs(angle)>.27){
    turns.push({at:length,angle,name:edge.name})
   }
  }
  parts.push(edge)
  length+=l
 }
 return {parts,turns,length,offset,cursor:0,along:0}
}

export function guidance(route,x,z,yaw){
 const {parts,length,turns}=route
 if(!parts.length)return {arrived:true,remaining:0}
 let best,nearest=Infinity
 // On a hairpin the opposite leg can be closer in plan. Search around
 // the last confirmed position instead of jumping ahead across the bend.
 for(let i=max(0,route.cursor-24);i<parts.length;i++){
  const edge=parts[i]
  if(edge.start>route.along+150)break
  if(edge.start+edge.length<route.along-45)continue
  const hit=projection(edge,x,z)
  if(hit.d<nearest){nearest=hit.d;best={i,along:edge.start+hit.s}}
 }
 route.cursor=best.i
 route.along=best.along
 const remaining=length-route.along
 const next=turns.find(t=>t.at>route.along+3)
 const ahead=route.along+min(25,remaining)
 let i=route.cursor
 while(i<parts.length-1&&parts[i].start+parts[i].length<ahead)i++
 const edge=parts[i],distance=ahead-edge.start
 const u=edge.a.x+distance*edge.dx,v=edge.a.z+distance*edge.dz
 const direction=atan2(x-u,z-v)-yaw
 const angle=atan2(sin(direction),cos(direction))
 const goal=parts.at(-1).b
 return {remaining,angle,nearest,next,arrived:remaining<15&&hypot(goal.x-x,goal.z-z)<17}
}

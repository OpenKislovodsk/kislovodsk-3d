// The labels share the permanent markers' anchors and colours. Only search
// nearby grid cells. A visit ends beyond the outer radius, not on camera pan.
export function nearby(places,eligible){
 const cells=new Map(),seen=new Set(),live=new Map()
 const cell=x=>Math.floor(x/200)
 places.forEach(([name,x,z,k],i)=>{
  if(!eligible(i)||!['sight','spa','hotel','food','shop','market'].includes(k))return
  const key=cell(x)+','+cell(z)
  if(!cells.has(key))cells.set(key,[])
  cells.get(key).push(i)
 })
 let scan=-Infinity
 return (t,pos,radius,project)=>{
  if(!pos||!radius){seen.clear();live.clear();scan=-Infinity;return live}
  if(t-scan<80)return live
  scan=t
  const {x,z}=pos
  for(const i of seen){
   const [,u,v]=places[i]
   if((x-u)**2+(z-v)**2>(radius+55)**2)seen.delete(i)
  }
  for(const [i,start] of live)if(t-start>=4000||!seen.has(i))live.delete(i)
  const candidates=[]
  for(let a=cell(x-radius);a<=cell(x+radius);a++)for(let b=cell(z-radius);b<=cell(z+radius);b++){
   for(const i of cells.get(a+','+b)??[]){
    if(seen.has(i))continue
    const [,u,v,k]=places[i],d=(x-u)**2+(z-v)**2
    if(d>radius**2)continue
    const p=project(i)
    if(p)candidates.push({i,...p,rank:d+(['sight','spa'].includes(k)?0:radius**2*.45)})
   }
  }
  const anchors=[...live.keys()].map(project).filter(Boolean)
  for(const p of candidates.sort((a,b)=>a.rank-b.rank)){
   seen.add(p.i)
   if(live.size>=2||anchors.some(q=>Math.abs(p.x-q.x)<222&&Math.abs(p.y-q.y)<48))continue
   live.set(p.i,t);anchors.push(p)
  }
  return live
 }
}

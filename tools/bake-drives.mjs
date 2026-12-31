// Lays the day trips by car along the roads of the map.
//   node tools/bake-drives.mjs
// Reads docs/map.json, docs/city.json, docs/places.json and the mountain roads,
// writes docs/day-drives.js. Every trip starts and ends at the railway station.
import {readFileSync,writeFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {mountainRoutes} from '../docs/jily.js'
import {lookout} from '../docs/gum-road.js'

const docs=new URL('../docs/',import.meta.url)
const read=file=>JSON.parse(readFileSync(new URL(file,docs)))
const atlas=register(read('city.json'),read('places.json')),map=read('map.json')
const {hypot,round,min,max,floor,ceil}=Math
const trips={
 rocks:['p5','s34','s110','castle','lake'],
 honey:['p5','honey-1980','honey-falls'],
 dawn:['p5','bermamyt-2132','jily-807'],
 jily:['p5','jily-807','jily-1274','jily-4774'],
 pass:['p5','gum-6524','mara-3444','mara-4599'],
 dombay:['p5','gum-6524','dombay-4372','dombay-6447']
}
// Unhurried average speeds in km/h, with stops at junctions and bends.
const speeds={'bermamyt-':20,'jily-':42,'honey-':42,'gum-':50,'mara-':48,'dombay-':52}
const nodes=new Map(),segments=[]
function node(x,z){
 const key=x+','+z
 if(!nodes.has(key))nodes.set(key,{x,z,edges:[]})
 return nodes.get(key)
}
function join(a,b,speed){
 const length=hypot(a.x-b.x,a.z-b.z)
 if(!length)return
 const minutes=length/speed*.06
 a.edges.push({to:b,minutes});b.edges.push({to:a,minutes});segments.push([a,b,speed])
}
for(const [width,,line] of map.r)if(width>=4)for(let i=2;i<line.length;i+=2)join(node(line[i-2],line[i-1]),node(line[i],line[i+1]),30)
const roads=new Map(mountainRoutes.map(r=>[r.prefix,r.points]))
const at=(prefix,i)=>node(...roads.get(prefix)[i].slice(0,2))
for(const [prefix,speed] of Object.entries(speeds)){
 const last=prefix==='gum-'?lookout:Infinity,points=roads.get(prefix)
 for(let i=1;i<points.length&&i<=last;i++)join(at(prefix,i-1),at(prefix,i),speed)
}
join(at('gum-',lookout),at('mara-',0),48)
join(at('mara-',4599),at('dombay-',0),40)
// A road that ends just short of another one continues onto it.
const size=60,grid=new Map()
for(const s of segments){
 const [a,b]=s,n=ceil(hypot(a.x-b.x,a.z-b.z)/size)+1,cells=new Set()
 for(let i=0;i<=n;i++)cells.add(floor((a.x+(b.x-a.x)*i/n)/size)+','+floor((a.z+(b.z-a.z)*i/n)/size))
 for(const c of cells)(grid.get(c)??grid.set(c,[]).get(c)).push(s)
}
for(const n of [...nodes.values()]){
 if(new Set(n.edges.map(e=>e.to)).size>1)continue
 let best=14,found
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const [a,b,speed] of grid.get((floor(n.x/size)+i)+','+(floor(n.z/size)+j))??[]){
  if(a===n||b===n)continue
  const dx=b.x-a.x,dz=b.z-a.z,t=max(0,min(1,((n.x-a.x)*dx+(n.z-a.z)*dz)/(dx*dx+dz*dz))),d=hypot(a.x+t*dx-n.x,a.z+t*dz-n.z)
  if(d<best){best=d;found=[a,b,speed]}
 }
 if(found)for(const m of found.slice(0,2))join(n,m,found[2])
}
function reach(start){const set=new Set([start]);for(const a of set)for(const e of a.edges)set.add(e.to);return set}
const station=atlas.keys.get('p5'),nearest=(set,x,z)=>{let best,d=Infinity;for(const n of set){const g=hypot(n.x-x,n.z-z);if(g<d){d=g;best=n}}return best}
let network=[...new Set([...nodes.values()].filter(n=>hypot(n.x-station.x,n.z-station.z)<400).map(n=>reach(n)))].sort((a,b)=>b.size-a.size)[0]
// The survey of the road to Gum-Bashi begins past the last street of the city map.
const gate=at('gum-',0)
if(!network.has(gate)){
 const n=nearest(network,gate.x,gate.z),gap=hypot(n.x-gate.x,n.z-gate.z)
 if(gap>1000)throw Error('Дорога на Гум-Баши не присоединена')
 console.log('до дороги на Гум-Баши',round(gap)+' м')
 join(n,gate,50);network=reach(n)
}
function path(from,to){
 const cost=new Map([[from,0]]),back=new Map(),done=new Set(),heap=[[0,from]]
 while(heap.length){
  const [c,n]=heap[0],tail=heap.pop()
  if(heap.length){
   let i=0;heap[0]=tail
   for(;;){let k=2*i+1;if(k>=heap.length)break;if(k+1<heap.length&&heap[k+1][0]<heap[k][0])k++;if(heap[k][0]>=heap[i][0])break;[heap[i],heap[k]]=[heap[k],heap[i]];i=k}
  }
  if(done.has(n))continue
  done.add(n)
  if(n===to)break
  for(const {to:m,minutes} of n.edges){
   const next=c+minutes
   if(next>=(cost.get(m)??Infinity))continue
   cost.set(m,next);back.set(m,n)
   let i=heap.push([next,m])-1
   while(i){const k=(i-1)>>1;if(heap[k][0]<=heap[i][0])break;[heap[i],heap[k]]=[heap[k],heap[i]];i=k}
  }
 }
 if(!done.has(to))throw Error('Нет дороги')
 const line=[];for(let n=to;n;n=back.get(n))line.unshift([n.x,n.z])
 return {line,minutes:cost.get(to)}
}
// Drop the points that move the line by less than the tolerance.
function simplify(line,tolerance){
 const keep=new Set([0,line.length-1]),stack=[[0,line.length-1]]
 while(stack.length){
  const [a,b]=stack.pop(),[x,z]=line[a],dx=line[b][0]-x,dz=line[b][1]-z,l=dx*dx+dz*dz
  let far=tolerance,index
  for(let i=a+1;i<b;i++){
   const t=l?max(0,min(1,((line[i][0]-x)*dx+(line[i][1]-z)*dz)/l)):0,d=hypot(x+t*dx-line[i][0],z+t*dz-line[i][1])
   if(d>far){far=d;index=i}
  }
  if(index){keep.add(index);stack.push([a,index],[index,b])}
 }
 return line.filter((p,i)=>keep.has(i))
}
// Places by the mountain roads are not in the city catalogue.
function roadStop(code){
 const cut=code.lastIndexOf('-')+1,road=mountainRoutes.find(r=>r.prefix===code.slice(0,cut))
 const id=code==='honey-falls'?2341:Number(code.slice(cut)),stop=(road??mountainRoutes.find(r=>r.prefix==='honey-')).stops.find(s=>s[0]===id)
 if(!stop)return null
 const [x,z]=stop.find((v,i)=>i>2&&Array.isArray(v))??road.points[id]
 return {x,z}
}
const measure=line=>line.reduce((s,p,i)=>i?s+hypot(p[0]-line[i-1][0],p[1]-line[i-1][1]):0,0)
const out=[]
for(const [id,codes] of Object.entries(trips)){
 const points=[],stops=[]
 let previous
 for(const code of codes){
  const record=atlas.keys.get(code)??roadStop(code)
  if(!record)throw Error('Нет места '+code)
  const n=nearest(network,record.x,record.z)
  let metres=0,minutes=0
  if(previous){
   const leg=path(previous,n);metres=measure(leg.line);minutes=leg.minutes
   points.push(...simplify(leg.line,12).slice(1))
  }else points.push([n.x,n.z])
  previous=n
  stops.push([code,points.length-1,round(record.x),round(record.z),round(metres),max(previous&&metres?1:0,round(minutes))])
  console.log(id,code,'от дороги',round(hypot(n.x-record.x,n.z-record.z)),'м,',round(metres/100)/10,'км',round(minutes),'мин')
 }
 const home=path(previous,nearest(network,station.x,station.z)),back=[round(measure(home.line)),round(home.minutes)]
 console.log(id,'обратно',back,'точек',points.length)
 out.push(' '+id+':{back:'+JSON.stringify(back)+',stops:'+JSON.stringify(stops)+',\n  line:['+points.flat().map(round).join(',')+']}')
}
writeFileSync(new URL('day-drives.js',docs),`// Generated by tools/bake-drives.mjs from the roads of the map. Do not edit.
// stops: [place, point of the line, x, z, metres and minutes by car from the previous stop]
// back: metres and minutes from the last stop to the railway station.
export const dayDrives={
${out.join(',\n')}
}
`)

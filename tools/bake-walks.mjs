// Lays the guided walks along the footpaths of the map.
//   node tools/bake-walks.mjs
// Reads docs/map.json, docs/city.json and docs/places.json, writes docs/walk-routes.js
// and docs/day-routes.js.
import {readFileSync,writeFileSync} from 'node:fs'
import {register} from '../docs/catalog.js'
import {lakeGardenWalks,oldLakeRun} from '../docs/old-lake-plan.js'
import {upperApproach} from '../docs/old-lake-east.js'

const docs=new URL('../docs/',import.meta.url)
const read=file=>JSON.parse(readFileSync(new URL(file,docs)))
const city=read('city.json'),places=read('places.json'),map=read('map.json')
const atlas=register(city,places)
const {hypot,round,min,max}=Math
// Parking spaces come from the data and from the modules of the streets.
const parked=read('parking.json'),scene=readFileSync(new URL('scene.js',docs),'utf8')
for(const [,name,argument] of scene.match(/parking=createParking\(.*/)[0].matchAll(/(\w*[bB]ays\w*)\((d\.r)?\)/g)){
 const [,file]=scene.match(new RegExp('import \\{[^}]*\\b'+name+'\\b[^}]*\\} from \'\\./([\\w-]+\\.js)'))
 const module=await import(new URL(file,docs))
 parked.push(...module[name](...argument?[map.r]:[]))
}

// Stops are catalogue keys. A point after the key moves the group from the
// centre of a building to a clear spot in front of it. A bare point is a turn
// the group takes on the way, without stopping.
const walks={
 boulevard:[['p5',71,-85],['p14',6,-144],[-56,-94],['mainBaths'],['p0'],['p1',-235,140]],
 park:[['p1',-235,140],['p13',-209,129],['p7',-121,355],['p12'],['s121']],
 stones:[['p2',574,201],['p9'],['p10'],['p3']],
 houses:[['s120'],['p4'],[108,-72],['p13',-209,129],['p8'],['s121']]
}
// Plans for a day, see docs/day-plans.js.
const days={
 short:[['p5',71,-85],['p14',6,-144],[-56,-94],['mainBaths'],['p0'],['p13',-209,129],['p7',-121,355],['p12'],['s121']],
 kids:[['s82'],['ferris'],['kids'],['frogs'],['p7',-121,355],['s29'],['s8'],['p12']],
 rain:[['p4'],['s120'],['p0'],['p8'],['s121']],
 full:[['p0'],['p1',-235,140],['p7',-121,355],['p2',574,201],['p9'],['p10'],['p3'],['p11']],
 evening:[['p4'],['p0'],['pyatachok'],['mainBaths'],['music'],['p14',6,-144]],
 villas:[['s91'],['s99'],['p4'],['s97'],['s80'],['s98'],['s96'],['s95']]
}
// The Old Lake lies outside the paths of the centre.
const far={
 lake:[['s114'],['baba'],['lakeCafe'],['s132'],['lakeRopes'],['lakeWorkout'],['lakeScience']]
}
// Solzhenitsyn Street meets Shalyapin Street by a footway missing in the data.
// The upper gate of the Old Lake is joined to the lane with the aeroplane.
const links=[[347,-93,374,-48],[-2029,-1428,-1961,-1431]]

// The underpass by the station and the arch over a pavement have no floor on
// the map, and a wall stands across the way up to the Kirov monument.
const closed=[[20,-150,60,-135],[-10,-252,12,-230],[-64,-113,-57,-100]]
const shut=(x,z)=>closed.some(([l,t,r,b])=>x>=l&&x<=r&&z>=t&&z<=b)
const nodes=new Map()
function node(x,z){
 const key=x+','+z
 if(!nodes.has(key))nodes.set(key,{x,z,edges:[]})
 return nodes.get(key)
}
function join(a,b,cost,street=0){
 const length=hypot(a.x-b.x,a.z-b.z)
 if(!length)return
 a.edges.push({to:b,cost:length*cost,rate:cost,street})
 b.edges.push({to:a,cost:length*cost,rate:cost,street})
}
const near=(x,z)=>x>-900&&x<2000&&z>-700&&z<1100||x>-2700&&x<-1700&&z>-1900&&z<-1000
function line(points,cost,street){
 for(let i=2;i<points.length;i+=2)if(near(points[i],points[i+1])&&!shut(points[i],points[i+1])&&!shut(points[i-2],points[i-1]))join(node(points[i-2],points[i-1]),node(points[i],points[i+1]),cost,street)
}
for(const [,,points] of map.p)line(points,1)
// Footpaths are preferred, a street is walked only where no path runs beside it.
for(const [width,,points] of map.r)width<=3.5?line(points,1):line(points,2.2,width)
for(const link of links)line(link,1)
// The paths round the Old Lake were surveyed apart from the map.
for(const [width,,points] of [...read('lake.json').paths.map(p=>[3,'',p.flat()]),...lakeGardenWalks,oldLakeRun,[2.2,'',upperApproach]])if(width)line(points,1)
const all=[...nodes.values()]
for(const a of all)for(const b of all)if(a!==b&&a.x<=b.x&&hypot(a.x-b.x,a.z-b.z)<5)join(a,b,2)
// A path that ends just short of another one continues onto it.
for(const a of all){
 if(a.edges.length!==1)continue
 let best=9,found
 for(const b of all)for(const edge of b.edges){
  if(b===a||edge.to===a)continue
  const dx=edge.to.x-b.x,dz=edge.to.z-b.z
  const t=max(0,min(1,((a.x-b.x)*dx+(a.z-b.z)*dz)/(dx*dx+dz*dz)))
  const x=b.x+t*dx,z=b.z+t*dz,gap=hypot(x-a.x,z-a.z)
  if(gap>.01&&gap<best){best=gap;found={b,edge,x,z}}
 }
 if(!found)continue
 const middle={x:found.x,z:found.z,edges:[]}
 join(middle,found.b,found.edge.rate);join(middle,found.edge.to,found.edge.rate);join(a,middle,1)
}
const reach=start=>{const set=new Set([start]);for(const a of set)for(const edge of a.edges)set.add(edge.to);return set}
let reached=reach(node(-259,150))
const closest=(x,z)=>[...reached].reduce((a,b)=>hypot(a.x-x,a.z-z)<=hypot(b.x-x,b.z-z)?a:b)

function path(from,to){
 const cost=new Map([[from,0]]),back=new Map(),done=new Set()
 for(;;){
  let next,least=Infinity
  for(const [n,c] of cost)if(!done.has(n)&&c<least){least=c;next=n}
  if(!next)throw Error('Нет пути')
  if(next===to)break
  done.add(next)
  for(const edge of next.edges){
   const c=least+edge.cost
   if(c<(cost.get(edge.to)??Infinity)){cost.set(edge.to,c);back.set(edge.to,[next,edge.street])}
  }
 }
 const points=[]
 for(let n=to,street=0;n;){
  const [previous,width]=back.get(n)??[]
  points.unshift([n.x,n.z,width??0,street])
  street=width??0;n=previous
 }
 return pavement(points)
}
// Along a street the group keeps to its right edge, off the carriageway.
function pavement(points){
 return points.map(([x,z,before,after],i)=>{
  const width=max(before,after)
  if(!width||!i||i===points.length-1)return [x,z]
  const [a,b]=points[before?i-1:i],[u,w]=points[after?i+1:i]
  const length=hypot(u-a,w-b)||1,shift=width/2+1
  return [x-(w-b)/length*shift,z+(u-a)/length*shift]
 })
}
// Round the corners, staying within a metre and a half of the path.
function soften(way){
 const points=way.filter(([x,z],i)=>!i||hypot(x-way[i-1][0],z-way[i-1][1])>.05)
 const out=[points[0]]
 for(let i=1;i<points.length-1;i++){
  const [x,z]=points[i]
  for(const [u,w] of [points[i-1],points[i+1]]){
   const length=hypot(u-x,w-z),cut=min(1.5,length/3)/length
   out.push([x+(u-x)*cut,z+(w-z)*cut])
  }
 }
 out.push(points.at(-1))
 return out
}
// Cars park across some of the footpaths. Pass them on the side of the lawn.
const streets=map.r.filter(([width])=>width>3.5).map(([,,points])=>points)
function toStreet(x,z){
 let best=Infinity
 for(const l of streets)for(let i=2;i<l.length;i+=2){
  const dx=l[i]-l[i-2],dz=l[i+1]-l[i-1],t=max(0,min(1,((x-l[i-2])*dx+(z-l[i-1])*dz)/(dx*dx+dz*dz||1)))
  best=min(best,hypot(x-l[i-2]-t*dx,z-l[i-1]-t*dz))
 }
 return best
}
function roundCars(points){
 const dense=[points[0]]
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,w]=points[i],n=parked.some(([a,b])=>hypot((x+u)/2-a,(z+w)/2-b)<hypot(u-x,w-z)/2+6)?Math.ceil(hypot(u-x,w-z)/2):1
  for(let j=1;j<=n;j++)dense.push([x+(u-x)*j/n,z+(w-z)*j/n])
 }
 return dense.map(([x,z],i)=>{
  if(!i||i===dense.length-1)return [x,z]
  for(const [a,b,yaw] of parked){
   if(hypot(x-a,z-b)>6)continue
   const c=Math.cos(yaw),s=Math.sin(yaw)
   const across=(x-a)*c-(z-b)*s,along=(x-a)*s+(z-b)*c
   if(Math.abs(across)>1.6||Math.abs(along)>5.5)continue
   const [left,right]=[-1.7,1.7].map(side=>[x+(side-across)*c,z-(side-across)*s])
   return toStreet(...left)>toStreet(...right)?left:right
  }
  return [x,z]
 })
}
const bake=group=>{
const lines=[]
for(const [id,stops] of Object.entries(group)){
 const points=[],marks=[]
 let previous
 const walkTo=at=>{
  const leg=soften(roundCars(soften(path(previous,at))))
  points.push(...(points.length?leg.slice(1):leg))
  previous=at
 }
 for(const [code,x,z] of stops){
  if(typeof code==='number'){walkTo(closest(code,x));continue}
  const record=atlas.keys.get(code)
  if(!record)throw Error('Нет места '+code)
  const at=closest(x??record.x,z??record.z)
  if(previous)walkTo(at)
  previous=at
  marks.push([code,points.length?points.length-1:0,round(record.x),round(record.z)])
 }
 const length=points.reduce((sum,p,i)=>i?sum+hypot(p[0]-points[i-1][0],p[1]-points[i-1][1]):0,0)
 console.log(id,round(length)+' м',marks.map(m=>m[0]).join(' → '))
 lines.push(' '+id+':{stops:'+JSON.stringify(marks)+',\n  line:['+points.flat().map(n=>Number(n.toFixed(1))).join(',')+']}')
}
if(lines.some(l=>/NaN|null/.test(l)))throw Error('Разрыв в маршруте')
return lines.join(',\n')
}
const write=(file,name,group)=>writeFileSync(new URL(file,docs),
`// Generated by tools/bake-walks.mjs from the footpaths of docs/map.json. Do not edit.
// stops: [place, point of the line, x and z of what the guide points at]
export const ${name}={
${typeof group==='string'?group:bake(group)}
}
`)
write('walk-routes.js','walkRoutes',walks)
const baked=[bake(days)]
const lakeside=all.filter(n=>n.x<-1500).map(reach).sort((a,b)=>b.size-a.size)[0]
reached=lakeside
baked.push(bake(far))
write('day-routes.js','dayRoutes',baked.join(',\n'))

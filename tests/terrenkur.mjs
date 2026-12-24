import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {terrenkurRoutes,terrenkurPathMatches,terrenkurWalkPaths,paintTerrenkur,routeView,routeStations} from '../docs/terrenkur.js'
import {addParkPaths} from '../docs/park.js'

const data=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const city=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
const network=terrenkurPathMatches(data.p)
assert.deepEqual(terrenkurRoutes.map(({id,km})=>[id,km]),[['1',1.6],['2',5.8],['2a',1],['2b',10.4],['3',5.5],['trail',5.9]])
assert.equal(terrenkurRoutes.find(route=>route.id==='2b').tracks.length,2)

const distance=({x,z,X,Z})=>Math.hypot(x-X,z-Z)
const measure=parts=>parts.reduce((sum,part)=>sum+distance(part),0)
const walkways=new Set(data.p.map(([, ,line])=>line))
for(const route of terrenkurRoutes){
 assert.ok(route.source.startsWith('https://kispark.ru/routes/'))
 assert.ok(route.bounds.every(Number.isFinite))
 const {solid,gps,ways}=network.byRoute.get(route.id)
 assert.ok(measure(solid)>700,route.name)
 assert.ok(gps.every(piece=>distance(piece)<95),route.name)
 assert.ok([...ways.keys()].every(line=>walkways.has(line)),route.name)
}
const lower=network.byRoute.get('1')
assert.ok(measure(lower.solid)>1250)
assert.ok(measure(lower.gps)<400)
const combined=terrenkurWalkPaths(data)
const extraPaths=combined.slice(data.p.length)
assert.ok(extraPaths.length>9)
const aligned=terrenkurPathMatches(combined)
for(const [id,length] of [['2',4900],['2b',8200],['3',4150]]){
 assert.ok(measure(aligned.byRoute.get(id).solid)>length,id)
}
// Обе трассы проходят через лестницу и расходятся у станции 27.
function distanceToRoute(id,x,z){
 const pieces=aligned.byRoute.get(id).solid
 return Math.min(...pieces.map(a=>{
  const dx=a.X-a.x,dz=a.Z-a.z
  const t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)))
  return Math.hypot(x-a.x-t*dx,z-a.z-t*dz)
 }))
}
for(const id of ['2','2b']){
 for(const point of [[79,557],[100,633],[201,602],[157,796],[417,675],[1036,299]]){
  assert.ok(distanceToRoute(id,...point)<16,id+' '+point)
 }
}
assert.ok(distanceToRoute('2b',1174,423)<1)
assert.ok(distanceToRoute('2',1174,423)>100)
assert.ok(distanceToRoute('2',1131,268)<1)
assert.ok(distanceToRoute('2',1795,113)<1)
assert.ok(distanceToRoute('3',1802,160)<1)
assert.ok(distanceToRoute('3',3002,85)<10)
assert.ok(distanceToRoute('3',3119,183)<1)
assert.ok(distanceToRoute('trail',3796,1722)<1)
for(const route of terrenkurRoutes){
 const [left,top,right,bottom]=route.bounds
 for(const {x,z,X,Z} of aligned.byRoute.get(route.id).solid){
  assert.ok(Math.min(x,X)>=left&&Math.max(x,X)<=right,route.name)
  assert.ok(Math.min(z,Z)>=top&&Math.max(z,Z)<=bottom,route.name)
 }
}
for(const id of ['all','1','2','2a','2b','3','trail']){
 const [x,z,d,yaw]=routeView(id,375,812)
 assert.ok([x,z,d,yaw].every(Number.isFinite))
 assert.ok(d<=6800)
 if(id==='all')assert.equal(yaw,Math.PI/2)
}
const motorRoads=new Set(city.lines.map(([,line])=>line.join(',')))
assert.ok(extraPaths.every(([, ,line])=>!motorRoads.has(line.join(','))))
for(const [id,{solid}] of aligned.byRoute){
 for(let i=1;i<solid.length;i++){
  const a=solid[i-1],b=solid[i]
  assert.ok(Math.hypot(a.X-b.x,a.Z-b.z)<.01,id+' path continuity')
 }
}
for(const id of ['2','2b']){
 const ways=aligned.byRoute.get(id).ways
 for(const key of [13,14,1834])assert.ok(ways.has(data.p[key][2]),id+' stairs and tea house')
}
assert.ok(aligned.byRoute.get('2a').ways.has(data.r[777][2]))
assert.ok(aligned.byRoute.get('3').ways.has(data.p[199][2]))
assert.ok(aligned.byRoute.get('trail').ways.has(data.p[1384][2]))
const nearPond=terrenkurPathMatches(combined).byRoute.get('1')
assert.deepEqual([nearPond.solid[0].x,nearPond.solid[0].z],[-248,67])
assert.deepEqual([nearPond.solid.at(-1).X,nearPond.solid.at(-1).Z],[-248,67])
const marks=routeStations(combined,[['Ст. 1, терренкур 2',-248,72],['Ст. 2, терренкур 2',-900,820]])
assert.equal(marks.get('2').length,1)
assert.ok(Math.abs(marks.get('2')[0].z-67)<.1)
assert.ok(measure(nearPond.solid)>1440)
assert.ok(measure(nearPond.gps)<280)
for(const id of [391,1073,2811])assert.ok(nearPond.ways.get(data.r[id][2])>25)

assert.ok(measure(network.byRoute.get('2').solid)>3500,'Rejecting gaps between GPS fixes must not erase connected mapped sections')

const empty=terrenkurPathMatches([])
for(const value of empty.byRoute.values())assert.equal(value.solid.length,0)
assert.equal(empty.byPath.size,0)

const coats=[]
addParkPaths((line,tint)=>coats.push([line,tint]),data.p,city.woods)
assert.ok(coats.some(([line,tint])=>network.byPath.has(line)&&tint==='#c98763'))
assert.ok(coats.every(([line])=>walkways.has(line)),'Surface paints may use only existing mapped paths')

const segments=[],dashes=[]
const ctx={save(){},restore(){},setLineDash(pattern){dashes.push(pattern)},beginPath(){},stroke(){},
 moveTo(...coords){segments.push(coords)},lineTo(...coords){segments.push(coords)}}
paintTerrenkur(ctx,'1',data.p,5000,-6000,80,112)
assert.equal(segments.length,0)
paintTerrenkur(ctx,'1',data.p,-140,410,400,720)
assert.ok(segments.length>700)
assert.ok(segments.flat().every(Number.isFinite))
assert.ok(dashes.every(pattern=>pattern.length===0))
assert.equal(nearPond.gps.length,0)
for(let i=1;i<nearPond.solid.length;i++){
 const a=nearPond.solid[i-1],b=nearPond.solid[i]
 assert.ok(Math.hypot(a.X-b.x,a.Z-b.z)<.01)
}
const colors=new Set()
ctx.stroke=function(){colors.add(this.strokeStyle)}
paintTerrenkur(ctx,'all',combined,1500,800,2600,5200)
assert.ok(terrenkurRoutes.every(({color})=>colors.has(color)))
dashes.length=0
paintTerrenkur(ctx,'1',combined,-30,680,85,110)
assert.ok(dashes.length>0&&dashes.every(pattern=>pattern.length===0))
console.log('Official terrenkur tracks, path matching, map clipping and ground surfaces passed')

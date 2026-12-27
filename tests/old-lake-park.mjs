import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {lakeBed} from '../docs/ranges.js'
import {terrainSurface} from '../docs/clearance.js'
import {studio} from '../docs/studio.js'
import {oldLakePark} from '../docs/old-lake-park.js'
import {battleshipPanel} from '../docs/old-lake-equipment.js'
import {oldLakeEast} from '../docs/old-lake-east.js'
import {makeLakeCircuit,prepareLakeWater,lakeCulvertIn,lakeCulvertOut} from '../docs/old-lake-rim.js'
import {zipProfile,zipStart,zipEnd,lakeZipline,zipTreeClear} from '../docs/old-lake-zipline.js'
import {Scene} from '../docs/three.module.min.js'
import {lakeScience,lakeWorkout,oldLakeGrade,oldLakeTreeClear,paintOldLakePark,
 prepareOldLakeAccess,oldLakeBays,oldLakeRun} from '../docs/old-lake-plan.js'

const bytes=readFileSync(new URL('../docs/elevation.bin',import.meta.url))
const dem=new Int16Array(bytes.buffer,bytes.byteOffset,bytes.byteLength/2)
const lake=JSON.parse(readFileSync(new URL('../docs/lake.json',import.meta.url)))
const {r:roads,p:paths,w:rivers}=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
lakeBed(lake,dem,{trees:[]})
const height=(x,z)=>dem[(z/20+450)*801+x/20+400]/10-880
const ground=(x,z)=>terrainSurface((a,b)=>oldLakeGrade(a,b,height(a,b)),x,z)

test('Park terraces level the equipment corridor and meet the original shore and roadside',()=>{
 for(const [x,z] of [lakeScience,lakeWorkout,[-2351,-1342],[-2353,-1310],[-2353,-1275]]){
  const y=ground(x,z)
  assert.ok(y>-79.3&&y<-73)
  for(const u of [-6,6])for(const v of [-6,6])assert.ok(Math.abs(ground(x+u,z+v)-y)<.7)
  assert.ok(oldLakeTreeClear(x,z))
 }
 for(const [x,z] of [[-2400,-1460],[-2320,-1460],[-2300,-1680],[-2340,-1740]]){
  assert.equal(ground(x,z),height(x,z))
 }
 for(const [,,line] of roads)for(let i=2;i<line.length;i+=2){
  const [x,z,u,v]=line.slice(i-2,i+2)
  if(Math.max(x,u)< -2400||Math.min(x,u)> -2300||Math.max(z,v)< -1705||Math.min(z,v)> -1225)continue
  const n=Math.ceil(Math.hypot(u-x,v-z)/2)
  for(let j=0;j<=n;j++){
   const t=j/Math.max(1,n),a=x+(u-x)*t,b=z+(v-z)*t
   assert.ok(Math.abs(ground(a,b)-terrainSurface(height,a,b))<.055,'nearby roads keep their grade')
  }
 }
})

test('Paint and models cover the western park and keep the names of the main facilities',()=>{
 const groundPaint=[]
 paintOldLakePark((line,fill,width)=>groundPaint.push({line,fill,width}))
 assert.ok(groundPaint.every(({line})=>line.length>=4&&line.every(Number.isFinite)))
 assert.ok(groundPaint.some(({line,fill})=>fill==='#aa5852'&&line.length>=20))
 const signs=[],parts=[]
 const art=studio(null,{
  part(geometry,shape,matrix){parts.push([...matrix])},
  sign(layer,far,x,y,z,angle,w,h,label){signs.push({x,y,z,label})}
 })
 oldLakePark(art,ground)
 assert.ok(parts.length>750&&parts.every(matrix=>matrix.every(Number.isFinite)))
 const battle=signs.find(({label})=>label==='МОРСКОЙ БОЙ')
 assert.ok(Math.hypot(battle.x-lakeScience[0],battle.z-lakeScience[1])<5)
 assert.ok(battle.y>ground(battle.x,battle.z)+1)
 assert.ok(signs.some(({label})=>label==='Старое озеро'))
})

test('Battleship has two numbered boards and a separate helm on each side',()=>{
 const labels=[],stands=[],cells=[]
 const art=studio(null,{
  part(geometry,shape,matrix,color){
   if(color==='#25262b'&&Math.abs(matrix[5]-1.16)<1e-6)stands.push(matrix[14])
   if(color==='#4aad76'||color==='#88849e')cells.push(matrix[14])
  },
  sign(layer,far,x,y,z,angle,w,h,label){labels.push([label,z])}
 })
 battleshipPanel(art.place(0,0,0))
 assert.equal(labels.filter(([s])=>s==='МОРСКОЙ БОЙ').length,2)
 assert.equal(labels.filter(([s])=>s==='10').length,2)
 assert.equal(cells.filter(z=>z>0).length,100)
 assert.equal(cells.filter(z=>z<0).length,100)
 assert.equal(stands.length,2)
 assert.ok(Math.max(...stands)>1.45&&Math.min(...stands)<-1.45)
})

test('The parking access connects to the existing Pryamaya Street lane',()=>{
 const map={r:roads.map(([width,name,line])=>[width,name,line])}
 prepareOldLakeAccess(map)
 assert.equal(map.r.length,roads.length+2)
 const [,,lane]=map.r[roads.length],[x,z]=lane
 assert.ok(map.r[298][2].some((u,i)=>i%2===0&&u===x&&map.r[298][2][i+1]===z))
 assert.deepEqual(lane.slice(-2),map.r.at(-1)[2].slice(2,4))
 assert.equal(map.r[298][2].length,roads[298][2].length+2)
 assert.ok(oldLakeBays.every(([x,z])=>oldLakeTreeClear(x,z)))
 assert.ok(oldLakeBays.some(([x])=>x< -2446)&&oldLakeBays.some(([x])=>x> -2446))
})

test('The marked road-side track meets the existing lake paths at both ends',()=>{
 const [,,line]=oldLakeRun
 assert.deepEqual(line.slice(0,2),paths[2934][2].slice(0,2))
 assert.ok(paths[2935][2].some((x,i)=>i%2===0&&x===line.at(-2)&&paths[2935][2][i+1]===line.at(-1)))
 for(let i=2;i<line.length;i+=2){
  assert.ok(Math.hypot(line[i]-line[i-2],line[i+1]-line[i-1])<35)
  assert.ok(oldLakeTreeClear(line[i],line[i+1]))
 }
})

test('The full lake circuit is closed, stays on shore and uses the east entrance area',()=>{
 const [,,line]=makeLakeCircuit(oldLakeRun[2],paths[2934][2])
 assert.deepEqual(line.slice(0,2),line.slice(-2))
 let length=0,nearGate=Infinity
 function inLake(x,z){
  let inside=false
  for(let i=1;i<lake.shore.length;i++){
   const [u,v]=lake.shore[i-1],[a,b]=lake.shore[i]
   if((v>z)!==(b>z)&&x<u+(a-u)*(z-v)/(b-v))inside=!inside
  }
  return inside
 }
 for(let i=2;i<line.length;i+=2){
  const [x,z,u,v]=line.slice(i-2,i+2),m=Math.hypot(u-x,v-z)
  length+=m
  nearGate=Math.min(nearGate,Math.hypot(x+2017,z+1419))
  const steps=Math.ceil(m)||1
  for(let j=0;j<=steps;j++){
   const a=x+(u-x)*j/steps,b=z+(v-z)*j/steps
   assert.equal(inLake(a,b),false)
   for(let p=2;p<roads[898][2].length;p+=2){
    const [a0,b0,a1,b1]=roads[898][2].slice(p-2,p+2),dx=a1-a0,dz=b1-b0
    const t=Math.max(0,Math.min(1,((a-a0)*dx+(b-b0)*dz)/(dx*dx+dz*dz)))
    assert.ok(Math.hypot(a-a0-t*dx,b-b0-t*dz)>=4.8)
   }
  }
 }
 assert.ok(length>1500&&length<1590)
 assert.ok(nearGate<55)
})

test('Only the culvert and the degenerate lake connection disappear from the surface map',()=>{
 const map={w:[...rivers]}
 prepareLakeWater(map)
 assert.equal(map.w.length,rivers.length-3)
 assert.ok(!map.w.some(([,line])=>line[0]===lakeCulvertIn[0]&&line[1]===lakeCulvertIn[1]))
 assert.ok(map.w.some(([,line])=>line[0]===lakeCulvertOut[0]&&line[1]===lakeCulvertOut[1]))
 assert.ok(map.w.includes(rivers[118]))
})

test('The east entrance, elevated courses and zipline produce finite geometry and clear the ground',()=>{
 const labels=[],matrices=[]
 const art=studio(null,{
  part(shape,geometry,matrix){matrices.push([...matrix])},
  sign(layer,far,x,y,z,angle,w,h,label){labels.push(label)}
 })
 oldLakeEast(art,ground)
 assert.ok(labels.includes('старое озеро')&&labels.includes('Верёвочный парк'))
 const scene=new Scene(),motion=lakeZipline(scene,art,ground),point=zipProfile(ground)
 assert.ok(labels.includes('Зиплайн · старт')&&labels.includes('Зиплайн · финиш'))
 assert.ok(matrices.length>1800&&matrices.every(matrix=>matrix.every(Number.isFinite)))
 assert.ok(Math.hypot(zipEnd[0]-zipStart[0],zipEnd[1]-zipStart[1])>710)
 for(const [a,b] of [[-2094,-1176],[-2089,-1150],[-2086,-1156],[-2094,-1149]])assert.ok(zipTreeClear(a,b))
 for(let i=0;i<3;i++)for(let j=0;j<=100;j++){
  const [x,y,z]=point(j/100,i)
  assert.ok(y-ground(x,z)>3.15)
 }
 const [x,y,z]=point(.5,0),cam={x,y,z}
 motion.update(3,cam,true)
 const [group]=scene.children
 assert.ok(group.visible)
 const before=group.children[0].position.clone()
 motion.update(4,cam,true)
 assert.ok(group.children[0].position.distanceTo(before)>2)
})

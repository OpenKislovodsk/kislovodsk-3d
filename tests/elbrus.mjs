import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {drone,flightStart,margin,MACH,cloudBand} from '../docs/drone.js'
import {mist} from '../docs/excursion.js'
import {Group,Matrix4,Vector3,Raycaster,Mesh,MeshBasicMaterial} from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {elbrusLife} from '../docs/elbrus-life.js'
import {elbrusTerrain,elbrusPatch,glacierDetail,pastukhovRocks} from '../docs/elbrus.js'
import {elbrusBounds,inElbrus,summit,onSummit,registerElbrus} from '../docs/elbrus-places.js'
import {clampMap,inMap} from '../docs/jily.js'
import {registerPeaks,kmvBounds} from '../docs/kmv.js'
import {peakLimit} from '../docs/peak-orbit.js'

test('Elbrus survey includes both summits, the Pastukhov rocks and the Baksan valley',()=>{
 const bytes=readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url))
 const {surface}=elbrusTerrain(bytes.buffer)
 const places=[]
 registerElbrus(places)
 for(const [name,x,z] of places){
  assert.ok(inElbrus(x,z)&&inMap(x,z),name)
  assert.deepEqual(clampMap(x,z),[x,z])
  assert.deepEqual(flightStart(x,z),[x,z])
  assert.equal(mist(x,surface(x,z)+350,z),0)
  assert.equal(onSummit(x,z),name==='Эльбрус · Западная вершина')
 }
 assert.equal(surface(...summit)+880,5642)
 assert.equal(surface(-21340,61480)+880,5621)
 assert.ok(Math.abs(surface(-20958,63220)+880-4650)<30)
 assert.ok(!onSummit(summit[0]+33,summit[1]))
})

test('Adjacent Elbrus tiles share elevations and normals at both resolutions',()=>{
 const terrain=elbrusTerrain(readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url)).buffer)
 const coarse=elbrusPatch(terrain,500,686)
 const fine=elbrusPatch(terrain,600,686)
 const next=elbrusPatch(terrain,700,686)
 assert.ok(coarse.attributes.position.count>=26**2&&coarse.attributes.position.count<101**2)
 assert.equal(fine.attributes.position.count,101**2)
 for(const key of ['position','normal']){
  const a=coarse.attributes[key],b=fine.attributes[key],c=next.attributes[key]
  for(let j=0;j<=100;j++){
   const q=Math.floor(j/4),t=j/4-q
   for(let k=0;k<3;k++){
    const first=a.array[(q*26+25)*3+k]
    const second=t?a.array[((q+1)*26+25)*3+k]:first
    const expected=first+(second-first)*t
    assert.ok(Math.abs(b.array[j*101*3+k]-expected)<.001)
    assert.equal(b.array[(j*101+100)*3+k],c.array[j*101*3+k])
   }
  }
 }
 for(let j=0;j<=100;j++){
  assert.ok(Math.abs(fine.attributes.position.getY(j*101+100)-terrain.at(700,686+j))<.001)
 }
})

test('Coarse slopes preserve measured ridges and gullies without splitting shared edges',()=>{
 const terrain=elbrusTerrain(readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url)).buffer)
 const {west,north}=elbrusBounds
 const ray=new Raycaster(new Vector3(0,6200,0),new Vector3(0,-1,0))
 const material=new MeshBasicMaterial()
 // The two original diagonals miss the ridge by 56 m and the gully by 65 m.
 for(const [x,z,sign] of [[44,686,1],[400,1098,-1]]){
  const i=Math.floor(x/100)*100,j=386+Math.floor((z-386)/100)*100
  const patch=elbrusPatch(terrain,i,j)
  const midpoint=terrain.at(x+2,z+2)
  const diagonal=(terrain.at(x+4,z)+terrain.at(x,z+4))*.5
  assert.ok(sign*(midpoint-diagonal)>50)
  const mesh=new Mesh(patch,material)
  ray.ray.origin.set(west+(x+2)*20,6200,north+(z+2)*20)
  const hit=ray.intersectObject(mesh)[0]
  assert.ok(Math.abs(hit.point.y-midpoint)<.001)
  const {position}=patch.attributes
  for(let k=26**2;k<position.count;k++){
   const u=(position.getX(k)-west)/20,v=(position.getZ(k)-north)/20
   assert.ok(u>i&&u<i+100&&v>j&&v<j+100)
   assert.ok(Math.abs(position.getY(k)-terrain.at(u,v))<.001)
  }
 }
 // A planar patch does not acquire extra triangles.
 const flat=elbrusPatch({at:(u,v)=>u*2+v},0,686)
 assert.equal(flat.attributes.position.count,26**2)
 assert.equal(flat.index.count,25**2*6)
})

test('A coarse Elbrus saddle follows the closer diagonal without additional triangles',()=>{
 const terrain=elbrusTerrain(readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url)).buffer)
 const {west,north}=elbrusBounds
 const patch=elbrusPatch(terrain,600,1286)
 const ray=new Raycaster(new Vector3(0,6200,0),new Vector3(0,-1,0))
 const mesh=new Mesh(patch,new MeshBasicMaterial())
 const x=644,z=1354
 const a=terrain.at(x,z),b=terrain.at(x,z+4),c=terrain.at(x+4,z),d=terrain.at(x+4,z+4)
 let old=0,current=0
 for(let u=1;u<4;u++)for(let v=1;v<4;v++){
  ray.ray.origin.set(west+(x+u)*20,6200,north+(z+v)*20)
  const y=ray.intersectObject(mesh)[0].point.y
  const sample=terrain.at(x+u,z+v)
  const former=u+v<=4?a*(4-u-v)+b*v+c*u:d*(u+v-4)+b*(4-u)+c*(4-v)
  old+=(sample-former*.25)**2
  current+=(sample-y)**2
  if(u===v)assert.ok(Math.abs(y-(a+(d-a)*u/4))<.001)
 }
 assert.ok(current<old*.2)
})

test('A gully and a ridge crossing interior cell edges are shared by both neighbours',()=>{
 const terrain=elbrusTerrain(readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url)).buffer)
 const {west,north}=elbrusBounds
 const ray=new Raycaster(new Vector3(0,6200,0),new Vector3(0,-1,0))
 const material=new MeshBasicMaterial()
 for(const [i,u,v,du,dv] of [[800,858,1614,2,0],[500,552,1680,0,2]]){
  const j=1586
  const geometry=elbrusPatch(terrain,i,j)
  const {position}=geometry.attributes
  const x=west+u*20,z=north+v*20
  const y=terrain.at(u,v)
  const old=(terrain.at(u-du,v-dv)+terrain.at(u+du,v+dv))*.5
  assert.ok(Math.abs(y-old)>35)
  const index=[]
  for(let k=0;k<position.count;k++){
   if(position.getX(k)===x&&position.getZ(k)===z)index.push(k)
  }
  assert.equal(index.length,1)
  const vertex=index[0]
  assert.ok(Math.abs(position.getY(vertex)-y)<.001)
  const sides=new Set()
  const triangles=geometry.index.array
  for(let k=0;k<triangles.length;k+=3){
   const face=triangles.subarray(k,k+3)
   if(!face.includes(vertex))continue
   for(const p of face){
    const delta=du?position.getZ(p)-z:position.getX(p)-x
    if(delta)sides.add(Math.sign(delta))
   }
  }
  assert.deepEqual(sides,new Set([-1,1]))
  ray.ray.origin.set(x,6200,z)
  const hit=ray.intersectObject(new Mesh(geometry,material))[0]
  assert.ok(Math.abs(hit.point.y-y)<.001)
 }
})

test('Pastukhov rocks and scree intersect the glacier and their snow banks fit the previous triangle budget',()=>{
 const {surface}=elbrusTerrain(readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url)).buffer)
 const group=new Group(),material=new MeshBasicMaterial()
 const point=new Vector3(),matrix=new Matrix4(),outcrops=[]
 let triangles=0,blocks=0,chips=0
 const art=studio(null,{part(name,geometry,transform){
  if(!name.startsWith('outcrop'))return
  if(name==='outcropScree')chips++
  else blocks++
  const rock=new Mesh(geometry,material)
  rock.matrixWorld.fromArray(transform)
  outcrops.push(rock)
  const {position}=geometry.attributes
  triangles+=position.count/3
  matrix.fromArray(transform)
  let low=Infinity,high=-Infinity
  for(let i=0;i<position.count;i++){
   point.fromBufferAttribute(position,i).applyMatrix4(matrix)
   const height=point.y-surface(point.x,point.z)
   low=Math.min(low,height)
   high=Math.max(high,height)
  }
  assert.ok(low<0&&high>0)
 }})
 pastukhovRocks(group,art,surface,material)
 assert.equal(blocks,456)
 assert.equal(chips,684)
 assert.equal(group.children.length,1)
 const mesh=group.children[0]
 assert.equal(mesh.material,material)
 assert.ok(triangles+mesh.geometry.index.count/3<=68400)
 const {position,uv,normal}=mesh.geometry.attributes
 assert.equal(position.count,228*25)
 const ray=new Raycaster(new Vector3(0,6200,0),new Vector3(0,-1,0))
 let visibleCrests=0
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),z=position.getZ(i)
  const rise=position.getY(i)-surface(x,z)
  const row=Math.floor(i/5)%5,col=i%5
  assert.ok(Math.abs(uv.getX(i)-(x+39560)/37200)<.000001)
  assert.ok(Math.abs(uv.getY(i)-(80380-z)/34100)<.000001)
  if(!row||!col||row===4||col===4)assert.ok(rise<-.17)
  assert.ok(normal.getY(i)>0)
  if(row===1&&col===2){
   assert.ok(rise>.4&&rise<1.34)
   ray.ray.origin.set(x,6200,z)
   const hit=ray.intersectObjects(outcrops)[0]
   if(!hit||hit.point.y<position.getY(i))visibleCrests++
  }
 }
 assert.ok(visibleCrests>blocks/2*.75)
})

test('Glacier ridges follow the sampled slope, keep their rims buried and stay local',()=>{
 const terrain=elbrusTerrain(readFileSync(new URL('../docs/elbrus-height.bin',import.meta.url)).buffer)
 const group=new Group(),update=glacierDetail(group,terrain.surface)
 const mesh=group.children[0],camera={position:new Vector3()}
 const view=(x,z,clearance)=>{
  camera.position.set(x,terrain.surface(x,z)+clearance,z)
  update(camera)
 }
 view(-21024,63235,75)
 const {position}=mesh.geometry.attributes
 const count=mesh.geometry.drawRange.count/96
 assert.ok(mesh.visible&&count>100&&count<=384)
 let crests=0
 for(let i=0;i<count*25;i++){
  const x=position.getX(i),z=position.getZ(i)
  const rise=position.getY(i)-terrain.surface(x,z)
  const uv=mesh.geometry.attributes.uv
  assert.ok(Math.abs(uv.getX(i)-(x+39560)/37200)<.000001)
  assert.ok(Math.abs(uv.getY(i)-(80380-z)/34100)<.000001)
  const row=Math.floor(i/5)%5,col=i%5
  assert.ok(Number.isFinite(rise)&&rise<1.5&&rise>-.2)
  assert.ok(z<64800)
  if(!row||!col||row===4||col===4)assert.ok(rise<-.17)
  if(row===2&&col===2&&rise>.2)crests++
 }
 assert.ok(crests>100)
 const version=position.version
 view(-21023,63235,75)
 assert.equal(position.version,version)
 view(-21024,63235,1200)
 assert.equal(mesh.visible,false)
 view(-20835,66202,50)
 assert.equal(mesh.visible,false)
 view(...summit,50)
 for(let i=0;i<mesh.geometry.drawRange.count/96*25;i++){
  assert.ok(!onSummit(position.getX(i),position.getZ(i)))
 }
 assert.equal(terrain.surface(...summit)+880,5642)
})

test('A selected peak keeps the orbit inside its survey after a rounded link is restored',()=>{
 const atlas={index:new Map(),keys:new Map(),records:[]},places=[]
 registerPeaks(places,atlas)
 registerElbrus(places,atlas)
 for(const record of atlas.records){
  const {x,z,code}=record
  const limit=peakLimit(record,Math.round(x),Math.round(z))
  assert.ok(limit>0&&limit<=10000,code)
  assert.equal(peakLimit(record,x+2,z),0)
  if(code.startsWith('elbrus-'))assert.ok(z-limit>=54000)
  else assert.ok(x-limit>=kmvBounds.x0&&x+limit<=kmvBounds.right&&z-limit>=kmvBounds.z0&&z+limit<=kmvBounds.bottom)
 }
 assert.equal(peakLimit(null,0,0),0)
 assert.equal(peakLimit({n:'Плаза',x:0,z:0},0,0),0)
})

test('Both aircraft cross the former Jily-Su boundary and fly past Elbrus without turning back',()=>{
 for(const cruising of [true,false]){
  const kph=cruising?MACH:300
  const cruise={x:-13700,z:50800,y:5400,lens:1}
  const view={cruise,dist:2500,pitch:.4,yaw:Math.PI-Math.atan2(8920,10040)}
  const camera={read:()=>view,write:next=>Object.assign(view,next)}
  const flight=drone({camera,pilot:{lean:1,kph},attitude:{nose:0,bank:0}})
  while(cruise.z<64000){
   const {x,z}=cruise
   flight.move({dt:.1,right:0,forward:.1,turn:0,velocity:[0,1],target:[0,1],cruising})
   assert.ok(!cruise.returning&&cruise.z>z)
   assert.ok(Math.abs(Math.hypot(cruise.x-x,cruise.z-z)-kph/36)<.001)
   assert.ok(margin(cruise.x,cruise.z)>cloudBand(cruising,kph)*3.3)
   assert.equal(mist(cruise.x,cruise.y,cruise.z,cloudBand(cruising,kph)),0)
   assert.ok(inMap(cruise.x,cruise.z))
  }
 }
})

test('The Azau shuttle stays hidden until its first local route update',()=>{
 const group=new Group()
 const update=elbrusLife(group,studio(null,{part(){},sign(){}}),()=>1450,()=>{})
 const bus=group.getObjectByName('Шаттл · Азау')
 const on={cars:true,lights:true}
 update(1,{x:-205,z:-78},on,false,'summer',1,0,false)
 assert.equal(bus.visible,false)
 assert.equal(bus.children[0].visible,false)
 update(2,{x:-19200,z:70600},on,false,'summer',1,0,true)
 assert.ok(bus.visible&&bus.children[0].visible)
 assert.ok(bus.position.x< -17000&&bus.position.z>69000)
 assert.equal(bus.position.y,1450.24)
 update(3,{x:-19200,z:70600},{cars:false},false,'summer',1,0,true)
 assert.equal(bus.visible,false)
})

test('The distant Elbrus covers every tile without gaps',async()=>{
 const {distantIndex}=await import('../docs/elbrus.js')
 for(const [n,m] of [[100,100],[100,37],[2,100]]){
  const index=distantIndex(n,m)
  let area=0
  for(let k=0;k<index.length;k+=3){
   const [a,b,c]=[0,1,2].map(j=>[index[k+j]%(n+1),Math.floor(index[k+j]/(n+1))])
   const twice=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
   assert.ok(twice<0)
   area-=twice/2
  }
  assert.equal(area,n*m)
  assert.ok(Math.max(...index)===(n+1)*(m+1)-1)
 }
})

import {roundRibbon} from '../docs/road-bends.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resortTerrain,resortRiver} from '../docs/resort-terrain.js'
import {Group} from '../docs/three.module.min.js'
import {hillsideFir,hillsideFirMaterial,resortLife,resortPlantBlocked} from '../docs/resort-life.js'
import {resortWater,resortLakes,dombayLine,arkhyzLine,resortStreets} from '../docs/resort-data.js'
import {elbrusTerrain,valleyRibbon} from '../docs/elbrus.js'
import {elbrusBounds,registerElbrus} from '../docs/elbrus-places.js'
import {valleyPaths} from '../docs/elbrus-sites.js'
import {registerJily,roadAt} from '../docs/jily.js'
import {registerResortFeatures} from '../docs/resort-features.js'

const bytes=name=>Uint8Array.from(readFileSync(new URL('../docs/'+name,import.meta.url))).buffer
const resort=resortTerrain(bytes('resort-relief.bin'))
const elbrus=elbrusTerrain(bytes('elbrus-height.bin'))

test('Ridge diagonals follow the surrounding survey across the refined slopes',()=>{
 const {geometry}=resort
 const {position}=geometry.attributes
 const extra=position.count-258332
 assert.ok(extra>0&&extra<=.02*258332)
 assert.equal(geometry.index.count/3,513721+extra*2)
 for(const [x,z,expected,correction=0] of [[-93800,69000,2293.35,-48],[-76600,56600,2347.3],[-126600,33800,2062.55]]){
  assert.ok(Math.abs(resort.surface(x,z,true)-expected-correction)<.001)
  const corners=[]
  let center
  for(let i=0;i<position.count;i++){
   if(Math.abs(position.getX(i)-x)===200&&Math.abs(position.getZ(i)-z)===200)corners.push(i)
   if(position.getX(i)===x&&position.getZ(i)===z)center=i
  }
  assert.equal(corners.length,4)
  assert.equal(center!==undefined,correction!==0)
  const shared=[],indices=geometry.index.array
  for(let i=0;i<indices.length;i+=3){
   for(let j=0;j<3;j++){
    const u=indices[i+j],v=indices[i+(j+1)%3]
    if(u===center&&corners.includes(v))shared.push(v)
    if(!corners.includes(u)||!corners.includes(v))continue
    if(position.getX(u)+position.getX(v)===2*x&&position.getZ(u)+position.getZ(v)===2*z)shared.push(u,v)
   }
  }
  assert.ok(shared.some(a=>shared.some(b=>position.getX(a)+position.getX(b)===2*x&&
   position.getZ(a)+position.getZ(b)===2*z&&Math.abs((position.getY(a)+position.getY(b))/2-expected)<.001)))
 }
 for(const line of [dombayLine,arkhyzLine,...resortStreets.map(([, ,line])=>line)]){
  assert.ok(line.every(([, ,h])=>h<2380))
 }
})

test('A Teberda saddle uses the diagonal closer to the nine interpolated heights',()=>{
 const x=-89200,z=48400
 const sample=(u,v)=>resort.surface(u,v,true)
 const nw=sample(x,z),ne=sample(x+400,z),sw=sample(x,z+400),se=sample(x+400,z+400)
 const weights=[[-2,21,9,-1],[-1,9,9,-1],[-1,9,21,-2]]
 const totals=[27,16,27]
 let previous=0,current=0
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const u=(i+2)/6,v=(j+2)/6
  let target=0
  for(let a=0;a<4;a++)for(let b=0;b<4;b++){
   target+=sample(x+(a-1)*400,z+(b-1)*400)*weights[i][a]*weights[j][b]/(totals[i]*totals[j])
  }
  const former=u<=v?nw*(1-v)+sw*(v-u)+se*u:nw*(1-u)+ne*(u-v)+se*v
  previous+=(former-target)**2
  current+=(sample(x+400*u,z+400*v)-target)**2
 }
 assert.ok(Math.abs(sample(x+200,z+200)-(ne+sw)*.5)<.001)
 assert.ok(current<previous*.25)
})

test('A strong bend across the diagonal takes priority over shallow grid edges',()=>{
 const x=-92200,z=63800
 const sample=(u,v)=>resort.surface(u,v,true)
 const weights=[-1,9,9,-1]
 let target=0
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  target+=sample(x-600+i*400,z-600+j*400)*weights[i]*weights[j]/256
 }
 const linear=(sample(x-200,z-200)+sample(x+200,z+200))*.5
 assert.ok(Math.abs(linear-target)>45)
 assert.ok(Math.abs(sample(x,z)-target)<.001)
})

test('A ridge with two split sides follows the survey through the triangle centroid',()=>{
 // This face has a surveyed corner and two new edge midpoints. Its two
 // possible internal diagonals cross at the following centroid.
 const x=-94400+400/3,z=70400+800/3
 const sample=(u,v)=>resort.surface(u,v,true)
 const old=(2*sample(-94200,70800)+sample(-94400,70400))/3
 const chosen=(2*sample(-94200,70600)+sample(-94400,70800))/3
 assert.ok(Math.abs(sample(x,z)-chosen)<.001)
 // Interpolate independently from the surrounding sixteen survey points.
 const weights=[-2,21,9,-1]
 let target=0
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  target+=sample(-94800+i*400,70000+j*400)*weights[i]*weights[3-j]/729
 }
 assert.ok(Math.abs(chosen-target)<16)
 assert.ok(Math.abs(old-target)>70)
})

test('The high ridge uses a shared, bounded midpoint on both sides of each split',()=>{
 const {geometry}=resort
 const {position:p}=geometry.attributes
 const raw=bytes('resort-relief.bin')
 const count=new Uint32Array(raw,0,2)[0]
 const survey=new Uint16Array(raw,8,count*3)
 for(let i=0;i<count;i++){
  assert.equal(p.getX(i),survey[3*i]*1.25-136000)
  assert.equal(p.getZ(i),survey[3*i+1]*1.25-5200)
 }
 const samples=new Map()
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i)
  if(x%200===0&&z%200===0)samples.set(x*100000+z,i)
 }
 const get=(x,z)=>samples.get(x*100000+z)
 // The ridge pass fills its 2% budget before the local lift and river
 // refinements. Only this first set of midpoints lies on the 200 m grid.
 const extra=Math.floor(count*.02)
 const uses=new Uint8Array(extra*2)
 const edges=new Map(),halves=new Map()
 const index=geometry.index.array
 const links=new Set()
 for(let i=0;i<index.length;i+=3){
  for(let j=0;j<3;j++){
   const a=index[i+j],b=index[i+(j+1)%3]
   if(a>=count&&a<count+extra&&b<count)links.add(a*count+b)
  }
 }
 let diagonals=0
 for(let i=0;i<extra;i++){
  const mid=count+i,x=p.getX(mid),z=p.getZ(mid)
  const dx=x%400?200:0,dz=z%400?200:0
  assert.ok(dx+dz>0)
  assert.equal(get(x,z),mid)
  let a=get(x-dx,z-dz),b=get(x+dx,z+dz)
  if(dx&&dz){
   diagonals++
   const c=get(x-dx,z+dz),d=get(x+dx,z-dz)
   const valid=(u,v)=>links.has(mid*count+u)&&links.has(mid*count+v)&&
    Math.abs(p.getY(mid)-(p.getY(u)+p.getY(v))*.5)<=48.001
   assert.ok(p.getY(mid)>=Math.min(p.getY(a),p.getY(b),p.getY(c),p.getY(d))-.001)
   assert.ok(p.getY(mid)<=Math.max(p.getY(a),p.getY(b),p.getY(c),p.getY(d))+.001)
   if(!valid(a,b)){a=c;b=d}
  }
  assert.ok(a<count&&b<count)
  assert.ok(Math.abs(p.getY(mid)-(p.getY(a)+p.getY(b))*.5)<=48.001)
  edges.set(a*count+b,i)
  edges.set(b*count+a,i)
  halves.set(mid*count+a,2*i)
  halves.set(mid*count+b,2*i+1)
 }
 assert.ok(diagonals>0)
 for(let i=0;i<index.length;i+=3){
  for(let j=0;j<3;j++){
   const a=index[i+j],b=index[i+(j+1)%3]
   if(a<count&&b<count)assert.ok(!edges.has(a*count+b),'An unsplit edge crosses the midpoint')
   if(a<count||a>=count+extra||b>=count)continue
   const part=halves.get(a*count+b)
   if(part!==undefined)uses[part]++
  }
 }
 assert.ok(uses.every(n=>n===1),'Both half edges must be used in opposite directions')
 for(const [x,z,dx,dz] of [[-93400,68800,200,0],[-93200,69400,0,200]]){
  const a=get(x-dx,z-dz),b=get(x+dx,z+dz),mid=get(x,z)
  const before=p.getY(get(x-3*dx,z-3*dz)),after=p.getY(get(x+3*dx,z+3*dz))
  const expected=(9*(p.getY(a)+p.getY(b))-before-after)/16
  assert.ok(Math.abs(p.getY(mid)-expected)<.001)
  assert.ok(Math.abs(resort.surface(x,z,true)-expected)<.001)
 }
})

test('The two outer banks of the Teberda and Dombay rivers meet the sloping valley floor',()=>{
 const group=new Group()
 let corrected=0
 for(const [name,width,survey] of resortWater){
  const line=roundRibbon(survey,width,{reach:40,drift:.55})
  if(!['Теберда','Аманауз','Домбай-Ульген','Алибек'].includes(name))continue
  resortRiver(group,resort,name,width,survey)
  const {geometry}=group.children.at(-1)
  const p=geometry.attributes.position
  assert.ok(p.count>=line.length*5&&p.count<survey.length*30)
  assert.equal(geometry.index.count,(p.count/5-1)*24)
  let source=0
  for(let i=0;i<p.count/5;i++){
   const centre=5*i+2,x=p.getX(centre),z=p.getZ(centre)
   const ground=resort.surface(x,z,true),level=p.getY(centre)-.15
   const [u,v,h]=line[source]??[]
   if(x===Math.fround(u)&&z===Math.fround(v)){
    assert.ok(Math.abs(level-Math.min(ground+.4,Math.max(h-880,ground)))<.001)
    source++
   }
   assert.ok(p.getY(centre)-ground<.57)
   for(const bank of [centre-2,centre+2]){
    const bed=resort.surface(p.getX(bank),p.getZ(bank),true)
    assert.ok(p.getY(bank)<=bed-.139)
    if(level-.7>bed)corrected++
    if(i>0){
     const x=(p.getX(bank-5)+p.getX(bank))*.5
     const z=(p.getZ(bank-5)+p.getZ(bank))*.5
     const y=(p.getY(bank-5)+p.getY(bank))*.5
     assert.ok(y<resort.surface(x,z,true)-.139)
    }
   }
  }
  assert.equal(source,line.length)
 }
 assert.ok(corrected>500)
})

test('The Dombay-Ulgen channel stays open between survey points without lowering the valley sides',()=>{
 const group=new Group()
 resortRiver(group,resort,...resortWater.find(([name])=>name==='Домбай-Ульген'))
 const p=group.children[0].geometry.attributes.position
 const floor=(x,z)=>resort.surface(x,z,true)+880
 assert.ok(Math.abs(floor(-87502,68002)-1592.45)<.2)
 assert.ok(Math.abs(floor(-87502,67952)-1652.97)<.01)
 assert.ok(Math.abs(floor(-87502,68052)-1648.88)<.01)
 let samples=0
 for(let i=2;i<p.count-5;i+=5){
  const x=p.getX(i),z=p.getZ(i)
  if(Math.hypot(x+87502,z-68002)>140)continue
  for(let k=0;k<20;k++){
   const t=k/20
   const u=x+t*(p.getX(i+5)-x),v=z+t*(p.getZ(i+5)-z)
   const water=p.getY(i)+t*(p.getY(i+5)-p.getY(i))+880
   assert.ok(water>=floor(u,v)-.02)
   samples++
  }
 }
 assert.ok(samples>200)
})

test('A flat river profile cannot leave a raised wall along a descending valley',()=>{
 const group=new Group()
 const line=[[0,0,900],[0,20,900],[0,40,900]]
 const terrain={surface:(x,z)=>20-z*.25}
 resortRiver(group,terrain,'Аманауз',12,line)
 const p=group.children[0].geometry.attributes.position
 assert.ok(Math.abs(p.getY(2)-20.15)<.001)
 assert.ok(Math.abs(p.getY(p.count-3)-10.55)<.001)
 for(let i=2;i<p.count;i+=5)assert.ok(p.getY(i)-terrain.surface(0,p.getZ(i))<.551)
 assert.equal(line[2][2],900)
})

test('Kara-Kyol shoreline stays below the water surface',()=>{
 for(const [name,level,outline] of resortLakes){
  for(const [x,z] of outline)assert.ok(resort.surface(x,z,true)+880<level,name)
 }
})

test('Baksan paths terminate at the survey boundary with finite geometry',()=>{
 let reachedEdge=false
 for(const [kind,line] of valleyPaths){
  const geometry=valleyRibbon(line,elbrus.surface,kind==='river'?8:4,kind==='river')
  if(!geometry)continue
  const pos=geometry.getAttribute('position')
  assert.ok(pos.array.every(Number.isFinite))
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getZ(i)
   assert.ok(Number.isFinite(elbrus.surface(x,z)))
   if(x===elbrusBounds.east)reachedEdge=true
  }
 }
 assert.ok(reachedEdge)
})

test('Valley landmarks are indexed in both views and have surveyed heights',()=>{
 const atlas={keys:new Map(),index:new Map(),records:[]},places=[]
 registerJily(places,atlas)
 registerElbrus(places,atlas)
 const start=places.length
 registerResortFeatures(places,atlas,true,true)
 const flat=[]
 registerResortFeatures(flat,null,true,true)
 assert.ok(flat.length>0)
 for(const [i,[name,x,z]] of flat.entries()){
  const rec=atlas.index.get(start+i)
  assert.equal(rec.n,name)
  assert.equal(atlas.keys.get(rec.code),rec)
  const terrain=rec.code.startsWith('elbrus-')?elbrus:resort
  assert.ok(Number.isFinite(terrain.surface(x,z,true)),name)
 }
 assert.match(atlas.keys.get('dombay-4275').description,/1,9 км/)
})

test('Dombay lifts share a continuous route with the boarding platforms',async()=>{
 const {liftNetwork,liftTrip,cablePoint}=await import('../docs/dombay-lifts.js')
 const network=liftNetwork(resort.surface)
 assert.deepEqual(network.lines.map(l=>l.capacity),[8,6,4])
 assert.deepEqual(network.ends.map(s=>s.level),[1590,2277,2277,3008,3008,3200])
 for(const station of network.ends){
  assert.ok(Math.abs(resort.surface(station.x,station.z,true)+880-station.level)<.2)
  const {x,z}=station.entry
  assert.equal(network.platform(x,z),station.y)
  assert.equal(network.near(x,z,16),station)
  if(station.next)assert.equal(station.next.next,station)
  const trip=liftTrip(station)
  const start=trip.position
  assert.ok(Math.abs(start.y-station.y-5.6)<.001)
  for(let step=0;step<10000&&!trip.done;step++){
   const before=trip.distance
   trip.advance(.085,10)
   assert.ok(trip.distance>before)
  }
  assert.ok(trip.done)
  assert.equal(trip.lineRemaining,0)
  assert.ok(Math.abs(trip.position.y-trip.arrival.y-5.6)<.001)
  const {line,direction}=station
  for(let s=0;s<line.length;s+=1){
   const {x,z,y}=cablePoint(line,s,direction)
   const floor=network.platform(x,z)??resort.surface(x,z,true)
   assert.ok(y-floor>4.5,line.id+' · '+s)
  }
 }
})

test('Every lift in Dombay and Arkhyz can board and arrive in both directions',async()=>{
 const {liftNetwork,liftTrip,allDombayLines,cablePoint}=await import('../docs/dombay-lifts.js')
 const {arkhyzLines}=await import('../docs/arkhyz-lifts.js')
 for(const lines of [allDombayLines(resort.surface),arkhyzLines(resort.surface)]){
  assert.equal(lines.length,6)
  const network=liftNetwork(resort.surface,lines)
  for(const station of network.ends){
   const {x,z}=station.entry
   assert.equal(network.platform(x,z),station.y)
   assert.equal(network.near(x,z,16),station)
   if(station.next)assert.equal(station.next.next,station)
   const trip=liftTrip(station)
   const {line,direction}=station
   for(let s=0;s<line.length;s+=2){
    const p=cablePoint(line,s,direction)
    const floor=network.platform(p.x,p.z)??resort.surface(p.x,p.z,true)
    assert.ok(p.y-floor>4.5,line.id+' · '+s)
   }
   for(let i=0;i<10000&&!trip.done;i++)trip.advance(.085,10)
   assert.ok(trip.done,line.id)
   assert.equal(trip.position.y,trip.arrival.y+5.6)
  }
 }
})

test('The mountain fir has staggered branch tips and a buried trunk within the conifer budget',()=>{
 const g=hillsideFir(),{position,normal}=g.attributes
 assert.ok(g.index.count/3<=240)
 assert.ok(normal.array.every(Number.isFinite))
 assert.ok(position.getY(0)<0)
 assert.equal(Math.max(...Array.from({length:position.count},(_,i)=>position.getY(i))),1)
 const tips=[]
 for(let i=0;i<position.count;i++){
  if(Math.hypot(position.getX(i),position.getZ(i))>.14)tips.push(position.getY(i))
 }
 assert.ok(Math.max(...tips)-Math.min(...tips)>.05)
})

test('Mountain fir sprays taper and hang at different angles around the stem',()=>{
 const {attributes:{position:p,normal,uv},index}=hillsideFir()
 const roots=new Set(),angles=new Set()
 let hanging=0,sloping=0,main=0,side=0,leader
 for(let i=0;i<index.count;i+=6){
  const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2),d=index.getX(i+5)
  if(uv.getX(a)<.05)continue
  const y=(p.getY(a)+p.getY(b))*.5
  const tip=(p.getY(c)+p.getY(d))*.5
  const x=(p.getX(c)+p.getX(d))*.5,z=(p.getZ(c)+p.getZ(d))*.5
  assert.ok(Math.abs(p.getY(a)-p.getY(b))<.2)
  if(tip===1)continue
  assert.ok(tip<y)
  const rx=(p.getX(a)+p.getX(b))*.5,rz=(p.getZ(a)+p.getZ(b))*.5
  if(Math.hypot(rx,rz)<.0001){
   leader={x,z,y,tip}
   main++
  }else{
   // Each lateral is attached to the preceding branch, not suspended
   // outside the crown or radiating from the same point on the trunk.
   const t=(rx*leader.x+rz*leader.z)/(leader.x**2+leader.z**2)
   assert.ok(t>.1&&t<.6)
   assert.ok(Math.hypot(rx-t*leader.x,rz-t*leader.z)<.0001)
   assert.ok(Math.abs(y-leader.y-t*(leader.tip-leader.y))<.0001)
   side++
  }
  roots.add(y.toFixed(2))
  angles.add(Math.atan2(z,x).toFixed(1))
  if(normal.getY(a)<.3)hanging++
  else sloping++
 }
 assert.ok(main>=24&&side===3*main)
 assert.ok(roots.size>24&&angles.size>30)
 assert.ok(hanging>=24&&sloping>=72)
})

test('The transparent needle cutout leaves gaps and preserves the solid trunk at all distances',()=>{
 const material=hillsideFirMaterial()
 assert.equal(material.map,hillsideFirMaterial().map)
 assert.ok(material.vertexColors&&material.alphaTest>0&&material.map.generateMipmaps)
 const {data,width,height}=material.map.image
 const {uv}=hillsideFir().attributes
 const alpha=(x,y)=>data[4*(x+y*width)+3]
 const bark=new Set()
 for(let i=0;i<uv.count;i++){
  if(uv.getX(i)>=.05)continue
  const x=Math.floor(uv.getX(i)*width),y=Math.floor(uv.getY(i)*height)
  assert.equal(alpha(x,y),255)
  bark.add(data[4*(x+y*width)])
 }
 assert.ok(bark.size>6)
 let opaque=0
 for(let x=16;x<width;x++){
  assert.equal(alpha(x,0),0)
  assert.equal(alpha(x,height-1),0)
  for(let y=0;y<height;y++)if(alpha(x,y))opaque++
 }
 assert.ok(opaque>width*height*.25&&opaque<width*height*.6)
})

test('Valley groves grow on the surveyed slopes clear of the lift corridors and buildings',async()=>{
 const {allDombayLines}=await import('../docs/dombay-lifts.js')
 const {arkhyzLines}=await import('../docs/arkhyz-lifts.js')
 const lines=[...allDombayLines(resort.surface),...arkhyzLines(resort.surface)]
 const stations=lines.flatMap(line=>line.ends)
 const frame={part(){},box(){},cyl(){},rod(){},frame(){return this},sign(){}}
 const art={level(){},place(){return frame},geometry(){},identify(){}}
 const {groves,treeNearby}=resortLife(art,new Group(),resort.surface,stations)
 assert.ok(groves.length>0&&groves.length%2===0)
 for(let i=0;i<groves.length;i+=2){
  const x=groves[i],z=groves[i+1]
  assert.ok(treeNearby(x,z))
  assert.equal(resortPlantBlocked(x,z),false)
  assert.equal(roadAt(x,z,14,true),undefined)
  assert.ok(resort.surface(x,z,true)<=1210)
  for(const line of lines){
   const u=x-line.x,v=z-line.z
   const along=u*line.dx+v*line.dz
   if(along>0&&along<line.length)assert.ok(Math.abs(u*line.dz-v*line.dx)>=25)
  }
 }
})

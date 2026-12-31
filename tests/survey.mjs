import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {samples,panorama,googlePanorama,view} from '../docs/survey.js'
import {stationStreet} from '../docs/vokzalnaya.js'
import {studio} from '../docs/studio.js'
import {excludedBays} from '../docs/conflicts.js'
const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url)))
const roads=read('map.json').r,points=samples(roads)
const google=new URL(googlePanorama({x:0,z:0,az:-90}))
assert.equal(google.searchParams.get('viewpoint'),'43.900000,42.720000')
assert.equal(google.searchParams.get('heading'),'-90')
assert.equal(google.searchParams.get('map_action'),'pano')
assert.ok(points.filter(p=>p.id.startsWith("3138-")).every(p=>p.name==="Продолжение улицы Ермолова"))
assert.equal(new Set(points.map(p=>p.id)).size,points.length)
assert.equal(new Set(points.map(p=>p.id.split('-')[0])).size,roads.filter(a=>a[2].length>=4).length)
for(const p of points){
 assert.ok(Number.isFinite(p.x+p.z+p.az))
 assert.ok(view(p).startsWith('./#v3,'))
 const one=new URL(panorama(p)),two=new URL(panorama(p,180))
 const heading=u=>Number(u.searchParams.get('panorama[direction]').split(',')[0])
 assert.equal(Math.abs(heading(one)-heading(two)),180)
 assert.equal(one.searchParams.get('ll'),two.searchParams.get('ll'))
}
const bays=read('parking.json')
for(let i=bays.length-12;i<bays.length;i++)assert.ok(!excludedBays.has(i))
let parts=0
stationStreet(studio(null,{part(g,geo,m){
 assert.ok(m.every(Number.isFinite))
 parts++
},sign(){}}),()=>0)
assert.ok(parts>1000&&parts<3000)
console.log(points.length,'review points,',parts,'street details')
const {forecourtHeight}=await import('../docs/vokzalnaya.js')
for(const [x,z] of bays.slice(-12)){
 const h=forecourtHeight(x,z,0)
 assert.ok(Math.abs(forecourtHeight(x,z+2,0)-h)<.2)
 assert.ok(Math.abs(forecourtHeight(x+1,z,0)-h)<.099)
}
assert.equal(forecourtHeight(900,-90,31),31)
const {totals,queue}=await import('../docs/survey.js')
const records=read('survey-progress.json')
const known=new Set(points.map(p=>p.id))
for(const review of reviewedObjects(records)){
 assert.ok(review.name&&review.note&&review.category)
 assert.equal(new Date(review.at).toISOString(),review.at)
 assert.equal(review.camera.length,5)
 assert.ok(review.camera.every(Number.isFinite))
 assert.ok(objectView(review).startsWith('./#v3,'))
 assert.ok(review.sources.length)
 for(const [label,url] of review.sources){
  assert.ok(label)
  assert.equal(new URL(url).protocol,'https:')
 }
}
for(const [id,status] of Object.entries(records)){
 if(id==='_timestamps'||id==='_evidence'||id==='_objects')continue
 const stamp=records._timestamps[id]
 assert.equal(new Date(stamp.at).toISOString(),stamp.at)
 assert.ok(known.has(id))
 assert.ok(['done','missing'].includes(status))
}
const demo=points.slice(0,3),state={[demo[0].id]:'done',[demo[2].id]:'missing'}
assert.deepEqual(totals(demo,state),{total:3,done:1,missing:1,left:1,remaining:2})
assert.deepEqual(queue(demo,state),[demo[1]])
assert.equal(queue(points,records).length,totals(points,records).left)
assert.deepEqual(queue([],{}),[])

import {pobedyStreet} from '../docs/pobedy.js'
const directions=[], trunks=[], limits=[]
pobedyStreet(studio(null,{
 part(geo,shape,m){
  assert.ok(m.every(Number.isFinite))
  if(geo==='cyl'&&m[5]>8)trunks.push(m.slice(12,15))
 },
 sign(layer,far,x,y,z,angle,width,h,text){
  if(text==='40'){limits.push([x,z]);return}
  assert.ok(Math.cos(angle)<-.9 && z< -845)
  directions.push(text[0])
 }
}),()=>0,roads[10])
assert.equal(trunks.length,72)
assert.equal(limits.length,3)
assert.ok(limits.every(([x,z])=>z< -1245&&z> -1310))
assert.deepEqual(directions,['↑','←','←'])

import {hotelBays} from '../docs/pobedy.js'
import {hotelFront} from '../docs/bristol.js'
const guestCars=hotelBays(roads[10][2])
assert.equal(guestCars.length,17)
for(const [i,[x,z,yaw]] of guestCars.entries()){
 assert.ok(Number.isFinite(x+z+yaw))
 for(const [u,v] of guestCars.slice(i+1))assert.ok(Math.hypot(x-u,z-v)>6.3)
}
const hotelSigns=[]
const hotels=studio(null,{part(g,geo,m){assert.ok(m.every(Number.isFinite))},
 sign(layer,far,x,y,z,a,w,h,text){hotelSigns.push(text)}})
for(const id of [3662,3138])hotelFront(hotels,id,0)
assert.deepEqual(hotelSigns,['Le Bristol','ОТЕЛЬ'])
import {hotelGrade} from '../docs/pobedy.js'
assert.equal(hotelGrade(0,0,23),23)
for(const [x,z] of guestCars){
 const h=hotelGrade(x,z,-65)
 assert.ok(Math.abs(h+75.25)<1)
 assert.ok(Math.abs(hotelGrade(x+1,z,-69)-h)<.03)
}

// Check the full parking rectangles against the carriageway and the
// closest projecting stair/terrace edge, independently of the flight grid.
for(const [x,z,a] of guestCars){
 for(const l of [-2.6,0,2.6])for(const w of [-1,1]){
  const u=x+l*Math.sin(a)+w*Math.cos(a),v=z+l*Math.cos(a)-w*Math.sin(a)
  const path=roads[10][2]
  let i=2
  while(path[i+1]>v)i+=2
  const dx=path[i]-path[i-2],dz=path[i+1]-path[i-1]
  assert.ok(Math.abs((u-path[i])*dz-(v-path[i+1])*dx)/Math.hypot(dx,dz)>6.4)
  for(const [bx,bz,du,dv,reach] of [[-297,-931.5,10,-27,5.85],[-285,-964.5,12,-31,5.5]]){
   assert.ok(((v-bz)*du-(u-bx)*dv)/Math.hypot(du,dv)>reach+.4)
  }
 }
}

import {recordChecks,newestFirst,reviewedObjects,objectView} from '../docs/survey.js'
const history={},older='2026-01-27T10:00:00.000Z',newer='2026-01-28T11:00:00.000Z'
recordChecks(history,'done',[demo[0].id],older)
recordChecks(history,'missing',[demo[1].id],newer)
recordChecks(history,'done',[demo[0].id],newer)
assert.equal(history._timestamps[demo[0].id].at,older)
assert.deepEqual(newestFirst(demo,history),[demo[1],demo[0],demo[2]])
recordChecks(history,'reopen',[demo[1].id])
assert.ok(!history._timestamps[demo[1].id])
assert.deepEqual(totals(demo,history),{total:3,done:1,missing:0,left:2,remaining:2})
history._evidence={[demo[1].id]:{at:newer,note:'Повторно осмотрено'}}
assert.deepEqual(newestFirst(demo,history),[demo[1],demo[0],demo[2]])
assert.ok(queue(demo,history).includes(demo[1]))
for(const [id,evidence] of Object.entries(records._evidence||{})){
 assert.ok(known.has(id))
 assert.equal(new Date(evidence.at).toISOString(),evidence.at)
 assert.ok(evidence.note)
 assert.ok(evidence.sources.length)
 for(const [label,url] of evidence.sources){
  assert.ok(label)
  assert.equal(new URL(url).protocol,'https:')
 }
}

import {mallBays,mallGrade,mallStreet} from '../docs/city-centre.js'
import {crossings} from '../docs/bridges.js'
const mallSlots=mallBays(),spans=crossings(read('map.json'))
assert.equal(mallSlots.length,23)
for(const [x,z] of [[-208,-1017],[-187,-1062]]){
 assert.ok(!spans.some(b=>Math.hypot(b.x-x,b.z-z)<3))
}
const mallSigns=[]
mallStreet(studio(null,{part(g,geo,m){assert.ok(m.every(Number.isFinite))},
 sign(layer,far,x,y,z,a,w,h,text){mallSigns.push(text)}}),(x,z)=>mallGrade(x,z,-78))
assert.equal(mallSigns.filter(s=>s==='P').length,4)
for(const [i,[x,z,yaw,kind]] of mallSlots.entries()){
 const u=((x+240)*27-(z+1027)*63)/Math.hypot(27,63)
 const w=((x+240)*63+(z+1027)*27)/Math.hypot(27,63)
 assert.ok(u>5&&u<51)
 assert.ok(kind?w>17&&w<36:w>7.5&&w<8.5)
 for(const [xx,zz] of mallSlots.slice(i+1))assert.ok(Math.hypot(x-xx,z-zz)>2.85)
 for(const side of [-1,1])for(const end of [-2.6,2.6]){
  const px=x+Math.sin(yaw)*end+Math.cos(yaw)*side,pz=z+Math.cos(yaw)*end-Math.sin(yaw)*side
  assert.ok(Math.abs(mallGrade(px,pz,-80)-mallGrade(x,z,-75))<.08)
  assert.ok(((px+240)*63+(pz+1027)*27)/Math.hypot(27,63)>6.4)
 }
}
import {adjustMallLights} from '../docs/city-centre.js'
const lampSample=[[-220.08,-1055.5,.394,-.919],[0,0,1,0]]
adjustMallLights(lampSample)
assert.ok(lampSample[0][4])
assert.deepEqual(lampSample[1],[0,0,1,0])
for(const [x,z] of mallSlots)assert.ok(Math.hypot(x-lampSample[0][0],z-lampSample[0][1])>3)
import {squareGrade,squareDeck,squareSurface,intersection,roundedFront} from '../docs/liebknecht.js'
const site=studio(null,{part(g,geo,m){assert.ok(m.every(Number.isFinite))},sign(){}})
squareDeck(site)
intersection(site,()=>-78.25)
roundedFront(site,read('city.json').b[5519][5])
const squareAt=(u,w)=>squareSurface(-178+(4*u+10*w)/Math.hypot(4,10),-1171+(-10*u+4*w)/Math.hypot(4,10))
assert.equal(squareAt(16,0),undefined)
assert.equal(squareGrade(0,0,123),123)
let lastY=-78.25
for(let i=0;i<320;i++){
 const y=squareAt(16,16.61+i*.1)
 assert.ok(y>=lastY&&y-lastY<.17)
 lastY=y
}
assert.ok(Math.abs(lastY+76.09)<.001)

import {hallBays,driveDetails,clearDrive,levelHallLot} from '../docs/administration.js'
import {carriageway} from '../docs/crosswalks.js'
driveDetails(site,()=>-81,[[-110.415,-1373.373],[-99.835,-1414.176]])
const forecourtBays=hallBays()
assert.equal(forecourtBays.length,11)
const pavedRoad=carriageway({r:roads})
const grid=new Int16Array(readFileSync(new URL('../docs/elevation.bin',import.meta.url)).buffer)
levelHallLot(grid)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
for(const [i,[x,z,yaw]] of forecourtBays.entries()){
 assert.ok(clearDrive(x,z))
 const dx=Math.sin(yaw),dz=Math.cos(yaw)
 const grade=(lotHeight(x+2*dx,z+2*dz)-lotHeight(x-2*dx,z-2*dz))/4
 assert.ok(Math.abs(grade)<=.1)
 assert.ok(Math.hypot(x+127,z+1390)>8.1)
 for(const [u,v] of forecourtBays.slice(i+1))assert.ok(Math.hypot(x-u,z-v)>2.95)
 for(const f of [-2.5,0,2.5])for(const side of [-1,0,1]){
  const u=x+Math.sin(yaw)*f+Math.cos(yaw)*side,v=z+Math.cos(yaw)*f-Math.sin(yaw)*side
  assert.ok(Math.abs(lotHeight(u,v)-lotHeight(x,z)-grade*f)<=.099)
  assert.ok(!pavedRoad(u,v),`bay ${i} encroaches on road at ${u},${v}`)
 }
}

import {shopFront,shopBays,shopWalk,arcade} from '../docs/pobedy29.js'
shopFront(site,lotHeight)
arcade(site,lotHeight)
const shopMap=read('map.json')
const pavement=shopMap.p.find(([,,a])=>a[4]===-114&&a[5]===-1438&&a[6]===-100)
shopWalk(shopMap)
shopWalk(shopMap)
assert.equal(pavement[2].length,16)
const sidewalk=carriageway({r:[[3.5,'',pavement[2]]]})
const angled=shopBays()
assert.equal(angled.length,8)
for(const [i,[x,z,yaw]] of angled.entries()){
 const dx=Math.sin(yaw),dz=Math.cos(yaw)
 const grade=(lotHeight(x+2*dx,z+2*dz)-lotHeight(x-2*dx,z-2*dz))/4
 assert.ok(Math.abs(grade)<.1)
 for(const [a,b] of angled.slice(i+1))assert.ok(Math.abs((x-a)*dz-(z-b)*dx)>3)
 for(const f of [-2.5,0,2.5])for(const k of [-1,0,1]){
  const u=x+dx*f+dz*k,v=z+dz*f-dx*k
  assert.ok(!pavedRoad(u,v)&&!sidewalk(u,v),`bay ${i} touches road or walk`)
  assert.ok(Math.abs(lotHeight(u,v)-lotHeight(x,z)-grade*f)<.099)
 }
}

import {circusSquare,circusPaving} from '../docs/circus-square.js'
import {roadSign} from '../docs/road-signs.js'
import {Color} from '../docs/three.module.min.js'
const approach=[]
const plate=kind=>{let c;roadSign({part(...a){c=a[7]}},kind,2);return c.getHex()}
const plates=new Map([[plate('limit40'),'40'],[plate('parking'),'P']])
circusSquare(studio(null,{
 part(geo,shape,matrix,colour){
  const text=geo==='roadSign'&&plates.get(new Color(colour).getHex())
  if(text){
   const e=matrix.elements??matrix
   assert.ok(e[10]/Math.hypot(e[8],e[10])>.9)
   approach.push(text)
  }
 },
 sign(){}
}),()=>0)
assert.deepEqual(approach,['40','P'])
assert.ok(circusPaving(-51,-1507))
assert.ok(!circusPaving(-84,-1505))

import {pobedy37} from '../docs/pobedy37.js'
const board=[]
pobedy37(studio(null,{
 part(geo,shape,m){
  assert.ok(m.every(Number.isFinite))
  const offset=Math.cos(-1.317)*(m[14]+1687)-Math.sin(-1.317)*(m[12]+36)
  assert.ok(Math.abs(offset)>6.4,'Keep the carriageway clear')
 },
 sign(layer,far,x,y,z,a,w,h,title){
  board.push(title)
  if(title==='40')assert.ok(Math.cos(a)<-.9)
 }
}),()=>0)
assert.deepEqual(board,['ЦВЕТЫ','ART GIROS','КОФЕ','А','40'])

import {bridgeGrove} from '../docs/pobedy.js'
let crowns=0
bridgeGrove(studio(null,{
 part(layer,shape,m){
  assert.ok(m.every(Number.isFinite))
  const w=.9655*(m[12]-3)+.2605*(m[14]+1837)
  assert.ok(Math.abs(w)>12,'Keep bridge walks clear')
  if(layer==="hedge")crowns++
 }
}),()=>0)
assert.equal(crowns,96)

import {lyceumBays,lyceumPaving,lyceum} from '../docs/lyceum.js'
const schoolBays=lyceumBays()
assert.equal(schoolBays.length,13)
for(const [x,z,a] of schoolBays){
 for(const f of [-2.4,2.4])for(const k of [-1,1])
  assert.ok(lyceumPaving(x+f*Math.sin(a)+k*Math.cos(a),z+f*Math.cos(a)-k*Math.sin(a)))
}
lyceum(studio(null,{
 part(geo,shape,m){assert.ok(m.every(Number.isFinite))},
 sign(){}
}),()=>0)

import {
 essentialSurveyObjects, linkSurveyObjects, matchesSurveyCategory,
 prioritySurveyQueue, surveyCategories, surveyObjectSources
} from '../docs/survey-priority.js'

const anchors=read('survey-objects.json')
import {resortViews,flatResortPins} from '../docs/resortViews.js'
import {register} from '../docs/catalog.js'
import {jinalStreet,paintJinalStreet} from '../docs/jinalStreet.js'
const pins=read('places.json')
flatResortPins(pins)
const catalog=register(read('city.json'),read('places.json'))
for(const [code,name,x,z] of resortViews){
 assert.ok(anchors.some(([title,u,v,category,tier])=>title==='Санаторий «'+name+'»'&&u===x&&v===z&&category==='spa'&&tier===2))
 assert.ok(pins.some(([title,u,v])=>title==='Санаторий «'+name+'»'&&u===x&&v===z))
 const rec=catalog.keys.get(code)
 assert.deepEqual([rec.x,rec.z],[x,z])
}
const wallParts=[]
jinalStreet(studio(null,{part(geo,shape,m){
 assert.ok(m.every(Number.isFinite))
 wallParts.push([m[12],m[14]])
},sign(){}}),()=>0,roads)
assert.ok(wallParts.some(([x,z])=>x>1485&&x<1491&&z> -769&&z< -763))
assert.ok(wallParts.some(([x,z])=>x>1539&&x<1542&&z> -986&&z< -980))
paintJinalStreet({save(){},restore(){},beginPath(){},stroke(){},rotate(){},fillRect(){},
 lineTo(x,z){assert.ok(Number.isFinite(x+z))},translate(x,z){assert.ok(Number.isFinite(x+z))}},roads,true)
import {airViews,airSource,airStatus} from '../docs/survey-air.js'
const aerial=airViews(read('survey-air.json'))
const angles=new Set()
for(const item of aerial){
 assert.ok(item.name&&item.id&&Number.isInteger(item.year))
 const source=airSource(item.source)
 assert.equal(source.panorama,item.panorama)
 assert.equal(source.point,item.point)
 assert.equal(source.direction,item.direction)
 const key=item.panorama+':'+item.direction
 assert.ok(!angles.has(key))
 angles.add(key)
 assert.ok(item.camera.length===5&&item.camera.every(Number.isFinite))
 assert.ok(item.model.startsWith('./#v3,'))
 assert.ok(item.points.every(id=>known.has(id)))
 assert.ok(item.objects.every(name=>anchors.some(([title])=>title===name)))
 assert.ok(['done','fix','pending'].includes(airStatus(item)))
 if(item.review){
  assert.equal(new Date(item.review.at).toISOString(),item.review.at)
  assert.ok(item.review.note)
 }
}
assert.equal(new Set(aerial.map(item=>item.id)).size,aerial.length)
assert.throws(()=>airSource(panorama(points[0])))
assert.throws(()=>airSource(aerial[0].source.replace('yandex.com','example.org')))
assert.equal(airStatus({}),'pending')
assert.equal(surveyObjectSources({name:'Долина роз',x:1456,z:451},aerial)
 .filter(({url})=>new URL(url).searchParams.get('panorama[air]')==='true').length,2)
const categoryIds=new Set(surveyCategories.map(({id})=>id))
assert.ok(anchors.every(([,x,z,category])=>Number.isFinite(x+z)&&categoryIds.has(category)))
const linked=linkSurveyObjects(points,anchors)
const essential=essentialSurveyObjects(anchors,linked,records)
assert.ok(essential.some(object=>object.name==='Главные нарзанные ванны'&&object.roadCount>0))
for(const name of ['Санаторий «Нарзан»','Санаторий «Луч»','Санаторий им. А. М. Горького','Санаторий им. Г. К. Орджоникидзе']){
 assert.ok(essential.some(object=>object.name===name&&object.category==='spa'&&object.source))
}
const waterfalls=essential.find(object=>object.name==='Медовые водопады')
assert.equal(waterfalls.roadCount,0)
assert.ok(surveyObjectSources(waterfalls).some(({url})=>new URL(url).searchParams.get('l')==='sat'))
assert.ok(surveyObjectSources(waterfalls).some(({url})=>new URL(url).pathname.startsWith('/images/')))
const relevant=prioritySurveyQueue(points,records,linked,'essential')
assert.ok(relevant.length>0)
assert.equal(new Set(relevant.map(({id})=>id)).size,relevant.length)
assert.ok(relevant.every(({id})=>!records[id]&&matchesSurveyCategory(linked.get(id),'essential')))
const streets=prioritySurveyQueue(points,records,linked,'roads')
const pending=points.filter(({id})=>!records[id])
assert.equal(streets.length+pending.filter(({id})=>linked.has(id)).length,pending.length)
assert.equal(totals(points,records).left,pending.length)

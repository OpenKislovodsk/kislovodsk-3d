import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {decodeModel} from '../docs/model-library.js'
import {railwayScenery,railwayTraffic,stationPlaza,trip,railRoute,commuterService} from '../docs/railway.js'
import {railElevation,terminalName,isStationQuery} from '../docs/rail-corridor.js'
import {railNorth,railSouth,railStops,railCrossings} from '../docs/rail-data.js'
import {airportTerrain} from '../docs/airport-terrain.js'
import {airportAt,airportGround} from '../docs/airport.js'
import {peaks} from '../docs/kmv.js'
import {runwayPose} from '../docs/kmv-flights.js'
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const lines=JSON.parse(read('map.json')).t
const dem=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 return ((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880
}
const scene=new T.Scene()
const updater=railwayTraffic(T,scene,lines,height)
const local=()=>scene.children.filter(m=>m.name==='Ласточка ЭС1')
const coaches=scene.children.find(m=>m.name==='Пассажирский вагон')
const locomotive=scene.children.find(m=>m.name==='ЭП1М')
const count=cars=>cars.reduce((sum,m)=>sum+m.count,0)
const matrix=(m,i=0)=>Array.from(m.instanceMatrix.array.slice(16*i,16*i+16))
updater(0,44,-200,220,1)
assert.equal(coaches.count,10)
assert.equal(locomotive.count,1)
assert.equal(count(local()),5)
const stationary=matrix(locomotive),initial=matrix(local()[0])
for(const m of scene.children){
 assert.ok(m.count<=m.instanceMatrix.count)
 assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
 assert.ok(m.instanceMatrix.array.every(Number.isFinite))
}
updater(30,44,-200,220,0)
assert.deepEqual(matrix(local()[0]),initial)
updater(52,44,-200,220,0)
assert.notDeepEqual(matrix(local()[0]),initial)
assert.deepEqual(matrix(locomotive),stationary)
updater(85,430,-2530,190,1)
assert.equal(coaches.count,21)
let previous=6
for(let t=0;t<=730;t+=.5){
 const s=trip(t)
 assert.ok(Math.abs(s.offset-previous)<=11)
 assert.ok(s.offset>=6&&s.offset<=6486)
 previous=s.offset
 updater(t,310,-2600,1400,1)
 for(const m of scene.children){
  assert.ok(m.count<=m.instanceMatrix.count)
  assert.ok(m.instanceMatrix.array.every(Number.isFinite))
 }
}
updater(730,44,-200,220,0)
assert.deepEqual(matrix(local()[0]),initial)
const route=railRoute(lines,[55,9],height)
assert.equal(route.point(-1).x,47)
assert.equal(route.point(route.length+2).z,-632)
let parts=0,letters=0
const labels=[]
const art=studio(null,{part(geo,g,m,color){assert.ok(g&&m.every(Number.isFinite));parts++
 if(color==='#c31b26')letters++
},sign(a,b,x,y,z,yaw,w,h,text){labels.push(text)}})
railwayScenery(art,lines,height,height)
stationPlaza(art,height)
assert.ok(parts>1800)
assert.ok(labels.includes('МИНУТКА'))
// Одна надпись из объёмных букв на фасаде у часовой башни.
// Модель GLB и запасная геометрия обязаны совпадать.
const station=decodeModel(Uint8Array.from(read('monuments/station.glb')).buffer)
const red=station.groups.find(g=>g.color.getHexString()==='c31b26')
assert.equal(letters,red.pos.length/3)
assert.equal(letters,43)
for(let i=0;i<red.pos.length;i+=3){
 assert.ok(red.pos[i]+12>80&&red.pos[i]+12<93)
 assert.ok(red.pos[i+2]-210> -147&&red.pos[i+2]-210< -124)
}
console.log('Station square, Minutka, 5-car ES1, 10 stationary coaches with EP1M, 21 parked coaches, 730s cycle passed')

// The old suburban route ended before Podkumok. Check the complete
// timetable in both directions, including the handoff to the regional DEM.
const terrain=airportTerrain(Uint8Array.from(read('airport-relief.bin')).buffer)
for(const [name,x,z,h] of peaks){
 assert.ok(Math.abs(terrain.surface(x,z,true)+880-h)<3,name)
}
for(let seconds=-36;seconds<=38;seconds++){
 const {x,y,z}=runwayPose(seconds,terrain)
 const clearance=y-terrain.surface(x,z,true)
 if(seconds<6)assert.ok(clearance>2.6)
 else assert.ok(Math.abs(clearance-2.7)<.16)
}
const service=commuterService(lines,(x,z)=>railElevation(x,z)??height(x,z)+.46)
assert.ok(service.track.length>64000&&service.track.length<65000)
assert.equal(service.positions.length,railStops.length+3)
assert.equal(railStops.at(-1)[0],'Минеральные Воды')
assert.ok(isStationQuery(terminalName,'вокзал минводы'))
assert.ok(!isStationQuery('Платформа Новопятигорск','станция пятигорск'))
for(const axis of [railNorth,railSouth]){
 for(const [x,z,h] of axis){
  if(z> -7300)continue
  const ground=terrain.surface(x,z,true)
  assert.ok(Number.isFinite(ground)&&ground<h-880+.2)
 }
}
// The two through carriageways meet in plan, but the lower car must not
// jump to the A-157 deck when approaching from the R-217.
const junction=[29098.38,-34615.53]
const upper=airportGround(...junction,terrain,undefined,1,-527)
const lower=airportGround(...junction,terrain,undefined,1,-533)
assert.ok(upper-lower>5&&upper-lower<6)
assert.ok(Math.abs(upper+527)<.5&&Math.abs(lower+533)<.5)
// The slip road crosses the A-157 nearly five metres above the carriageway.
for(let z=-18565;z< -18530;z+=.5){
 for(const x of [7267.4,7268.5,7269.6]){
  const y=airportGround(x,z,terrain)
  assert.ok(Math.abs(y+153.6)<.3,'Carriageway at '+x+', '+z)
 }
}
for(const [x,z] of railCrossings){
 const road=airportAt(x,z,4)
 assert.ok(road&&Math.abs(road.y-railElevation(x,z,8))<.9)
}
for(const outbound of [true,false]){
 const stops=new Set()
 for(let t=0;t<service.duration;t++){
  const state=service.journey(t+(outbound?0:service.duration))
  assert.equal(state.outbound,outbound)
  if(state.stopped)stops.add(state.offset)
  const p=service.track.pose(state.offset+63.23,18)
  assert.ok(Number.isFinite(p.y))
  if(p.z< -7300)assert.ok(Math.abs(p.pitch)<.06)
 }
 const expected=outbound?service.positions.slice(0,-1):service.positions.slice(1).reverse()
 assert.deepEqual([...stops],expected)
}
const arrival=service.track.point(service.positions.at(-1)+63.23)
assert.ok(Math.hypot(arrival.x-33950.4,arrival.z+34737.28)<5)

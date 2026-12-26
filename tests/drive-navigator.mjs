import {arrivalEstimate} from '../docs/drive-navigator.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {trafficRoutes} from '../docs/traffic.js'
import {driveNetwork,guidance} from '../docs/drive-routing.js'
import {road,gumRoad,plateauRoad,khasautRoad,honeyRoad} from '../docs/jily.js'
import {maraRoads} from '../docs/mara.js'
import {resortRoads} from '../docs/resort-roads.js'
import {roadLabels,airportStops,pickup} from '../docs/airport.js'

const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const city=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
const motor=trafficRoutes(map,city,new Map())
const network=driveNetwork(motor,[road,plateauRoad,khasautRoad,honeyRoad,gumRoad,...maraRoads,...resortRoads,...roadLabels])
const station={x:-4,z:-205,yaw:0}
// A route must reach the streets in the town itself, not just its motorway exit.
const airport={x:pickup[0],z:pickup[1]}
const town=id=>{
 const [x,z]=airportStops.find(stop=>stop[0]===id)[5]
 return {x,z}
}
for(const id of [19,20,21,22,23]){
 const centre=town(id)
 assert.ok(network.plan(station,centre)?.offset<2)
 assert.ok(network.plan(centre,airport)?.length>1000)
 assert.ok(network.plan(airport,centre)?.offset<2)
}
for(const [from,to] of [[station,town(20)],[town(20),town(19)],[town(19),airport],[town(16),airport],[town(17),airport]]){
 assert.ok(network.plan(from,to)?.length>100)
 assert.ok(network.plan(to,from)?.length>100)
}
for(const [x,z] of [[-14523,51460],[-22285,21823],[-16874,21992],[-39603,14638],[-87818,67643],[-124627,38383],[29472,-35213]]){
 const path=network.plan(station,{x,z})
 assert.ok(path?.length>10000)
 assert.ok(network.plan({x,z,yaw:0},station))
 for(const edge of path.parts){
  const state=guidance(path,edge.a.x,edge.a.z,Math.atan2(-edge.dx,-edge.dz))
  assert.ok(state.nearest<.1)
 }
 const goal=path.parts.at(-1).b
 assert.ok(guidance(path,goal.x,goal.z,0).arrived)
}

// A grade-separated crossing with no common vertex cannot be a shortcut.
const main={name:'A',one:true,segments:[{x:0,z:0,start:0,end:100,dx:1,dz:0}]}
const crossing={name:'B',segments:[{x:50,z:-100,start:0,end:200,dx:0,dz:1}]}
const test=driveNetwork([main,crossing],[])
assert.equal(test.plan({x:0,z:0,yaw:-Math.PI/2},{x:100,z:0}).length,100)
assert.equal(test.plan({x:100,z:0,yaw:Math.PI/2},{x:0,z:0}),undefined)
assert.equal(test.plan({x:0,z:0,yaw:-Math.PI/2},{x:50,z:100}),undefined)

assert.deepEqual(arrivalEstimate(30000,60,23*60+45),{clock:'00:15',duration:'30 мин'})
assert.equal(arrivalEstimate(0,0,780).clock,'13:00')
assert.equal(arrivalEstimate(110000,60,780).duration,'1 ч 50 мин')

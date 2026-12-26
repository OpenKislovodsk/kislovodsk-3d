import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {airportTerrain} from '../docs/airport-terrain.js'
import {runwayPoint,runwayLength,runwayElevation} from '../docs/kmv-flights.js'
import {beginApproach,canLand,depart,stepApproach} from '../docs/approach.js'
import {top} from '../docs/flight-control.js'

const relief=airportTerrain(Uint8Array.from(readFileSync(new URL('../docs/airport-relief.bin',import.meta.url))).buffer)
const terrain=(x,z)=>relief.surface(x,z,true)
const floor=(x,z)=>terrain(x,z)+8

for(const sign of [1,-1]){
 const runway=sign===1?'12':'30'
 const station=d=>sign===1?d:runwayLength-d
 const heading=sign===1?-2.13:Math.PI-2.13
 test('Runway '+runway+' · capture, flare, braking and takeoff',()=>{
  const p={...runwayPoint(station(-2300),12),y:runwayElevation(station(0))+136}
  assert.ok(canLand(p))
  const f=beginApproach(p,heading,280)
  assert.equal(f.stage,'final')
  let last=f.distance
  for(let i=0;i<1600&&f.stage!=='parked';i++){
   assert.equal(stepApproach(f,p,.05,floor),false)
   assert.ok(f.distance>=last)
   assert.ok(p.y>=terrain(p.x,p.z)+2.5)
   last=f.distance
  }
  assert.equal(f.stage,'parked')
  assert.equal(f.speed,0)
  assert.equal(p.gear,1)
  assert.ok(f.distance>1000&&f.distance<1500)
  const position=runwayPoint(station(f.distance))
  assert.ok(Math.hypot(p.x-position.x,p.z-position.z)<.01)
  depart(f)
  let released=false
  for(let i=0;i<800&&!released;i++)released=stepApproach(f,p,.05,floor)
  assert.ok(released)
  assert.ok(f.distance<runwayLength&&p.y>floor(p.x,p.z)+130)
  assert.equal(p.gear,0)
 })
 test('Runway '+runway+' · high arrival and missed approach',()=>{
  const p={...runwayPoint(station(400),-1600),y:top,vertical:0,avoid:0}
  const f=beginApproach(p,heading,1235)
  assert.equal(f.runway,runway)
  for(let i=0;i<5500&&f.stage==='vector';i++){
   stepApproach(f,p,.085,floor)
   assert.ok(p.y<=top&&p.y>floor(p.x,p.z))
  }
  assert.equal(f.stage,'final')
  for(let i=0;i<1000&&f.distance< -500;i++)stepApproach(f,p,.085,floor)
  const low=p.y
  depart(f)
  let released=false
  for(let i=0;i<400&&!released;i++)released=stepApproach(f,p,.05,floor)
  assert.ok(released&&p.y>low+100&&p.gear===0)
 })
}
test('The landing action is limited to the airport area',()=>{
 assert.ok(!canLand({x:0,z:0}))
 assert.ok(canLand(runwayPoint(1950)))
})

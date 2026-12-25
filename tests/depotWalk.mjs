import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {depotWalk,paintDepot} from '../docs/depotWalk.js'
import {depotLot} from '../docs/depotLot.js'
import {depotEdge} from '../docs/depotEdge.js'
import {spaGate} from '../docs/spaGate.js'
import {stationBays} from '../docs/stationDrive.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
const {r,p}=map
const original=structuredClone(map),bays=stationBays()
let strokes=0
const c={arc(x,z){assert.ok(Number.isFinite(x+z))},save(){},restore(){},beginPath(){},closePath(){},clip(){},fill(){},setLineDash(){},stroke(){strokes++},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
for(const [x,z] of [[93,-101],[210,-130],[249,-350]])paintDepot(c,r,x,z,56,true)
assert.ok(strokes>33)
let parts=0
for(const f of [depotWalk,depotLot,depotEdge,spaGate]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  for(const [x,z,a] of bays){
   const dx=m[12]-x,dz=m[14]-z
   if(m[13]-lotHeight(x,z)>2.7)continue
   const u=dx*Math.sin(a)+dz*Math.cos(a),v=dx*Math.cos(a)-dz*Math.sin(a)
   assert.ok(Math.abs(u)>2.78||Math.abs(v)>1.23,JSON.stringify([f.name,x,z,m[12],m[14]]))
  }
  parts++
 },sign(){}})
 f(art,lotHeight,r,p,city.b)
}
assert.ok(parts>1800)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

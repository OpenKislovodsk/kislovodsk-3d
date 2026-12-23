import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {prepareAviation,aviationWalks,addAviation,aviationStreet,aviationBays} from '../docs/aviation.js'
import {aviaEast} from '../docs/aviaEast.js'
import {aviaBend} from '../docs/aviaBend.js'
import {aviaGarage} from '../docs/aviaGarage.js'
import {trafficRoutes} from '../docs/traffic.js'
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
const original=structuredClone(r[508])
prepareAviation(map,city.b)
assert.deepEqual(r[508],original)
const walks=aviationWalks(map)
assert.deepEqual(walks.r[508][2].slice(-2),[-1153,-44])
const routes=trafficRoutes(map,city,new Map())
const route=routes.find(v=>v.name==='улица Авиации'&&v.segments[0].x===-668)
const end=route.segments.at(-1)
assert.ok(Math.abs(end.x+end.dx*(end.end-end.start)+1153)<.01)
assert.ok(route.paths[0].extra>0)
assert.ok(routes.some(v=>v.name==='улица Авиации'&&v.segments[0].x===-1359))
let parts=0
const bays=aviationBays(r)
const art=studio(null,{part(k,g,m,col,layer){
 assert.ok(m.every(Number.isFinite))
 if(k==='cyl'&&m[5]>2){
  for(const [x,z,yaw] of bays){
   const dx=m[12]-x,dz=m[14]-z
   const u=dx*Math.sin(yaw)+dz*Math.cos(yaw),v=dx*Math.cos(yaw)-dz*Math.sin(yaw)
   assert.ok(Math.abs(u)>2.75||Math.abs(v)>1.3,[layer,x,z,m[12],m[14]])
  }
 }
 parts++
},sign(){}})
for(const f of [aviaEast,aviaBend,aviaGarage,aviationStreet])f(art,lotHeight,r,p,city.b)
assert.ok(parts>7000)
addAviation((a,c,w)=>assert.ok(a.length%2===0&&a.every(Number.isFinite)),r)
console.log({parts,bays:bays.length})

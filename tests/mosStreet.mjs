import {roadLinks} from '../docs/links.js'
import {trafficRoutes,demand} from '../docs/traffic.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {mosStreet,paintMos,mosBays,mosWalks} from '../docs/mosStreet.js'
import {mosRail} from '../docs/mosRail.js'
import {rechEdge} from '../docs/rechEdge.js'
import {mosEdge} from '../docs/mosEdge.js'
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
const original=structuredClone(map),bays=mosBays(r)
assert.ok(bays.length>=10)
const routes=trafficRoutes(map,city,new Map()),link=roadLinks(routes)
const fleet=demand(routes,18,5)
const roads=routes.filter(t=>t.name==='Московская улица')
assert.ok(roads.length)
for(const route of roads)for(const seg of route.segments){
 assert.ok(seg.z<=-1333&&seg.z+seg.dz*(seg.end-seg.start)<=-1333)
}
const paths=mosWalks(map)
assert.equal(paths.r[421][2].at(-1),-1230)
assert.equal(paths.r[876][2].at(-1),-1333)
const lane=routes.find(r=>r.name==='Речной переулок')
for(const [from,to,reverse] of [[roads[0],lane,true],[lane,roads[0],false]]){
 const car=fleet.find(c=>c.seed===from.seed&&c.reverse===reverse)
 assert.equal(link(car)?.seed,to.seed)
}
assert.equal(paths.p.length,p.length+9)
for(const [,n,a] of paths.p.slice(p.length))assert.ok(!n&&a.every(Number.isFinite))
const zebras=JSON.parse(read('scene.js').toString().match(/const zebraSites=(.*)/)[1])
for(const [x,z] of bays){
 for(const [u,v] of zebras)assert.ok(Math.hypot(x-u,z-v)>8,JSON.stringify([x,z,u,v]))
 for(const [u,v] of bays)if(x!==u||z!==v)assert.ok(Math.hypot(x-u,z-v)>2.9)
}
const c={arc(x,z){assert.ok(Number.isFinite(x+z))},fill(){},save(){},restore(){},beginPath(){},setLineDash(){},stroke(){},lineTo(x,z){assert.ok(Number.isFinite(x+z))}}
paintMos(c,r,true,true)
let parts=0
for(const f of [mosRail,rechEdge,mosEdge,mosStreet]){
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
assert.ok(parts>1400)
assert.deepEqual(map,original)
console.log({parts,bays:bays.length})

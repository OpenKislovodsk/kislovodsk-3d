import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {riseBays,risePaths,riseWalks,riseSurface,riseSigns} from '../docs/chkalovRise.js'
import {chkalovSlope} from '../docs/chkalovSlope.js'
import {kuibWall} from '../docs/kuibWall.js'
import {kuibEast} from '../docs/kuibEast.js'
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
const before=structuredClone(r)
risePaths(map)
const walks=riseWalks(map)
assert.deepEqual(r,before)
for(const i of [961,688,796]){
 assert.ok(p[i][2].every(Number.isFinite))
 assert.equal(p[i][2].length%2,0)
 for(let j=2;j<p[i][2].length;j+=2)assert.ok(Math.hypot(p[i][2][j]-p[i][2][j-2],p[i][2][j+1]-p[i][2][j-1])<130)
}
assert.equal(walks.r[1485][1],'')
const bays=riseBays(r)
assert.equal(bays.length,15)
for(const [i,[x,z]] of bays.entries()){
 for(const [u,v] of bays.slice(i+1))assert.ok(Math.hypot(x-u,z-v)>6)
 for(const [u,v] of [[-458,-579],[-409,-820]])assert.ok(Math.hypot(x-u,z-v)>9)
}
let parts=0,windows=0
const art=studio(null,{part(k,g,m,col){
 assert.ok(m.every(Number.isFinite))
 if(col==='#364953'&&m[14]<-577&&m[14]>-599){
  const wall=-451+(-577-m[14])*5/22
  assert.ok(m[12]<wall,'windows face street')
  windows++
 }
 parts++
},sign(){}})
for(const f of [chkalovSlope,kuibWall,kuibEast,riseSigns])f(art,lotHeight,r,p,city.b)
assert.ok(windows>=30&&parts>5000)
let depth=0
const c={save(){depth++},restore(){depth--},lineTo(x,z){assert.ok(Number.isFinite(x+z))},beginPath(){},setLineDash(){},stroke(){}}
for(const real of [true,false])riseSurface(c,r,real)
assert.equal(depth,0)
console.log({parts,windows})

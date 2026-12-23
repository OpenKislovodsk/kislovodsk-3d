import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {parkClimb,parkClimbLane,climbWalks,paintClimb,climbBays,prepareClimb} from '../docs/parkClimb.js'
import {parkCrest,paintParkCrest} from '../docs/parkCrest.js'
import {parkBend} from '../docs/parkBend.js'
import {parkChestnuts} from '../docs/parkChestnuts.js'
import {crossings} from '../docs/bridges.js'
import {replacedBay} from '../docs/parking.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}

const roads=structuredClone(map.r)
prepareClimb(map)
assert.deepEqual(map.r,roads)
const {r,p}=map,original=structuredClone(map)
const walks=climbWalks(map)
const axes=[2129,266,267,2128,268]
for(const i of axes){
 assert.ok(parkClimbLane(i))
 assert.equal(walks.r[i][0],0)
}
assert.equal(walks.p.length,p.length+4)
const bays=climbBays()
assert.equal(bays.length,3)
for(const [x,z,a] of bays){
 const slope=(lotHeight(x+2*Math.sin(a),z+2*Math.cos(a))-lotHeight(x-2*Math.sin(a),z-2*Math.cos(a)))/4
 assert.ok(Math.abs(slope)<.22)
}
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const draw of [paintParkCrest,paintClimb]){
 for(const real of [true,false])draw(c,r,real,real)
 assert.equal(depth,0)
}
const paths=[...axes,2004,69].map(i=>r[i]).concat([p[18],p[61],p[62],p[105],p[213],p[227],walks.p.at(-3)])
let parts=0
for(const f of [parkChestnuts,parkCrest,parkBend,parkClimb]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  for(const u of [-.5,0,.5])for(const v of [-.5,0,.5])for(const w0 of [-.5,0,.5]){
   const X=m[12]+u*m[0]+v*m[4]+w0*m[8],Z=m[14]+u*m[2]+v*m[6]+w0*m[10]
   const y=m[13]+u*m[1]+v*m[5]+w0*m[9]-lotHeight(X,Z)
   if(y<2.35){
    for(const [x,z,a] of bays){
     const u=X-x,v=Z-z
     assert.ok(Math.abs(u*Math.sin(a)+v*Math.cos(a))>2.72||Math.abs(u*Math.cos(a)-v*Math.sin(a))>1.18,JSON.stringify([f.name,X,Z,x,z]))
    }
    for(const [w,,line] of paths){
     for(let j=2;j<line.length;j+=2){
      const dx=line[j]-line[j-2],dz=line[j+1]-line[j-1],x=X-line[j-2],z=Z-line[j-1]
      if(!dx&&!dz)continue
      const t=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)))
      if(Math.hypot(x-t*dx,z-t*dz)>w/2)continue
      assert.fail(JSON.stringify([f.name,m[12],m[14],X,Z,line.slice(0,2),y]))
     }
    }
   }
  }
  parts++
 },sign(){}})
 f(art,lotHeight,r,p,city.b,city.trees)
}
assert.ok(parts>2000)
assert.deepEqual(map,original)
assert.ok(!crossings(map).some(v=>Math.hypot(v.x-1399,v.z-866)<10))
assert.ok(map.p[61][2].includes(1643))
console.log({parts,bays:bays.length})

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {valleyLane,valleyWalks,prepareValley,paintValley,valleyLaneTrees} from '../docs/valleyLane.js'
import {valleySouth,paintValleySouth} from '../docs/valleySouth.js'
import {roseKiosk,paintRoseKiosk} from '../docs/roseKiosk.js'
import {roseBirch} from '../docs/roseBirch.js'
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
prepareValley(map)
assert.deepEqual(map.r,roads)
const {r,p}=map,original=structuredClone(map)
const walks=valleyWalks(map)
const axes=[2724,70,416,925,394,2968]
for(const i of axes){
 assert.ok(valleyLane(i))
 assert.equal(walks.r[i][0],0)
}
assert.equal(walks.p.length,p.length+6)
const parking=JSON.parse(read('parking.json'))
const inTrail=([x,z])=>x>1280&&x<2220&&z>450&&z<828
assert.equal(parking.filter(inTrail).length,13)
const bays=parking.filter((v,i)=>!replacedBay(i)&&inTrail(v))
assert.equal(bays.length,0)
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const draw of [paintRoseKiosk,paintValleySouth,(c,r,real,fine)=>paintValley(c,r,p,real,fine)]){
 for(const real of [true,false])draw(c,r,real,real)
 assert.equal(depth,0)
}
const paths=[...axes,73,819].map(i=>r[i]).concat(walks.p.slice(-2))
let parts=0
for(const f of [valleySouth,valleyLaneTrees,roseKiosk,roseBirch]){
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  for(const u of [-.5,0,.5])for(const v of [-.5,0,.5])for(const w0 of [-.5,0,.5]){
   const X=m[12]+u*m[0]+v*m[4]+w0*m[8],Z=m[14]+u*m[2]+v*m[6]+w0*m[10]
   const y=m[13]+u*m[1]+v*m[5]+w0*m[9]-lotHeight(X,Z)
   if(y<2.35){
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
assert.ok(!crossings(map).some(v=>Math.hypot(v.x-1402,v.z-762)<10))
assert.ok(map.p[150][2].includes(1429))
console.log({parts,bays:bays.length})

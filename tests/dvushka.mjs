import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {fitnessLane,prepareFitness,addFitness,fitnessWalks,meadow,gateBays,trailFurniture} from '../docs/dvushka.js'
import {ropeGrove} from '../docs/ropeGrove.js'
import {parkBarrier} from '../docs/parkBarrier.js'
import {dvushkaPines} from '../docs/dvushkaPines.js'
import {volBays} from '../docs/volodarsky.js'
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
prepareFitness(map,city.b)
assert.equal(city.b[15490][5][0],567.7)
assert.ok(meadow(695,505)&&!meadow(698,571))
const routes=fitnessWalks(map)
assert.equal(routes.p.length,p.length+2)
const bands=[]
addFitness((a,c,w)=>{
 assert.ok(a.length%2===0&&a.every(Number.isFinite))
 if(w===4.2)bands.push(a)
},r)
assert.equal(bands.length,2)
function distance(x,z){
 let d=Infinity
 for(const a of bands)for(let i=0;i+3<a.length;i+=2){
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],u=x-a[i],v=z-a[i+1]
  const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz)))
  d=Math.min(d,Math.hypot(u-dx*t,v-dz*t))
 }
 return d
}
for(const [id,[w,,a]] of r.entries())if(fitnessLane(id)){
 assert.equal(w,4.2)
 assert.equal(routes.r[id][0],0)
 assert.ok(!city.lines.some(([,line])=>line.join()===a.join()))
 for(let i=0;i<a.length-2;i+=2){
  if(id===1075&&a[i]<580)continue
  assert.ok(distance(a[i],a[i+1])<.01)
 }
}
for(const [,,a] of routes.p.slice(-2)){
 for(let i=0;i<a.length;i+=2)assert.ok(distance(a[i],a[i+1])<1)
}
const prior=JSON.parse(read('parking.json')).concat(volBays(r))
for(const bay of gateBays()){
 const [x,z]=bay
 assert.ok(distance(x,z)>5)
 assert.ok(prior.every(([a,b])=>Math.hypot(a-x,b-z)>3))
 prior.push(bay)
}
let parts=0,trunks=0,source=''
const art=studio(null,{part(k,g,m,col,layer){
 assert.ok(m.every(Number.isFinite))
 const x=m[12],z=m[14]
 if(k==='cyl'&&m[5]>2||source==='ropeGrove'){
  assert.ok(distance(x,z)>2.1,[source,k,x,z])
  if(layer==='trees'&&k==='cyl'&&m[5]>2)trunks++
 }
 parts++
},sign(){}})
for(const f of [dvushkaPines,ropeGrove,parkBarrier,trailFurniture]){
 source=f.name
 const before=parts
 f(art,lotHeight,r,p,city.b)
 assert.ok(parts-before>50)
}
assert.ok(trunks>300)
console.log({parts,trunks})

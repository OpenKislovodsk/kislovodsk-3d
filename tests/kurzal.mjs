import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guidedBus} from '../docs/walk.js'
import {studio} from '../docs/studio.js'
import {terrainSurface} from '../docs/clearance.js'
import {kurzalBridge,kurzalDecks,kurzalCourt,kurzalWalks} from '../docs/kurzal.js'

const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const {r,p}=JSON.parse(read('map.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 return ((1-t)*(grid[i]*(1-s)+grid[i+1]*s)+t*(grid[i+801]*(1-s)+grid[i+802]*s))/10-880
}
const ground=(x,z)=>terrainSurface(height,x,z)+.05
const art=studio(null,{part(k,g,m){assert.ok(g&&m.every(Number.isFinite))},sign(){}})
const bridge=kurzalBridge(art,height,r),decks=kurzalDecks(height,r)
const [x,z,X,Z]=p[469][2],L=Math.hypot(X-x,Z-z),dx=(X-x)/L,dz=(Z-z)/L
let previous
for(let i=0;i<=160;i++){
 const t=i*L/160,u=x+t*dx,v=z+t*dz
 const center=decks.at(u,v)
 assert.ok(center.walk)
 assert.equal(bridge.y(u,v),center.y)
 if(i>0)assert.ok(Math.abs(center.y-previous)<.44*L/160)
 previous=center.y
 for(const s of [-1,1]){
  assert.ok(decks.at(u+s*dz,v-s*dx).walk)
  assert.equal(decks.at(u+s*dz*1.32,v-s*dx*1.32).walk,false)
  assert.equal(decks.at(u+s*dz*2.4,v-s*dx*2.4),undefined)
 }
}
for(const point of [bridge.points[0],bridge.points.at(-1)])
 assert.ok(Math.abs(decks.at(...point).y-ground(...point))<.001)
assert.ok(decks.underpass(-70.2,-283.4))
assert.ok(!decks.underpass(-65,-307))
// The driver starting on the straight section must follow the bend instead
// of continuing along the initial tangent into the bridge support.
const segments=[]
let len=0
for(const [x,z,X,Z] of [[-146,-330,-89,-291],[-89,-291,-73,-284],[-73,-284,-58,-281],[-58,-281,-39,-276]]){
 const distance=Math.hypot(X-x,Z-z)
 segments.push({x,z,dx:(X-x)/distance,dz:(Z-z)/distance,start:len,end:len+distance})
 len+=distance
}
const guide={route:{segments,len},sign:1,lane:1.625,along:30}
let reached=false
for(let i=0;i<300;i++){
 const pose=guidedBus(guide,.2,16.698)
 guide.along=pose.along
 if(decks.at(pose.X,pose.Z)){
  assert.ok(decks.underpass(pose.X,pose.Z))
  reached=true
 }
}
assert.ok(reached)
const center=decks.at(-70.2,-283.4)
assert.ok(center.y-ground(-70.2,-283.4)>5.35)
assert.equal(decks.at(-52,-274),undefined)
kurzalCourt(art,height,r,p)
assert.equal(art.seats.length,8)
for(const walk of kurzalWalks()){
 assert.ok(walk.points.length>=2)
 const [a,b]=walk.points[0]
 assert.ok(Math.hypot(a+106,b+214)>8)
 for(let i=1;i<walk.points.length;i++){
  const [x,z]=walk.points[i-1],[X,Z]=walk.points[i]
  assert.ok(Math.abs(ground(X,Z)-ground(x,z))<.44*Math.hypot(X-x,Z-z))
 }
}
console.log('Kursaal courtyard, approaches, footbridge grade, railings and road clearance checked')

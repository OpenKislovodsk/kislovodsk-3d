import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {alignParkCrossings,alignKislovodskayaBridgePaths,buildBridges,postOfficeJunction} from '../docs/bridges.js'
import {clearance} from '../docs/clearance.js'
import {riverBarrier} from '../docs/riverbanks.js'
import {walk} from '../docs/walk.js'
import {terrenkurPathMatches,terrenkurWalkPaths} from '../docs/terrenkur.js'

const load=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const map=JSON.parse(load('map.json')),city=JSON.parse(load('city.json'))
postOfficeJunction(map,city)
for(const id of [4,12,1399,1470,1473]){
 const line=map.r[id][2]
 assert.equal(city.lines.find(([,a])=>a.join()===line.join())[0],1)
 if(id===4||id===1470)for(let i=0;i<line.length&&line[i+1]<=-580;i+=2){
  assert.ok(Math.abs(line[i]+346+(line[i+1]+657)*30/77)<.001)
 }
}
const kislovodskayaWalks=map.p.filter(([, ,a])=>['1412,-1863,1417,-1926','1392,-1865,1397,-1927'].includes(a.join()))
assert.equal(kislovodskayaWalks.length,2)
alignKislovodskayaBridgePaths(map)
alignParkCrossings(map)
const scene=new T.Scene(),art=studio(scene),dem=new Int16Array(load('elevation.bin').buffer)
const height=(x,z)=>dem[Math.round(x/20)+400+(450+Math.round(z/20))*801]/10-880
const decks=buildBridges(scene,art,map,height)
art.finish()
assert.ok(decks.spans.filter(b=>b.road).length>=50)
assert.equal(decks.spans.filter(b=>b.special).length,1)
assert.ok(decks.mesh.geometry.attributes.position.array.every(Number.isFinite))
// Both previously independent footways use the raised sidewalks on the road bridge.
const pobeda=decks.spans.filter(b=>Math.hypot(b.x-11.4,b.z+1868.1)<18)
assert.equal(pobeda.length,1)
assert.ok(pobeda[0].road)
for(const [x,z] of [[5.18,-1877.75],[16.63,-1859.99]]){
 assert.equal(decks.at(x,z),pobeda[0])
 assert.equal(decks.passage(x,z),true)
 assert.ok(Math.abs(decks.deck(x,z)-decks.deck(x,z,true)-.12)<1e-6)
}
// Belaya crosses diagonally under both sidewalks and the carriageway.
const belaya=decks.spans.filter(b=>Math.hypot(b.x-65,b.z+2072)<18)
assert.equal(belaya.length,1)
const [north]=belaya
assert.ok(north.road&&north.belaya)
assert.ok(Math.abs(north.width-2*north.walk-map.r[1001][0])<1e-6)
for(const id of [762,763]){
 const [x0,z0,x1,z1]=map.p[id][2]
 let samples=0
 for(let i=0;i<=32;i++){
  const x=x0+(x1-x0)*i/32,z=z0+(z1-z0)*i/32
  if(Math.abs((x-north.x)*north.dx+(z-north.z)*north.dz)>north.half)continue
  samples++
  assert.equal(decks.at(x,z),north)
  assert.equal(decks.passage(x,z),true)
  assert.ok(Math.abs(decks.deck(x,z)-decks.deck(x,z,true)-.12)<1e-6)
 }
 assert.ok(samples>=26)
}
for(const side of [-1,1]){
 const w=side*(north.width/2-.16)
 assert.equal(decks.passage(north.x-north.dz*w,north.z+north.dx*w),false)
}
assert.equal(decks.deck(north.x,north.z),decks.deck(north.x,north.z,true))
const streams=riverBarrier(map.w,JSON.parse(load('honey-sites.json')).rivers)
const ground=clearance(scene,[],{site:new T.Group()},new T.Mesh(new T.BoxGeometry()),height,decks,[],null,streams)
// No wading, even when a jump starts on the bank. A bridge with the
// same river under it stays open, while its handrail stays solid.
for(const [x,z] of [[-195,290],[-342,51],[59,818]]){
 assert.ok(streams(x,z))
 assert.ok(ground.blocked(x,z))
 assert.ok(ground.blocked(x,z,true))
}
assert.ok(streams(59,822)&&!ground.blocked(59,822))
let view={X:49,Z:810,yaw:0,pitch:0}
const walker=walk({blocked:ground.blocked,terrain:ground.ground,camera:{read:()=>view,write:v=>{view=v}}})
assert.ok(walker.enter())
walker.jump()
walker.move({forward:0,right:10,turn:0,tilt:0,sprint:true})
assert.ok(view.X<58&&!streams(view.X,view.Z))
view={X:59,Z:810,yaw:0,pitch:0}
assert.ok(walker.enter())
assert.ok(!streams(view.X,view.Z))
// Every marked crossing must use the actual deck, including curved
// approaches and the small streams on the upper tourist trail.
const routes=terrenkurPathMatches(terrenkurWalkPaths(map)).byRoute
for(const [id,{solid}] of routes){
 for(const {x,z,X,Z} of solid){
  const n=Math.ceil(Math.hypot(X-x,Z-z)*4)
  for(let i=0;i<=n;i++){
   const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
   if(streams(u,v))assert.ok(decks.passage(u,v),id+' river crossing at '+[u,v])
  }
 }
}
for(const b of decks.spans){
 assert.ok(Number.isFinite(decks.deck(b.x,b.z)))
 assert.equal(ground.blocked(b.x,b.z),false)
}
for(let i=0;i<=120;i++){
 const x=50+i*.1
 assert.ok(!ground.blocked(x,822))
 assert.ok(Math.abs(ground.ground(x,822)-ground.ground(x-.1,822))<.25,String(x))
}
assert.ok(ground.blocked(57,823))
assert.ok(ground.ground(57,822)>height(57,822)+1)
// Continue off the deck onto the far landing and either mapped bank walk.
for(let i=0;i<=12;i++){
 const x=62+i*.2
 assert.equal(ground.blocked(x,822),false,`East landing at ${x}`)
 assert.ok(Math.abs(ground.ground(x,822)-ground.ground(x-.2,822))<.15)
}
for(const side of [-1,1])for(let i=1;i<=8;i++){
 const x=62+.1*i,z=822+side*.5*i
 assert.equal(ground.blocked(x,z),false,`Far bank walk at ${x}, ${z}`)
}
console.log('Straight through lane, one-way approaches,',decks.spans.length,'crossings, footbridge steps and handrails passed')

// Four previously separate strips now cross the Podkumok on the same deck.
const shared=decks.spans.filter(b=>Math.hypot(b.x-745.9,b.z+4680)<20)
assert.equal(shared.length,1)
const [river]=shared
assert.ok(river.podkumok&&river.road)
for(const s of [-52,-25,0,25,52])for(const w of [-10,-4,0,4,10]){
 const x=river.x+s*river.dx-w*river.dz,z=river.z+s*river.dz+w*river.dx
 assert.equal(decks.at(x,z),river)
 assert.ok(Math.abs(decks.deck(x,z)-decks.deck(x,z,true)-(Math.abs(w)>8?.12:0))<1e-6)
}
import {gate161,paintGate161} from '../docs/gate161.js'
import {chapel163,paintChapel163} from '../docs/chapel163.js'
import {palace140,paintPalace140} from '../docs/palace140.js'
import {entry,paintEntry} from '../docs/podkumok.js'
const welcome=[]
const recorder=studio(null,{
 part(g,shape,m){assert.ok(m.every(Number.isFinite))},
 sign(layer,far,x,y,z,a,w,h,label){
  assert.ok(Number.isFinite(x+y+z+a+w+h))
  welcome.push(label)
 }
})
for(const build of [entry,gate161,chapel163,palace140])build(recorder,height)
for(const label of ['р. ПОДКУМОК','ДВОРЕЦ ТОРЖЕСТВ','ПОЛИЦИЯ','КИСЛОВОДСК','СЧАСТЛИВОГО ПУТИ!'])assert.ok(welcome.includes(label))
let saves=0
const paint=new Proxy({save(){saves++},restore(){saves--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const fn of [paintEntry,paintGate161,paintChapel163,paintPalace140]){
 fn(paint)
 assert.equal(saves,0)
}
import {carriageway,crosswalks} from '../docs/crosswalks.js'
const onRoad=carriageway(map)
for(const [x,z] of [[716,-4529],[745.9,-4680],[760,-4759],[770,-4810]])assert.ok(onRoad(x,z))
for(const [x,z] of [[735,-4675],[755,-4678]])assert.ok(!onRoad(x,z))
const stripes=JSON.parse(load('scene.js').toString().match(/const zebraSites=(.*)/)[1])
const route=crosswalks({signals:[]},stripes,onRoad,{blocked:()=>false,ground:()=>0})
assert.equal(route.filter(w=>w.x===716&&w.z===-4529).length,1)
// Kirova's three road axes and the two footpaths share one river deck.
const k=decks.at(-301,-590)
assert.ok(k.kirov)
for(const [x,z,walking] of [[-302,-582.5,false],[-301,-590,false],[-300,-599.5,false],[-303,-570.5,true],[-299,-609.4,true]]){
 assert.equal(decks.at(x,z),k)
 assert.ok(decks.passage(x,z))
 assert.ok(Math.abs(decks.deck(x,z)-decks.deck(x,z,true)-(walking?.12:0))<1e-5)
}


// The sidewalks and road over the Belaya share one deck on Kislovodskaya.
const kislovodskaya=decks.spans.filter(b=>Math.hypot(b.x-1403.60,b.z+1884.20)<15)
assert.equal(kislovodskaya.length,1)
const [bridge]=kislovodskaya
assert.ok(bridge.road&&bridge.kislovodskaya)
assert.equal(decks.deck(bridge.x,bridge.z),decks.deck(bridge.x,bridge.z,true))
for(const [, ,a] of kislovodskayaWalks){
 const [,,x0,z0,x1,z1]=a
 assert.equal(a.length,8)
 for(const t of [.01,.25,.5,.75,.99]){
  const x=x0+(x1-x0)*t,z=z0+(z1-z0)*t
  assert.equal(decks.at(x,z),bridge)
  assert.equal(decks.passage(x,z),true)
  assert.ok(Math.abs(decks.deck(x,z)-decks.deck(x,z,true)-.12)<1e-6)
 }
}

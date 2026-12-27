import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {groundWalls} from '../docs/ground-walls.js'
import {studio} from '../docs/studio.js'
import {yanovsky,yanBays,paintYan} from '../docs/yanovsky.js'
import {yanHotel} from '../docs/yanHotel.js'
import {shaumNorth} from '../docs/shaumNorth.js'
import {shaumSouth} from '../docs/shaumSouth.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8')
import {yanChannel} from '../docs/yanovsky.js'
import {birchChannel} from '../docs/birchWalk.js'
import {crossings as bridges} from '../docs/bridges.js'
const map=JSON.parse(read('map.json'))
const buildings=groundWalls(JSON.parse(read('city.json')).b,[],undefined,5)
const {r}=map
birchChannel(map)
yanChannel(map)
assert.equal(bridges(map).filter(b=>b.road&&Math.hypot(b.x+452,b.z-90)<5).length,1)
const crossings=JSON.parse(read('scene.js').match(/const zebraSites=(.*)/)[1])
const bays=yanBays(),prior=JSON.parse(read('parking.json'))
for(const [i,[x,z,a]] of bays.entries()){
 assert.ok([x,z,a].every(Number.isFinite))
 for(const [u,v] of prior.concat(bays.slice(0,i)))assert.ok(Math.hypot(u-x,v-z)>2.8)
 for(const [u,v] of crossings)assert.ok(Math.hypot(u-x,v-z)>8)
}
let depth=0,count=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const real of [true,false])paintYan(c,r,real)
assert.equal(depth,0)
const art=studio(null,{part(k,g,m){
 assert.ok(g&&m.every(Number.isFinite))
 if(k==='cyl'&&m[5]>2){
  const x=m[12],z=m[14]
  for(const [u,v,yaw] of bays){
   const along=(x-u)*Math.sin(yaw)+(z-v)*Math.cos(yaw)
   const across=(x-u)*Math.cos(yaw)-(z-v)*Math.sin(yaw)
   if(Math.abs(along)<2.55&&Math.abs(across)<1.25)assert.fail('Pole inside Yanovsky and Shaumyana parking bay')
  }
  for(const i of [505,506,507,1223,1224,2964,289]){
   const [width,,a]=r[i]
   for(let j=0;j+3<a.length;j+=2){
    const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],u=x-a[j],v=z-a[j+1]
    const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz)))
    if(Math.hypot(u-t*dx,v-t*dz)<width/2)assert.fail('Pole inside Yanovsky and Shaumyana carriageway at '+x+','+z)
   }
  }
 }
 count++
},sign(){}})
// The chestnut crowns extend almost five metres from their trunks.
const trees=studio(null,{
 part(geo,shape,m){
  const x=m[12],z=m[14]
  if(geo==='cyl'&&m[5]===6.4&&z>=125&&z<180)assert.ok(!buildings(x,z),[x,z].join())
 },
 sign(){}
})
yanovsky(trees,()=>0)
const h=(x,z)=>.015*x+.07*z
for(const build of [yanHotel,shaumNorth,shaumSouth,yanovsky]){
 const before=count
 build(art,h,r)
 assert.ok(count-before>(build===yanovsky?40:250))
}
console.log(count,'parts checked on Yanovsky and Shaumyana;',bays.length,'new parking spaces')

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {herzen,herzenBays,paintHerzen} from '../docs/herzen.js'
import {herzenWest} from '../docs/herzenWest.js'
import {herzenMiddle} from '../docs/herzenMiddle.js'
import {herzenEast} from '../docs/herzenEast.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8')
const {r}=JSON.parse(read('map.json'))
const crossings=JSON.parse(read('scene.js').match(/const zebraSites=(.*)/)[1])
const bays=herzenBays(),prior=JSON.parse(read('parking.json'))
for(const [i,[x,z,a]] of bays.entries()){
 assert.ok([x,z,a].every(Number.isFinite))
 for(const [u,v] of prior.concat(bays.slice(0,i)))assert.ok(Math.hypot(u-x,v-z)>2.8)
 for(const [u,v] of crossings)assert.ok(Math.hypot(u-x,v-z)>8)
}
let depth=0,count=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const real of [true,false])paintHerzen(c,r,real)
assert.equal(depth,0)
const art=studio(null,{part(k,g,m){
 assert.ok(g&&m.every(Number.isFinite))
 if(k==='cyl'&&m[5]>2){
  const x=m[12],z=m[14]
  for(const [u,v,yaw] of bays){
   const along=(x-u)*Math.sin(yaw)+(z-v)*Math.cos(yaw)
   const across=(x-u)*Math.cos(yaw)-(z-v)*Math.sin(yaw)
   if(Math.abs(along)<2.55&&Math.abs(across)<1.25)assert.fail('Pole inside Herzen parking bay')
  }
  for(const i of [3,783,782,83]){
   const [width,,a]=r[i]
   for(let j=0;j+3<a.length;j+=2){
    const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],u=x-a[j],v=z-a[j+1]
    const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz)))
    if(Math.hypot(u-t*dx,v-t*dz)<width/2)assert.fail('Pole inside Herzen carriageway')
   }
  }
 }
 count++
},sign(){}})
const h=(x,z)=>.015*x+.07*z
for(const build of [herzenWest,herzenMiddle,herzenEast,herzen]){
 const before=count
 build(art,h,r)
 assert.ok(count-before>(build===herzen?40:1000))
}
console.log(count,'parts checked on Herzen;',bays.length,'new parking spaces')

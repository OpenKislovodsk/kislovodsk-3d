import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {museumSigns,museumBays,walkingMap,paintMuseum} from '../docs/museumWalk.js'
import {semashko} from '../docs/semashko.js'
import {khmel} from '../docs/khmel.js'
import {shalStreet} from '../docs/shalStreet.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8')
const {r}=JSON.parse(read('map.json'))
const crossings=JSON.parse(read('scene.js').match(/const zebraSites=(.*)/)[1])
const bays=museumBays(),prior=JSON.parse(read('parking.json'))
for(const [i,[x,z,a]] of bays.entries()){
 assert.ok([x,z,a].every(Number.isFinite))
 for(const [u,v] of prior.concat(bays.slice(0,i)))assert.ok(Math.hypot(u-x,v-z)>2.8)
 for(const [u,v] of crossings)assert.ok(Math.hypot(u-x,v-z)>8)
}
let count=0
const art=studio(null,{part(k,g,m){
 assert.ok(g&&m.every(Number.isFinite))
 if(k==='cyl'&&m[5]>2){
  const x=m[12],z=m[14]
  for(const [u,v,yaw] of bays){
   const along=(x-u)*Math.sin(yaw)+(z-v)*Math.cos(yaw)
   const across=(x-u)*Math.cos(yaw)-(z-v)*Math.sin(yaw)
   if(Math.abs(along)<2.55&&Math.abs(across)<1.25)assert.fail('Pole inside museum district parking bay '+[x,z,u,v])
  }
  for(const i of [404,3043,3054,3051]){
   const [width,,a]=r[i]
   for(let j=0;j+3<a.length;j+=2){
    const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],u=x-a[j],v=z-a[j+1]
    const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz)))
    if(Math.hypot(u-t*dx,v-t*dz)<width/2)assert.fail('Pole inside museum district carriageway at '+x+','+z)
   }
  }
 }
 count++
},sign(){}})
const h=(x,z)=>.015*x+.07*z
for(const build of [semashko,khmel,shalStreet,museumSigns]){
 const before=count
 build(art,h,r)
 assert.ok(count-before>(build===museumSigns?40:250))
}
console.log(count,'parts checked on museum district;',bays.length,'new parking spaces')
import {trafficRoutes} from '../docs/traffic.js'
import {carriageway} from '../docs/crosswalks.js'
const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const streets=new Map(r.map(([w,name,path],i)=>[path.join(),{w,walk:tags[i]?.[3]}]))
const routes=trafficRoutes({r},JSON.parse(read('city.json')),streets)
assert.ok(!routes.some(t=>t.segments.some(s=>s.x===254&&s.z===-180)))
const map=walkingMap({r,p:[]})
assert.equal(map.p[0][2],r[771][2])
assert.equal(r[771][0],5.5)
assert.equal(carriageway(map)(244,-166),false)
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.every(Number.isFinite)))})
for(const fine of [true,false])paintMuseum(c,r,true,fine)
assert.equal(depth,0)

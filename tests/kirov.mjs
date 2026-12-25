import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {kirovBays,kirovPaths,paintKirov,kirovStreet} from '../docs/kirov.js'
import {kirovFront} from '../docs/kirovFront.js'
import {kirovArch} from '../docs/kirovArch.js'
import {shalGrove} from '../docs/shalGrove.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8')
const map=JSON.parse(read('map.json')),{r}=map
const crossings=JSON.parse(read('scene.js').match(/const zebraSites=(.*)/)[1])
const bays=kirovBays(r),prior=JSON.parse(read('parking.json'))
const buildings=JSON.parse(read('city.json')).b.map(b=>b[5]).filter(a=>a.some((x,i)=>!(i%2)&&x>-345&&x<24&&a[i+1]<-375&&a[i+1]>-755))
function outside(x,z){
 for(const a of buildings){
  let inside=false
  for(let i=0;i+3<a.length;i+=2){
   const u=a[i],v=a[i+1],s=a[i+2],t=a[i+3]
   if((v>z)!==(t>z)&&x<u+(s-u)*(z-v)/(t-v))inside=!inside
  }
  assert.ok(!inside,'Inside footprint '+[x,z,a[0],a[1]])
 }
}
function clear(x,z){
 for(const i of [397,532,518,2277,1475,1477,1478,1479,913,1433,2266,2492,2491,1476]){
  const [width,,a]=r[i]
  for(let j=0;j+3<a.length;j+=2){
   const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],u=x-a[j],v=z-a[j+1]
   if(!dx&&!dz)continue
   const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz)))
   assert.ok(Math.hypot(u-t*dx,v-t*dz)>=width/2,'In road '+[i,x,z])
  }
 }
}
for(const [i,[x,z,a]] of bays.entries()){
 for(const [u,v] of prior.concat(bays.slice(0,i)))assert.ok(Math.hypot(u-x,v-z)>2.8)
 for(const [u,v] of crossings)assert.ok(Math.hypot(u-x,v-z)>8)
 for(const l of [-2.4,0,2.4])for(const w of [-1,1]){
  const u=x+l*Math.sin(a)+w*Math.cos(a),v=z+l*Math.cos(a)-w*Math.sin(a)
  clear(u,v);outside(u,v)
 }
}
let count=0
const art=studio(null,{part(k,g,m){
 assert.ok(g&&m.every(Number.isFinite))
 if(k==='cyl'&&m[5]>2){
  const x=m[12],z=m[14]
  clear(x,z);outside(x,z)
  for(const [u,v,yaw] of bays){
   const along=(x-u)*Math.sin(yaw)+(z-v)*Math.cos(yaw)
   const across=(x-u)*Math.cos(yaw)-(z-v)*Math.sin(yaw)
   if(Math.abs(along)<2.55&&Math.abs(across)<1.25)assert.fail('Pole in bay '+[x,z,u,v])
  }
 }
 count++
},sign(){}})
const h=(x,z)=>.035*x+.065*z
for(const build of [kirovStreet,kirovArch,kirovFront,shalGrove]){
 const before=count
 build(art,h,r)
 assert.ok(count-before>100)
}
const paths=kirovPaths(map)
assert.equal(paths.r[397][1],'')
assert.equal(r[397][1],'улица Кирова')
assert.notEqual(paths.p[479],map.p[479])
assert.deepEqual(paths.p[479][2].slice(-2),map.p[479][2].slice(-2))
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--},setLineDash(){}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.every(Number.isFinite)))})
for(const fine of [true,false])paintKirov(c,r,true,fine)
assert.equal(depth,0)
console.log(count,'Kirova parts and',bays.length,'parking spaces checked')

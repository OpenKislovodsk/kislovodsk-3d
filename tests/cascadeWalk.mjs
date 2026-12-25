import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {cascadeBays,cascadePaths,paintCascade,cascadeSigns} from '../docs/cascadeWalk.js'
import {leninSouth} from '../docs/leninSouth.js'
import {solzhenitsyn} from '../docs/solzhenitsyn.js'
import {dzerzhinsky} from '../docs/dzerzhinsky.js'
import {landau} from '../docs/landau.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8')
const map=JSON.parse(read('map.json')),{r}=map
const crossings=JSON.parse(read('scene.js').match(/const zebraSites=(.*)/)[1])
const bays=cascadeBays(r),prior=JSON.parse(read('parking.json'))
const buildings=JSON.parse(read('city.json')).b.map(b=>b[5]).filter(a=>a.some((x,i)=>!(i%2)&&x>300&&x<700&&a[i+1]<-70&&a[i+1]>-450))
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
 for(const i of [3041,784,1757,182,1015,3091,3093,2582,1688,3042]){
  const [width,,a]=r[i]
  for(let j=0;j+3<a.length;j+=2){
   const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],u=x-a[j],v=z-a[j+1]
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
for(const build of [leninSouth,solzhenitsyn,dzerzhinsky,cascadeSigns]){
 const before=count
 build(art,h,r)
 assert.ok(count-before>100)
}
const before=count
landau(art.place(635,h(635,-207),-207))
assert.ok(count-before>260)
const paths=cascadePaths(map)
assert.equal(paths.r[3041][1],'')
assert.equal(r[3041][1],'улица Александра Солженицына')
assert.notEqual(paths.p[2409],map.p[2409])
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--},setLineDash(){}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.every(Number.isFinite)))})
for(const fine of [true,false])paintCascade(c,r,true,fine)
assert.equal(depth,0)
console.log(count,'cascade parts and',bays.length,'parking spaces checked')

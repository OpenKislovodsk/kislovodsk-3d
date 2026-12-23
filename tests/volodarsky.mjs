import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {volBays,volPaths,volEast,paintVol} from '../docs/volodarsky.js'
import {dzSouth} from '../docs/dzSouth.js'
import {volBend} from '../docs/volBend.js'
import {volNorth} from '../docs/volNorth.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8')
const map=JSON.parse(read('map.json')),{r}=map
const crossings=JSON.parse(read('scene.js').match(/const zebraSites=(.*)/)[1])
const bays=volBays(r),prior=JSON.parse(read('parking.json'))
const buildings=JSON.parse(read('city.json')).b.map(b=>b[5]).filter(a=>a.some((x,i)=>!(i%2)&&x>288&&x<687&&a[i+1]<275&&a[i+1]>-150))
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
 for(const i of [67,156,1679,3064,3067,3068,1075,1822,1823,1824,2131,1119,1087,1219]){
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
for(const build of [volNorth,volBend,dzSouth,volEast]){
 const before=count
 build(art,h,r)
 assert.ok(count-before>100)
}
const paths=volPaths(map)
assert.equal(paths.r[156][1],'')
assert.equal(r[156][1],'улица Володарского')
assert.notEqual(paths.p[1181],map.p[1181])
assert.deepEqual(paths.p[1181][2].slice(-2),map.p[1181][2].slice(-2))
let depth=0
const c=new Proxy({save(){depth++},restore(){depth--},setLineDash(){}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.every(Number.isFinite)))})
for(const fine of [true,false])paintVol(c,r,true,fine)
assert.equal(depth,0)
console.log(count,'Volodarskogo parts and',bays.length,'parking spaces checked')

// A side slope must move the far wheels and their shadow by the same
// amount, even for a car parked diagonally. Keep rejecting uneven ground.
import * as T from '../docs/three.module.min.js'
import {createParking} from '../docs/parking.js'
const camera=new T.PerspectiveCamera(48,1,.1,500)
camera.position.set(0,22,14)
camera.lookAt(0,0,0);camera.updateMatrixWorld()
const fetchBefore=globalThis.fetch
try{
 globalThis.fetch=async()=>({ok:true,json:async()=>[]})
 for(const [angle,profile,step,expected] of [[0,'hillside',0,1],[1.1,'hillside',0,1],[0,undefined,0,0],[0,'hillside',1,0]]){
  const group=new T.Group(),lot=createParking(group,false,[],[],[[0,0,angle,2,profile]])
  await lot.ready
  const ground=(x,z)=>.167*x+.063*z+(x>0?step:0)
  lot.update(camera,{ground},()=>false,()=>false)
  const [cars,paint]=group.children
  assert.equal(cars.count,expected)
  if(!expected)continue
  const m=new T.Matrix4()
  cars.getMatrixAt(0,m)
  for(const x of [-1,1])for(const z of [-2,2]){
   const v=new T.Vector3(x,0,z).applyMatrix4(m)
   assert.ok(Math.abs(v.y-ground(v.x,v.z)-.071)<.0001)
  }
  for(let i=0;i<paint.count;i++){
   paint.getMatrixAt(i,m)
   const [x,y,z]=m.elements.slice(12,15)
   assert.ok(Math.abs(y-ground(x,z)-.071)<.005)
  }
 }
}finally{globalThis.fetch=fetchBefore}

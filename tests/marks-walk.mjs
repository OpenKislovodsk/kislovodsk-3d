import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {trafficRoutes} from '../docs/traffic.js'
import {marksWalk,paintMarks} from '../docs/marksWalk.js'
import {register} from '../docs/catalog.js'
import {marksArcade} from '../docs/marksArcade.js'
import {narzanHotel} from '../docs/narzanHotel.js'
import {rebrova,paintRebrova,rebrovaBays} from '../docs/rebrova.js'
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const streets=new Map(map.r.map(([w,name,path],i)=>[path.join(),{w,walk:tags[i]?.[3]}]))
const routes=trafficRoutes(map,city,streets)
assert.ok(!routes.some(r=>r.name==='улица Карла Маркса'))
const route=routes.find(r=>r.name==='улица Алексея Реброва')
assert.ok(route.len>300&&route.segments.every(g=>g.z>=-35&&g.z+g.dz*(g.end-g.start)>=-35-1e-8))
assert.deepEqual(map.r[158][2].slice(-2),[-212,-86])
for(const [x,z] of rebrovaBays()){
 for(const g of route.segments){
  const s=Math.max(0,Math.min(g.end-g.start,(x-g.x)*g.dx+(z-g.z)*g.dz))
  assert.ok(Math.hypot(x-g.x-g.dx*s,z-g.z-g.dz*s)>5.2)
 }
}
// The runtime survey can downgrade an estimated two-storey footprint.
city.b[14855].splice(1,3,3.7,1,'estimate')
const labels=new Set()
let count=0,depth=0
const art=studio(null,{
 part(geo,shape,m){
  assert.ok(m.every(Number.isFinite))
  count++
  if(geo==='box'&&Math.abs(m[12]+153)<10&&m[14]>-40&&m[14]<-23&&m[5]===2.4){
   assert.ok(m[13]<3.7+(-153*.035+34*.09))
  }
 },
 sign(layer,far,x,y,z,a,w,h,label){assert.ok(Number.isFinite(x+y+z+a+w+h));labels.add(label)}
})
for(const f of [marksWalk,marksArcade,narzanHotel,rebrova]){
 const before=count
 f(art,(x,z)=>x*.035-z*.09,f===marksArcade?city.b:map.r)
 assert.ok(count>before)
}
const places=JSON.parse(read('places.json'))
const atlas=register(city,places)
assert.equal(atlas.keys.get('centralGrocery').i,533)
assert.equal(places[533][0],'Гастроном «Центральный»')
assert.ok(!atlas.hidden.has(533))
for(const s of ['ЦЕНТРАЛЬНЫЙ','САНАТОРИЙ НАРЗАН','АПТЕКА','АЛЕКСЕЕВСКАЯ ЧАСОВНЯ','СТАРЫЙ БАКУ','СОЮЗ'])assert.ok(labels.has(s))
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
for(const paint of [paintMarks,paintRebrova]){
 paint(c,map.r)
 assert.equal(depth,0)
}

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseFar} from '../docs/vehicle-far.js'
import {trafficPlan} from '../docs/junctions.js'
import {demand,trafficRoutes} from '../docs/traffic.js'
import {vehicleSurface} from '../docs/walkTraffic.js'
import {chineseCars} from '../docs/yard-assets.js'
import {services} from '../docs/serviceVehicles.js'
import conflicts from '../docs/conflicts.js'
import {prepareVoy} from '../docs/voyStreet.js'
import {postOfficeJunction} from '../docs/bridges.js'

// Every street model has a light body for the distance, in the same proportions.
const root=new URL('../docs/cars/',import.meta.url)
const catalog=JSON.parse(readFileSync(new URL('fleet.json',root)))
const far=parseFar(Uint8Array.from(readFileSync(new URL('fleet-far.bin',root))).buffer)
const fleetModels=[...Object.values(catalog).flat(),...chineseCars,...Object.values(services)]
assert.equal(far.size,fleetModels.length)
for(const [id,length,height,width] of fleetModels){
 const g=far.get(id)
 assert.ok(g,id)
 assert.ok(g.index.count<=4200*3&&g.index.array.every(i=>i<g.attributes.position.count),id)
 g.computeBoundingBox()
 const {min,max}=g.boundingBox
 assert.ok(Math.abs(max.z-min.z-1)<.03,id)
 // A roof aerial is not worth its triangles at a hundred metres.
 assert.ok(height-(max.y-min.y)*length<.2&&(max.y-min.y)*length<height+.02,id)
 assert.ok(Math.abs((max.x-min.x)*length-width)<.36,id+' '+(max.x-min.x)*length)
}

// All four tyres stay on an evenly banked and climbing street.
const plane=(x,z)=>40+.08*x-.11*z
for(let a=0;a<6.3;a+=.7){
 const dx=Math.sin(a),dz=Math.cos(a),p=vehicleSurface(plane,12,-7,dx,dz,4.6,1.9)
 for(const along of [-1.4,1.4])for(const across of [-.8,.8]){
  // The Euler order of the renderer: yaw, pitch, roll.
  const lift=across*Math.sin(p.roll),u=across*Math.cos(p.roll)
  const y=p.y+along*Math.sin(p.slope)+lift*Math.cos(p.slope),f=along*Math.cos(p.slope)-lift*Math.sin(p.slope)
  const x=12+dx*f+dz*u,z=-7+dz*f-dx*u
  assert.ok(Math.abs(y-.015-plane(x,z))<.004)
 }
}

// Drive through the evening city. Nobody may appear or vanish ahead of the car.
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const city=JSON.parse(read('city.json')),map=JSON.parse(read('map.json'))
prepareVoy(map,city);postOfficeJunction(map,city)
const streets=new Map(map.r.map(([w,name,path],i)=>{
 const [count,back]=tags[i]||[],lanes=count||Math.max(1,Math.round(w/3.2))
 return [path.join(),{w,lanes,walk:tags[i]?.[3],split:back??Math.max(1,Math.floor(lanes/2))}]
}))
const routes=trafficRoutes(map,city,streets)
// More or fewer cars on a street keep the ones already there.
const quiet=new Set(demand(routes,12,.8).map(c=>c.key)),busy=new Set(demand(routes,12,1.2).map(c=>c.key))
assert.ok([...quiet].filter(key=>!busy.has(key)).length<quiet.size*.02)

const plan=trafficPlan(routes,conflicts),fleet=new Map(demand(routes,18,1).map(c=>[c.key,{...c,to:1}]))
const watch=(view,p)=>{
 const u=p.x-view.x,v=p.z-view.z,d=Math.hypot(u,v)
 return d<view.near-10||d<view.far-30&&u*view.dx+v*view.dz>d*.45
}
plan.arrange(fleet,0)
const guides=routes.filter(r=>r.main&&r.len>900&&r.central>.4)
let guide=0,along=0,appeared=0,vanished=0,seen=0,near=0,held=0
const steps=Number(process.env.STEPS||1500),blind=!!process.env.BLIND
for(let i=0;i<steps;i++){
 let r=guides[guide%guides.length]
 along+=1.3
 // A new street is a teleport, so let the view settle before counting.
 if(along>r.len-5){guide++;along=0;r=guides[guide%guides.length]}
 const g=r.segments.find(g=>g.end>=along)
 const view={x:g.x+(along-g.start)*g.dx,z:g.z+(along-g.start)*g.dz,dx:g.dx,dz:g.dz,near:110,far:430}
 const before=new Map()
 for(const c of fleet.values())if(c.active&&watch(view,c.pose))before.set(c,[c.pose.x,c.pose.z])
 plan.advance(fleet,i/10,null,blind?undefined:view)
 for(const c of fleet.values()){
  const old=before.get(c)
  if(old){
   // A recycled trip can restart elsewhere within the same step.
   if(!c.active||Math.hypot(c.pose.x-old[0],c.pose.z-old[1])>6)vanished++
  }else if(c.active&&c.enteredAt===i/10&&watch(view,c.pose))appeared++
  if(c.held&&c.active&&c.velocity<.1)held++
 }
 seen+=before.size
}
console.log({streets:guide+1,seen:seen/steps,appeared,vanished,held:held/steps,active:[...fleet.values()].filter(c=>c.active).length,fleet:fleet.size})
if(!blind){
 assert.equal(appeared,0,'A car materialised in view')
 assert.equal(vanished,0,'A car vanished in view')
 assert.ok(seen/steps>12,'The streets around the viewer stay busy')
}

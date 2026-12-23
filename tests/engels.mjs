import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {carriageway} from '../docs/crosswalks.js'
import {engels,engelsCrossings,engelsFront,engelsFrontStyle,engelsWalks,paintEngels} from '../docs/engels.js'
import {junctions} from '../docs/junctions.js'
import {studio} from '../docs/studio.js'
import {trafficRoutes} from '../docs/traffic.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const city=JSON.parse(read('city.json')),map=JSON.parse(read('map.json'))
const sidewalks=engelsWalks(map).p.slice(map.p.length)
const onRoad=carriageway(map)

for(const [,,line] of sidewalks){
 for(let i=2;i<line.length;i+=2){
  const [x,z,u,v]=line.slice(i-2,i+2),length=Math.hypot(u-x,v-z),steps=Math.ceil(length/.35)
  for(let j=0;j<=steps;j++){
   const t=j/steps
   assert.equal(onRoad(x+(u-x)*t,z+(v-z)*t),false,'A sidewalk enters the road outside a crossing')
  }
 }
}
assert.ok(engelsCrossings.every(([x,z])=>onRoad(x,z)))

let parts=0
const art=studio(null,{part(kind,geometry,matrix){
 assert.ok(geometry&&matrix.every(Number.isFinite),kind)
 parts++
},sign(){}})
engels(art,()=>0,map)
for(const [id,{height}] of Object.entries(engelsFrontStyle))engelsFront(art,Number(id),city.b[id][5],0,height)
assert.ok(parts>1000)

for(const real of [true,false])for(const fine of [true,false]){
 let depth=0
 const canvas=new Proxy({save(){depth++},restore(){depth--}},{get:(object,key)=>object[key]??((...args)=>assert.ok(args.every(Number.isFinite)))})
 paintEngels(canvas,real,fine)
 assert.equal(depth,0)
}

const tags=JSON.parse(read('scene.js').match(/const roadTags=(.*)/)[1])
const streets=new Map(map.r.map(([w,,path],id)=>{
 const [count,back,,walk]=tags[id]||[]
 const lanes=count||Math.max(1,Math.round(w/3.2))
 return [path.join(),{w,lanes,walk,split:back??Math.max(1,Math.floor(lanes/2))}]
}))
const routes=trafficRoutes(map,city,streets)
junctions(routes)

for(const [x,z,priority] of [[1157,-2592,'улица Энгельса'],[1227,-2694,'улица Энгельса'],[1321,-2824,'улица Калинина']]){
 const stops=routes.flatMap(route=>route.controls.flat()
  .filter(stop=>!stop.connector&&stop.s>0&&Math.hypot(stop.junction.x-x,stop.junction.z-z)<.01)
  .map(stop=>[route.name,stop]))
 assert.equal(stops.length,4)
 for(const [name,stop] of stops){
  assert.equal(stop.junction.lit,false)
  assert.equal(stop.yield,name!==priority)
 }
}
console.log('Engels street sidewalks, crossings, frontage and priority passed',parts)

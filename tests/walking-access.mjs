import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareLuch} from '../docs/luchStreet.js'
import {walkingAccess} from '../docs/walking-access.js'
import {centreWalks} from '../docs/lowerWalk.js'
import {maraRoads} from '../docs/mara.js'
import {resortRoads} from '../docs/resort-roads.js'
import {roadLabels} from '../docs/airport.js'
import {honeyRoad,gumRoad,road,plateauRoad,khasautRoad} from '../docs/jily.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
const city=centreWalks(JSON.parse(read('map.json')))
const scene=read('scene.js')
const tags=JSON.parse(scene.match(/const roadTags=(.*)/)[1])
const stripes=JSON.parse(scene.match(/const zebraSites=(.*)/)[1])
const streets=city.r.filter(([w],i)=>w>=3.3&&!tags[i]?.[3])
const network=[...streets,...maraRoads,...resortRoads,...roadLabels,honeyRoad,gumRoad,road,plateauRoad,khasautRoad]
const access=walkingAccess(network,stripes,city.lake)

test('Luch: the sidewalk continues under the building, the road remains for cars',()=>{
 const [x,z,u,v]=city.r[1828][2]
 prepareLuch(city)
 for(let i=0;i<=100;i++){
  const a=x+(u-x)*i/100,b=z+(v-z)*i/100
  assert.ok(access.blocked(a,b))
 }
 for(const id of [1186,1185]){
  const path=city.p[id][2]
  for(let j=2;j<path.length;j+=2)for(let i=0;i<=100;i++){
   const t=i/100,a=path[j-2]*(1-t)+path[j]*t,b=path[j-1]*(1-t)+path[j+1]*t
   assert.ok(!access.blocked(a,b),[id,a,b].join())
  }
 }
})
test('The whole road network blocks the pedestrian away from painted crossings',()=>{
 let count=0
 for(const [width,name,line] of network){
  if(width<3.3)continue
  for(let i=2;i<line.length;i+=2){
   const x=(line[i-2]+line[i])/2,z=(line[i-1]+line[i+1])/2
   if(line[i-2]===line[i]&&line[i-1]===line[i+1])continue
   if(!access.crossing(x,z))assert.ok(access.blocked(x,z),name+' '+x+', '+z)
   count++
  }
 }
 assert.ok(count>30000)
})

test('A marked crossing is open across the lanes, with the nearby asphalt still closed',()=>{
 const a=walkingAccess([[7,'',[0,-25,0,25]]],[[0,0,7,Math.PI/2]],[[8,8,12,8,12,12,8,12]])
 for(let x=-5;x<=5;x+=.2)assert.equal(a.blocked(x,0),false)
 assert.equal(a.blocked(0,3),true)
 assert.equal(a.blocked(4,3),false)
 assert.equal(a.water(9,9),true)
 assert.equal(a.water(7,9),false)
 for(let x=-262;x<=-242;x++)assert.ok(access.crossing(x,-334))
 assert.ok(!access.blocked(-253,-334))
 assert.ok(!access.blocked(-252,-295))
 assert.ok(!access.blocked(-276,-33))
})

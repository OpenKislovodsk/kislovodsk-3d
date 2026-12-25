import {test} from 'node:test'
import assert from 'node:assert/strict'
import {shoulders} from '../docs/shoulders.js'
import {groundWalls} from '../docs/ground-walls.js'
import {line,bridges} from '../docs/jily-road.js'
import {gumLine,gumBridges} from '../docs/gum-road.js'
import {airportLine} from '../docs/airport-data.js'

const rails=new Set(),surface=shoulders(rails)
const clear=groundWalls([],[],undefined,1.35,surface)
function across(points,i,d,t=0){
 const [x,z]=points[i],[u,v]=points[i+1],dx=u-x,dz=v-z
 const k=d/Math.hypot(dx,dz)
 return [x+t*dx-k*dz,z+t*dz+k*dx]
}
for(const [name,route,i,offset] of [['Джилы-Су',line,122,4.2],['Гумбаши',gumLine,1404,4.65],['Аэропорт',airportLine,960,4.43]]){
 test(name+' — both rows of posts and the shoulder beyond remain passable',()=>{
  for(const sign of [-1,1]){
   for(const d of [0,3.8,offset-.1,offset,offset+.1,5.9,6.8]){
    const p=across(route,i,d*sign)
    assert.ok(Number.isFinite(surface(...p)))
    assert.equal(clear(...p),false)
   }
   assert.equal(surface(...across(route,i,12*sign)),undefined)
  }
 })
}
test('Bridge spans and solid rails are excluded, buildings still block the car',()=>{
 for(const [route,spans] of [[line,bridges],[gumLine,gumBridges]]){
  assert.equal(surface(...across(route,spans[0][0]+1,5,.5)),undefined)
 }
 rails.add(122)
 assert.equal(surface(...across(line,122,5,.5)),undefined)
 assert.ok(Number.isFinite(surface(...across(line,122,-5,.5))))
 const [x,z]=across(gumLine,1404,6)
 const walls=groundWalls([],[[x-1,z-1,x+1,z-1,x+1,z+1,x-1,z+1,x-1,z-1]],undefined,1.35,surface)
 assert.equal(walls(x,z),true)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {crowdDensity} from '../docs/pedestrians.js'
import {terrenkurRoutes,terrenkurWalkPaths,terrenkurPathMatches} from '../docs/terrenkur.js'

test('All six routes use matched park paths within the texture bounds',()=>{
 const map=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
 const paths=terrenkurWalkPaths(map)
 const {byRoute}=terrenkurPathMatches(paths)
 assert.equal(terrenkurRoutes.length,6)
 const ways=new Set(paths.map(p=>p[2]))
 for(const {id} of terrenkurRoutes){
  const {solid,gps}=byRoute.get(id)
  assert.ok(solid.length>0)
  assert.equal(gps.length,0)
  for(const s of solid){
   assert.ok(ways.has(s.line),id)
   for(const [x,z] of [[s.x,s.z],[s.X,s.Z]])assert.ok(x> -384&&x<3968&&z> -192&&z<1984,id)
  }
 }
})

test('Density tapers away from the centre with a local peak only at fixed sights',()=>{
 const base=crowdDensity()
 assert.equal(base(-239,-8),.5)
 let previous=.5
 for(let r=0;r<=5000;r+=25){
  const value=base(r-239,-8)
  assert.ok(value<=previous&&value>=.01)
  previous=value
 }
 assert.equal(previous,.01)
 const density=crowdDensity([{k:'sight',code:'p19',x:5000,z:1000},{k:'sight',code:'ikarus',x:6000,z:1000}])
 assert.equal(density(5000,1000),1)
 assert.ok(density(5100,1000)>.01&&density(5100,1000)<1)
 assert.equal(density(5200,1000),.01)
 assert.equal(density(6000,1000),.01)
})

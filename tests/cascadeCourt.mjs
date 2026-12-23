import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {cascadeCourt,paintCascadeCourt} from '../docs/cascadeCourt.js'
import {herzenCourt,paintHerzenCourt} from '../docs/herzenCourt.js'
import {volodCourt,paintVolodCourt} from '../docs/volodCourt.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}

const original=structuredClone(map)
for(const build of [cascadeCourt,herzenCourt,volodCourt]){
 let count=0
 const art=studio(null,{part(k,g,m){
  assert.ok(g&&m.every(Number.isFinite))
  assert.ok(m[12]>350&&m[12]<600&&m[14]>-200&&m[14]<130,build.name)
  count++
 },sign(){}})
 build(art,lotHeight,map.r,map.p,city.b,city.trees)
 assert.ok(count>20,build.name)
}
for(const paint of [paintCascadeCourt,paintHerzenCourt,paintVolodCourt]){
 let depth=0
 const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...a)=>assert.ok(a.every(x=>typeof x!=='number'||Number.isFinite(x))))})
 for(const fine of [true,false])paint(c,map.r,false,fine)
 assert.equal(depth,0)
}
assert.deepEqual(map,original)

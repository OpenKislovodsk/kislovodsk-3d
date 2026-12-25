import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {lunaWest} from '../docs/lunaWest.js'
import {lunaMid} from '../docs/lunaMid.js'
import {lunaEast} from '../docs/lunaEast.js'
import {lunaWalks,addLuna,lunaSteps} from '../docs/luna.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
const {r,p}=map
const original=structuredClone(map)
const walks=lunaWalks(map)
assert.deepEqual(walks.p.at(-2)[2].slice(-2),[-736,36.58])
const tags=JSON.parse(read('scene.js').toString().match(/const roadTags=(.*)/)[1])
for(const id of [597,598,1019]){
 assert.equal(walks.r[id][0],0)
 assert.equal(tags[id][3],1)
}
addLuna((a,c,w)=>assert.ok(w>0&&a.length%2===0&&a.every(Number.isFinite)),r)
let parts=0
const art=studio(null,{part(k,g,m){assert.ok(m.every(Number.isFinite));parts++},sign(){}})
for(const f of [lunaWest,lunaMid,lunaEast,lunaSteps])f(art,lotHeight,r,p,city.b)
assert.ok(parts>1500)
assert.deepEqual(map,original)
console.log({parts})

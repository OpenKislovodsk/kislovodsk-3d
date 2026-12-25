import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {birchChannel,birchWalk,birchBays,paintBirch} from '../docs/birchWalk.js'
import {chaika} from '../docs/chaika.js'
import {eskova} from '../docs/eskova.js'
import {eskovaSteps,paintEskovaSteps} from '../docs/eskovaSteps.js'
import {crossings} from '../docs/bridges.js'
import {trafficRoutes} from '../docs/traffic.js'
const read=n=>JSON.parse(readFileSync(new URL('../docs/'+n+'.json',import.meta.url)))
const map=read('map'),city=read('city')
birchChannel(map)
assert.ok(crossings(map).some(b=>b.road&&Math.hypot(b.x+443,b.z+307)<1))
const routes=trafficRoutes(map,city,new Map())
for(const {segments} of routes)for(const g of segments){
 const t=Math.min(g.end-g.start,Math.max(0,(-554-g.x)*g.dx+(-308-g.z)*g.dz))
 assert.ok(Math.hypot(g.x+t*g.dx+554,g.z+t*g.dz+308)>2,'No vehicle route through the bollards')
}
let n=0,depth=0
const labels=[]
const art=studio(null,{part(k,g,m){assert.ok(g&&m.every(Number.isFinite));n++},sign(...a){labels.push(a[8])}})
for(const build of [chaika,eskova,eskovaSteps,birchWalk])build(art,(x,z)=>.022*z-.08*x,map.r)
assert.ok(n>5000)
for(const label of ['Чайка','Ресторан','Гостиница'])assert.equal(labels.filter(t=>t===label).length,1)
assert.ok(!labels.some(t=>t.includes('КИНОКОНЦЕРТНЫЙ')))
const c=new Proxy({save(){depth++},restore(){depth--}},{get:(o,k)=>o[k]??((...args)=>assert.ok(args.flat().every(Number.isFinite)))})
paintBirch(c,map.r,true)
paintEskovaSteps(c,map.r)
assert.equal(depth,0)
for(const [i,[x,z]] of birchBays().entries())assert.ok(birchBays().slice(i+1).every(([u,v])=>Math.hypot(x-u,z-v)>2.8))
console.log(n,'parts, bridge and bollards checked')

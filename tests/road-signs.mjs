import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {signKinds,drawSign,signPlate,roadSign,crossingSigns} from '../docs/road-signs.js'
import {lampArm,lampHead,parkLantern,signalHead} from '../docs/street-lamps.js'

// Every call is accepted, and coordinates must be finite.
function context(){
 let calls=0
 return new Proxy({get calls(){return calls}},{
  get:(o,k)=>k in o?o[k]:(...args)=>{calls++;for(const v of args)if(typeof v==='number')assert.ok(Number.isFinite(v),String(k))},
  set:(o,k,v)=>{if(typeof v==='number')assert.ok(Number.isFinite(v));return true}
 })
}
test('every sign has its own picture within the atlas',()=>{
 assert.ok(signKinds.length<=64)
 assert.equal(new Set(signKinds).size,signKinds.length)
 for(const kind of signKinds){const c=context();drawSign(c,kind,128);assert.ok(c.calls>4,kind)}
})
test('street modules only use known signs',()=>{
 let used=0
 for(const name of readdirSync(new URL('../docs/',import.meta.url)).filter(n=>n.endsWith('.js')&&n!=='road-signs.js')){
  const source=readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
  for(const [,kind] of source.matchAll(/roadSign\(\w+(?:\([^)]*\))?,'(\w+)',/g)){assert.ok(signKinds.includes(kind),name+' '+kind);used++}
  if(source.includes('roadSign('))assert.match(source,/import \{[^}]*roadSign[^}]*\} from '\.\/road-signs\.js/,name)
 }
 assert.ok(used>40)
 assert.throws(()=>roadSign({part(){}},'unknown',2))
})
test('a sign is four triangles and keeps its cell in the instance colour',()=>{
 assert.equal(signPlate().index.count,12)
 const cells=new Set()
 for(const kind of signKinds)roadSign({part(...a){const c=a[7];assert.ok(c.isColor);cells.add(c.r*255+c.g*255*8)}},kind,2)
 assert.equal(cells.size,signKinds.length)
})
test('crossing signs face the traffic on the right-hand side and skip surveyed ones',()=>{
 const placed=[]
 const art={level(){},place(x,y,z,a){placed.push([x,z,a]);return {cyl(){},part(){}}}}
 assert.equal(crossingSigns(art,[[0,0,7,0],[100,0,7,1]],()=>0,[[100,2]]),2)
 const [second,first]=placed
 assert.ok(first[0]<0&&first[1]>3.5);assert.ok(second[0]>0&&second[1]< -3.5)
 // The plate normal is (-sin a, cos a): towards a driver heading east.
 assert.ok(Math.abs(-Math.sin(first[2])+1)<1e-9)
})
test('lamps and traffic lights keep a small triangle budget',()=>{
 for(const [make,limit] of [[lampArm,120],[lampHead,130],[parkLantern,260],[signalHead,260]]){
  const g=make();assert.ok(g.index.count/3<=limit,make.name+' '+g.index.count/3)
  assert.ok([...g.attributes.position.array,...g.attributes.normal.array].every(Number.isFinite))
 }
})

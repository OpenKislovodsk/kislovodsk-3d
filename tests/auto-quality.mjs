import test from 'node:test'
import assert from 'node:assert/strict'
import {autoQuality} from '../docs/auto-quality.js'

function run(quality,from,seconds,fps){
 let t=from
 while(t<from+seconds*1000){t+=1000/fps(quality.scale);quality.tick(t)}
 return t
}
test('A device limited by pixels gets a smaller picture and keeps it',()=>{
 const q=autoQuality()
 let t=run(q,1000,20,scale=>28/scale**2)
 assert.ok(q.scale<1)
 const settled=q.scale
 run(q,t,8,scale=>28/scale**2)
 assert.equal(q.scale,settled)
})
test('The sharp picture returns when fewer pixels do not help',()=>{
 const q=autoQuality()
 const t=run(q,1000,20,()=>30)
 assert.equal(q.scale,1)
 run(q,t,60,()=>30)
 assert.equal(q.scale,1)
})
test('A fast device is left alone and a relieved one recovers',()=>{
 const q=autoQuality()
 let t=run(q,1000,30,()=>60)
 assert.equal(q.scale,1)
 t=run(q,t,12,scale=>25/scale**2)
 assert.ok(q.scale<1)
 run(q,t,60,()=>60)
 assert.equal(q.scale,1)
})
test('Long pauses are not counted as slow frames',()=>{
 const q=autoQuality()
 for(let t=1000;t<60000;t+=900)q.tick(t)
 assert.equal(q.scale,1)
})

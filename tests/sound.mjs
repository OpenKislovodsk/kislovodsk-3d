import test from 'node:test'
import assert from 'node:assert/strict'
import {nearbyCars} from '../docs/sound.js'

const origin={x:0,z:0}
const car=x=>({active:true,to:1,velocity:9,pose:{x,z:0,dx:-1,dz:0}})
test('Traffic follows active cars, listener direction and altitude',()=>{
 const fleet=new Map([[1,car(20)],[2,car(-55)]])
 const near=nearbyCars(fleet,origin,0,1.6)
 assert.ok(near.pan>.9&&near.volume>0)
 assert.ok(nearbyCars(fleet,origin,Math.PI,1.6).pan<-.9)
 assert.ok(nearbyCars(fleet,origin,0,90).volume<near.volume)
 assert.equal(nearbyCars(fleet,origin,0,150).volume,0)
 fleet.get(1).active=false
 assert.ok(nearbyCars(fleet,origin,0,1.6).pan<0)
 assert.equal(nearbyCars(null,origin,0,1.6).volume,0)
})

import {citySound} from '../docs/sound.js'
test('Switch engines, trigger one call per dive and respect the master switch',async t=>{
 const events={},rows=[],started=[]
 const param=()=>({value:0,setTargetAtTime(v){this.value=v}})
 const node=()=>({connect(next){this.next=next;return next},disconnect(){}})
 const mock={
  document:{addEventListener(){},createElement:()=>({
   inputs:[{}, {setAttribute(){},get valueAsNumber(){return Number(this.value)}}],querySelectorAll(){return this.inputs},lastChild:{}
  })},
  window:{addEventListener(k,f){events[k]=f}},
  fetch:async url=>({ok:true,arrayBuffer:()=>url.pathname.split('/').pop()}),
  AudioContext:class{
   state='running'
   createGain(){return {...node(),gain:param()}}
   createBufferSource(){return {...node(),playbackRate:param(),start(){started.push(this)},stop(){this.stopped=true}}}
   decodeAudioData(id){return id}
  }
 }
 for(const [k,v] of Object.entries(mock)){
  const old=Object.getOwnPropertyDescriptor(globalThis,k)
  Object.defineProperty(globalThis,k,{configurable:true,value:v})
  t.after(()=>{if(old)Object.defineProperty(globalThis,k,old);else delete globalThis[k]})
 }
 const mix=citySound(()=>({append:row=>rows.push(row)}))
 events.click()
 const run=async(time,mode,dive=false)=>{
  mix.update(time,mode,95,origin,0,350,0,null,dive)
  await new Promise(resolve=>setImmediate(resolve))
  mix.update(time+120,mode,95,origin,0,350,0,null,dive)
 }
 await run(0,'drone')
 const rotor=started.find(s=>s.buffer==='rotor.mp3')
 assert.ok(rotor.next.gain.value>0)
 await run(300,'plane')
 assert.ok(rotor.stopped)
 assert.ok(started.find(s=>s.buffer==='jet.mp3').next.gain.value>0)
 const calls=()=>started.filter(s=>s.buffer==='eagle.mp3')
 await run(700,'eagle')
 assert.equal(calls().length,0)
 await run(1100,'eagle',true)
 assert.equal(calls().length,1)
 assert.equal(calls()[0].loop,false)
 calls()[0].onended()
 await run(8000,'eagle',true)
 assert.equal(calls().length,1)
 await run(9000,'eagle')
 await run(9200,'eagle',true)
 assert.equal(calls().length,2)
 mix.signal('eagle')
 assert.equal(calls().length,3)
 assert.ok(calls()[1].stopped)
 mix.signal('horn',.69)
 await run(9400,'niva')
 const horn=started.find(s=>s.buffer==='horn.mp3')
 assert.ok(horn)
 assert.equal(horn.loop,false)
 assert.equal(horn.playbackRate.value,.69)
 await run(9500,'plane')
 assert.ok(horn.stopped)
 for(const file of ['horn-ikarus','horn-lada']){
  mix.selectHorn(file)
  mix.signal('horn')
  await run(9540,'niva')
  assert.equal(started.at(-1).buffer,file+'.mp3')
  assert.equal(started.at(-1).loop,false)
 }
 mix.selectHorn()
 mix.signal('bell')
 await run(9580,'bike')
 assert.ok(started.some(s=>s.buffer==='bell.mp3'&&!s.loop))
 rows[0].inputs[0].checked=false
 rows[0].oninput()
 const before=started.length
 mix.signal('horn')
 mix.signal('eagle')
 assert.equal(started.length,before)
 await run(9600,'eagle')
 assert.ok(calls()[1].stopped)
})

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fountainMix,fountainSound} from '../docs/fountainSound.js'
import {studio} from '../docs/studio.js'
import {isZmkBuilding,paintZmk,zmk} from '../docs/zmk.js'
import {kurortBeds} from '../docs/kurortBeds.js'

assert.deepEqual(fountainMix(0,0,0),[])
for(const [x,z] of [[171,-718],[261,-718]]){
 assert.ok(fountainMix(x,z,0).length)
 assert.equal(fountainMix(x,z,0,true).length,0)
}
const center=fountainMix(-190,-278,0)
assert.equal(center[0].gain,.52)
assert.equal(fountainMix(-190,-278,0)[0].pan,0)
assert.ok(fountainMix(-215,-278,0)[0].gain<center[0].gain)
assert.ok(fountainMix(-215,-278,0)[0].pan>0)
assert.ok(fountainMix(-215,-278,Math.PI)[0].pan<0)
assert.equal(fountainMix(1029,-64,0,true).length,0)
assert.ok(fountainMix(1029,-64,0,false).length)
assert.ok(fountainMix(562,115,0).length)
assert.ok(fountainMix(-264,150,0).length)
const benches=studio(null,{part(){},sign(){}})
kurortBeds(benches,()=>0)
assert.ok(benches.seats.length>=10)

const calls=[]
const listeners=new Map()
const param=()=>({setTargetAtTime:(value)=>calls.push(['target',value])})
const node=()=>({connect(other){return other},disconnect(){}})
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem(){return null},setItem(){}}})
globalThis.document={hidden:false,addEventListener:(type,cb)=>listeners.set(type,cb)}
globalThis.AudioContext=class {
 constructor(){this.state='suspended';this.destination={};this.currentTime=0}
 resume(){this.state='running';return Promise.resolve()}
 createGain(){return {...node(),gain:param()}}
 createStereoPanner(){return {...node(),pan:param()}}
 createBufferSource(){return {...node(),start(){calls.push(['start'])},stop(){calls.push(['stop'])}}}
 decodeAudioData(){return Promise.resolve({duration:10})}
}
globalThis.fetch=async url=>{
 assert.equal(url.pathname.split('/').at(-1),'fountain.mp3')
 return {ok:true,arrayBuffer:async()=>new ArrayBuffer(0)}
}
const button={setAttribute(key,value){this[key]=value}}
const audio=fountainSound(button)
const eye={x:-190,z:-278}
audio.update(eye,0,false)
assert.equal(calls.length,0)
audio.mode(true)
audio.update(eye,0,false)
await new Promise(resolve=>setImmediate(resolve))
audio.update(eye,0,false)
assert.ok(calls.some(([action])=>action==='start'))
assert.ok(calls.some(([action,gain])=>action==='target'&&gain===.52))
button.onclick()
assert.equal(button['aria-pressed'],'false')
assert.ok(calls.some(([action])=>action==='stop'))
button.onclick()
audio.update(eye,0,false)
document.hidden=true
listeners.get('visibilitychange')()
assert.equal(calls.at(-1)[0],'stop')

let parts=0
const titles=new Set()
const art=studio(null,{part(_name,_geometry,matrix){
 assert.ok(matrix.every(Number.isFinite))
 parts++
},sign(){}})
art.identify=name=>{if(name)titles.add(name)}
zmk(art,(x,z)=>x*.006-z*.003)
assert.ok(parts>1000)
assert.equal(titles.size,3)
assert.ok(isZmkBuilding(2597)&&isZmkBuilding(2579)&&!isZmkBuilding(8868))
let depth=0
paintZmk({save(){depth++},restore(){depth--},rotate(){},translate(){},fillRect(...coords){
 assert.ok(coords.every(Number.isFinite))
}})
assert.equal(depth,0)
const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
const icons=readFileSync(new URL('../docs/map-icons.svg',import.meta.url),'utf8')
for(const [,ref] of html.matchAll(/map-icons\.svg(?:\?v=\d+)?#([^"]+)/g))
 assert.ok(icons.includes('id="'+ref+'"'))
console.log('Spatial water gain, walking and mute lifecycle, factory geometry and Remix sprite passed')

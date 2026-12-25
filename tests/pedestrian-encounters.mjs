import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pedestrianContacts} from '../docs/pedestrianContacts.js'
import {pedestrianSpeech} from '../docs/pedestrianSpeech.js'
import {stepCrossing} from '../docs/crosswalks.js'
import {walk} from '../docs/walk.js'

const contacts=pedestrianContacts()
const person={x:0,y:0,z:0,yaw:0,seed:18}
const player={x:0,y:0,z:.8,yaw:Math.PI}
contacts.begin(10,player)
contacts.observe(person,12,true)
assert.equal(contacts.blocked(0,.48,0),true)
assert.equal(contacts.blocked(0,.48,2),false)
assert.equal(contacts.blocked(0,.49,0,{X:0,Z:.15}),false)
assert.equal(contacts.blocked(0,.11,0,{X:0,Z:.15}),true)

let times=[]
for(const t of [10.1,10.31,10.72,11.2,18]){
 contacts.begin(t,player)
 assert.equal(contacts.held(12),true)
 times.push(contacts.stepTime(12,t))
 contacts.observe(person,12,true)
 if(t===10.72)assert.equal(contacts.speak(t)?.female,true)
 else assert.equal(contacts.speak(t),null)
}
assert.ok(times.every(t=>Math.abs(t-10)<1e-9))
contacts.begin(18.1,{...player,x:1})
assert.equal(contacts.held(12),false)
assert.ok(Math.abs(contacts.stepTime(12,18.1)-10.1)<1e-9)
contacts.observe(person,12,true)
contacts.begin(18.2,{...player,z:-.6})
assert.equal(contacts.held(12),false)
assert.equal(contacts.speak(18.2),null)

const near=pedestrianContacts()
let view={X:0,Z:1.1,yaw:0,pitch:0}
near.begin(1,player)
near.observe(person,12,false)
const mode=walk({camera:{read:()=>({...view}),write:v=>view=v},
 blockedOnFoot:near.blocked,pilot:{x:1,y:1}})
assert.equal(mode.enter(),true)
mode.move({forward:2,right:0,turn:0,tilt:0,sprint:true})
assert.ok(view.Z>=.57)
mode.move({forward:0,right:1,turn:0,tilt:0,sprint:false})
mode.move({forward:2,right:0,turn:0,tilt:0,sprint:true})
assert.ok(view.Z<-.57)

const crossing={u:1,v:0,reach:4,x:0,z:0,until:7}
const agent={ox:0,oz:0,speed:1.4,side:1,start:1}
const reservations=[]
const control={reserveCrossing(...args){reservations.push(args.at(-1))},clear:()=>true,canReserveCrossing:()=>true}
const before=stepCrossing(crossing,agent,control,3).x
assert.equal(stepCrossing(crossing,agent,control,4,1).x,before)
assert.ok(reservations[0]>7)
assert.ok(stepCrossing(crossing,agent,control,4.1).x<before)

globalThis.document={hidden:false,addEventListener(){}}
const started=[]
globalThis.fetch=async url=>{
 const file=new URL(url);file.search=''
 return {ok:true,json:async()=>JSON.parse(readFileSync(file)),
  arrayBuffer:async()=>readFileSync(file).buffer}
}
globalThis.AudioContext=class{
 state='running'
 destination={}
 decodeAudioData(){return Promise.resolve({duration:12})}
 createBufferSource(){return {connect(){},start(...cue){started.push(cue)},stop(){this.onended()},disconnect(){}}}
 createGain(){return {gain:{},connect(){},disconnect(){}}}
}
const status={hidden:true}
const speech=pedestrianSpeech(status)
const originalRandom=Math.random
Math.random=()=>0
try{
 speech.wake()
 await new Promise(resolve=>setImmediate(resolve))
 speech.update(1,player,{...person,female:false,distance:.8})
 assert.equal(status.textContent,'Извините, можно пройти?')
 assert.equal(status.hidden,false)
 assert.deepEqual(started[0],[0,0,2.62])
 speech.update(1.1,null)
 assert.equal(status.hidden,true)
 speech.update(2,player,{...person,female:true,distance:.8})
 assert.equal(status.textContent,'Ой, извините, можно пройти?')
 assert.deepEqual(started[1],[0,0,2.73])
}finally{Math.random=originalRandom}
console.log('Solid pedestrians, route pause/resume, crossing reservations and both recorded voices passed')

import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {atTree,treePlace,winterBoulevard} from '../docs/winter-boulevard.js'
import {burstTimes,cityEvents,customers,eventViews,festivities,listeners,shellPeriod,stagePlace,stalls} from '../docs/city-events.js'
import {burstBuffer} from '../docs/weather-sound.js'
import {walkRoutes} from '../docs/walk-routes.js'

const camera=(x=-240,z=-60)=>{const c=new T.PerspectiveCamera();c.position.set(x,12,z);return c}
const make=(mobile=false,boom)=>{const scene=new T.Scene();return {scene,events:festivities(scene,mobile,{ground:()=>0,boom})}}

test('Nothing is built or animated on an ordinary day',()=>{
 const {scene,events}=make()
 events.update(1,camera(),1,800)
 assert.equal(scene.children.length,0)
 assert.equal(events.active,false)
 assert.equal(events.solid(stagePlace.x,stagePlace.z),false)
 assert.equal(events.set('unknown'),false)
})
test('Each event can be chosen, repeated and ended',()=>{
 const {scene,events}=make()
 for(const kind of cityEvents.slice(1)){
  assert.ok(events.set(kind));assert.equal(events.set(kind),false)
  events.update(5,camera(),1,800)
  assert.ok(events.active,kind)
 }
 const built=scene.children.length
 events.set('concert');events.set('cityday');events.set('none')
 assert.equal(scene.children.length,built,'scenes are reused')
 assert.ok(scene.children.every(c=>!c.visible))
 assert.equal(events.guests.length,0)
})
test('The audience stands clear of the stage, the stalls and the tree',()=>{
 const {events}=make()
 events.set('cityday')
 for(const p of [...listeners(false).slice(4),...customers().filter(p=>!p.seller)]){
  assert.ok(!events.solid(p.x,p.z),`${p.x} ${p.z}`)
  assert.ok(!atTree(p.x,p.z))
  assert.ok(events.crowded(p.x,p.z),`passers-by avoid ${p.x} ${p.z}`)
 }
 assert.ok(listeners(true).length<listeners(false).length)
 for(const s of stalls)assert.ok(events.solid(s.x,s.z)&&!atTree(s.x,s.z,2))
})
test('Guided walks pass by the tree, the stage and the stalls',()=>{
 const {events}=make()
 events.set('cityday')
 for(const [id,{line}] of Object.entries(walkRoutes))for(let i=0;i+3<line.length;i+=2)for(let u=0;u<=1;u+=.02){
  const x=line[i]+(line[i+2]-line[i])*u,z=line[i+1]+(line[i+3]-line[i+1])*u
  assert.ok(!atTree(x,z,.6)&&!events.solid(x,z)&&!events.crowded(x,z),`${id} ${x} ${z}`)
 }
})
test('Fireworks need darkness and every burst is heard once, later when far away',()=>{
 const heard=[],{scene,events}=make(true,d=>heard.push(d))
 events.set('salute')
 const c=camera()
 events.update(0,c,0,800)
 assert.equal(scene.children.at(-1).visible,false)
 for(let t=0;t<30;t+=.1)events.update(t,c,1,800)
 const total=burstTimes(9,0,29.9).length
 assert.ok(heard.length>0&&heard.length<=total&&heard.length>=total-4,`${heard.length} of ${total}`)
 const times=burstTimes(14,0,shellPeriod)
 assert.equal(times.length,14)
 assert.deepEqual(burstTimes(14,0,5).concat(burstTimes(14,5,shellPeriod)),times)
})
test('The tree is 15 m high on a low narrow ring and lights up at night',()=>{
 const scene=new T.Scene(),update=winterBoulevard(scene,0),[tree]=scene.children
 update(false,1,true,0);assert.equal(tree.visible,false)
 update(true,1,true,0);assert.ok(tree.visible)
 const box=new T.Box3().setFromObject(tree),size=box.getSize(new T.Vector3())
 assert.ok(box.max.y>14.6&&box.max.y<15.6,String(box.max.y))
 assert.ok(size.x<8&&size.z<8,`${size.x} ${size.z}`)
 assert.deepEqual([tree.position.x,tree.position.z],[treePlace.x,treePlace.z])
 tree.traverse(o=>{if(o.isInstancedMesh)for(const v of o.instanceMatrix.array)assert.ok(Number.isFinite(v))})
})
test('The menu offers every event and the views are complete',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const icons=readFileSync(new URL('../docs/icons.js',import.meta.url),'utf8'),words=readFileSync(new URL('../docs/messages.js',import.meta.url),'utf8')
 const buttons=[...html.matchAll(/<button data-event="(\w+)" data-icon="(\w+)"[^>]*>([^<]+)</g)]
 assert.deepEqual(buttons.map(b=>b[1]),cityEvents.slice(1))
 for(const [,kind,icon,text] of buttons){
  assert.ok(icons.includes(`\n${icon}:`),icon);assert.ok(words.includes(`["${text}",[`),text)
  assert.equal(eventViews[kind].view.length,5);assert.ok(eventViews[kind].view.every(Number.isFinite))
 }
})
test('The sound of a burst is finite and fades out',()=>{
 const ctx={sampleRate:8000,createBuffer:(c,n)=>{const a=new Float32Array(n);return {getChannelData:()=>a}}}
 const a=burstBuffer(ctx).getChannelData(0)
 assert.ok(a.every(v=>Number.isFinite(v)&&Math.abs(v)<=1));assert.ok(Math.abs(a.at(-1))<.01)
})

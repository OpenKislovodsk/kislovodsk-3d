import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {boulevard,updateBoulevard,boulevardClear} from '../docs/boulevard.js'
import {moscowTime} from '../docs/moscow-clock.js'
import {flowerCalendar} from '../docs/lower-park-landmarks.js'
import {crossings} from '../docs/bridges.js'
import {decodeModel} from '../docs/model-library.js'
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const map=JSON.parse(read('map.json'))
const near=crossings(map).filter(b=>Math.hypot(b.x+264,b.z-151)<42)
assert.equal(near.length,1)
assert.ok(Math.hypot(near[0].x+264,near[0].z-151)>25)
for(const [x,z] of [[-190,-278],[-104,-357],[-264,151],[-116,353],[562,112],[-237,-89]])assert.ok(boulevardClear(x,z))
assert.ok(!boulevardClear(122,310))
const labels=[]
globalThis.document={createElement:()=>({getContext(){return {
 canvas:this,fillText(t){labels.push(t)},fillRect(){},clearRect(){},drawImage(){},
 save(){},restore(){},translate(){},rotate(){},beginPath(){},ellipse(){},fill(){},
 getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}}
}}})}
const scene=new T.Scene(),art=studio(scene)
boulevard(art,scene,(x,z)=>x*.08-z*.04)
const calendar=flowerCalendar(art,(x,z)=>x*.08-z*.04,scene,'Цветочный календарь')
art.finish()
assert.ok(labels.includes('К'))
assert.ok(labels.some(label=>/20\d\d/.test(label)))
const fountain=scene.getObjectByName('Цветомузыкальный фонтан')
const wheel=scene.getObjectByName('Колесо обозрения')
const tree=scene.getObjectByName('Новогодняя ёлка · Курортный бульвар')
const dial=scene.children.find(c=>c.isGroup&&c!==fountain&&c!==wheel&&c!==tree)
assert.ok(!tree.visible)
updateBoulevard(12,22,1,-190,-278,67,true)
assert.ok(tree.visible&&!fountain.visible)
updateBoulevard(12,22,1,-190,-278,67,false)
assert.ok(!tree.visible&&fountain.visible)
const jets=fountain.children.find(child=>child.isInstancedMesh&&child.count===129),cars=wheel.children[1]
assert.equal(cars.count,18*8)
assert.equal(jets.count,129)
const before=cars.instanceMatrix.array.slice(),water=jets.instanceMatrix.array.slice()
const hands=dial.children.filter(c=>c.isGroup)
assert.equal(hands.length,2)
const now=Date.now()
calendar(moscowTime(now))
const hand=hands[1],angle=hand.rotation.z
calendar(moscowTime(now+60000))
updateBoulevard(34,13.5,.7,-116,0,175)
scene.updateMatrixWorld(true)
scene.traverse(m=>{
 assert.ok(m.matrixWorld.elements.every(Number.isFinite))
 if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
})
assert.notDeepEqual(cars.instanceMatrix.array,before)
assert.notDeepEqual(jets.instanceMatrix.array,water)
assert.notEqual(angle,hand.rotation.z)
assert.ok(Math.abs(cars.instanceMatrix.array[1])<1e-7)
assert.ok(Math.abs(cars.instanceMatrix.array[5]-.82)<1e-6)
updateBoulevard(35,13.5,.7,-2400,4200,175)
for(const group of [fountain,wheel])assert.ok(!group.visible)
const circus=decodeModel(Uint8Array.from(read('monuments/circus.glb')).buffer)
assert.ok(circus.groups.some(g=>g.info.geo==='ringRoof'))
for(const {pos,rot,size} of circus.groups){
 assert.ok(pos.every(Number.isFinite)&&rot.every(Number.isFinite)&&size.every(Number.isFinite))
}
const stairs=decodeModel(Uint8Array.from(read('monuments/cascade.glb')).buffer)
let columns=0,steps=0
for(const {info,size} of stairs.groups)for(let i=0;i<size.length;i+=3){
 if(info.geo==='cyl'&&Math.abs(size[i+1]-6.14)<.01)columns++
 if(info.geo==='box'&&Math.abs(size[i+1]-.049)<.001)steps++
}
assert.equal(columns,8)
assert.equal(steps,2*170)
console.log('Colonnade slab, 170 paired stairs, eight columns, clock, 18 gondolas and 129 animated jets passed')

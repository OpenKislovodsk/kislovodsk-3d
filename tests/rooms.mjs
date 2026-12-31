import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {plans,walkable} from '../docs/room-plans.js'
import {nearest,step} from '../docs/rooms.js'
import {doors} from '../docs/room-doors.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8')
// Every cell a visitor can reach on foot from the entrance.
function reach(plan){
 const s=.15,seen=new Set(),queue=[[Math.round(plan.start[0]/s),Math.round(plan.start[1]/s)]]
 seen.add(queue[0].join())
 while(queue.length){
  const [i,j]=queue.pop()
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const k=[i+u,j+v],key=k.join()
   if(!seen.has(key)&&walkable(plan,k[0]*s,k[1]*s)){seen.add(key);queue.push(k)}
  }
 }
 return [...seen].map(k=>k.split(',').map(n=>n*s))
}
for(const [code,make] of Object.entries(plans)){
 const plan=make(),built=plan.kit.finish()
 test(code+': зал собран целиком и остаётся лёгким',()=>{
  let triangles=0
  for(const mesh of built.group.children){
   const {position,normal,color}=mesh.geometry.attributes
   for(const a of [position,normal,color])assert.ok(a.array.every(Number.isFinite),mesh.name)
   triangles+=position.count/3
  }
  assert.ok(built.group.children.length<=14)
  assert.ok(triangles<60000,String(triangles))
 })
 test(code+': от входа можно дойти до каждого экспоната',()=>{
  const cells=reach(plan)
  assert.ok(cells.length>500)
  for(const spot of plan.spots)assert.ok(cells.some(([x,z])=>nearest(plan,x,z)===spot),spot.title[0])
  for(const [x,z] of plan.people)assert.ok(walkable(plan,x,z),'посетитель стоит в предмете')
 })
 test(code+': сквозь стены не пройти',()=>{
  const [l,t,r,b]=plan.bounds
  for(let i=0;i<72;i++){
   const a=i*Math.PI/36,p={x:plan.start[0],z:plan.start[1]}
   for(let j=0;j<40;j++)step(plan,p,Math.cos(a)*1.7,Math.sin(a)*1.7)
   assert.ok(walkable(plan,p.x,p.z)&&p.x>l&&p.x<r&&p.z>t&&p.z<b)
  }
 })
 test(code+': подписи есть на четырёх языках',()=>{
  for(const s of plan.spots)for(const text of [s.title,s.text])assert.ok(text.length===4&&text.every(v=>v.trim()),s.title[0])
 })
 built.dispose()
}
test('в галерее четыре колонки с нарзаном',()=>assert.equal(plans.p0().spots.filter(s=>s.pour).length,4))
test('двери стоят у зданий из указателя, код залов грузится только при входе',()=>{
 const facts=read('place-contacts.js')
 assert.deepEqual(doors.map(d=>d[0]).sort(),Object.keys(plans).sort())
 for(const [code,x,z] of doors.slice(1))assert.match(facts,new RegExp('"'+code+'","[^"]+",'+x+','+z+','))
 const scene=read('scene.js')
 assert.match(scene,/await import\('\.\/rooms\.js\?v=/)
 assert.doesNotMatch(scene,/^import .*rooms\.js/m)
 assert.match(read('index.html'),/id="roomDoor"/)
})

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import sites from '../docs/frontages.js'
import {frontage,fences} from '../docs/fences.js'
const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name+'.json',import.meta.url)))
const city=read('city'),map=read('map')
const styles=[0,0,0,0]
const ground=(x,z)=>.072*x+.046*z
const paths=new Map()
function add(x,z,u,v,r){
 const a=u-x,b=v-z
 for(let i=Math.floor((Math.min(x,u)-r)/40);i<=Math.floor((Math.max(x,u)+r)/40);i++)
  for(let j=Math.floor((Math.min(z,v)-r)/40);j<=Math.floor((Math.max(z,v)+r)/40);j++){
   const k=i*1024+j
   if(!paths.has(k))paths.set(k,[])
   paths.get(k).push((p,q)=>{
    const t=Math.max(0,Math.min(1,((p-x)*a+(q-z)*b)/(a*a+b*b||1)))
    return Math.hypot(p-x-t*a,q-z-t*b)-r
   })
  }
}
for(const [w,,a] of [...map.r,...map.p])for(let i=2;i<a.length;i+=2)add(a[i-2],a[i-1],a[i],a[i+1],w/2)
for(const [x,z,a] of read('parking')){
 const dx=2*Math.sin(a),dz=2*Math.cos(a)
 add(x-dx,z-dz,x+dx,z+dz,1.45)
}
for(const row of sites){
 const [id,type,x,z,angle]=row
 styles[type]++
 assert.equal(city.b[id][0],type===3?'spa':'private')
 assert.notEqual(city.b[id][4],'Плаза')
 let boxes=0
 frontage(row,ground,true,(u,y,v,w,h,d,c,a,tilt=0)=>{
  assert.ok(w>0&&h>0&&d>0&&Number.isFinite(u+y+v+w+h+d+c+a+tilt))
  const along=Math.abs((u-x)*Math.cos(angle)+(v-z)*Math.sin(angle))
  const half=(Math.abs(Math.cos(a-angle))*(w*Math.cos(tilt)+h*Math.abs(Math.sin(tilt)))+d*Math.abs(Math.sin(a-angle)))/2
  assert.ok(along-half>(type===3?3.1:1.66),'Blocked gate '+id)
  const key=Math.floor(u/40)*1024+Math.floor(v/40)
  for(const gap of paths.get(key)||[])assert.ok(gap(u,v)>.2,'Path or bay occupied '+id)
  boxes++
 })
 assert.ok(boxes>14)
}
assert.ok(styles.every(n=>n>0))
for(const mobile of [false,true]){
 const scene=new T.Scene(),update=fences(scene,mobile)
 const mesh=scene.getObjectByName('Ворота и ограды')
 const on={houses:true,spa:true,private:true}
 for(const row of [sites[0],sites.at(-1)]){
  const [,,x,z]=row,eye=new T.Vector3(x,ground(x,z)+4,z)
  update(eye,on,ground,1)
  assert.ok(mesh.visible&&mesh.count>0&&mesh.count<mesh.instanceMatrix.count)
  assert.ok(mesh.instanceMatrix.array.subarray(0,mesh.count*16).every(Number.isFinite))
  update(eye,{...on,houses:false},ground,1)
  assert.ok(!mesh.visible)
  update(eye,{...on,spa:false,private:false},ground,1)
  assert.ok(!mesh.visible)
  eye.y+=600
  update(eye,on,ground,1)
  assert.ok(!mesh.visible)
 }
}
console.log('Open gates, clear paths, parking, visibility, instance budgets and styles passed',styles)

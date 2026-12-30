import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {skipStillObjects} from '../docs/still-objects.js'

test('Skipping still objects gives the same world matrices',()=>{
 let seed=5
 const random=()=>(seed=Math.imul(seed,48271)>>>0)/4294967296
 const build=()=>{
  const root=new T.Scene(),all=[]
  for(let i=0;i<60;i++){
   const o=new T.Object3D()
   ;(i<4?root:all[Math.floor(i/3)]).add(o)
   all.push(o)
  }
  return {root,all}
 }
 const plain=Object.getOwnPropertyDescriptor(T.Object3D.prototype,'updateMatrix').value
 const a=build(),b=build()
 for(const o of a.all)o.updateMatrix=plain
 a.root.updateMatrix=plain
 skipStillObjects()
 skipStillObjects()
 for(let round=0;round<300;round++){
  const i=Math.floor(random()*60),x=random()*9,r=random()*6,s=.5+random(),kind=Math.floor(random()*5),j=Math.floor(random()*4)
  for(const {root,all} of [a,b]){
   const o=all[i]
   if(kind===0)o.position.x=x
   if(kind===1)o.rotation.y=r
   if(kind===2)o.scale.setScalar(s)
   if(kind===3&&i>=4&&o.children.length===0)all[j].add(o)
   if(kind===4)o.getWorldPosition(new T.Vector3())
   if(round%3===0)root.updateMatrixWorld()
  }
  if(round%3===0)for(let k=0;k<60;k++)assert.deepEqual(b.all[k].matrixWorld.elements,a.all[k].matrixWorld.elements)
 }
 const o=b.all[10],before=o.matrixWorld
 let count=0
 const multiply=before.multiplyMatrices
 before.multiplyMatrices=function(...args){count++;return multiply.apply(this,args)}
 b.root.updateMatrixWorld();b.root.updateMatrixWorld()
 assert.equal(count,0)
 o.position.y++;b.root.updateMatrixWorld()
 assert.equal(count,1)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {gorgeCliffs} from '../docs/gorgeRelief.js'

test('Trees use the topmost rock surface, skipping steep faces and leaving distant ground alone',()=>{
 const rock=gorgeCliffs(new T.Scene(),()=>0,new T.MeshLambertMaterial({side:T.DoubleSide}))
 const {treeGround}=rock.userData
 const ray=new T.Raycaster(new T.Vector3(0,120,0),new T.Vector3(0,-1,0))
 assert.equal(treeGround(0,0,35),35)
 let steep=0,ledges=0
 for(let x=-1572;x<=-1524;x+=2)for(let z=1630;z<1668;z+=2){
  const y=treeGround(x,z,0)
  if(y===0)continue
  ray.ray.origin.set(x,120,z)
  const hit=ray.intersectObject(rock)[0]
  assert.ok(hit&&hit.point.y>0)
  if(y===undefined){
   assert.ok(Math.abs(hit.face.normal.y)<1/Math.hypot(1,1.08))
   steep++
  }else{
   assert.ok(Math.abs(y-hit.point.y)<.001)
   ledges++
  }
 }
 assert.ok(steep>0&&ledges>0)
})

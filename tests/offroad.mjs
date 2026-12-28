import assert from 'node:assert/strict'
import {test} from 'node:test'
import {walk} from '../docs/walk.js'
import {twoWheelers} from '../docs/walkTraffic.js'

for(const id of ['atv','moto','bike'])test(id+' starts clear of a wall and leaves the road',()=>{
 let view={X:0,Z:0,yaw:0,pitch:0}
 const vehicle={...(twoWheelers[id]??{length:2.32}),offRoad:true}
 const blocked=(x,z)=>z<=-20
 blocked.camera=(x,z)=>Math.abs(x)<1.5&&z>=3
 blocked.slide=(x,z,u,v)=>blocked(x+u,z+v)?[0,0]:[u,v]
 const mode=walk({camera:{read:()=>({...view}),write:v=>view=v},ride:()=>vehicle,
  blocked,blockedOnFoot:blocked,pilot:{kph:36}},null)
 assert.ok(mode.enter())
 assert.ok(Math.abs(view.X)>=1.5||view.Z< -3)
 assert.equal(mode.road,null)
 mode.move({forward:3,right:0,turn:0,tilt:0,dt:3})
 assert.ok(view.Z>=-20&&view.Z< -19.79)
})

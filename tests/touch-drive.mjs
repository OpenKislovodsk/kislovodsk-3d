import assert from 'node:assert/strict'
import {pedalSpeed} from '../docs/touch-drive.js'
import {walk} from '../docs/walk.js'

// The pedals have a separate brake and a deliberately limited reverse gear.
for(const dt of [1/20,1/60,1/120]){
 let speed=0
 for(let i=0;i<1/dt;i++)speed=pedalSpeed(speed,dt,true,false,60,false)
 assert.ok(Math.abs(speed-3.15)<.001)
 assert.ok(pedalSpeed(speed,dt,false,false,60,false)<speed)
 for(let i=0;i<1/dt;i++)speed=pedalSpeed(speed,dt,true,true,60,false)
 assert.equal(speed,0)
 for(let i=0;i<4/dt;i++)speed=pedalSpeed(speed,dt,true,false,60,true)
 assert.equal(speed,60/3.6/3)
}

const view={X:0,Z:0,yaw:0,pitch:0}
const vehicle={length:4}
const car=walk({
 camera:{read:()=>({...view}),write:v=>Object.assign(view,v)},
 blocked:()=>false,ride:()=>vehicle,pilot:{kph:60},
 startCar:()=>view
})
assert.ok(car.enter())
const input={dt:.05,forward:.05,turn:-.05,right:0,tilt:0}
car.move({...input,roadSpeed:0})
assert.equal(view.yaw,0)
assert.equal(view.Z,0)
car.move({...input,roadSpeed:4})
assert.ok(view.yaw<0&&view.X>0&&view.Z<0)
const angle=view.yaw
car.move({...input,roadSpeed:1,forward:-.05})
assert.ok(view.yaw>angle)
assert.equal(vehicle.steer,-1)

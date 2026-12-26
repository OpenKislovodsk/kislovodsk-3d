import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gorgeFlight,scenicModes} from '../docs/gorge-flight.js'
import {top} from '../docs/flight-control.js'

const dem=new Int16Array(readFileSync(new URL('../docs/elevation.bin',import.meta.url)).buffer)
function floor(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 return ((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-872
}
for(const [id,spec] of Object.entries(scenicModes)){
 test(id+' follows the gorge and can switch between manual and automatic flight',()=>{
  const view={cruise:{lens:1}}
  const flight=gorgeFlight({
   camera:{read:()=>view,write:v=>Object.assign(view,v)},floor,pilot:{kph:spec.speed}
  },id)
  flight.start()
  assert.ok(flight.auto)
  assert.ok(Math.hypot(view.X+2400,view.Z-2236)<100)
  let farthest=0
  for(let i=0;i<14000;i++){
   flight.move({dt:.2})
   const {x,y,z}=view.cruise
   assert.ok(y>=floor(x,z)+14&&y<=top)
   farthest=Math.max(farthest,z)
  }
  assert.ok(farthest>5900)
  const yaw=view.yaw
  flight.move({dt:.1,turn:.1})
  assert.ok(!flight.auto&&view.yaw>yaw)
  flight.toggle()
  assert.ok(flight.auto)
  flight.start([-3240,2570])
  assert.ok(Math.hypot(view.X+3240,view.Z-2570)<145)
  const y=view.cruise.y
  for(let i=0;i<40;i++)flight.move({dt:.1,lift:.1})
  assert.ok(view.cruise.y>y)
  flight.restore(view.yaw)
  assert.ok(!flight.auto)
  assert.ok(Number.isFinite(view.cruise.y))
 })
}

import test from 'node:test'
import assert from 'node:assert/strict'
import {eagleTour} from '../docs/tour.js'

const records=['spa','spa','sight','market','shop','hotel','food'].map((k,i)=>({
 k,i,code:'point'+i,x:450*Math.cos(i),z:520*Math.sin(i)
}))
const atlas={records,hidden:new Set()}
const height=(x,z)=>65*Math.sin(x/260)+35*Math.cos(z/190)
for(const kph of [30,60,100])test('Eagle completes each theme and low orbit at '+kph+' km/h',()=>{
 const next=eagleTour(atlas,()=>.99),dt=.1,c={x:0,z:0,y:40}
 let yaw=1.72,bank=0,last,airborne=false,arc=0,bearing
 const visited=[]
 for(let i=0;i<32000&&visited.length<records.length;i++){
  const cmd=next(dt,c,yaw,kph,height)
  const {target,phase,theme}=cmd
  const agl=c.y-height(c.x,c.z)
  if(agl>=100)airborne=true
  if(airborne)assert.ok(agl>=100-1e-6&&agl<=1000+1e-6)
  const b=Math.atan2(c.x-target.x,c.z-target.z)
  if(phase!==last){
   if(phase==='descend')assert.ok(agl>=995)
   if(phase==='circle'){assert.ok(agl<=107);arc=0}
   if(phase==='depart'){
    assert.ok(arc>6.2)
    visited.push([theme,target.code])
   }
   if(last==='depart')assert.ok(agl>=995)
  }
  if(phase==='circle'){
   if(last==='circle')arc-=Math.atan2(Math.sin(b-bearing),Math.cos(b-bearing))
   assert.ok(Math.abs(Math.hypot(c.x-target.x,c.z-target.z)-115)<21)
  }
  bearing=b;last=phase
  bank+=(cmd.turn/dt*.68-bank)*(1-Math.exp(-4.3*dt))
  yaw+=bank*dt*1.1
  c.x-=Math.sin(yaw)*kph/3.6*dt
  c.z-=Math.cos(yaw)*kph/3.6*dt
  c.y=cmd.altitude(c.y,c.x,c.z,dt)
 }
 assert.deepEqual(visited.map(([k])=>k),records.map(p=>p.k))
 assert.equal(new Set(visited.map(([,code])=>code)).size,records.length)
})

test('Every theme can open a tour and high starts descend gradually',()=>{
 const themes=new Set()
 let seed=5
 for(let i=0;i<100;i++){
  const tour=eagleTour(atlas,()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
  const cmd=tour(.1,{x:0,y:1800,z:0},0,60,()=>0)
  themes.add(cmd.theme)
  const y=cmd.altitude(1800,0,0,.1)
  assert.ok(y<1800&&y>=1797)
 }
 assert.deepEqual(themes,new Set(records.map(p=>p.k)))
})

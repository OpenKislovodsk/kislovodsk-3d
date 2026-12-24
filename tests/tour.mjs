import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {airTour,groundTour} from '../docs/tour.js'
import {walk} from '../docs/walk.js'

const places=JSON.parse(readFileSync(new URL('../docs/places.json',import.meta.url)))
const keys=new Map(places.map(([,x,z],i)=>['p'+i,{x,z}]))
test('Autopilot visits both sides of the park at eagle, helicopter and aircraft speeds',()=>{
 for(const speed of [60,100,300,1235]){
  const c={x:-182,y:80,z:134},step=airTour(keys)
  let yaw=-1.42,bank=0
  const dt=.05,visited=new Set()
  for(let i=0;i<18000;i++){
   const {forward,turn,lift}=step(dt,c,yaw,speed,()=>0)
   assert.ok(Math.abs(turn)<=dt&&Math.abs(lift)<=dt&&forward>0&&forward<=dt)
   if(speed<=100){
    bank+=(turn/dt*.68-bank)*(1-Math.exp(-4.3*dt))
    yaw+=bank*dt*1.1
   }else yaw+=turn*1.1
   const d=speed/3.6*(speed<=100?dt:forward)
   c.x-=Math.sin(yaw)*d;c.z-=Math.cos(yaw)*d
   for(const k of ['p0','p6','p8','p3']){
    const p=keys.get(k)
    if(Math.hypot(c.x-p.x,c.z-p.z)<Math.max(100,speed*.45))visited.add(k)
   }
  }
  assert.equal(visited.size,4,String(speed)+' '+[...visited])
 }
})
test('Ground tour turns away from a wall and keeps moving without crossing it',()=>{
 for(const kph of [5,30,100]){
  const blocked=(x,z)=>z<=-4
  const step=groundTour(blocked)
  let view={X:0,Z:0,yaw:0,pitch:0}
  const ground=walk({camera:{read:()=>view,write:v=>view=v},blocked,pilot:{kph}},null)
  for(let i=0;i<200;i++){
   ground.move({...step(.05,view.X,view.Z,view.yaw,kph),right:0,tilt:0})
   assert.ok(view.Z> -4)
  }
  assert.ok(Math.hypot(view.X,view.Z)>6)
 }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {walkingGait} from '../docs/people-gait.js'
import {pedestrianSpacing} from '../docs/pedestrianSpacing.js'

const turn=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))
// Walkers who meet and pass on a narrow pavement, at common screen rates.
for(const fps of [30,41,60,120])test('nobody trembles while passing at '+fps+' fps',()=>{
 const spacing=pedestrianSpacing(),gait=walkingGait(),last=[]
 let clock=0,noise=7
 for(let f=0;f<fps*40;f++){
  // Real frames are uneven.
  noise=noise*16807%2147483647
  clock+=(.6+.8*noise/2147483647)/fps
  const people=[]
  for(let i=0;i<6;i++){
   const dir=i%2?-1:1,speed=1.07+.06*i,len=30,q=(clock*speed+i*3)%(2*len),s=q<len?q:2*len-q
   people.push({motionId:i,x:dir*.2,y:0,z:dir*(s-15),yaw:dir*(q<len?1:-1)>0?0:Math.PI,speed,idle:false,child:false})
  }
  const before=last.map(s=>s&&{...s})
  spacing.update(clock,people,null,()=>0)
  gait.begin(clock)
  for(const w of people){
   const {yaw,pace,steps}=gait.follow(w.motionId,w.x,w.z,w.yaw,w.speed),old=before[w.motionId],dt=clock-(old?.clock??clock)
   if(old){
    assert.ok(turn(yaw,old.yaw)<=3.6*dt+1e-9,'turns in a jerk')
    assert.ok(Math.abs(pace-old.pace)<=9.1*dt,'jumps between walking and standing')
    assert.ok(steps>=old.steps&&steps-old.steps<2.2*dt+.001,'steps run backwards or skip')
   }
   last[w.motionId]={yaw,pace,steps,clock}
  }
 }
})
test('a steady walker walks and a held one comes to rest',()=>{
 const gait=walkingGait()
 let s,z=0,t=0
 for(let f=0;f<240;f++){t+=1/120;if(f<120)z+=1.2/120;gait.begin(t);s=gait.follow(1,0,z,0,1.2);if(f===119)assert.equal(s.pace,1)}
 assert.equal(s.pace,0)
 assert.ok(Math.abs(s.steps-1.2)<.2)
 // The same picture twice, or a pause, changes nothing.
 const {steps,yaw}=s
 gait.begin(t);s=gait.follow(1,0,z,2,1.2)
 assert.deepEqual([s.steps,s.yaw],[steps,yaw])
})

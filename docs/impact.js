import * as T from './three.module.min.js'
import {meetsVehicle} from './walkTraffic.js?v=21323'

// Sweep the footprint, including reverse travel. Reject teleports, parked
// cars and vertically separated paths such as a bridge over a footpath.
export function sweptDriver(a,b,dt){
 if(!a||!b||a.id!==b.id||dt<=0||dt>.55)return null
 const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)
 if(d<.003||d>dt*105+.1)return null
 const n=Math.max(1,Math.ceil(d/.4)),pose={...b}
 return {vx:dx/dt,vz:dz/dt,hits(w){
  if(w.seated||w.child||Math.abs(w.x-b.x)>d+b.half+b.w+1||Math.abs(w.z-b.z)>d+b.half+b.w+1)return false
  for(let i=1;i<=n;i++){
   const k=i/n
   if(Math.abs(w.y-(a.y+(b.y-a.y)*k))>1.3)continue
   pose.x=a.x+dx*k;pose.z=a.z+dz*k
   if(meetsVehicle(w.x,w.z,pose,.26))return true
  }
  return false
 }}
}

function debris(scene){
 const group=new T.Group(),matrix=new T.Object3D(),color=new T.Color()
 const strand=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>
  new T.Vector3((i-6)*.042,.065*Math.sin(i*1.3),.05*Math.cos(i*1.3))))
 const forms=[new T.IcosahedronGeometry(1,1),new T.CapsuleGeometry(.085,.24,5,10),new T.TubeGeometry(strand,40,.024,8)]
 const batches=forms.map((g,i)=>{
  const mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:i===1?.7:.32}),i?96:1152)
  mesh.count=0;mesh.frustumCulled=false;group.add(mesh)
  return mesh
 })
 group.name='Осколки при столкновении';scene.add(group)
 const bursts=[]
 const rnd=Math.random
 function emit(w,t,car){
  if(bursts.length===12)bursts.shift()
  const pieces=[]
  const palette=[0x364052,0x263346,0x835340,0x536e65,0x813832]
  for(let i=0;i<94;i++){
   const type=i<5?1:i<9?2:0
   const c=i<4?palette[(Math.abs(w.seed)+i)%palette.length|0]:i===4?0xbe8464:i%3?0xa60918:0x620313
   const k=type?.8+rnd()*.35:.013+.057*rnd()**3
   const angle=rnd()*Math.PI*2,v=1+6*rnd(),carry=rnd()*.24
   pieces.push({type,c,k,angle,h:.64+rnd()*.84,vx:v*Math.cos(angle)+car.vx*carry,vz:v*Math.sin(angle)+car.vz*carry,vy:1+rnd()*6})
  }
  bursts.push({x:w.x,y:w.y,z:w.z,start:t,pieces})
 }
 function draw(t,enabled){
  for(const m of batches)m.count=0
  if(!enabled)bursts.length=0
  while(bursts.length&&t-bursts[0].start>4)bursts.shift()
  for(const {x,y,z,start,pieces} of bursts){
   const age=t-start,fade=Math.min(1,4-age)
   for(const p of pieces){
    const {type,c,k,angle,h,vx,vz,vy}=p
    const fall=(vy+Math.sqrt(vy*vy+19.62*h))/9.81
    const f=Math.min(fall,age),rest=age>=fall
    const r=k*fade,m=batches[type],index=m.count++
    matrix.position.set(x+vx*f,y+Math.max(0,h+vy*f-4.905*f*f)+(type?.086:.015),z+vz*f)
    matrix.rotation.set(rest?Math.PI/2:f*9,angle+f*6,rest?0:f*4)
    if(!type&&rest)matrix.scale.set(r*2.7,r*2,.011*fade)
    else matrix.scale.set(r,type?r:1.9*r,r)
    matrix.updateMatrix()
    m.setMatrixAt(index,matrix.matrix)
    m.setColorAt(index,color.set(c))
   }
  }
  group.visible=!!bursts.length
  for(const m of batches)if(m.count)m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true
  return group.visible
 }
 return {emit,draw}
}
export function impacts(scene){
 let previous,last=0,fx,voice=-1
 const hidden=new Map()
 return function update(t,driver,people,cry,enabled){
  const car=sweptDriver(previous,driver,t-last)
  previous=driver?{...driver}:null;last=t
  for(const [id,until] of hidden)if(t>=until)hidden.delete(id)
  for(const w of people){
   if(!w.available||w.seated)continue
   if(hidden.has(w.motionId)){w.available=false;continue}
   if(!car?.hits(w))continue
   hidden.set(w.motionId,t+24)
   w.available=false
   fx??=debris(scene)
   fx.emit(w,t,car)
   if(t-voice>.35){cry?.();voice=t}
  }
  return fx?.draw(t,enabled)
 }
}

// A short voiced /a/ with three resonances, routed through the game mixer.
export function impactCry(ctx,output,volume){
 if(!ctx||ctx.state!=='running'||!volume)return
 const t=ctx.currentTime,src=ctx.createOscillator(),gain=ctx.createGain()
 src.type='sawtooth'
 const f=235+Math.random()*65
 for(const [dt,p] of [[0,.76],[.068,1.56],[.19,1.42],[.27,1.49],[.55,.93],[.72,.68]])
  src.frequency.linearRampToValueAtTime(f*p,t+dt)
 for(const [frequency,q] of [[790,4],[1190,6],[2770,9]]){
  const formant=ctx.createBiquadFilter()
  formant.type='bandpass';formant.frequency.value=frequency;formant.Q.value=q
  src.connect(formant).connect(gain)
 }
 gain.gain.setValueAtTime(0,t)
 gain.gain.linearRampToValueAtTime(volume*.69,t+.034)
 gain.gain.exponentialRampToValueAtTime(.0001,t+.74)
 gain.connect(output)
 src.onended=()=>{src.disconnect();gain.disconnect()}
 src.start(t);src.stop(t+.75)
}

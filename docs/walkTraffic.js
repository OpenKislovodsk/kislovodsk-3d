import {t as translate} from './language.js?v=21323'
export const walkerRadius=.33

export function meetsVehicle(x,z,{x:u,z:v,dx,dz,half,w},radius=walkerRadius){
 const forward=Math.abs((x-u)*dx+(z-v)*dz)
 const side=Math.abs((x-u)*dz-(z-v)*dx)
 return Math.hypot(Math.max(0,forward-half),Math.max(0,side-w))<radius
}

// Oriented footprints share the same separating axes in traffic and manual driving.
export function vehicleOverlap(a,b){
 const {x,z,dx,dz,half,w}=a
 const u=x-b.x,v=z-b.z
 const reach=half>4.5||b.half>4.5?half+b.half+w+b.w:8
 if(u*u+v*v>reach*reach)return false
 const dot=Math.abs(dx*b.dx+dz*b.dz),cross=Math.abs(dx*b.dz-dz*b.dx)
 return Math.abs(u*dx+v*dz)<=half+dot*b.half+cross*b.w&&
  Math.abs(u*dz-v*dx)<=w+cross*b.half+dot*b.w&&
  Math.abs(u*b.dx+v*b.dz)<=b.half+dot*half+cross*w&&
  Math.abs(u*b.dz-v*b.dx)<=b.w+cross*half+dot*w
}

// Compare the two chassis at the contact, not at their centres. On a steep
// street the two ends of a bus may be on different sides of a height step.
export function vehicleContact(a,b,ground){
 if(!vehicleOverlap(a,b))return false
 if(!ground)return true
 const baseA=a.y??ground(a.x,a.z),baseB=b.y??ground(b.x,b.z)
 if(Math.abs(baseA-baseB)<1.65)return true
 const x=(a.x*b.half+b.x*a.half)/(a.half+b.half)
 const z=(a.z*b.half+b.z*a.half)/(a.half+b.half)
 function contactHeight(p,y){
  const offset=Math.max(-p.half,Math.min(p.half,(x-p.x)*p.dx+(z-p.z)*p.dz))
  const slope=p.slope??Math.atan2(ground(p.x+p.dx*p.half,p.z+p.dz*p.half)-
   ground(p.x-p.dx*p.half,p.z-p.dz*p.half),p.half*2)
  return y+offset*Math.tan(slope)
 }
 return Math.abs(contactHeight(a,baseA)-contactHeight(b,baseB))<1.65
}

export const twoWheelers={
 bike:{length:2.1,width:.8,height:2.05},
 moto:{length:2.25,width:.94,height:2.05}
}

export function vehicleFootprint(x,z,yaw,car){
 // Leave room for the handlebars, front mudguard and the rider's elbows.
 const narrow=car.width<1
 return {x,z,dx:-Math.sin(yaw),dz:-Math.cos(yaw),half:car.length/2+(narrow?.26:.08),w:car.width/2+(narrow?.13:.06)}
}

// Stand the four tyres on the rendered surface. The best plane through their
// contacts gives pitch and roll, so a car leans with a cross slope instead of
// hovering level above it. Positive roll lifts the local +X side.
export function vehicleSurface(ground,x,z,dx,dz,length,width){
 const span=length*.3,side=width*.42
 const at=(along,across)=>ground(x+dx*along+dz*across,z+dz*along-dx*across)
 const a=at(span,side),b=at(span,-side),c=at(-span,side),d=at(-span,-side)
 const grade=(a+b-c-d)/(4*span)
 // A kerb or a parapet under one side is not a banked road.
 const cross=Math.max(-.36,Math.min(.36,(a+c-b-d)/(4*side)))
 const slope=Math.atan(grade),mean=(a+b+c+d)/4
 // Twisted ground leaves one diagonal low. Rest on the high one, within the
 // travel of the suspension, and keep the floor clear of a crest.
 const twist=Math.abs(a+d-b-c)/4
 const y=Math.max(mean+Math.min(.05,twist),at(0,0)-.1)
 return {y:y+.015,slope,roll:Math.atan(cross*Math.cos(slope)),cross}
}

// Keep the bonnet and boot lower than the cabin. The obstacle still uses
// the full footprint, including the clearance around both bumpers.
export function carTop(x,z,p,height){
 const u=x-p.x,v=z-p.z
 const along=Math.abs(u*p.dx+v*p.dz)/p.half
 const across=Math.abs(u*p.dz-v*p.dx)/p.w
 const cabin=Math.max(0,Math.min(1,(.82-along)*4,(1.13-across)*4))
 return height*(.67+.33*cabin)
}

export function walkingHorn(status,enabled=()=>true){
 let audio,buffer,loading,waiting,last=-Infinity,playing
 const sounded=new Map()
 function wake(){
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!Audio)return
  audio??=new Audio()
  if(audio.state==='suspended')audio.resume().catch(()=>{})
  loading??=fetch(new URL('./car-horn.wav?v=1',import.meta.url))
   .then(response=>{if(!response.ok)throw Error(response.status);return response.arrayBuffer()})
   .then(bytes=>audio.decodeAudioData(bytes))
   .then(sample=>{buffer=sample},()=>{loading=undefined})
 }
 function sound(pan,distance){
  if(!buffer||audio?.state!=='running'||document.hidden)return false
  const source=audio.createBufferSource(),gain=audio.createGain(),side=audio.createStereoPanner?.()
  source.buffer=buffer
  gain.gain.value=.38/(1+distance*.12)
  source.connect(gain)
  if(side){
   side.pan.value=pan*.78
   gain.connect(side).connect(audio.destination)
  }else gain.connect(audio.destination)
  playing=source
  source.onended=()=>{
   if(playing===source)playing=null
   source.disconnect();gain.disconnect();side?.disconnect()
  }
  source.start()
  return true
 }
 function update(t,drivers,x,z,yaw){
  const queue=Array.isArray(drivers)?drivers:drivers?[drivers]:[]
  if(!queue.length){
   waiting=undefined;status.hidden=true;sounded.clear()
  }
  const audible=enabled()
  if(!audible||!queue.length){
   playing?.stop?.();playing=null
   if(!queue.length)return
  }
  waiting??=t
  if(t-waiting<.65)return
  const message=translate(queue.length>1?'Машины ждут. Освободи проезд.':'Машина ждёт. Освободи проезд.')
  if(status.textContent!==message)status.textContent=message
  status.hidden=false
  if(!audible||t-last<.72||playing)return
  for(const driver of sounded.keys())if(!queue.includes(driver))sounded.delete(driver)
  // Let each driver sound once before the first one repeats.
  const car=queue.find(driver=>!sounded.has(driver))??queue.reduce((a,b)=>sounded.get(a)<=sounded.get(b)?a:b)
  if(t-(sounded.get(car)??-Infinity)<4)return
  const dx=car.x-x,dz=car.z-z,distance=Math.hypot(dx,dz)
  if(sound((dx*Math.cos(yaw)-dz*Math.sin(yaw))/(distance||1),distance)){
   sounded.set(car,t);last=t
  }
 }
 return {wake,update}
}

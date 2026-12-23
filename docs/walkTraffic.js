export const walkerRadius=.33

export function meetsVehicle(x,z,{x:u,z:v,dx,dz,half,w},radius=walkerRadius){
 const forward=Math.abs((x-u)*dx+(z-v)*dz)
 const side=Math.abs((x-u)*dz-(z-v)*dx)
 return Math.hypot(Math.max(0,forward-half),Math.max(0,side-w))<radius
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

export function walkingHorn(status){
 let audio,buffer,loading,waiting,last=-Infinity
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
  source.onended=()=>{source.disconnect();gain.disconnect();side?.disconnect()}
  source.start()
  return true
 }
 function update(t,car,x,z,yaw){
  if(!car){waiting=undefined;status.hidden=true;return}
  waiting??=t
  if(t-waiting<.65||t-last<4)return
  status.hidden=false
  const dx=car.x-x,dz=car.z-z,distance=Math.hypot(dx,dz)
  if(sound((dx*Math.cos(yaw)-dz*Math.sin(yaw))/(distance||1),distance))last=t
 }
 return {wake,update}
}

export const walkerRadius=.33

export function meetsVehicle(x,z,{x:u,z:v,dx,dz,half,w},radius=walkerRadius){
 const forward=Math.abs((x-u)*dx+(z-v)*dz)
 const side=Math.abs((x-u)*dz-(z-v)*dx)
 return Math.hypot(Math.max(0,forward-half),Math.max(0,side-w))<radius
}

export function walkingHorn(status){
 let audio,waiting,last=-Infinity
 function wake(){
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!Audio)return
  audio??=new Audio()
  if(audio.state==='suspended')audio.resume().catch(()=>{})
 }
 function sound(pan){
  if(audio?.state!=='running'||document.hidden)return
  const at=audio.currentTime,gain=audio.createGain(),side=audio.createStereoPanner?.()
  gain.gain.setValueAtTime(.001,at)
  gain.gain.linearRampToValueAtTime(.047,at+.035)
  gain.gain.setValueAtTime(.047,at+.15)
  gain.gain.exponentialRampToValueAtTime(.001,at+.29)
  if(side){
   side.pan.value=pan
   gain.connect(side).connect(audio.destination)
  }else gain.connect(audio.destination)
  for(const [i,hz] of [392,466].entries()){
   const tone=audio.createOscillator()
   tone.type='triangle';tone.frequency.value=hz
   tone.connect(gain);tone.start(at);tone.stop(at+.3)
   tone.onended=()=>{
    tone.disconnect()
    if(i===1){gain.disconnect();side?.disconnect()}
   }
  }
 }
 function update(t,car,x,z,yaw){
  if(!car){waiting=undefined;status.hidden=true;return}
  waiting??=t
  if(t-waiting<.65||t-last<4)return
  last=t;status.hidden=false
  const dx=car.x-x,dz=car.z-z
  sound((dx*Math.cos(yaw)-dz*Math.sin(yaw))/(Math.hypot(dx,dz)||1))
 }
 return {wake,update}
}

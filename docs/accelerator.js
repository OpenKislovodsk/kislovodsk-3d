// Signed longitudinal speed (m/s). Throttle is independent of steering.
export function pedalSpeed(speed,dt,gas,brake,limit,reverse){
 const target=limit/3.6/(reverse?3:1)
 if(brake)return Math.max(0,speed-8.2*dt)
 if(!gas)return Math.max(0,speed-(1.35+.06*speed)*dt)
 const thrust=Math.min(7.5,Math.max(3.15,limit/38))*(reverse?.72:1)
 return Math.min(target,speed+thrust*dt)
}
export function engineSpeed(speed,dt,gas,back,limit,handbrake=false){
 if(handbrake){
  const remaining=pedalSpeed(Math.abs(speed),dt,false,true,limit,false)
  return remaining&&Math.sign(speed)*remaining
 }
 const reverse=speed<0||(!speed&&back&&!gas)
 return (reverse?-1:1)*pedalSpeed(Math.abs(speed),dt,reverse?back:gas,reverse?gas:back,limit,reverse)
}

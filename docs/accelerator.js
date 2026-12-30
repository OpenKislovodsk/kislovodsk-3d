// Signed longitudinal speed (m/s). Throttle is independent of steering.
export function pedalSpeed(speed,dt,gas,brake,limit,reverse){
 const target=(reverse?Math.min(limit,5):limit)/3.6
 if(brake)return Math.max(0,speed-8.2*dt)
 if(!gas)return Math.max(0,speed-(1.35+.06*speed)*dt)
 const thrust=reverse?1.8:Math.min(7.5,Math.max(3.15,limit/38))
 return Math.min(target,speed+thrust*dt)
}
export function engineSpeed(speed,dt,gas,back,limit){
 const reverse=speed<0||(!speed&&back&&!gas)
 return (reverse?-1:1)*pedalSpeed(Math.abs(speed),dt,reverse?back:gas,reverse?gas:back,limit,reverse)
}

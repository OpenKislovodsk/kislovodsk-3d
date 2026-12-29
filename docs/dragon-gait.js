// One complete left/right cycle in metres. Advance this clock only by
// accepted travel, so backing up reverses the gait and walls stop it.
export const strideLength=2.8
export function footstep(gait,side){
 if(!gait?.weight)return {z:0,lift:0}
 const {phase,weight,turn}=gait
 const cycle=phase+(side<0?.5:0)
 const t=(cycle-Math.floor(cycle))*2
 // The planted foot stays fixed in world space for half the cycle.
 // The returning foot swings clear, easing into the next contact.
 const u=t-1
 const sweep=t<1?t:1-u*u*(3-2*u)
 const direction=1-Math.abs(turn)+side*turn
 return {
  z:(sweep-.5)*strideLength*.5*weight*direction,
  lift:t<1?0:weight*Math.sin(Math.PI*u)**2
 }
}

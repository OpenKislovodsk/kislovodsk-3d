const {max,min,sin,cos,PI}=Math
const clamp=(v,a,b)=>max(a,min(v,b))

export const MACH=1235 // Fixed reference for horizontal ground speed, km/h.
export function drone({camera,pilot,attitude}){
 return {move({right,forward,lift,turn,tilt,zoom,velocity,target,dt}){
  if(!dt)return 0
  let {X,Z,dist,yaw,pitch,cruise,fov}=camera.read()
  // Blend a brief acceleration response with a milder cruising attitude.
  const blend=-Math.expm1(-dt/.13)
  const lean=(i,degrees)=>{
   const v=velocity[i],push=clamp(target[i],-1,1)-v
   const response=v*.42+(v*push>=0?push:0)
   return response*pilot.lean*degrees*PI/180
  }
  attitude.nose+=(lean(1,8)-attitude.nose)*blend
  attitude.bank+=(lean(0,10)-attitude.bank)*blend
  // Keep the existing vertical/zoom gain. Horizontal distances are in metres.
  const speed=.4*(1+(pilot.kph-110)/300)
  const x0=X,z0=Z
  const scale=min(MACH,pilot.kph)/3.6/max(1,Math.hypot(right,forward)/dt)
  X+=scale*(right*cos(yaw)-forward*sin(yaw))
  Z-=scale*(right*sin(yaw)+forward*cos(yaw))
  // Measure the bounded translation before orbit compensation for yaw.
  X=clamp(X,-6050,6820)
  Z=clamp(Z,-7300,6250)
  const travelled=Math.hypot(X-x0,Z-z0)
  // Lift is a world-space translation. Zoom alone changes orbit distance.
  if(cruise&&lift){
   const climb=max(clamp(dist*.25,12,240),cruise.y*.65)*speed
   cruise.y=min(42000000,cruise.y+lift*climb)
  }
  if(zoom)dist=clamp(dist*Math.exp(zoom*.85*speed),42,6800)
  if(turn&&cruise){
   cruise.turnFov??=fov
   const reach=dist*Math.tan(PI/8)/Math.tan(cruise.turnFov*PI/360)*cos(pitch)
   const next=yaw+turn*1.1
   // Move the orbit target by the inverse of the camera's arc.
   const nx=X+reach*(sin(yaw)-sin(next)),nz=Z+reach*(cos(yaw)-cos(next))
   if(nx>=-6050&&nx<=6820&&nz>=-7300&&nz<=6250){X=nx;Z=nz;yaw=next}
  }
  if(tilt)pitch=clamp(pitch+tilt*.75,.15,1.5707)
  camera.write({X,Z,dist,yaw,pitch})
  return travelled
 }}
}

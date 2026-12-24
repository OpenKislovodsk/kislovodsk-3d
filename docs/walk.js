export function walk({camera,blocked,pilot},speed=1.65){
 const limit=p=>Math.max(-1.35,Math.min(1.35,p))
 return {
  ground:true,
  enter(){
   const view=camera.read()
   // Search outward from the map focus, including when it lies inside a building.
   for(let r=0;r<=250;r++){
    const count=Math.max(1,Math.ceil(2*Math.PI*r))
    for(let i=0;i<count;i++){
     const angle=i*2*Math.PI/count
     const X=view.X+r*Math.sin(angle),Z=view.Z+r*Math.cos(angle)
     if(X>=-11360&&X<=6820&&Z>=-7300&&Z<=6250&&!blocked(X,Z)){
      camera.write({...view,X,Z,pitch:0,dist:60})
      return true
     }
    }
   }
   return false
  },
  look(dx,dy){
   const v=camera.read()
   v.yaw-=dx*.004*pilot.x
   v.pitch=limit(v.pitch+dy*.004*pilot.y)
   camera.write(v)
  },
  move({forward,right,turn,tilt}){
   const v=camera.read()
   v.yaw+=turn*1.6
   v.pitch=limit(v.pitch+tilt)
   const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
   const mps=speed??pilot.kph/3.6
   const dx=mps*(right*c-forward*s),dz=-mps*(right*s+forward*c)
   const steps=Math.ceil(Math.hypot(dx,dz)/.2)
   for(let i=0;i<steps;i++){
    if(!blocked(v.X+dx/steps,v.Z))v.X+=dx/steps
    if(!blocked(v.X,v.Z+dz/steps))v.Z+=dz/steps
   }
   camera.write(v)
  }
 }
}

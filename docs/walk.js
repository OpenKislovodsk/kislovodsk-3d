export function walk({camera,blocked,blockedOnFoot=blocked,pilot},speed=1.65){
 let lift=0,vertical=0
 const limit=p=>Math.max(-1.35,Math.min(1.35,p))
 return {
  ground:true,
  enter(){
   const view=camera.read()
   lift=vertical=0
   // Search outward from the map focus, including when it lies inside a building.
   for(let r=0;r<=250;r++){
    const count=Math.max(1,Math.ceil(2*Math.PI*r))
    for(let i=0;i<count;i++){
     const angle=i*2*Math.PI/count
     const X=view.X+r*Math.sin(angle),Z=view.Z+r*Math.cos(angle)
     if(!blockedOnFoot(X,Z)){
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
  jump(){if(!lift&&!vertical)vertical=3.8},
  tick(dt){
   if(dt<=0||!lift&&!vertical)return false
   lift=Math.max(0,lift+vertical*dt-4.9*dt*dt)
   vertical=lift?vertical-9.8*dt:0
   return true
  },
  get lift(){return lift},
  move({forward,right,turn,tilt,sprint}){
   const v=camera.read()
   v.yaw+=turn*1.6
   v.pitch=limit(v.pitch+tilt)
   const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
   const pace=speed*(sprint?2.15:1)
   const dx=pace*(right*c-forward*s),dz=-pace*(right*s+forward*c)
   const steps=Math.ceil(Math.hypot(dx,dz)/.2)
   for(let i=0;i<steps;i++){
    if(!blockedOnFoot(v.X+dx/steps,v.Z))v.X+=dx/steps
    if(!blockedOnFoot(v.X,v.Z+dz/steps))v.Z+=dz/steps
   }
   camera.write(v)
  }
 }
}

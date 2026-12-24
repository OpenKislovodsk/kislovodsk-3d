export function walk({camera,blocked,blockedOnFoot=blocked,terrain=()=>0,vehicleTop=()=>null,pilot},speed=1.65){
 let feet=0,vertical=0,grounded=true
 function stepTo(v,x,z){
  if(blockedOnFoot(x,z,feet,v))return
  v.X=x;v.Z=z
  if(!grounded)return
  const top=vehicleTop(x,z),floor=top??terrain(x,z)
  if(top!=null||feet-floor<=.25)feet=floor
  else grounded=false
 }
 const limit=p=>Math.max(-1.35,Math.min(1.35,p))
 return {
  ground:true,
  enter(){
   const view=camera.read()
   feet=vertical=0;grounded=true
   // Search outward from the map focus, including when it lies inside a building.
   for(let r=0;r<=250;r++){
    const count=Math.max(1,Math.ceil(2*Math.PI*r))
    for(let i=0;i<count;i++){
     const angle=i*2*Math.PI/count
     const X=view.X+r*Math.sin(angle),Z=view.Z+r*Math.cos(angle)
     if(!blockedOnFoot(X,Z,terrain(X,Z))){
      feet=terrain(X,Z)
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
  jump(){
   if(!grounded)return
   grounded=false;vertical=5.9
  },
  tick(dt){
   if(dt<=0)return false
   const {X,Z}=camera.read(),ground=terrain(X,Z)
   if(grounded&&feet-ground<.15)return false
   const top=vehicleTop(X,Z),floor=top??ground
   if(grounded){
    if(feet-floor<.15)return false
    grounded=false
   }
   const before=feet
   feet+=vertical*dt-4.9*dt*dt
   vertical-=9.8*dt
   if(vertical<=0&&feet<=floor&&before>=floor-.12){
    feet=floor;vertical=0;grounded=true
   }else if(feet<ground){
    feet=ground;vertical=0;grounded=true
   }
   return true
  },
  get lift(){
   const {X,Z}=camera.read()
   return Math.max(0,feet-terrain(X,Z))
  },
  move({forward,right,turn,tilt,sprint}){
   const v=camera.read()
   v.yaw+=turn*1.6
   v.pitch=limit(v.pitch+tilt)
   const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
   const pace=speed*(sprint?2.15:1)
   const dx=pace*(right*c-forward*s),dz=-pace*(right*s+forward*c)
   const steps=Math.ceil(Math.hypot(dx,dz)/.2)
   for(let i=0;i<steps;i++){
    if(dx)stepTo(v,v.X+dx/steps,v.Z)
    if(dz)stepTo(v,v.X,v.Z+dz/steps)
   }
   camera.write(v)
  }
 }
}

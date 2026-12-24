export function walk({camera,blocked,blockedOnFoot=blocked,terrain=()=>0,vehicleTop=()=>null,vehicleAt=(x,z)=>({top:vehicleTop(x,z)}),pilot},speed=1.65){
 let feet=0,vertical=0,grounded=true,rider=null,exit=null
 function release(){
  if(rider)rider.pose.ridden=false
  rider=null
 }
 function stand(v,contact){
  if(contact?.pose!==rider?.pose)release()
  if(contact?.pose){
   const p=contact.pose,u=v.X-p.x,w=v.Z-p.z
   p.ridden=true
   rider={pose:p,along:u*p.dx+w*p.dz,side:u*p.dz-w*p.dx}
  }
 }
 function follow(){
  if(!rider)return false
  const v=camera.read(),{pose:p,along,side}=rider
  if(p.active===false){release();grounded=false;return true}
  const X=p.x+p.dx*along+p.dz*side,Z=p.z+p.dz*along-p.dx*side
  const contact=vehicleAt(X,Z)
  if(contact?.pose!==p){release();grounded=false;return true}
  if(X===v.X&&Z===v.Z&&feet===contact.top)return false
  feet=contact.top
  camera.write({...v,X,Z})
  return true
 }
 // A jump from the car needs a horizontal component. Pick the nearest
 // clear side, checking the passage as well as the landing on the ground.
 function landing(){
  const v=camera.read(),{pose:p,side}=rider
  const first=side>=0?1:-1
  for(const sign of [first,-first]){
   const distance=sign*(p.w+.65)-side
   const dx=p.dz*distance,dz=-p.dx*distance
   const X=v.X+dx,Z=v.Z+dz,ground=terrain(X,Z)
   if(Math.abs(ground-terrain(v.X,v.Z))>.85||blockedOnFoot(X,Z,ground,v))continue
   const n=Math.ceil(Math.abs(distance)/.2)
   let clear=true
   for(let i=1;i<n;i++){
    if(blockedOnFoot(v.X+dx*i/n,v.Z+dz*i/n,feet+.2,v)){clear=false;break}
   }
   if(clear)return {dx,dz,remaining:.7}
  }
 }
 function stepTo(v,x,z){
  if(blockedOnFoot(x,z,feet,v))return
  v.X=x;v.Z=z
  if(!grounded)return
  const contact=vehicleAt(x,z),top=contact?.top,floor=top??terrain(x,z)
  if(top!=null||feet-floor<=.25)feet=floor
  else grounded=false
  if(grounded)stand(v,contact)
  else release()
 }
 const limit=p=>Math.max(-1.35,Math.min(1.35,p))
 return {
  ground:true,follow,leave:release,
  get riding(){return rider?.pose},
  enter(){
   const view=camera.read()
   release();exit=null;feet=vertical=0;grounded=true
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
   if(rider){
    exit=landing()
    if(!exit)return
   }
   release();grounded=false;vertical=5.9
  },
  tick(dt){
   if(dt<=0||rider)return false
   if(exit){
    const v=camera.read(),elapsed=Math.min(dt,exit.remaining)
    const dx=exit.dx*elapsed/.7,dz=exit.dz*elapsed/.7
    const steps=Math.ceil(Math.hypot(dx,dz)/.2)
    for(let i=0;i<steps;i++)stepTo(v,v.X+dx/steps,v.Z+dz/steps)
    camera.write(v)
    exit.remaining-=elapsed
    if(exit.remaining<=0)exit=null
   }
   const {X,Z}=camera.read(),ground=terrain(X,Z)
   if(grounded&&feet-ground<.15)return false
   const contact=vehicleAt(X,Z),top=contact?.top,floor=top??ground
   if(grounded){
    if(feet-floor<.15)return false
    grounded=false
   }
   const before=feet
   feet+=vertical*dt-4.9*dt*dt
   vertical-=9.8*dt
   if(vertical<=0&&feet<=floor&&before>=floor-.12){
    feet=floor;vertical=0;grounded=true
    if(top!=null)stand({X,Z},contact)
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
   const pace=exit?0:speed*(sprint?2.15:1)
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

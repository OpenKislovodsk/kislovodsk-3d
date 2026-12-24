// Project the map focus onto a drivable lane. Allow enough straight road
// for the initial roll and check the whole vehicle, including the bus tail.
export function roadStart(view,routes,car,blocked,ground,occupied){
 const options=[],front=car.length/2+12,rear=car.length/2
 const lookX=-Math.sin(view.yaw),lookZ=-Math.cos(view.yaw)
 for(const route of routes){
  if(route.footOnly)continue
  const width=route.road?.w??6
  if(width<car.width+.6)continue
  for(const s of route.segments){
   const len=s.end-s.start
   if(len<front+rear)continue
   const projection=(view.X-s.x)*s.dx+(view.Z-s.z)*s.dz
   for(const sign of route.one?[1]:[1,-1]){
    const along=Math.max(sign>0?rear:front,Math.min(len-(sign>0?front:rear),projection))
    const dx=sign*s.dx,dz=sign*s.dz
    const lane=route.one?0:Math.min(width/4,2.1)
    const X=s.x+s.dx*along-dz*lane,Z=s.z+s.dz*along+dx*lane
    const score=Math.hypot(X-view.X,Z-view.Z)+6*(1-dx*lookX-dz*lookZ)
    options.push({X,Z,dx,dz,score})
   }
  }
 }
 options.sort((a,b)=>a.score-b.score)
 for(const {X,Z,dx,dz} of options){
  const yaw=Math.atan2(-dx,-dz)
  if(occupied?.(X,Z,car.length))continue
  let clear=true
  for(let m=0;m<=12;m++){
   if(blocked(X+dx*m,Z+dz*m,yaw)){clear=false;break}
  }
  if(!clear)continue
  const y=ground(X,Z)
  for(let m=1;m<=Math.max(7.6,car.length*1.42+2.2);m++){
   const x=X-dx*m,z=Z-dz*m
   if(blocked.camera(x,z)||ground(x,z)>y+.5*car.height+.24*m-.2){clear=false;break}
  }
  if(clear)return {X,Z,yaw}
 }
 return null
}

export function walk({camera,blocked,pilot,ride=()=>null,startCar},speed=1.65){
 const limit=p=>Math.max(-1.35,Math.min(1.35,p))
 return {
  ground:true,
  enter(){
   const view=camera.read()
   if(startCar){
    const start=startCar(view)
    if(start!==undefined){
     if(!start)return false
     camera.write({...view,...start,pitch:0,dist:60})
     return true
    }
   }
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
  move({forward,right,turn,tilt,dt}){
   const v=camera.read()
   const vehicle=ride()
   if(vehicle&&dt){
    const steer=Math.max(-1,Math.min(1,turn/dt))
    const speedFactor=1/(1+Math.max(0,pilot.kph-25)*.008)
    const angle=steer*1.55*speedFactor*dt*Math.min(1,5/(vehicle.length||1))
    if(!blocked.turnBlocked?.(v.X,v.Z,v.yaw+angle))v.yaw+=angle
    vehicle.steer=steer
    right=0
    if(forward<0)forward*=Math.min(1,5/pilot.kph)
   }else v.yaw+=turn*1.6
   v.pitch=limit(v.pitch+tilt)
   const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
   const mps=speed??pilot.kph/3.6
   const dx=mps*(right*c-forward*s),dz=-mps*(right*s+forward*c)
   const steps=Math.ceil(Math.hypot(dx,dz)/.2)
   for(let i=0;i<steps;i++){
    if(blocked.slide){
     const [u,w]=blocked.slide(v.X,v.Z,dx/steps,dz/steps,v.yaw)
     v.X+=u;v.Z+=w;continue
    }
    if(!blocked(v.X+dx/steps,v.Z))v.X+=dx/steps
    if(!blocked(v.X,v.Z+dz/steps))v.Z+=dz/steps
   }
   camera.write(v)
  }
 }
}

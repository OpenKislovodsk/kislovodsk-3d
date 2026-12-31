import {driveArc} from './drive-arc.js?v=1'
import {inMap} from './jily.js?v=37'

// Project the map focus onto a drivable lane. Allow enough distance along the road
// for the initial roll and check the whole vehicle, including the bus tail.
export function roadStart(view,routes,car,blocked,ground,occupied){
 const roll=12,options=[],front=car.length/2+roll,rear=car.length/2
 const lookX=-Math.sin(view.yaw),lookZ=-Math.cos(view.yaw)
 for(const route of routes){
  if(route.footOnly)continue
  const width=route.road?.w??6
  if(width<car.width+.6)continue
  const length=route.len??route.segments.at(-1)?.end
  if(length<front+rear)continue
  for(const s of route.segments){
   const projection=(view.X-s.x)*s.dx+(view.Z-s.z)*s.dz
   for(const sign of route.one?[1]:[1,-1]){
    const start=Math.max(s.start,sign>0?rear:front)
    const end=Math.min(s.end,length-(sign>0?front:rear))
    if(start>end)continue
    const along=Math.max(start,Math.min(end,projection+s.start))
    const dx=sign*s.dx,dz=sign*s.dz
    const lanes=route.road?.lanes??(route.one?1:2)
    const lane=Math.max(0,width*(.5-.5/lanes))
    const X=s.x+s.dx*(along-s.start)-dz*lane,Z=s.z+s.dz*(along-s.start)+dx*lane
    const score=Math.hypot(X-view.X,Z-view.Z)+6*(1-dx*lookX-dz*lookZ)
    options.push({score,route,sign,lane,along})
   }
  }
 }
 options.sort((a,b)=>a.score-b.score)
 for(const {route,sign,lane,along} of options){
  const guide={route,sign,lane,along}
  const pose=guidedBus(guide,0,car.length)
  const {X,Z,yaw}=pose
  if(occupied?.(X,Z,car.length,yaw))continue
  let clear=true,end=roll,heading=yaw
  for(let m=0;m<=end;m++){
   const next=guidedBus(guide,m,car.length)
   if(!next)break
   if(m<=roll&&blocked(next.X,next.Z,next.yaw)){clear=false;break}
   if(car.length<=10&&Math.abs(Math.sin(next.yaw-heading))>.01)end=Math.min(60,m+roll)
   heading=next.yaw
  }
  if(!clear)continue
  const dx=-Math.sin(yaw),dz=-Math.cos(yaw)
  const y=ground(X,Z)
  for(let m=1;m<=Math.max(7.6,car.length*1.42+2.2);m++){
   const x=X-dx*m,z=Z-dz*m
   if(blocked.camera(x,z)||ground(x,z)>y+.5*car.height+.24*m-.2){clear=false;break}
  }
  if(clear){
   if(car.length>10)return {X,Z,yaw,guide}
   // Keep the lane through consecutive bends, then hand back control on the straight.
   if(end>roll)return {X,Z,yaw,guide:{...guide,launchEnd:along+end*sign}}
   return {X,Z,yaw}
  }
 }
 return null
}

// Use the chord between the axles on bends. A long bus otherwise keeps
// the tangent of its starting segment and runs into the next abutment.
function lanePoint(guide,s){
 const {segments}=guide.route
 let low=0,high=segments.length-1
 while(low<high){
  const mid=(low+high)>>1
  if(segments[mid].end>=s)high=mid
  else low=mid+1
 }
 const segment=segments[low]
 const along=s-segment.start
 return [segment.x+along*segment.dx,segment.z+along*segment.dz]
}

export function guidedBus(guide,travel,length){
 const along=guide.along+travel*guide.sign
 if(along<0||along>(guide.route.len??guide.route.segments.at(-1).end))return null
 // Read the direction across several metres of highway while retaining
 // the axle midpoint for lane position and collision checks.
 const span=guide.sign*length*.36
 const [ax,az]=lanePoint(guide,along-span),[bx,bz]=lanePoint(guide,along+span)
 let yaw=Math.atan2(ax-bx,az-bz)
 if((guide.mara||guide.airport)&&length<10){
  const look=guide.sign*Math.max(length*.36,4.5)
  const [u,v]=lanePoint(guide,along-look),[x,z]=lanePoint(guide,along+look)
  yaw=Math.atan2(u-x,v-z)
 }
 return {X:(ax+bx)/2+Math.cos(yaw)*guide.lane,Z:(az+bz)/2-Math.sin(yaw)*guide.lane,yaw,along}
}

export function walk({camera,blocked,ride=()=>null,startCar,blockedOnFoot=blocked,terrain=()=>0,vehicleTop=()=>null,vehicleAt=(x,z)=>({top:vehicleTop(x,z)}),pilot},speed=1.65){
 let feet=0,vertical=0,grounded=true,rider=null,exit=null,guide=null,run=0,slip=0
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
  const contact=vehicleAt(x,z),top=contact?.top,floor=top??terrain(x,z)
  if(!Number.isFinite(floor)||floor-feet>.32)return
  v.X=x;v.Z=z
  if(!grounded)return
  if(top!=null||feet-floor<=.25)feet=floor
  else grounded=false
  if(grounded)stand(v,contact)
  else release()
 }
 const limit=p=>Math.max(-1.35,Math.min(1.35,p))
 return {
  ground:true,follow,leave:release,
  stop(){slip=0},
  get riding(){return rider?.pose},
  get road(){return guide?.mara?'mara':guide&&!guide.airport?'lane':null},
  enter(){
   const view=camera.read()
   release();exit=guide=null;feet=vertical=run=slip=0;grounded=true
   const start=startCar?.(view)
   if(start!==undefined){
    if(!start)return false
    guide=start.guide
    feet=terrain(start.X,start.Z)
    camera.write({...view,X:start.X,Z:start.Z,yaw:start.yaw,pitch:0,dist:60})
    return true
   }
   // Search outward from the map focus, including when it lies inside a building.
   const freeRide=ride()?.offRoad
   const rearX=Math.sin(view.yaw),rearZ=Math.cos(view.yaw)
   for(let r=0;r<=250;r++){
    const count=Math.max(1,Math.ceil(2*Math.PI*r))
    for(let i=0;i<count;i++){
     const angle=i*2*Math.PI/count
     const X=view.X+r*Math.sin(angle),Z=view.Z+r*Math.cos(angle)
     if(inMap(X,Z)&&!blockedOnFoot(X,Z,terrain(X,Z))){
      // Leave space behind the rider for the chase camera and ahead for takeoff.
      if(freeRide){
       let clear=true
       for(let d=-2;d<=6;d++){
        if(blocked.camera?.(X+rearX*d,Z+rearZ*d)){clear=false;break}
       }
       if(!clear)continue
      }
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
   if(!grounded||ride())return
   if(rider){
    exit=landing()
    if(!exit)return
   }
   release();grounded=false;vertical=5.9
  },
  tick(dt){
   if(dt<=0||rider||ride())return false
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
   if(ride())return 0
   const {X,Z}=camera.read()
   return Math.max(0,feet-terrain(X,Z))
  },
  move({forward,right,turn,tilt,sprint,dt,roadSpeed,handbrake}){
   const v=camera.read()
   const x0=v.X,z0=v.Z
   const vehicle=ride()
   if(vehicle&&dt){
    const steer=Math.max(-1,Math.min(1,turn/dt))
    if(steer||forward<0){
     if(guide?.airport){guide.manual=true;guide.auto=false}
     guide=null
    }
    vehicle.steer=steer
    // Manual road travel uses signed speed and a swept body. A steering
    // input above immediately releases automatic lane guidance.
    if(roadSpeed!=null&&!guide){
     const result=driveArc(v.X,v.Z,v.yaw,vehicle,roadSpeed*forward/dt,steer,dt,handbrake,slip,
      blocked.turnBlocked??blocked,vehicle.mass?blocked.contact:null)
     slip=result.slip
     v.X=result.x;v.Z=result.z;v.yaw=result.yaw
     camera.write(v)
     return !result.stopped
    }
    const speedFactor=1/(1+Math.max(0,pilot.kph-25)*.008)
    const angle=steer*1.55*speedFactor*dt*Math.min(1,5/(vehicle.length||1))*(forward<0?-1:1)
    const steps=Math.ceil(Math.abs(angle)*(vehicle.length||1)/.32)
    for(let i=0;i<steps;i++){
     const heading=v.yaw+angle/steps
     if(blocked.turnBlocked?.(v.X,v.Z,heading))break
     v.yaw=heading
    }
    right=0
    if(forward<0&&roadSpeed==null)forward/=3
   }else v.yaw+=turn*1.6

   v.pitch=limit(v.pitch+tilt)
   const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
   const base=roadSpeed??speed??pilot.kph/3.6
   const running=!vehicle&&sprint===true&&(forward>0||!dt)
   run=dt?run+(Number(running)-run)*-Math.expm1(-dt/.16):Number(running)
   const pace=exit?0:base+run*(Math.min(15/3.6,base*2.5)-base)
   if(!vehicle&&dt&&roadSpeed==null){
    // Walking sideways and backwards uses a shorter stride.
    const factor=forward<0?.69:forward===0?.81:1
    forward*=factor
    right*=factor
   }
   const dx=pace*(right*c-forward*s),dz=-pace*(right*s+forward*c)
   const steps=Math.ceil(Math.hypot(dx,dz)/.2)
   const startYaw=v.yaw
   let guidedDistance=0
   for(let i=0;i<steps;i++){
    if(guide&&vehicle){
     if(guide.finished)break
     const advance=pace*forward/steps
     const remaining=guide.sign>0?guide.route.len-guide.along:guide.along
     const next=guidedBus(guide,guide.airport||guide.mara?Math.min(advance,remaining):advance,vehicle.length)
     if(next){
      if(guide.airport?blocked.airport(next.X,next.Z,next.yaw):blocked.turnBlocked(next.X,next.Z,next.yaw))break
      // Average the curvature across the frame instead of sampling
      // only the last collision substep.
      guidedDistance+=Math.abs(next.along-guide.along)
      guide.along=next.along
      if((guide.airport||guide.mara)&&remaining-advance<.001){guide.finished=true;guide.auto=false}
      v.X=next.X;v.Z=next.Z;v.yaw=next.yaw
      if(vehicle.mass)blocked.contact?.(v.X,v.Z,v.yaw,pace*forward/dt)
      if(guide.launchEnd!=null&&(next.along-guide.launchEnd)*guide.sign>=0)guide=null
      continue
     }
     guide=null
    }
    if(vehicle&&blocked.slide){
     const [u,w]=blocked.slide(v.X,v.Z,dx/steps,dz/steps,v.yaw)
     if(!u&&!w)break
     v.X+=u;v.Z+=w
     if(vehicle.mass)blocked.contact?.(v.X,v.Z,v.yaw,pace*forward/dt)
     continue
    }
    if(dx)stepTo(v,v.X+dx/steps,v.Z)
    if(dz)stepTo(v,v.X,v.Z+dz/steps)
   }
   if(guidedDistance>0)vehicle.steer=Math.max(-1,Math.min(1,Math.sin(v.yaw-startYaw)*2.4/guidedDistance))
   camera.write(v)
   if(roadSpeed!=null&&steps)return Math.hypot(v.X-x0,v.Z-z0)>=.1*Math.hypot(dx,dz)
  }
 }
}

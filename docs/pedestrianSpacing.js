const {abs,cos,floor,hypot,max,min,sin}=Math
const cell=1.25
const adultRadius=.425,childRadius=.32
const detours=[.7,-.7,1.27,-1.27,Math.PI/2,-Math.PI/2]
const starts=[[0,0],[.65,0],[-.65,0],[0,-.8],[0,.85],[.68,-.72],[-.68,-.72],[.9,.67],[-.9,.67]]

// Reserve real positions, including off-screen neighbours. Each person
// moves through the remaining space while the others keep their reservations.
export function pedestrianSpacing(){
 const states=new Map(),grid=new Map()
 let previous,dt=0,frame=0
 const key=(i,j)=>i*262144+j
 function add(a){
  const id=key(floor(a.x/cell),floor(a.z/cell))
  let bucket=grid.get(id)
  if(!bucket){bucket=new Set();grid.set(id,bucket)}
  bucket.add(a);a.bucket=bucket
 }
 function obstacle(a,x,y,z){
  const dx=x-a.x,dz=z-a.z,l2=dx*dx+dz*dz
  const left=floor((min(a.x,x)-cell)/cell),right=floor((max(a.x,x)+cell)/cell)
  const top=floor((min(a.z,z)-cell)/cell),bottom=floor((max(a.z,z)+cell)/cell)
  for(let i=left;i<=right;i++)for(let j=top;j<=bottom;j++){
   const bucket=grid.get(key(i,j))
   if(!bucket)continue
   for(const b of bucket){
    if(a===b||abs(y-b.y)>.95)continue
    const u=b.x-a.x,v=b.z-a.z,t=l2?max(0,min(1,(u*dx+v*dz)/l2)):0
    const radius=a.radius+b.radius, px=u-dx*t,pz=v-dz*t
    if(px*px+pz*pz>=radius*radius)continue
    // A player entering the mode on an occupied spot can still leave it.
    if(b.player&&u*u+v*v<radius*radius&&u*dx+v*dz<0)continue
    return b
   }
  }
 }
 function place(w,surface,vehicle){
  const radius=w.child?childRadius:adultRadius,a={radius,x:w.x,y:w.y,z:w.z,yaw:w.yaw}
  const si=sin(w.yaw),co=cos(w.yaw),limit=w.strict?1:starts.length
  for(let i=0;i<limit;i++){
   const [side,along]=starts[i]
   a.x=w.x+co*side+si*along
   a.z=w.z-si*side+co*along
   a.y=i?surface(w,a.x,a.z):w.y
   if(!Number.isFinite(a.y)||vehicle(a.x,a.z,a.y,radius)||obstacle(a,a.x,a.y,a.z))continue
   a.seen=frame
   states.set(w.motionId,a)
   add(a)
   return a
  }
 }
 function travel(a,w,surface,vehicle){
  if(w.idle||!dt)return false
  const dx=w.x-a.x,dz=w.z-a.z,d=hypot(dx,dz)
  // A single frame may be very short; only a true stop counts as one.
  if(d<1e-5){a.yaw=w.yaw;return false}
  const step=min(d,dt*(w.speed+.25)),ux=dx/d,uz=dz/d
  const tx=sin(w.yaw),tz=cos(w.yaw)
  function tryStep(x,z,y,yaw){
   if(!Number.isFinite(y)||abs(y-a.y)>.3||vehicle(x,z,y,a.radius)||obstacle(a,x,y,z))return false
   a.bucket.delete(a);a.x=x;a.y=y;a.z=z;a.yaw=yaw
   add(a)
   return true
  }
  const x=a.x+ux*step,z=a.z+uz*step
  if(tryStep(x,z,step===d?w.y:surface(w,x,z),w.yaw))return true
  if(w.strict)return false
  // Prefer passing to the right, and stop if the pavement has no room.
  for(const bend of detours){
   const vx=ux*cos(bend)+uz*sin(bend),vz=uz*cos(bend)-ux*sin(bend)
   const x=a.x+vx*step*.83,z=a.z+vz*step*.83
   const lateral=abs((x-w.x)*tz-(z-w.z)*tx)
   if(lateral>.95||hypot(x-w.x,z-w.z)>d+.06)continue
   if(tryStep(x,z,surface(w,x,z),Math.atan2(vx,vz)))return true
  }
  return false
 }
 function update(t,people,player,surface,vehicle=()=>false){
  dt=previous==null?0:max(0,min(.13,t-previous))
  previous=t;frame++;grid.clear()
  if(player?.half){
   const steps=Math.ceil(player.half*2)
   for(let i=0;i<=steps;i++){
    const offset=player.half*(2*i/steps-1)
    add({x:player.x+player.dx*offset,z:player.z+player.dz*offset,y:player.y,radius:player.w,player:true})
   }
  }else if(player)add({x:player.x,y:player.y,z:player.z,radius:.36,player:true})
  for(const w of people){
   if(w.seated){
    w.available=!vehicle(w.x,w.z,w.y,.46)
    if(w.available)add({x:w.x,y:w.y,z:w.z,radius:.46})
    continue
   }
   const a=states.get(w.motionId)
   if(!a)continue
   if(abs(a.y-w.y)>2.2||hypot(a.x-w.x,a.z-w.z)>65||vehicle(a.x,a.z,a.y,a.radius)){
    // Resample only after a long scene or route discontinuity.
    states.delete(w.motionId)
    continue
   }
   a.seen=frame
   add(a)
  }
  for(const w of people){
   if(w.seated)continue
   const existing=states.get(w.motionId)
   const a=existing??place(w,surface,vehicle)
   w.available=!!a
   if(!a)continue
   if(existing&&!travel(a,w,surface,vehicle))w.idle=true
   w.x=a.x;w.y=a.y;w.z=a.z;w.yaw=a.yaw
  }
  for(const [id,a] of states)if(a.seen!==frame)states.delete(id)
 }
 return {update}
}

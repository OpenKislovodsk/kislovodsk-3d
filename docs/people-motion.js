import * as T from './three.module.min.js'

// Poses for the 22-joint people. Nothing is recorded: the gait follows from
// the measured length of the legs, so planted feet stay planted for every
// figure. Rest pose: arms out, facing +Z, the figure's left is +X.
const {sin,cos,PI,min,max,sqrt,acos,hypot}=Math
const X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),Z=new T.Vector3(0,0,1)
const turn=(axis,a)=>new T.Quaternion().setFromAxisAngle(axis,a)
const euler=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'))
const smooth=(t,a=0,b=1)=>{const u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
export const jointCount=22
const [HIPS,SPINE,CHEST0,CHEST,NECK,HEAD]=[0,1,2,3,4,5],arms=[6,10],legs=[14,18]

// Rotation that carries a rest direction and its forward side to new ones.
function basis(direction,forward){
 const y=direction.clone().normalize(),x=new T.Vector3().crossVectors(y,forward).normalize()
 return new T.Matrix4().makeBasis(x,y,new T.Vector3().crossVectors(x,y))
}
const between=(a,b)=>new T.Quaternion().setFromRotationMatrix(b.multiply(a.transpose()))

export function rig(points){
 const rest=points.map(p=>new T.Vector3(...p))
 const leg=legs.map(j=>{
  const thigh=rest[j+1].clone().sub(rest[j]),shin=rest[j+2].clone().sub(rest[j+1])
  return {thigh,shin,a:thigh.length(),b:shin.length()}
 })
 const length=leg[0].a+leg[0].b
 const P=rest.map(p=>p.clone()),R=rest.map(()=>new T.Quaternion()),v=new T.Vector3()
 const child=(j,p)=>P[j].copy(rest[j]).sub(rest[p]).applyQuaternion(R[p]).add(P[p])
 // hips: offset, body: rotations, feet: ankle target, pitch (toes up) and toe bend.
 function pose(out,at,{hips=[0,0,0],pelvis,spine,chest,head,headScale=1,arm,feet,root}){
  P[HIPS].copy(rest[HIPS]).add(v.set(...hips));R[HIPS].copy(pelvis)
  child(SPINE,HIPS);R[SPINE].copy(pelvis).slerp(spine,.4)
  child(CHEST0,SPINE);R[CHEST0].copy(pelvis).slerp(spine,.8)
  child(CHEST,CHEST0);R[CHEST].copy(chest)
  child(NECK,CHEST);R[NECK].copy(chest).slerp(head,.5)
  child(HEAD,NECK);R[HEAD].copy(head)
  for(const [i,j] of arms.entries()){
   // swing forward, lift from the body, elbow bend, inward turn of the forearm
   const [swing,lift,elbow,inward=0]=arm[i],s=i?-1:1
   child(j,CHEST);R[j].copy(chest).multiply(turn(Z,-s*.24*cos(min(PI,Math.abs(swing)))))
   child(j+1,j)
   const from=rest[j+2].clone().sub(rest[j+1]).normalize()
   const to=new T.Vector3(s*sin(lift),-cos(lift)*cos(swing),cos(lift)*sin(swing))
   const local=new T.Quaternion().setFromUnitVectors(from,to)
   R[j+1].copy(chest).multiply(local)
   child(j+2,j+1)
   R[j+2].copy(chest).multiply(turn(to,-s*inward)).multiply(turn(X,-elbow)).multiply(local)
   child(j+3,j+2);R[j+3].copy(R[j+2])
  }
  for(const [i,j] of legs.entries()){
   const {thigh,shin,a,b}=leg[i],{ankle,pitch=0,toe=0,yaw=0,knee=0}=feet[i],s=i?-1:1
   child(j,HIPS)
   const d=new T.Vector3(...ankle).sub(P[j]),l=min(d.length(),(a+b)*.9995);d.normalize()
   const forward=new T.Vector3(s*sin(yaw+knee),0,cos(yaw+knee))
   const side=forward.addScaledVector(d,-forward.dot(d)).normalize()
   const bend=acos(min(1,max(-1,(a*a+l*l-b*b)/(2*a*l))))
   const up=d.clone().multiplyScalar(cos(bend)).addScaledVector(side,sin(bend))
   const foot=d.clone().multiplyScalar(l).addScaledVector(up,-a)
   const front=side.clone().multiplyScalar(cos(bend)).addScaledVector(d,-sin(bend))
   R[j].copy(between(basis(thigh,Z),basis(up,front)))
   child(j+1,j)
   const low=foot.clone().normalize(),fold=side.clone().addScaledVector(low,-side.dot(low)).normalize()
   R[j+1].copy(between(basis(shin,Z),basis(low,fold)))
   child(j+2,j+1)
   R[j+2].copy(turn(Y,s*yaw)).multiply(turn(X,-pitch))
   child(j+3,j+2);R[j+3].copy(R[j+2]).multiply(turn(X,-toe))
  }
  const m=new T.Matrix4(),q=new T.Matrix4()
  for(let j=0;j<jointCount;j++){
   m.makeRotationFromQuaternion(R[j])
   if(j===HEAD&&headScale!==1)m.scale(v.setScalar(headScale))
   m.setPosition(P[j]).multiply(q.makeTranslation(-rest[j].x,-rest[j].y,-rest[j].z))
   if(root)m.premultiply(root)
   m.toArray(out,(at+j)*16)
  }
  return P
 }
 return {rest,length,pose}
}

// Body-relative path of a foot. In stance it moves back at walking speed,
// rolling over the heel and then over the ball of the foot.
function footfall(rest,j,u,{stride,stance,front,strike,push,clear}){
 const {x,y,z}=rest[j],ball=rest[j+1].z-z,heel=-.045
 const roll=(place,pitch,pivot)=>{
  const c=cos(pitch),s=sin(pitch)
  // Ankle position after turning the foot about a point on the ground.
  return [place+pivot+(-pivot)*c-y*s,y*c+pivot*-s]
 }
 const ground=t=>{
  const place=front-stride*t
  if(t<.1){const p=strike*(1-smooth(t,0,.1));return [...roll(place,p,heel),p]}
  const p=-push*smooth(t,stance*.56,stance)
  return [...roll(place,p,ball),p]
 }
 if(u<stance){const [zz,yy,p]=ground(u);return {ankle:[x,yy,z+zz],pitch:p,toe:-p*(p<0?.85:0)}}
 const t=(u-stance)/(1-stance),[z0,y0,p0]=ground(stance),[z1,y1,p1]=ground(0),h=1-stance
 const t2=t*t,t3=t2*t,slope=-stride*h
 const zz=(2*t3-3*t2+1)*z0+(t3-2*t2+t)*slope+(3*t2-2*t3)*z1+(t3-t2)*slope
 const yy=y0+(y1-y0)*smooth(t)+clear*sin(PI*t)**2*(1-.35*t)
 const p=p0*(1-smooth(t,0,.55))+p1*smooth(t,.45,1)
 return {ankle:[x,max(y*.96,yy),z+zz],pitch:p,toe:-p*(p<0?.85*(1-smooth(t,0,.3)):0)}
}

const frames={walk:24,idle:16,look:16,run:24,jump:1,sit:8,lead:24,leadIdle:8,umbrella:24,umbrellaIdle:8,kidWalk:24,kidIdle:8,play:16,swim:24,trek:24,photo:8,camera:8,hold:8,drink:8,toss:8}
export const clipNames=Object.keys(frames)

export function animate(points,woman=false,child=false){
 // Adults can stand in for children with a larger head; a child needs none.
 const kidHead=child?1:1.2
 const body=rig(points),{rest,length}=body
 const step=1.5*length,sway=woman?.022:.015,roll=woman?.07:.045,wide=woman?.11:.15
 const total=Object.values(frames).reduce((a,b)=>a+b),data=new Float32Array(total*jointCount*16),clips={}
 const still=(yaw=.12)=>legs.map(j=>({ankle:rest[j+2].toArray(),yaw}))
 let row=0,hold
 function gait(u,{lead,kid,trek,umbrella}={}){
  const a=2*PI*u,w={stride:step,stance:.62,front:.262*step,strike:.32,push:.62,clear:.055}
  const swing=i=>(i?-1:1)*-.36*cos(a+.25)
  const arm=[0,1].map(i=>{const s=swing(i);return [s+.03,wide,.24+.22*max(0,s)+(kid?.12:0),.18]})
  if(trek)for(const i of [0,1])arm[i]=[swing(i)*.9+.12,.17,.92-.5*swing(i),.05]
  if(umbrella)arm[0]=[.34+.02*sin(2*a),.1,1.62,.3]
  if(lead)arm[0]=[.2+.04*sin(2*a),.1,1.02,.1]
  return {
   hips:[sway*cos(a-.9),-.047*length/.815-.012*cos(2*a-.3),0],
   pelvis:euler(.02,.085*cos(a),-roll*.6*sin(a+.3)),spine:euler(.05,0,roll*.25*sin(a+.3)),
   chest:euler(.045,-.1*cos(a),.012*sin(a)),head:euler(.01,-.02*cos(a),0),headScale:kid?kidHead:1,arm,
   feet:legs.map((j,i)=>({...footfall(rest,j+2,(u+i*.5)%1,w),yaw:.09}))
  }
 }
 function run(u){
  const a=2*PI*u,w={stride:step*1.62,stance:.36,front:.17*step*1.62,strike:.1,push:.7,clear:.3}
  return {hips:[.008*cos(a),-.06-.032*cos(2*a-1.1),0],pelvis:euler(.13,.12*cos(a),0),spine:euler(.17,0,0),
   chest:euler(.17,-.16*cos(a),0),head:euler(.03,0,0),
   arm:[0,1].map(i=>{const s=(i?-1:1)*-.62*cos(a+.2);return [s-.12,.17,1.42+.25*s,.3]}),
   feet:legs.map((j,i)=>footfall(rest,j+2,(u+i*.5)%1,w))}
 }
 function stand(u,{look,kid,play,arms}={}){
  const a=2*PI*u,b=sin(a),q=sin(2*a)
  const view=look?.62*sin(a):.1*b
  return {hips:[.02+.008*b,-.007,0],pelvis:euler(0,.03*b,-.03),spine:euler(.015,0,.02),chest:euler(.012+.008*q,(look?.16:.04)*sin(a),0),
   head:euler(look?.04*q:.03,view,0),headScale:kid?kidHead:1,
   arm:arms??(play?[[.35,.22,1.55,.75],[.28+.06*sin(4*a),.2,1.25+.12*sin(4*a),.8]]:[[.05+.012*q,wide-.02,.2,.15],[.02-.012*q,wide,look?.3:.16,.15]]),feet:still()}
 }
 function sit(u){
  const b=sin(2*PI*u),drop=.56-rest[legs[0]].y
  return {hips:[0,drop,-.02],pelvis:euler(-.06,0,0),spine:euler(-.02,0,0),chest:euler(.05+.01*b,.03*b,0),head:euler(.06,.14*b,0),
   arm:[[.3,.12,.72,.3],[.26,.13,.8,.35]],
   feet:legs.map((j,i)=>({ankle:[rest[j+2].x*(i?1.25:1.1),rest[j+2].y,rest[j+2].z+(i?.4:.45)],yaw:.1,knee:.06}))}
 }
 const flat=new T.Matrix4().makeRotationX(PI/2).setPosition(0,-.1,-1)
 function swim(u){
  const a=2*PI*u
  return {pelvis:euler(0,.12*sin(a),0),spine:euler(0,0,0),chest:euler(-.05,.3*sin(a),0),head:euler(-.5,0,0),root:flat,
   arm:[0,1].map(i=>{const t=a+i*PI;return [-t,.22,.35+.5*max(0,-sin(t)),0]}),
   feet:legs.map((j,i)=>({ankle:[rest[j+2].x,rest[j+2].y+.03,rest[j+2].z+(i?-1:1)*.11*sin(3*a)],pitch:-.9}))}
 }
 const jump={hips:[0,.05,0],pelvis:euler(.1,0,0),spine:euler(.12,0,0),chest:euler(.12,0,0),head:euler(0,0,0),arm:[[.7,.4,.8],[-.3,.45,.7]],
  feet:legs.map((j,i)=>({ankle:[rest[j+2].x,rest[j+2].y+(i?.17:.3),rest[j+2].z+(i?-.24:.2)],pitch:i?-.6:-.15}))}
 const makers={walk:gait,idle:stand,look:u=>stand(u,{look:true}),run,jump:()=>jump,sit,lead:u=>gait(u,{lead:true}),trek:u=>gait(u,{trek:true}),
  umbrella:u=>gait(u,{umbrella:true}),umbrellaIdle:u=>stand(u,{arms:[[.34,.1,1.62,.3],[.02,wide,.16,.15]]}),
  leadIdle:u=>stand(u,{arms:[[.2,.1,1.02,.1],[.02,wide,.16,.15]]}),
  hold:u=>stand(u,{arms:[[.12,.13,.5,.3],[.25,.14,1.3,.3]]}),drink:u=>stand(u,{arms:[[.12,.13,.5,.3],[.95,.12,2.05,.62]]}),toss:u=>stand(u,{arms:[[.5,.3,.5,.2],[2.35,.3,.75,0]]}),
  photo:u=>stand(u,{arms:[[1.02,.1,1.62,.72],[1.02,.1,1.62,.72]]}),camera:u=>stand(u,{arms:[[.3,.12,1.5,.8],[.3,.12,1.5,.8]]}),
  kidWalk:u=>gait(u,{kid:true}),kidIdle:u=>stand(u,{kid:true}),play:u=>stand(u,{play:true}),swim}
 for(const [name,count] of Object.entries(frames)){
  clips[name]={start:row,count}
  for(let i=0;i<count;i++){
   const P=body.pose(data,row*jointCount,makers[name](i/count));row++
   if(name==='lead'&&!i)hold=P[9].toArray()
  }
 }
 const poses=new T.DataTexture(data,jointCount*4,total,T.RGBAFormat,T.FloatType)
 poses.needsUpdate=true
 return {poses,clips,stride:step,hold}
}

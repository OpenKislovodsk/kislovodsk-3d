import {footstep} from './dragon-gait.js?v=21130'
// Procedural adaptation of the supplied rider reference. Local metres, forward -Z.
import * as T from './three.module.min.js'
const {sin,cos,PI:pi,abs,max,min,sqrt}=Math, tau=2*pi
const V=(...a)=>new T.Vector3(...a), mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>max(0,min(1,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x))
const sides=[-1,1], hide=0x45464a, bone=0x292831, edge=0x696364, horn=0xa79a83
const cloth=0x181921, seam=0x34333c, leather=0x382a29, steel=0x77757a
function group(parent,name,...xyz){
 const g=new T.Group()
 g.name=name
 if(parent)parent.add(g)
 if(xyz.length)g.position.set(...xyz)
 return g
}
// Indexed rings and patches share one draw per moving part. Tubes parallel
// transport their frame so the ribs keep their cross section around bends.
function batch(wingFrame=false){
 const p=[],c=[],idx=[],color=new T.Color()
 function vertex(v,col,k=1){
  p.push(v.x,v.y,v.z)
  color.set(col).multiplyScalar(k)
  c.push(color.r,color.g,color.b)
  return p.length/3-1
 }
 function grid(n,m,loop,fn,skip){
  const base=p.length/3,w=m+Number(!loop)
  for(let i=0;i<=n;i++)for(let j=0;j<w;j++)fn(i/n,j/m,i,j)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   if(skip?.((i+.5)/n,(j+.5)/m))continue
   const a=base+i*w+j,b=base+i*w+(j+1)%w
   idx.push(a,b,a+w,b,b+w,a+w)
  }
 }
 function ball(col,x,y,z,rx,ry,rz,tilt=0,steps=16,yaw=0){
  const g=new T.SphereGeometry(1,cuts(steps),cuts(steps*.68))
  g.scale(rx,ry,rz).rotateX(tilt).rotateY(yaw).translate(x,y,z)
  const base=p.length/3,v=V()
  for(let i=0;i<g.attributes.position.count;i++)vertex(v.fromBufferAttribute(g.attributes.position,i),col)
  for(const i of g.index.array)idx.push(i+base)
 }
 function tube(col,points,r,n=10,m=9){
  n=cuts(n);m=cuts(m)
  const path=new T.CatmullRomCurve3(points.map(a=>V(...a)))
  let u
  const base=p.length/3
  grid(n,m,true,(t,f,i,j)=>{
   if(!j){
    const d=path.getTangent(t)
    if(!u)u=wingFrame?V(0,1,0):abs(d.x)<.85?V(1,0,0):V(0,1,0)
    u.addScaledVector(d,-u.dot(d)).normalize()
    path.side=V().crossVectors(d,u)
    path.center=path.getPoint(t)
   }
   const radius=typeof r==='function'?r(t):r
   vertex(path.center.clone().addScaledVector(u,radius*cos(tau*f)).addScaledVector(path.side,radius*sin(tau*f)),col,.85+.15*t)
  })
  for(const end of [0,1]){
   const h=vertex(path.getPoint(end),col),a=base+end*n*m
   for(let j=0;j<m;j++){
    const b=a+j,d=a+(j+1)%m
    idx.push(h,end?b:d,end?d:b)
   }
  }
 }
 function geometry(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
 }
 return {grid,vertex,ball,tube,geometry}
}
function mesh(parent,name,g,material,skinned=false){
 const obj=skinned?new T.SkinnedMesh(g,material):new T.Mesh(g,material)
 obj.name=name
 obj.castShadow=obj.receiveShadow=true
 parent.add(obj)
 return obj
}
function finish(parent,name,b,mat){return mesh(parent,name,b.geometry(),mat)}
// Cross sections run from the occiput to the whip tip. Interpolate each
// dimension independently to preserve the narrow waist and deep keel.
function profile(rows){
 return z=>{
  let i=0
  while(i<rows.length-2&&rows[i+1][0]<z)i++
  const a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(rows.length-1,i+2)]
  const t=clamp((z-b[0])/(c[0]-b[0]))
  return [1,2,3].map(j=>mix(b[j],c[j],smooth(t))+.5*t*(1-t)*((1-t)*(c[j]-a[j])-t*(d[j]-b[j])))
 }
}
const section=profile([
 [-6.25,2.52,.23,.22],[-5.65,2.5,.29,.31],[-4.5,2.72,.38,.42],
 [-3.35,2.94,.45,.52],[-2.25,2.91,.54,.64],[-1.42,2.76,.7,.82],
 [-.44,2.62,.94,1.02],[.45,2.59,.88,.92],[1.35,2.64,.72,.69],
 [2.28,2.57,.53,.52],[3.6,2.31,.37,.38],[5.3,1.95,.23,.245],
 [6.8,1.96,.14,.145],[7.75,2.34,.075,.09],[8.32,2.71,.006,.007]
])
function trunk(parent,mat){
 const b=batch()
 b.grid(cuts(414),cuts(112),true,(t,f,i,j)=>{
  const z=mix(-6.25,8.32,t),[y,w,h]=section(z),a=tau*f
  i=t*414
  const scales=sin(14*a+i*.07)*cos(pi*i/3)+.45*sin(27*a-i*.87)
  const fold=cos(i*.9+2*cos(a))*(1-cos(a))*.006
  const r=1+scales*.012+fold
  b.vertex(V(w*sin(a)*r,y+h*cos(a)*r,z),hide,1.03-.31*cos(a)+.11*scales+.06*sin(i*3+j*7))
 })
 // Overlapping keeled shields follow the taper of the neck and tail.
 for(let i=0;i<83;i++){
  const z=-5.91+i*.166,[y,w,h]=section(z)
  for(let j=-7;j<=7;j++){
   const a=(j+.36*(i%2))*.253
   if(abs(a)<.46&&z>-2.45&&z<.45)continue
   b.grid(cuts(5),cuts(4),false,(t,f)=>{
    const angle=a+(f-.5)*.266*(1-.83*t*t)
    const zz=z+.204*t-.04*abs(2*f-1),[cy,cw,ch]=section(zz)
    const r=.992+.074*sin(pi*f)*sin(t*2.35)+.022*t
    b.vertex(V(cw*sin(angle)*r,cy+ch*cos(angle)*r,zz),j%3?0x505054:0x575659,.55+.55*t+.15*cos(i*4+j))
   })
  }
  if(i%2||z> -2.52&&z<.51)continue
  const l=(.49+.15*cos(i*2.8)+.22*sin(i*.7)**6)*min(1,w*2.3)
  b.tube(bone,[[0,y+h*.91,z],[0,y+h+l*.41,z+l*.24],[0,y+h+l,z+.76*l]],t=>.003+l*.19*(1-t)**1.45,12,11)
 }
 for(const s of sides){
  b.tube(edge,[-6.12,-5,-4,-3,-2,-1].map(z=>{
   const [y,w,h]=section(z)
   return [s*w*.86,y-h*.51,z]
  }),t=>.025+.055*t,48)
 }
 return mesh(parent,'Spine',b.geometry(),mat,density>1)
}

// The first two bays are the upper arm and forearm. The remaining
// membrane radiates from the wrist, with scallops between the digits.
function wing(fold,lift){
 const b=batch(true)
 const shoulder=[.58,2.96,-.95],flank=[.49,2.56,2.12]
 const elbow=fold?[1.23,3.55,1.35]:[2.62,3.21+lift*.94,.05]
 const wrist=fold?[1.47,4.23,-1.23]:[4.88,3.68+lift*2.15,-1.53]
 const heel=fold?[1.12,2.21,3.16]:[2.65,2.84+lift*.86,3.87]
 const tips=fold?[[1.36,2.48,4.23],[1.56,2.92,5.04],[1.68,3.52,5.53],[1.81,4.04,5.73]]:
 [[5.18,3.1+lift*2.3,4.24],[7.54,3.28+lift*3.59,3.58],[9.65,3.46+lift*4.62,2.12],[10.98,3.72+lift*5.25,.25]]
 const bays=[[shoulder,elbow,flank,heel],[elbow,wrist,heel,tips[0]]]
 for(let i=0;i<3;i++)bays.push([wrist,wrist,tips[i],tips[i+1]])
 for(const [k,[a,d,e,h]] of bays.entries()){
  function surface(u,v){
   const start=V(...a).lerp(V(...d),u),end=V(...e).lerp(V(...h),u)
   const arc=sin(pi*u)
   const q=start.lerp(end,v*(1-arc*(k<2?.105:.073)))
   const wind=arc*sin(pi*v)*(.32+.1*lift)+.024*sin(u*31+k)*arc*v
   if(fold)q.x+=wind*.46
   else q.y+=wind
   return q
  }
  const holes=[[.29,.87],[.72,.74],[.65,.91]].slice(0,1+(k*7)%3)
  b.grid(cuts(48),cuts(32),false,(t,u,i,j)=>{
   const v=k<2?t:.023+.977*t
   const vein=sin(43*u+sin(11*v+k)*.65+sin(28*v)*.23)
   const tone=.61+.37*sin(pi*u)**.52+.08*sin(41*u+13*v)+.07*sin(i*31+j*19)+.13*vein**12
   b.vertex(surface(u,v),0x968a7e,tone)
  },(v,u)=>k>0&&holes.some(([x,y],j)=>((u-x-.06*sin(k*7+j))/.037)**2+((v-y)/.022)**2<1))
  for(let j=1;j<=6;j++){
   const line=[]
   for(let i=0;i<=10;i++){
    const v=.12+.055*i+.025*j,u=j/7+.027*sin(i*1.6+j)+.024*cos(k+i*.9)
    line.push(surface(u,v).toArray())
   }
   b.tube(0xb6a491,line,t=>.0025+.009*(1-t),16,5)
   for(let q=2;q<=6;q+=2){
    const branch=[line[q]]
    for(let i=1;i<=5;i++){
     const v=.12+.055*q+.025*j+.019*i
     branch.push(surface(j/7+.015*i*cos(q*3+j)+.01*sin(i*3),v).toArray())
    }
    b.tube(0x9b8270,branch,t=>.0015+.005*(1-t),8,5)
   }
  }
  const rim=Array.from({length:13},(_,i)=>surface(i/12,1).toArray())
  b.tube(0x655b57,rim,.021,24,7)
  const rib=Array.from({length:7},(_,i)=>surface(1,i/6).toArray())
  b.tube(bone,rib,t=>.016+(k===0?.139:.088)*(1-t)**.81,24,12)
  if(k>0){
   const q=surface(1,.51)
   b.ball(hide,...q.toArray(),.078,.074,.095)
  }
 }
 for(const [a,d,r] of [[shoulder,elbow,.35],[elbow,wrist,.235]]){
  const mid=V(...a).lerp(V(...d),.44)
  mid.y+=.045
  b.tube(hide,[a,mid.toArray(),d],t=>r*(.94+.16*sin(tau*t)-.41*t),28,20)
  mid.y+=r*.68
  b.tube(edge,[a,mid.toArray(),d],t=>r*.28*(.5+sin(pi*t)),22)
 }
 b.ball(hide,...elbow,.24,.25,.23)
 b.ball(bone,...wrist,.207,.19,.24)
 const [x,y,z]=wrist
 b.tube(horn,[wrist,[x+.06,y+.125,z-.28],[x+.09,y-.057,z-.5]],t=>.005+.103*(1-t),14)
 return b.geometry()
}
// Reuse one set of GPU morph targets for both wings. Splitting each
// stroke into root and tip contributions retains the delay along the fingers.
function wingTargets(closed,open,up,down,delay){
 closed.morphTargetsRelative=true
 for(const name of ['position','normal']){
  const a=closed.attributes[name].array,b=open.attributes[name].array
  const c=up.attributes[name].array,d=down.attributes[name].array
  const targets=Array.from({length:6},()=>new Float32Array(a.length))
  for(let i=0;i<a.length;i++){
   const f=delay[Math.floor(i/3)]
   targets[0][i]=b[i]-a[i]
   targets[1][i]=(1-f)*(c[i]-b[i])
   targets[2][i]=f*(c[i]-b[i])
   targets[3][i]=(1-f)*(d[i]-b[i])
   targets[4][i]=f*(d[i]-b[i])
   if(name==='position'&&i%3===0)targets[5][i]=-1.34*f
  }
  closed.morphAttributes[name]=targets.map(t=>new T.BufferAttribute(t,3))
 }
 closed.boundingSphere=new T.Sphere(V(5,3,1),12)
}
function wingStroke(pair){
 return (air,beat,bank,lag)=>{
  const spread=smooth(air*1.38)
  pair.forEach((obj,i)=>{
   const a=max(-1,min(1,beat+sides[i]*bank*.29)),b=max(-1,min(1,a+lag))
   const weights=obj.morphTargetInfluences
   weights[0]=spread
   weights[1]=max(0,a)*spread;weights[2]=max(0,b)*spread
   weights[3]=max(0,-a)*spread;weights[4]=max(0,-b)*spread
   weights[5]=spread*(a*.25+b*.75)**2
  })
 }
}
function wings(parent){
 const closed=wing(true,0),open=wing(false,0),up=wing(false,1),down=wing(false,-1)
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72})
 // Distal fingers trail the shoulder beat and shorten their projected
 // reach as the wing rotates away from horizontal.
 const delay=Float32Array.from(open.attributes.position.array.filter((v,j)=>j%3===0),x=>smooth((x-2)/9))
 const gpu=density>1
 if(gpu)wingTargets(closed,open,up,down,delay)
 const pair=sides.map(s=>{
  const obj=mesh(parent,'Wing '+s,gpu?closed:closed.clone(),mat)
  obj.scale.x=s
  if(!gpu)obj.geometry.boundingSphere=new T.Sphere(V(5,3,1),10)
  return obj
 })
 if(gpu)return wingStroke(pair)
 // Interpolate positions and normals together. Keep CPU bounds meaningful
 // even on clients without GPU morph target support.
 return (air,beat,bank,lag)=>{
  const spread=smooth(air*1.38)
  pair.forEach((obj,i)=>{
   const h=beat+sides[i]*bank*.29
   for(const name of ['position','normal']){
    const attr=obj.geometry.attributes[name],out=attr.array
    const a=closed.attributes[name].array,b=open.attributes[name].array,c=up.attributes[name].array,d=down.attributes[name].array
    for(let j=0;j<out.length;j+=3){
     const f=delay[j/3],w=max(-1,min(1,h+f*lag)),target=w>0?c:d
     for(let k=j;k<j+3;k++)out[k]=mix(a[k],mix(b[k],target[k],abs(w)),spread)
     if(name==='position')out[j]-=1.34*spread*w*w*f
    }
    attr.needsUpdate=true
   }
   obj.geometry.boundingBox=null
  })
 }
}
// The playable spine contains over 800k vertices. Send 76 animated
// cross sections to the GPU instead of streaming positions each frame.
function bindSpine(obj){
 const p=obj.geometry.attributes.position
 const indices=new Uint16Array(p.count*4),weights=new Float32Array(p.count*4)
 const bones=Array.from({length:76},(_,i)=>{
  const z=-6.4+.2*i,bone=new T.Bone()
  bone.position.set(0,section(max(-6.25,min(8.32,z)))[0],z)
  bone.userData.rest=bone.position.y
  obj.add(bone)
  return bone
 })
 for(let i=0;i<p.count;i++){
  const t=max(0,min(74.999,(p.getZ(i)+6.4)*5)),j=Math.floor(t)
  indices[4*i]=j;indices[4*i+1]=j+1
  weights[4*i]=1-t+j;weights[4*i+1]=t-j
 }
 obj.geometry.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
 obj.geometry.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
 obj.bind(new T.Skeleton(bones))
 obj.frustumCulled=false
 return (dx,dy)=>{
  for(let i=0;i<bones.length;i++){
   const b=bones[i],j=i*20,l=max(0,j-5),r=min(dx.length-1,j+5)
   b.position.x=dx[j];b.position.y=b.userData.rest+dy[j]
   b.rotation.x=-Math.atan2(dy[r]-dy[l],(r-l)*.01)
   b.rotation.y=Math.atan2(dx[r]-dx[l],(r-l)*.01)
  }
 }
}
// Translate cross sections along a travelling wave and shear the normals
// by the inverse transpose. The same field drives the skull and reins.
function waves(obj){
 const g=obj.geometry,p=g.attributes.position,n=g.attributes.normal
 const skin=obj.isSkinnedMesh?bindSpine(obj):null
 const rest=skin?null:p.array.slice(),norm=skin?null:n.array.slice(),dx=new Float32Array(1502),dy=dx.slice()
 g.boundingSphere=new T.Sphere(V(0,2.5,1),9)
 return (time,air,turn,cry,bob)=>{
  for(let j=0;j<dx.length;j++){
   const z=j*.01-6.4,neck=smooth((-z-1.83)/4.2),tail=max(0,(z-.6)/7.75)
   dx[j]=neck*(.095*sin(time*1.6+z*.75)+turn*.73)+tail*(sin(time*2.3-z*.84)*(.37+.64*air)-turn*1.23)
   dy[j]=bob*(1-tail)+neck*(.14*sin(time*2+z)+cry*.86-.46*air)+tail*(.45*sin(time*2.83-z*1.13)-.71*(1-air))
  }
  if(skin){skin(dx,dy);return [dx[30],dy[30]]}
  for(let i=0;i<rest.length;i+=3){
   const f=(rest[i+2]+6.4)*100,j=Math.floor(f)
   p.array[i]=rest[i]+mix(dx[j],dx[j+1],f-j)
   p.array[i+1]=rest[i+1]+mix(dy[j],dy[j+1],f-j)
   n.array[i+2]=norm[i+2]-100*((dx[j+1]-dx[j])*norm[i]+(dy[j+1]-dy[j])*norm[i+1])
  }
  p.needsUpdate=n.needsUpdate=true
  g.boundingBox=null
  return [dx[30],dy[30]]
 }
}

function skull(parent,mat){
 const head=group(parent,'Skull'),jaw=group(head,'Jaw',0,-.077,-.24)
 const b=batch(),l=batch()
 function muzzle(part,rows,col){
  const at=profile(rows)
  part.grid(cuts(52),cuts(36),true,(t,u,i,j)=>{
   const z=mix(rows[0][0],rows.at(-1)[0],t),[y,w,h]=at(z)
   part.vertex(V(w*sin(tau*u),y+h*cos(tau*u),z),col,.94+.08*sin(j*3+i*8)+.11*cos(tau*u))
  })
 }
 muzzle(b,[[-1.88,-.155,.008,.009],[-1.81,-.006,.095,.134],[-1.62,.085,.175,.164],
  [-1.12,.115,.213,.178],[-.72,.152,.27,.219],[-.36,.157,.396,.32],[.03,.095,.35,.321],[.31,.04,.055,.091]],hide)
 muzzle(l,[[-1.54,-.055,.019,.016],[-1.42,-.082,.14,.08],[-1.04,-.079,.176,.087],
  [-.52,-.092,.194,.108],[-.14,-.095,.272,.17],[.15,-.056,.09,.078]],0x50494a)
 b.ball(0x371b24,0,-.062,-.99,.192,.045,.737)
 l.ball(0x622932,0,.001,-.778,.146,.039,.612)
 l.tube(0x9b5051,[[0,.009,-.31],[0,.047,-.96],[0,.019,-1.37]],t=>.01+.026*sin(pi*t),16)
 for(const s of sides){
  b.ball(bone,s*.308,.149,-.553,.085,.117,.204,.17)
  b.ball(0xc39652,s*.381,.132,-.586,.033,.052,.086)
  b.ball(0x100e13,s*.412,.132,-.598,.009,.046,.017)
  b.ball(0x181417,s*.157,.124,-1.582,.026,.043,.082,.23)
  b.tube(edge,[[s*.21,.208,-.96],[s*.36,.233,-.54],[s*.357,.339,-.21],[s*.235,.38,.14]],t=>.018+.056*sin(pi*t),18)
  b.tube(bone,[[s*.192,-.027,-.98],[s*.301,-.02,-.58],[s*.362,.005,-.19],[s*.45,.09,.22]],t=>.008+.085*sin(pi*t),22)
  for(let i=0;i<15;i++){
   const t=i/14,x=s*(.12+.099*t),z=-1.73+1.23*t
   const len=.077+.032*sin(7*i)**2+(i===2||i===11?.106:0)
   b.tube(horn,[[x,-.04,z],[x*1.04,-.059-len*.5,z+.01],[x*.92,-.058-len,z+.054]],q=>.002+.027*(1-q),6,7)
   l.tube(horn,[[x*.79,-.025,z+.285],[x*.81,.04,z+.29],[x*.88,.06+.36*len,z+.32]],q=>.002+.021*(1-q),6,7)
  }
  for(let i=0;i<4;i++){
   const z=-.21-i*.212,x=s*(.22-.027*i)
   l.tube(edge,[[x,-.118,z],[x*1.26,-.287,z+.078],[x*1.41,-.49+.039*i,z+.25]],t=>.003+.069*(1-t),13)
  }
  b.ball(steel,s*.378,-.025,-.278,.041,.065,.067)
 }
 const band=[]
 for(let i=0;i<=24;i++)band.push([.386*sin(tau*i/24),.076+.343*cos(tau*i/24),-.16])
 b.tube(leather,band,.047,40)
 finish(head,'Upper jaw',b,mat)
 finish(jaw,'Tongue and fangs',l,mat)
 return (offset,time,turn,cry)=>{
  head.position.set(offset[0],2.518+offset[1],-6.1)
  head.rotation.set(.053*sin(time*2.02)-.095+.34*cry,-turn*.23,.061*sin(time*1.56))
  jaw.rotation.x=-.018-.72*cry-.015*(1+sin(time*2.6))
  return head
 }
}
function leg(parent,s,mat){
 const hip=group(parent,'Hip '+s,s*.627,2.52,1.08)
 const knee=group(hip,'Knee',s*.18,-.935,-.502)
 const ankle=group(knee,'Hock',0,-.506,1.043)
 const foot=group(ankle,'Foot '+s,0,-.869,-.275)
 const thigh=batch(),shin=batch(),shank=batch(),toes=batch()
 thigh.tube(hide,[[0,0,0],[s*.161,-.49,-.26],knee.position.toArray()],t=>.209+.199*sin(pi*(t+.14)),25,24)
 thigh.ball(hide,0,-.12,0,.362,.49,.5)
 shin.ball(bone,0,0,0,.232,.229,.251)
 shin.tube(hide,[[0,0,0],[0,-.241,.45],ankle.position.toArray()],t=>.126+.091*(1-t)+.058*sin(tau*t),18,18)
 shank.ball(edge,0,0,0,.153,.174,.14)
 shank.tube(hide,[[0,0,0],[0,-.36,-.076],foot.position.toArray()],t=>.113+.023*cos(tau*t),16,14)
 for(let i=0;i<9;i++){
  const t=(i+1)/11
  shank.ball(i%2?edge:hide,0,-.869*t,-.26*t*t-.069,.124,.058,.094,-.25)
 }
 toes.ball(hide,0,-.044,-.04,.214,.149,.257)
 for(let j=-1;j<=2;j++){
  const back=j===2,x=back?.07:j*.29,z=back?.419:-.738+.114*abs(j)
  toes.tube(hide,[[0,0,0],[x*.51,-.092,z*.43],[x*.85,-.155,z*.8]],t=>.114-.055*t,13,12)
  toes.tube(bone,[[x*.8,-.138,z*.75],[x,-.175,z],[x*1.08,-.216,z*1.14]],t=>.004+.063*(1-t),12,11)
  for(let i=1;i<=3;i++)toes.ball(edge,x*.21*i,-.039*i+.006,z*.202*i,.092-i*.008,.062,.083)
 }
 for(const [g,b] of [[hip,thigh],[knee,shin],[ankle,shank],[foot,toes]])finish(g,'Leg '+s,b,mat)
 return (t,a,{z,lift},fold)=>{
  hip.position.z=1.08-.79*fold
  hip.rotation.x=-.94*a-z/2.31+.084*a*sin(t*3+s)
  knee.rotation.x=.43*a-.28*lift
  ankle.rotation.x=-.64*a+.28*lift
  // Solve the vertical chain against the lowest talon in stance.
  let pitch=0,drop=0
  for(const joint of [knee,ankle,foot]){
   pitch+=joint.parent.rotation.x
   drop+=joint.position.z*sin(pitch)-joint.position.y*cos(pitch)
  }
  const tuck=smooth((a-.6)/.4)
  foot.rotation.x=-pitch-.38*tuck
  const stance=drop+.219681+.29*lift
  hip.position.y=max(mix(stance,2.52,tuck),drop+.219681*cos(.38*tuck)+.846*sin(.38*tuck))
 }
}

function rider(parent,mat){
 const seat=group(parent,'Rider',0,3.54,-1.69),b=batch(),hood=batch()
 const iron=new T.MeshStandardMaterial({vertexColors:true,metalness:.64,roughness:.37,side:T.DoubleSide})
 const gear=batch(),reins=[]
 b.ball(leather,0,-.067,0,.49,.136,.516)
 b.ball(cloth,0,.171,.035,.329,.32,.317)
 b.tube(cloth,[[0,.13,.04],[0,.451,-.084],[0,.764,-.21]],t=>.236+.042*cos(t*tau),19,28)
 // The hood has an open oval cowl and a recessed, unlit face.
 hood.grid(cuts(32),cuts(44),true,(t,u)=>{
  const a=tau*u,r=(1-.87*t**3)*(.91+.122*sin(t*pi)+.046*cos(a*9))
  hood.vertex(V(.241*sin(a)*r,1.016+.304*cos(a)*r-.161*t*t,-.598+t*.544-.069*cos(a)),cloth,.91+.27*cos(9*a))
 })
 hood.ball(cloth,0,.853,-.064,.053,.058,.043)
 const lip=[]
 for(let i=0;i<=44;i++){
  const a=i/44*tau,r=.91+.046*cos(a*9)
  lip.push([.241*sin(a)*r,1.016+.304*cos(a)*r,-.598-.069*cos(a)])
 }
 hood.tube(seam,lip,.014,55,7)
 hood.ball(0x040407,0,1.009,-.454,.208,.256,.117)
 const cowl=finish(seat,'Hood',hood,mat)
 for(const s of sides){
  b.tube(cloth,[[s*.122,.17,0],[s*.502,-.173,-.36],[s*.612,-.635,-.155]],t=>.116+.116*(1-t),16,16)
  b.ball(bone,s*.604,-.694,-.25,.126,.118,.232)
  b.tube(cloth,[[s*.211,.718,-.168],[s*.415,.449,-.31],[s*.302,.482,-.669]],t=>.117+.081*sin(pi*t),18,18)
  b.ball(cloth,s*.246,.712,-.149,.218,.193,.212)
  for(let i=0;i<5;i++){
   const k=i*.033
   gear.ball(i%2?edge:steel,s*(.314-k*.7),.476+k*.3,-.612-k,.111-k*.18,.094,.052)
   gear.tube(edge,[[s*.297,.526,-.772-k*.5],[s*.213,.47,-.781-k*.5],[s*.244,.423,-.766-k*.5]],.018,7,6)
  }
  for(let i=0;i<6;i++)b.tube(seam,[[s*(.071+i*.042),.826,-.244],[s*(.18+i*.052),.456,.061],[s*(.42+i*.04),-.388,.371+.118*i]],t=>.017+.039*sin(pi*t),12)
  gear.ball(steel,s*.207,.767,-.411,.05,.052,.03)
  const strap=batch()
  strap.tube(leather,[[s*.268,4.01,-2.49],[s*.505,3.502,-3.35],[s*.48,2.77,-4.76],[s*.382,2.491,-6.37]],.018,40,7)
  const g=finish(parent,'Rein '+s,strap,mat).geometry,p=g.attributes.position
  reins.push({p,rest:p.array.slice(),g,s})
 }
 gear.tube(leather,[[.25,.305,-.773],[.25,.746,-.877]],.036)
 gear.tube(steel,[[.014,.712,-.848],[.25,.661,-.852],[.505,.715,-.844]],t=>.018+.016*sin(pi*t))
 gear.ball(steel,.25,.304,-.773,.054,.058,.052)
 // Diamond section blade with a raised central fuller.
 gear.grid(cuts(18),cuts(4),true,(t,u)=>{
  const a=tau*u
  gear.vertex(V(.25+.26*t+.057*(1-t**4*.99)*cos(a),.67+1.17*t,-.85-.347*t+.015*sin(a)*(1-t*.98)),steel,u===0?1.54:.78)
 })
 finish(seat,'Mantle and boots',b,mat)
 finish(seat,'Gauntlets and sword',gear,iron)
 const cape=batch()
 cape.grid(cuts(64),cuts(58),false,(v,u)=>{
  const f=u*2-1,w=.327+.54*sin(v*1.93)
  const t=v*(1-.18*f*f-.064*sin(59*u)**6-.047*sin(19*u))
  const fold=cos(31*u+v*1.21)+.36*cos(72*u-3*v)
  cape.vertex(V(f*w,.851-.527*t-.391*f*f+(.038+.067*v)*fold,-.193+2.55*t-.104*f*f),cloth,1.19+.44*fold)
 })
 const g=finish(seat,'Cloak',cape,mat).geometry,p=g.attributes.position,rest=p.array.slice()
 g.boundingSphere=new T.Sphere(V(0,.61,1),2.6)
 return (time,first,air,turn,head,bob)=>{
  seat.position.y=3.54+bob
  cowl.visible=!first
  cowl.rotation.y=-turn*.18
  for(let i=0;i<rest.length;i+=3){
   const t=clamp((rest[i+2]+.193)/2.55)
   p.array[i]=rest[i]+t*t*(.14*sin(time*4-7*t)+.47*turn)
   p.array[i+1]=rest[i+1]+t*(.19*air+.125*sin(5*time-9*t+rest[i]*2))
  }
  p.needsUpdate=true
  g.computeVertexNormals()
  g.boundingBox=null
  for(const {g,p,rest,s} of reins){
   const delta=V(s*.378,-.025,-.278).applyQuaternion(head.quaternion).add(head.position).sub(V(s*.382,2.491+bob,-6.37))
   for(let i=0;i<rest.length;i+=3){
    const t=smooth((-rest[i+2]-2.49)/3.88)
    p.array[i]=rest[i]+delta.x*t
    p.array[i+1]=rest[i+1]+delta.y*t
    p.array[i+2]=rest[i+2]+delta.z*t
   }
   p.needsUpdate=true
   g.boundingBox=g.boundingSphere=null
  }
 }
}
// Only the selected ride uses the fine tessellation. Thumbnails keep the base mesh.
let density=1
const cuts=n=>Math.ceil(n*density)
export function fell(detailed=false){
 density=detailed?3.2:1
 const body=group(null,'Fell'),beast=group(body,'Beast')
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.66,side:T.DoubleSide})
 const spine=waves(trunk(beast,mat)),head=skull(beast,mat),flap=wings(beast)
 const legs=sides.map(s=>leg(beast,s,mat)),pilot=rider(body,mat)
 for(const child of body.children)child.position.z-=.18
 const eye=[0,4.57,-2.4]
 function update({time=0,speed=0,air=0,action=0,bank=0,steer=0,first=false,gait}={}){
  const a=smooth(air),cry=smooth(action),turn=clamp(.5+.5*steer+.25*bank)*2-1
  const glide=smooth((sin(.84*time-.9)+.32)*1.78)*smooth(abs(speed)/13)*a
  const phase=time*4.06+.21*sin(time*1.42)
  const beat=(1-.94*glide)*sin(phase)+.062*glide
  flap(a,beat*a*a+.68*(1-a),bank,(1-.94*glide)*a*a*(sin(phase-.61)-sin(phase)))
  const steps=sides.map(s=>footstep(gait,s))
  const bob=.095*(steps[0].lift+steps[1].lift)
  const offset=spine(time,a,turn,cry,bob)
  const skullPose=head(offset,time,turn,cry)
  legs.forEach((pose,i)=>pose(time,a,steps[i],gait?.narrow?1-a:0))
  pilot(time,first,a,turn,skullPose,bob)
 }
 update()
 return {body,update,eye}
}

import * as T from './three.module.min.js'

const {sin,cos,PI,max,min,exp}=Math
const {lerp:mix,smoothstep:smooth,clamp}=T.MathUtils
const V=T.Vector3
const v=(...p)=>new V(...p)
const startX=-2010,startZ=-5820,course=-PI+.48

// The feather map runs from calamus to tip. Each instance has its own tint,
// curvature and outline, but shares the shaft, vanes and fine barb pattern.
function plumage(random){
 const c=document.createElement('canvas')
 c.width=256;c.height=512
 const g=c.getContext('2d')
 const wash=g.createLinearGradient(0,0,256,0)
 for(const [x,col] of [[0,'#847971'],[.04,'#fdf2d9'],[.43,'#c7bfbc'],[.5,'#958b83'],[.7,'#e1dacf'],[.97,'#fff6dd'],[1,'#afa399']])wash.addColorStop(x,col)
 g.fillStyle=wash;g.fillRect(0,0,256,512)
 for(let i=0;i<1350;i++){
  const y=random()*600-80,s=random()>.5?1:-1
  g.strokeStyle=random()<.5?'#31190740':'#fffad32e'
  g.beginPath();g.moveTo(128,y);g.quadraticCurveTo(128+72*s,y+24,128+135*s,y+112+random()*15);g.stroke()
 }
 const fade=g.createLinearGradient(0,0,0,512)
 for(const [x,col] of [[0,'#120a06b0'],[.63,'#221b1510'],[.95,'#fff3d311'],[1,'#fff1c25a']])fade.addColorStop(x,col)
 g.fillStyle=fade;g.fillRect(0,0,256,512)
 g.fillStyle='#ffdfb28a';g.beginPath();g.moveTo(123,0);g.lineTo(128,494);g.lineTo(132,0);g.fill()
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,roughness:.83})
}

function mesh(parent,geo,mat,x=0,y=0,z=0){
 const m=new T.Mesh(geo,mat)
 m.position.set(x,y,z);parent.add(m);return m
}
function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
}
function batch(parent,material,random){
 const pos=[],uv=[],colors=[],index=[]
 function feather(a,b,side,width,tint,arch=.005,bow=0,slim=false){
  const c=new T.Color(tint).multiplyScalar(.88+random()*.26)
  const base=pos.length/3,delta=b.clone().sub(a)
  for(let i=0;i<=12;i++){
   const t=i/12
   const span=width*(slim?1-.38*smooth(t,.48,.96):1)*Math.pow(max(.0001,1-t**4),.47)*(.52+.48*smooth(t,0,.32))
   for(let j=0;j<=4;j++){
    const u=j/2-1
    const p=a.clone().addScaledVector(delta,t).addScaledVector(side,span*u+bow*sin(PI*t))
    p.y+=arch*sin(PI*t)-Math.abs(u)*span*.071
    pos.push(...p.toArray());uv.push(j/4,1-t)
    colors.push(c.r,c.g,c.b)
    const k=base+5*i+j
    if(i&&j)index.push(k-6,k-1,k,k-6,k,k-5)
   }
  }
 }
 function finish(){
  const geo=new T.BufferGeometry()
  for(const [key,data,size] of [['position',pos,3],['uv',uv,2],['color',colors,3]])geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
  geo.setIndex(index);geo.computeVertexNormals()
  const m=mesh(parent,geo,material)
  m.frustumCulled=false
  return m
 }
 return {feather,finish}
}

// Shoulder, elbow and wrist bend in sequence. Folded vanes lie along the flanks.
function wing(parent,sign,material,random){
 const root=group(parent,sign*.066,.042,-.13)
 root.scale.x=sign
 const {feather,finish}=batch(root,material,random)
 const ends=[[.79,-.025],[.91,-.028],[1.003,.022],[1.052,.101],[1.057,.196],[1.035,.283],[.993,.354],[.931,.407],[.862,.427],[.792,.44]]
 ends.forEach(([x,z],i)=>{
  const a=v(.53-i*.006,.004,.023+i*.012),b=v(x,-.018,z)
  feather(a,b,v(a.z-z,0,x-a.x).normalize(),.051,i<7?'#453a34':'#64554a',.017,-.022,true)
 })
 for(let i=0;i<18;i++){
  const t=i/17,x=.018+.521*t
  feather(v(x,.009,.048),v(x+.034+.167*t,-.021,.39+.072*sin(PI*t)+.024*t),v(1,0,-.32),.041,'#736355',.022,.013)
 }
 for(let row=0;row<5;row++){
  const n=19+row*2
  for(let i=0;i<n;i++){
   const t=i/(n-1),x=.63*t,lead=.047*sin(PI*t)-.032*t
   const y=.019+row*.007
   feather(v(x*.96,y,lead),v(x+.026+t*(.15-.021*row),y-.013,lead+(.29-row*.051)*(1-.32*t)),v(1,0,-.45),.039-row*.002,['#524035','#68503d','#79593c','#674932','#553b29'][row],.014)
  }
 }
 const m=finish(),attr=m.geometry.attributes.position,rest=attr.array.slice()
 let folded=false
 return (spread,beat,phase,bank)=>{
  if(!spread&&folded)return
  folded=!spread
  const p=attr.array,fold=1-spread
  const shoulder=.105+beat*.74*sin(phase)+sign*bank*.09
  const elbow=-.14+beat*.32*sin(phase-.65)
  const wrist=.17+beat*.52*sin(phase-1.42)
  const c1=cos(shoulder),s1=sin(shoulder),c2=cos(shoulder+elbow),s2=sin(shoulder+elbow)
  const c3=cos(shoulder+elbow+wrist),s3=sin(shoulder+elbow+wrist)
  for(let k=0;k<p.length;k+=3){
   const x=rest[k],y=rest[k+1],z=rest[k+2]
   const a=min(.3,x),b=clamp(x-.3,0,.32),c=max(0,x-.62)
   const f=smooth(z,0,.38)
   p[k]=mix(.017+.049*sin(PI*f)+y*.55-.054*x,a*c1+b*c2+c*c3,spread)
   p[k+1]=mix(.027-.188*f-.074*x+y*.48,a*s1+b*s2+c*s3+y,spread)
   p[k+2]=mix(.47*x+.27*z,z+.085*c*beat*cos(phase),spread)
  }
  attr.needsUpdate=true
  root.rotation.y=-fold*spread*.85
  m.geometry.computeVertexNormals()
 }
}

function anatomy(parent,random){
 const feathers=plumage(random)
 const sphere=new T.SphereGeometry(1,28,18)
 function oval(g,x,y,z,w,h,d,color){
  const m=mesh(g,sphere,new T.MeshStandardMaterial({color,roughness:.79}),x,y,z)
  m.scale.set(w,h,d);return m
 }
 function tube(g,points,r,color){
  const path=new T.CatmullRomCurve3(points.map(a=>v(...a)))
  const geom=new T.TubeGeometry(path,12,r,8,false),p=geom.attributes.position
  for(let i=0;i<=12;i++){
   const center=path.getPointAt(i/12)
   for(let j=0;j<=8;j++){
    const k=i*9+j,q=v().fromBufferAttribute(p,k).lerp(center,(i/12)**2*.97)
    p.setXYZ(k,q.x,q.y,q.z)
   }
  }
  mesh(g,geom,new T.MeshStandardMaterial({color}))
 }
 const body=group(parent)
 oval(body,0,0,0,.124,.136,.312,0x382418)
 oval(body,0,.025,-.199,.092,.096,.141,0x56391e)
 const neck=group(body,0,.053,-.245)
 oval(neck,0,.019,-.041,.079,.081,.099,0x80502a)
 const bill=group(neck,0,.003,-.12)
 oval(bill,0,0,0,.039,.028,.04,0xd99825)
 tube(bill,[[0,0,-.008],[0,.002,-.041],[0,-.021,-.069],[0,-.044,-.066]],.028,0x362b22)
 oval(bill,0,-.013,-.024,.025,.012,.033,0x96723f)
 const eyes=[],feet=[]
 for(const s of [-1,1]){
  const eye=group(neck,s*.064,.025,-.094)
  eyes.push(eye)
  oval(eye,0,0,0,.012,.013,.013,0xc17a22)
  oval(eye,s*.008,0,-.004,.006,.009,.009,0x120e0a)
  oval(eye,s*.014,.004,-.005,.002,.002,.002,0xfffcdd)
  oval(neck,s*.056,.047,-.089,.019,.008,.036,0x634529).rotation.x=.19
  const foot=group(parent,s*.061,-.075,-.016)
  feet.push(foot)
  oval(foot,0,-.093,0,.048,.118,.053,0x51341f)
  oval(foot,0,-.198,0,.019,.058,.02,0xc48b31)
  for(const x of [-1,0,1,2]){
   const z=x===2?.059:-.084,dx=x===2?0:x*.033
   tube(foot,[[0,-.24,0],[dx*.7,-.242,z*.47],[dx,-.251,z]],.012,0xd69d34)
   tube(foot,[[dx,-.247,z*.78],[dx,-.249,z],[dx,-.274,z*1.14]],.008,0x271c14)
  }
 }
 function mantle(g,center,rad,depth,rows,count,gold){
  const {feather,finish}=batch(g,feathers,random)
  for(let r=0;r<rows;r++){
   const theta=.46+2.06*(r+random()*.15)/rows
   for(let j=0;j<count;j++){
    const a=2*PI*(j+r*.5+random()*.17)/count
    const point=t=>{
     const radius=rad*sin(t)*(1+.018*random())
     return v(radius*sin(a),radius*cos(a),-depth*cos(t)).add(center)
    }
    const tint=gold?(cos(a)>.1?'#cf914b':'#865126'):r<4?'#956032':r<8?'#6a482f':'#51392d'
    feather(point(theta),point(theta+.27+random()*.09),v(cos(a),-sin(a),0),rad*4.4/count,tint,.001)
   }
  }
  finish()
 }
 mantle(body,v(0,0,0),.144,.333,17,43,false)
 const ruff=batch(body,feathers,random)
 for(let row=0;row<5;row++)for(let i=0;i<48;i++){
  const a=2*PI*(i+row*.5)/48,depth=.283-.023*row
  const point=(r,y,z)=>v(r*sin(a),y+r*cos(a),-z)
  ruff.feather(point(.081+row*.009,.046-row*.009,depth),point(.123+row*.006,.026-row*.006,depth-.08-random()*.039),v(cos(a),-sin(a),0),.013,row<2?'#b57b41':'#81532c',.003)
 }
 ruff.finish()
 mantle(neck,v(0,.019,-.041),.084,.106,13,38,true)
 const tail=group(body,0,.008,.176)
 const fan=batch(tail,feathers,random)
 for(let j=0;j<12;j++){
  const f=(j-5.5)/5.5
  fan.feather(v(f*.044,.006,0),v(f*.146,-.012-.024*f*f,.375-.069*f*f),v(1,0,-.32*f),.034,'#59493d',.014)
 }
 fan.finish()
 const wings=[-1,1].map(s=>wing(body,s,feathers,random))
 return (t,age,bank,beat,phase,climb)=>{
  const spread=smooth(age,0,.53),jump=smooth(age,.29,.88),tuck=smooth(age,.53,1.52)
  const crouch=sin(PI*smooth(age,0,.4))
  body.rotation.x=.73*(1-jump)-crouch*.31+climb*jump+.03*beat*sin(phase)
  body.scale.y=1+.016*sin(t*3.1)
  body.position.y=-.048*crouch
  neck.position.y=.053+.026*(1-jump)
  neck.rotation.x=-body.rotation.x*.89+.105*sin(t*1.84)+.14*jump
  neck.rotation.y=(1-.77*jump)*1.32*Math.tanh(2.4*sin(t*1.13+.47))+.42*bank
  neck.rotation.z=-bank*.74
  for(const eye of eyes)eye.scale.y=1-.96*Math.pow(max(0,cos(t*1.91)),190)
  for(const foot of feet)foot.rotation.x=-tuck*1.83
  tail.scale.x=.64+.29*jump+.38*Math.abs(bank)+.3*beat
  tail.rotation.y=-bank*.34
  tail.rotation.x=-.57*(1-jump)+.06+beat*.084*sin(phase-.76)
  for(const update of wings)update(spread,beat,phase,bank)
 }
}

function crag(parent,random){
 const c=document.createElement('canvas')
 c.width=c.height=512
 const ctx=c.getContext('2d')
 ctx.fillStyle='#817568';ctx.fillRect(0,0,512,512)
 for(let size=64;size>=1;size/=2){
  for(let i=0;i<600000/(size*size);i++){
   const x=random()*512,y=random()*512
   ctx.fillStyle=random()<.5?'#33251b33':'#e5dfcb3a'
   ctx.beginPath();ctx.ellipse(x,y,size,size*(.12+random()*.5),-.17,0,PI*2);ctx.fill()
  }
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(8,4)
 const mat=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.043,roughness:1,flatShading:true})
 const rock=group(parent)
 for(let i=0;i<16;i++){
  const r=i===0?.8:.44+random()*.92
  const geo=new T.CylinderGeometry(r,r*2.35,15,24,16)
  const p=geo.attributes.position
  for(let k=0;k<p.count;k++){
   const x=p.getX(k),z=p.getZ(k),y=p.getY(k)
   const f=1+.16*sin(8*x+3*y)*cos(6*z)+.064*sin(z*18)
   const drop=smooth(x*x+z*z,.03,.65)*(.14+.07*sin(8*z+3*x)+.06*sin(17*x+2*z))
   p.setXYZ(k,x*f,y-drop,z*f)
  }
  mesh(rock,geo,mat,i?(random()-.5)*5:0,-7.5-(i?.23+random()*5:0),i?random()*3:0)
 }
 for(let j=0;j<90;j++){
  const a=j*2.4,r=.24+random()*.5
  const chunk=mesh(rock,new T.DodecahedronGeometry(.012+random()**3*.105),mat,r*sin(a),-.13*smooth(r,.18,.76),r*cos(a))
  chunk.scale.y=.25+random()*.6
  chunk.rotation.y=a
 }
 const shade=mesh(rock,new T.CircleGeometry(.21,36),new T.MeshBasicMaterial({color:0x160d08,transparent:true,opacity:.32}),0,.014,0)
 shade.rotation.x=-PI/2;shade.scale.y=.65
 return {rock,shade}
}

export function goldenEagle(scene){
 let seed=814
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const world=group(scene),bird=group(world)
 const animate=anatomy(bird,random),{rock,shade}=crag(world,random)
 let age,last,elapsed,phase,bank,pace,base,heading,climb,cameraDistance
 const input={turn:0,lift:0,forward:0,zoom:0}
 const clear=()=>{input.turn=input.lift=input.forward=input.zoom=0}
 const start=()=>{if(age<0)age=0}
 world.visible=false
 return {
  move({right,turn,lift,forward,zoom}){
   if(forward>0||lift>0)start()
   input.turn+=turn-right;input.lift+=lift;input.forward+=forward;input.zoom+=zoom
  },
  launch(code){
   if(['KeyW','ArrowUp','KeyR','PageUp'].includes(code))start()
  },
  enter(obstacles){
   world.visible=true;clear()
   last=elapsed=phase=bank=pace=climb=0;heading=course;age=-1;cameraDistance=1
   base=obstacles.floorAt(startX,startZ,true)+1
   rock.position.set(startX,base,startZ);rock.rotation.y=heading
   bird.position.set(startX,base+.321,startZ)
   return {x:startX,z:startZ,y:base+.321,lens:1,turnFov:45}
  },
  exit(){world.visible=false},
  update(t,c,pilot,obstacles,trees){
   const dt=last?clamp((t-last)/1000,0,.15):0
   last=t;elapsed+=dt
   if(age>=0)age+=dt
   const spread=smooth(age,0,.55),jump=smooth(age,.29,.88),fly=smooth(age,.35,2.1)
   // Bank back toward the valley before hitting the edge of the survey.
   const margin=min(c.x+6050,6820-c.x,c.z+7300,6250-c.z)
   const inward=Math.atan2(c.x,c.z)-heading
   const avoid=clamp(Math.atan2(sin(inward),cos(inward))*2,-1,1)
   const steering=mix(clamp(input.turn/max(.001,dt),-1,1),avoid,1-smooth(margin,85,180))*fly
   bank+=(steering*.68-bank)*(1-exp(-4.3*dt))
   heading+=bank*dt*1.1
   const speed=pilot.kph/3.6
   pace+=(speed*(1+.7*clamp(input.forward/max(.001,dt),-1,0))*fly-pace)*(1-exp(-3*dt))
   const x=clamp(c.x-sin(heading)*pace*dt,-6050,6820)
   const z=clamp(c.z-cos(heading)*pace*dt,-7300,6250)
   const floor=obstacles.swept(c.x,c.z,x,z,trees)
   const lift=clamp(input.lift/max(.001,dt),-1,1)
   climb+=((lift*.31+.23*(1-fly))*jump-climb)*(1-exp(-5*dt))
   c.x=x;c.z=z
   if(age<.3)c.y=base+.321
   else c.y=max(floor,age<2?base+.321+smooth(age,.3,1.65)*2.6:-Infinity,c.y+lift*dt*fly*6)
   c.y=min(c.y,3200)
   const beat=spread*max(1-smooth(age,1.75,3.8),smooth(sin(elapsed*1.24),.32,.93)*.78,max(0,lift)*fly)
   phase+=dt*(beat*9+3.1)
   bird.position.set(x,c.y+.038*beat*sin(phase)+.014*jump*sin(elapsed*2),z)
   bird.rotation.set(0,heading,bank,'YXZ')
   animate(elapsed,age,bank,beat,phase,climb)
   shade.material.opacity=.35*(1-jump)
   rock.visible=Math.hypot(x-startX,z-startZ)<400
   cameraDistance=clamp(cameraDistance*exp(input.zoom*.75),.78,1.85)
   clear()
   return heading
  },
  view(cam,gaze){
   const follow=smooth(age,0,1.68),azimuth=heading-.69*(1-follow)+gaze.yaw
   const depression=clamp(.24+.075*follow+gaze.pitch,.03,1.13)
   const radius=mix(1.93,3.24,follow)*cameraDistance*max(1,1.28/cam.aspect)
   cam.clearViewOffset()
   cam.position.copy(bird.position).addScaledVector(v(sin(azimuth)*cos(depression),sin(depression),cos(azimuth)*cos(depression)),radius)
   cam.rotation.set(-depression+.062*follow,azimuth,bank*.09,'YXZ')
  }
 }
}

import {traveller} from './travellers.js?v=2129'
import * as T from './three.module.min.js'

const {sin,cos,PI,max,min,exp}=Math
const {lerp:mix,smoothstep:smooth,clamp}=T.MathUtils
const V=T.Vector3
const v=(...p)=>new V(...p)

// Four vanes share an atlas. Flight feathers have broken bars and worn tips,
// while shorter coverts and the golden hackles have finer, tapered markings.
function plumage(random,golden){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1024;c.height=768
 for(let tile=0;tile<4;tile++){
  g.save();g.translate(tile*256,0)
  g.beginPath();g.rect(0,0,256,768);g.clip()
  const wash=g.createLinearGradient(0,0,256,0)
  for(const [x,col] of [[0,'#e1c59e'],[.11,'#bcafa2'],[.44,'#e1dcd5'],[.51,'#99897a'],[.62,'#dcd3c9'],[.93,'#aea198'],[1,'#eed0a6']])wash.addColorStop(x,col)
  g.fillStyle=wash;g.fillRect(0,0,256,768)
  for(const s of [-1,1]){
   for(let j=0;j<1750;j++){
    const y=random()*940-172
    const bands=tile<2?sin(y*.051+tile+.6*sin(y*.021))*.5+.5:0
    const dark=random()<.47
    g.strokeStyle=dark?'#1f130c':'#fff0ce'
    g.globalAlpha=random()*.33+(dark?bands*.14:0)
    g.lineWidth=.5+random()*1.7
    g.beginPath();g.moveTo(128,y)
    g.quadraticCurveTo(128+s*85,y+39,128+s*132,y+130+random()*19)
    g.stroke()
   }
  }
  g.globalAlpha=1
  const fade=g.createLinearGradient(0,0,0,768)
  for(const [x,col] of [[0,'#180d07c9'],[.56,'#180f0920'],[.74,'#f8eaca14'],[.91,tile<2?'#190f0b65':'#66401b22'],[.985,'#fbe0b334'],[1,'#ffe9b680']])fade.addColorStop(x,col)
  g.fillStyle=fade;g.fillRect(0,0,256,768)
  for(let i=0;i<2;i++){
   g.fillStyle=i?'#fff5cd9c':'#392515be'
   g.beginPath();g.moveTo(121+i*5,0);g.lineTo(128,744);g.lineTo(130+i*3,0);g.fill()
  }
  if(golden&&tile<2){
   // Diffuse bars and a continuous dark subterminal band on flight feathers.
   const band=g.createLinearGradient(0,0,0,768)
   for(const [x,color] of [[0,'#1b141000'],[.47,'#251d194d'],[.55,'#251d1900'],[.67,'#251d1966'],[.74,'#251d1900'],[.86,'#171313af'],[.96,'#171313b8'],[1,'#17131322']])band.addColorStop(x,color)
   g.fillStyle=band;g.fillRect(0,0,256,768)
  }
  // Narrow barb separations along the trailing edges.
  g.globalCompositeOperation='destination-out'
  for(let i=0;i<46;i++){
   const x=random()<.5?0:256,y=270+random()*520
   g.beginPath();g.moveTo(x,y);g.lineTo(x+(x?-1:1)*(9+random()**3*65),y-random()*64)
   g.lineTo(x,y+random()*8+1);g.fill()
  }
  g.restore()
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.00048,vertexColors:true,side:T.DoubleSide,roughness:.72,alphaTest:.47})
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
  const c=new T.Color(tint).multiplyScalar(.92+random()*.23)
  const long=a.distanceTo(b)>.305
  const tile=(long?0:2)+Math.floor(random()*2)
  const skew=(random()-.5)*.24
  const normal=side.clone().cross(b.clone().sub(a)).normalize()
  if(normal.y<0)normal.negate()
  const base=pos.length/3,delta=b.clone().sub(a)
  for(let i=0;i<=12;i++){
   const t=i/12
   const span=width*(slim?1-.38*smooth(t,.48,.96):1)*Math.pow(max(.0001,1-t**4),.47)*(.52+.48*smooth(t,0,.32))
   for(let j=0;j<=4;j++){
    const u=j/2-1
    const p=a.clone().addScaledVector(delta,t).addScaledVector(side,span*u*(1+u*skew)+bow*sin(PI*t))
    p.y+=arch*sin(PI*t)
    p.addScaledVector(normal,-span*(.14*u*u+.035*Math.abs(u)))
    pos.push(...p.toArray());uv.push((tile+.014+.972*j/4)/4,1-t)
    const light=(.69+.31*smooth(t,.22,.74))*(1-.14*u)
    colors.push(c.r*light,c.g*light,c.b*light)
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

// All wing faces are indexed triangles. Accumulate area-weighted normals
// directly into the dynamic buffer, matching BufferGeometry.computeVertexNormals.
export function wingNormals(geometry){
 const {position,normal}=geometry.attributes,p=position.array,n=normal.array,index=geometry.index.array
 n.fill(0)
 for(let i=0;i<index.length;i+=3){
  const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3
  const u=p[c]-p[b],v=p[c+1]-p[b+1],w=p[c+2]-p[b+2]
  const x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2]
  const nx=v*z-w*y,ny=w*x-u*z,nz=u*y-v*x
  n[a]+=nx;n[a+1]+=ny;n[a+2]+=nz
  n[b]+=nx;n[b+1]+=ny;n[b+2]+=nz
  n[c]+=nx;n[c+1]+=ny;n[c+2]+=nz
 }
 for(let i=0;i<n.length;i+=3){
  const x=n[i],y=n[i+1],z=n[i+2]
  const inv=1/(Math.sqrt(x*x+y*y+z*z)||1)
  n[i]=x*inv;n[i+1]=y*inv;n[i+2]=z*inv
 }
 normal.needsUpdate=true
}

// Shoulder, elbow and wrist bend in sequence. Folded vanes lie along the flanks.
function wing(parent,sign,material,random,golden){
 const root=group(parent,sign*.066,.042,-.13)
 root.scale.x=sign
 const {feather,finish}=batch(root,material,random)
 // Broad secondaries and separated outer fingers of an adult golden eagle.
 const coverts=golden?['#59463a','#47342a','#382821','#50392a','#3e2d24']:['#684f40','#745843','#7b5c43','#69503b','#5b4431']
 const ends=golden?
  [[.819,-.046],[.978,-.072],[1.086,-.023],[1.13,.089],[1.125,.212],[1.081,.323],[1.015,.414],[.943,.457],[.862,.464],[.792,.469]]:
  [[.79,-.054],[.92,-.074],[1.026,-.036],[1.079,.057],[1.09,.171],[1.058,.279],[1.008,.366],[.931,.42],[.862,.444],[.792,.45]]
 ends.forEach(([x,z],i)=>{
  const a=v(.53-i*.006,.004,.023+i*.012),b=v(x+random()*.008,-.023+.026*cos(i*.61),z)
  feather(a,b,v(a.z-z,0,x-a.x).normalize(),.057,golden?(i<7?'#342d2a':'#746761'):i<7?'#4c433f':'#766658',.022,-.032,true)
 })
 for(let i=0;i<18;i++){
  const t=i/17,x=.018+.521*t
  feather(v(x,.009,.048),v(x+.034+.167*t,-.021,(golden?.417:.37)+.093*sin(PI*t)+.043*t+random()*.014),v(1,0,-.32),.043,golden?'#897d72':'#887565',.028,.013)
 }
 for(let row=0;row<5;row++){
  const n=19+row*2
  for(let i=0;i<n;i++){
   const t=i/(n-1),x=.646*t,lead=.038*sin(PI*t)-.057*t-.023*sin(2*PI*t)
   const y=.024+row*.008+.022*sin(PI*t)+random()*.002
   feather(v(x*.96,y,lead),v(x+.026+t*(.15-.021*row),y-.013,lead+(.318-row*.049+random()*.033)*(1-.28*t)),v(1,0,-.26),.032-row*.001,coverts[row],.014)
  }
 }
 const m=finish(),attr=m.geometry.attributes.position,rest=attr.array.slice()
 attr.setUsage(T.DynamicDrawUsage)
 m.geometry.attributes.normal.setUsage(T.DynamicDrawUsage)
 const spanSteps=72,step=1.2/spanSteps
 const sx=new Float32Array(spanSteps+1),sy=sx.slice(),sz=sx.slice(),twist=sx.slice()
 let folded=false
 return (spread,beat,phase,bank,t,climb)=>{
  if(!spread&&folded)return
  folded=!spread
  // Shorter power stroke, longer recovery. Integrate the bending span in
  // metres so the outer primaries lag the wrist without stretching.
  const stroke=phase+.21*cos(phase)
  const recovery=smooth(cos(stroke),-.55,.85)
  const gust=.036*sin(2.07*t+sign*.49)+.017*sin(3.43*t+sign)
  const soar=golden?spread*(1-beat):0
  const lift=.12+.098*soar+gust+sign*bank*.14+climb*.12
  for(let j=0;j<=spanSteps;j++){
   const x=j*step,wrist=smooth(x,.38,.77),tip=smooth(x,.64,1.08)
   const delay=x*.57+wrist*.49+tip*.41
   const flex=sin(stroke-delay)
   const angle=lift-(.18-.08*soar)*smooth(x,.16,.53)+(.22-.16*soar)*wrist+.07*tip+
    beat*((.64+.23*wrist)*flex-.55*wrist*recovery+.18*tip*sin(stroke-1.6))
   const sweep=beat*recovery*(.16+.61*wrist)+.035*bank*sign
   twist[j]=beat*(.21+.53*wrist)*cos(stroke-delay)+.045*tip*sin(t*4.4+sign)
   if(!j)continue
   sx[j]=sx[j-1]+step*cos(angle)*cos(sweep)
   sy[j]=sy[j-1]+step*sin(angle)
   sz[j]=sz[j-1]+step*cos(angle)*sin(sweep)
  }
  const p=attr.array
  for(let k=0;k<p.length;k+=3){
   const x=rest[k],y=rest[k+1],z=rest[k+2]
   const u=clamp(x/step,0,spanSteps-.001),j=Math.floor(u),a=u-j
   const torsion=mix(twist[j],twist[j+1],a)
   const chord=z-.087
   const ripple=smooth(x,.72,1.01)*(.005+beat*.013)*sin(phase*2+z*28+sign*.45)
   const c=cos(torsion),s=sin(torsion)
   const dx=mix(sx[j],sx[j+1],a)+min(x,0)
   const dy=mix(sy[j],sy[j+1],a)+y*c-chord*s+ripple
   const dz=mix(sz[j],sz[j+1],a)+.087+chord*c+y*s
   if(spread===1){p[k]=dx;p[k+1]=dy;p[k+2]=dz;continue}
   const f=smooth(z,0,.38)
   p[k]=mix(.009+.036*sin(PI*f)+y*.46-.049*x,dx,spread)
   p[k+1]=mix(.027-.151*f-.074*x+y*.48,dy,spread)
   p[k+2]=mix(.47*x+.27*z,dz,spread)
  }
  attr.needsUpdate=true
  root.rotation.y=-(1-spread)*spread*.85
  wingNormals(m.geometry)
 }
}
function anatomy(parent,random,golden){
 const feathers=plumage(random,golden)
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
 const body=group(parent),torso=group(body)
 // Narrow the breast and mantle independently of the wing span and head.
 torso.scale.set(golden?.88:.81,golden?.89:.84,1)
 oval(torso,0,0,0,.124,.136,.312,0x382418)
 oval(torso,0,.025,-.199,.092,.096,.141,0x56391e)
 const neck=group(body,0,.053,-.245)
 oval(neck,0,.019,-.041,.079,.081,.099,0x80502a)
 neck.scale.set(.93,.88,1)
 const bill=group(neck,0,.003,-.12)
 oval(bill,0,0,0,.039,.028,.04,0xd99825)
 tube(bill,[[0,0,-.008],[0,.002,-.041],[0,-.021,-.069],[0,-.044,-.066]],.028,0x362b22)
 oval(bill,0,-.013,-.024,.025,.012,.033,0x96723f)
 const eyes=[],feet=[],legs=group(parent)
 for(const s of [-1,1]){
  oval(bill,s*.029,.009,-.018,.004,.004,.009,0x50351e)
  const eye=group(neck,s*.064,.025,-.094)
  eyes.push(eye)
  oval(eye,0,0,0,.012,.013,.013,0xc17a22)
  oval(eye,s*.008,0,-.004,.006,.009,.009,0x120e0a)
  oval(eye,s*.014,.004,-.005,.002,.002,.002,0xfffcdd)
  oval(neck,s*.056,.047,-.089,.019,.008,.036,golden?0x926034:0x593921).rotation.x=.19
  const foot=group(legs,s*.052,-.075,-.016)
  feet.push(foot)
  oval(foot,0,-.093,0,.039,.118,.046,0x51341f)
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
   const row=.36+2.19*r/rows
   for(let j=0;j<count;j++){
    const theta=row+random()*.105
    const a=2*PI*(j+r*.618+random()*.49)/count
    const point=t=>{
     const radius=rad*sin(t)*(1+.009*random())
     return v(radius*sin(a),radius*cos(a),-depth*cos(t)).add(center)
    }
    const tint=golden?
     (gold?(cos(a)>.12&&r>4?'#d2964e':'#553620'):r<4?'#65432b':r<8?'#493124':'#35261e'):
     gold?(cos(a)>.1?'#98673f':'#634130'):r<4?'#94623c':r<8?'#775238':'#594135'
    feather(point(theta),point(theta+.245+random()*.095),v(cos(a),-sin(a),0),rad*5/count,tint,.0004,0,true)
   }
  }
  finish()
 }
 mantle(torso,v(0,0,0),.144,.333,17,43,false)
 // Lance-shaped hackles catch the light on the nape, the throat stays dark.
 const hackles=golden?['#f5bc63','#e8a74e','#c07d35','#965927','#734422']:['#ab7850','#90603c','#754b30','#633d29','#513429']
 const ruff=batch(torso,feathers,random)
 for(let row=0;row<5;row++)for(let i=0;i<64;i++){
  const a=2*PI*(i+row*.5+random()*.35)/64,depth=.283-.021*row+random()*.013
  const point=(r,y,z)=>v(r*sin(a),y+r*cos(a),-z)
  ruff.feather(point(.081+row*.009,.046-row*.009,depth),point(.123+row*.006,.026-row*.006,depth-(golden?.108:.079)-random()*.057),v(cos(a),-sin(a),0),.010,golden&&cos(a)<.08?'#422d20':hackles[row],.003,0,true)
 }
 ruff.finish()
 mantle(neck,v(0,.019,-.041),.084,.106,16,49,true)
 const tail=group(body,0,.008,.176)
 if(golden)tail.scale.z=1.19
 const fan=batch(tail,feathers,random)
 for(let j=0;j<12;j++){
  const f=(j-5.5)/5.5
  fan.feather(v(f*.044,.006,0),v(f*.146,-.012-.024*f*f,.375-.069*f*f),v(1,0,-.32*f),.034,golden?'#756961':'#59493d',.014)
 }
 fan.finish()
 const wings=[-1,1].map(s=>wing(body,s,feathers,random,golden))
 return (t,age,bank,beat,phase,climb,dive,arrival=0)=>{
  const spread=max(arrival,smooth(age,.15,.74)),jump=smooth(age,.5,1.22),tuck=smooth(age,.84,1.76)
  const crouch=sin(PI*smooth(age,0,.68)),push=sin(PI*smooth(age,.48,1.12))
  body.rotation.x=.81*(1-jump)-crouch*.31+climb*jump+.03*beat*sin(phase)
  body.scale.y=1+.016*sin(t*3.1)
  body.position.y=-.082*crouch+.058*push
  neck.position.y=.053+.034*(1-jump)
  neck.rotation.x=-body.rotation.x*(.89-.6*dive)+.105*sin(t*1.84)+.14*jump
  neck.rotation.y=(1-.77*jump)*(1-smooth(age,0,.47)+.25*jump)*1.32*Math.tanh(2.4*sin(t*1.13+.47))+.42*bank
  neck.rotation.z=-bank*.74
  for(const eye of eyes)eye.scale.y=1-.96*Math.pow(max(0,cos(t*1.91)),190)
  legs.rotation.x=climb*tuck
  // Keep toes on the perch during the crouch. After push-off the thighs
  // rise with the breast before the claws trail behind the tail.
  legs.position.y=.058*push+.045*dive-.005*(1-tuck)
  legs.position.z=-.043*(1-tuck)
  legs.scale.x=1-.5*dive
  for(const foot of feet)foot.rotation.x=mix(-.18,-1.83,tuck)
  tail.scale.x=(.64+.44*spread*(1-tuck)+.29*jump+.38*Math.abs(bank)+.3*beat)*(1-.59*dive)
  tail.rotation.y=-bank*.34+.026*jump*sin(t*2.15)
  tail.rotation.x=-.57*(1-jump)+.06+beat*.084*sin(phase-.76)-climb*(.44-.36*dive)+.034*jump*sin(2*t)
  for(const update of wings)update(spread*(1-.89*dive),beat,phase,bank,t,climb)
 }
}

// Positive sink is downward. Predict the distance needed to arrest descent,
// including a frame of latency and terrain under both wings.
export function diveControl(){
 const brake=32
 let sink=0,fold=0,boost=0,locked=false
 return {
  get fold(){return fold},
  get boost(){return boost},
  get active(){return fold>.002||sink>0},
  snapshot(){return {sink,fold,boost}},
  resume(data){
   if(!data||![data.sink,data.fold,data.boost].every(Number.isFinite)||
    data.sink<0||data.sink>46||data.fold<0||data.fold>1||data.boost<0||data.boost>29)return false
   ;({sink,fold,boost}=data)
   locked=false
   return true
  },
  step(dt,held,c,heading,pace,obstacles,trees){
   if(!held)locked=false
   const before=sink
   if(held&&!locked){
    const candidate=min(46,sink+dt*14)
    const stop=candidate/brake
    const forwardX=-sin(heading),forwardZ=-cos(heading)
    const horizon=stop+.35
    const travel=max(1,(pace+5)*horizon)
    // Each obstacle must clear the descending arc at the time we reach it.
    for(let d=0;d<=travel&&!locked;d+=1){
     const x=c.x+d*forwardX,z=c.z+d*forwardZ
     const t=min(stop,d/max(1,pace))
     const loss=candidate*(t+.16)-.5*brake*t*t
     for(const side of [-1,0,1]){
      const floor=obstacles.floorAt(x+side*forwardZ,z-side*forwardX,trees)
      if(c.y-loss<=floor+1.25){locked=true;break}
     }
    }
   }
   const dive=held&&!locked
   sink=dive?min(46,sink+dt*14):max(0,sink-dt*brake)
   const tucked=dive?1:.6*smooth(sink,0,46)
   fold+=(tucked-fold)*(1-exp(-dt*(dive?3.8:3.2)))
   boost+=(sink*.61-boost)*(1-exp(-dt*(dive?2.8:1.75)))
   return (before+sink)*.5
  }
 }
}

export function goldenEagle(scene,[startX,perchY,startZ],kind='eagle'){
 const golden=kind==='redEagle'
 let seed=golden?1873:814
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const world=group(scene),bird=group(world)
 const small=kind==='woodpecker',model=small?traveller(kind):null
 if(model)bird.add(model.body)
 const animate=model?.animate??anatomy(bird,random,golden)
 const finish=new Map()
 bird.traverse(o=>{
  const m=o.material
  if(m&&!finish.has(m))finish.set(m,[m.color.clone(),m.metalness,m.roughness])
 })
 const bronze=new T.Color(kind==='redEagle'?0xe0b56d:0x997552)
 let approach,progress=1,waking=null,metal=-1,boom
 function patina(amount){
  if(amount===metal)return
  metal=amount
  for(const [m,[color,shine,rough]] of finish){
   m.color.copy(color).lerp(bronze,amount)
   if(m.vertexColors)m.color.multiplyScalar(1+amount*3)
   m.emissive.copy(bronze).multiplyScalar(amount*(kind==='redEagle'?.38:.16))
   m.metalness=mix(shine,.54,amount)
   m.roughness=mix(rough,.32,amount)
  }
 }
 let dive,look,tilt,wide
 let age,last,elapsed,phase,bank,pace,base,heading,climb,cameraDistance,zoomTarget,beat
 let side=0,yawBank=0,braking=0,hover=false
 const input={turn:0,right:0,lift:0,forward:0,zoom:0}
 const clear=()=>{input.turn=input.right=input.lift=input.forward=input.zoom=0}
 function start(){
  if(approach||age>=0||waking!==null)return false
  waking=0
  return true
 }
 function statuePose(){
  animate(0,-1,0,1.22,2.1,0,0,1)
  patina(1)
 }
 world.visible=false
 return {
  move({right=0,turn=0,lift=0,forward=0,zoom=0}){
   if(approach)return
   if(age<0){zoomTarget=clamp(zoomTarget*exp(zoom*.75),.45,3.8);return}
   input.turn+=turn;input.right+=right;input.lift+=lift;input.forward+=forward;input.zoom+=zoom
  },
  resetZoom(){zoomTarget=1},
  wheel(delta){
   zoomTarget=clamp(zoomTarget*exp(clamp(delta,-240,240)*.00165),.45,3.8)
  },
  launch(code){
   return /^(Key[WASDQERFV]|Arrow(Up|Down|Left|Right)|Page(Up|Down))$/.test(code)&&start()
  },
  portrait(draw){
   const position=bird.position.clone(),rotation=bird.rotation.clone(),amount=metal
   animate(0,2,0,.24,2.1,0,0)
   patina(0)
   bird.position.set(0,0,0);bird.rotation.set(golden?-.51:-.24,golden?-.94:-.68,0,'YXZ')
   try{draw({body:bird})}finally{
    world.add(bird)
    bird.position.copy(position);bird.rotation.copy(rotation)
    if(world.visible){
     if(age<0)statuePose()
     else{
      patina(amount)
      animate(elapsed,age,bank,beat,phase,climb,smooth(dive.fold,0,1))
     }
    }
   }
  },
  get arriving(){return progress<1},
  get statue(){return age<0&&waking===null},
  get airborne(){return age>=.5},
  enter(camera,origin){
   approach=camera&&!small?{eye:camera.position.clone(),rotation:camera.quaternion.clone(),start:null}:null
   waking=null;boom=null;progress=approach?0:1
   if(origin)[startX,perchY,startZ]=origin
   world.visible=true;clear();dive=diveControl()
   side=yawBank=braking=0;hover=false
   wide=look=tilt=last=elapsed=phase=bank=pace=climb=0;heading=kind==='redEagle'?PI-1.02:PI-1.42;age=-1;beat=0;cameraDistance=zoomTarget=1
   if(small)age=2.5
   else statuePose()
   bird.rotation.set(0,heading,0,'YXZ')
   base=perchY
   bird.position.set(startX,base+.321,startZ)
   return {x:startX,z:startZ,y:base+.321,lens:1,turnFov:45}
  },
  snapshot(){
   return {age,elapsed,phase,bank,pace,heading,climb,cameraDistance,zoomTarget,beat,hover,dive:dive.snapshot()}
  },
  resume(data,c){
   if(!data||![data.age,data.elapsed,data.phase,data.bank,data.pace,data.heading,data.climb,
    data.cameraDistance,data.zoomTarget,data.beat].every(Number.isFinite)||
    data.age< -1||data.elapsed<0||Math.abs(data.bank)>1||data.pace< -4||data.pace>28||
    Math.abs(data.climb)>2||data.cameraDistance<.45||data.cameraDistance>3.8||
    data.zoomTarget<.45||data.zoomTarget>3.8||data.beat<0||data.beat>1||!dive.resume(data.dive))return false
   ;({age,elapsed,phase,bank,pace,heading,climb,cameraDistance,zoomTarget,beat}=data)
   hover=data.hover===true;side=yawBank=braking=0
   if(!small)patina(age<0?1:0)
   last=0
   clear()
   if(c){
    bird.position.set(c.x,c.y,c.z)
    bird.rotation.set(0,heading,bank,'YXZ')
    animate(elapsed,age,bank,beat,phase,climb,smooth(dive.fold,0,1))
   }
   return true
  },
  get diving(){return dive.fold>.34},
  exit(){world.visible=false},
  update(t,c,pilot,obstacles,trees,held,tour,circle=false){
   const dt=last?clamp((t-last)/1000,0,.15):0
   last=t;elapsed+=dt
   cameraDistance+=(zoomTarget-cameraDistance)*(1-exp(-dt*9))
   if(boom!=null)boom+=dt*max(3.5,zoomTarget*4)
   if(approach){
    approach.start??=t
    progress=clamp((t-approach.start)/3000,0,1)
    if(progress===1)approach=null
   }
   if(!small&&age<0){
    if(waking!==null){
     waking=min(1,waking+dt/1.2)
     const life=smooth(waking,0,1),raised=1-smooth(waking,.18,1)
     patina(1-life)
     animate(life,-1,0,1.22*raised,2.1+life*PI*2,0,0,raised)
     if(waking===1){age=0;elapsed=1}
    }
    clear()
    return heading
   }
   age+=dt
   const spread=smooth(age,.15,.74),jump=smooth(age,.5,1.22),fly=smooth(age,.78,2.42)
   // Bank back toward the valley before hitting the edge of the survey.
   const margin=min(c.x+11360,6820-c.x,c.z+7300,6250-c.z)
   const inward=Math.atan2(c.x,c.z)-heading
   const avoid=clamp(Math.atan2(sin(inward),cos(inward))*2,-1,1)
   const axis=v=>clamp(v/max(.001,dt),-1,1)
   const speed=pilot.kph/3.6,forward=axis(input.forward)
   if(tour||held||forward>.08)hover=false
   else if(forward<-.08&&fly>.5)hover=true
   if(hover)circle=false
   braking=hover&&forward<-.08?braking+dt:0
   const lateral=axis(input.right)*fly
   const steering=mix(circle?.32:axis(input.turn),avoid,1-smooth(margin,85,180))*fly
   // The bank from a sideways stroke must never become a heading change.
   yawBank+=(steering*.68-yawBank)*(1-exp(-4.3*dt))
   heading+=yawBank*dt*1.1
   bank+=(clamp(steering*.68-lateral*.43,-.78,.78)-bank)*(1-exp(-4.3*dt))
   side+=(lateral*min(11,speed*.62)-side)*(1-exp(-5*dt))
   const sink=dive.step(dt,held&&age>=2.1,c,heading,pace,obstacles,trees)
   const retreat=min(3,speed*.18)*smooth(braking,.52,.94)*max(0,-forward)
   const target=hover?-retreat:speed*fly+dive.boost
   pace+=(min((small?60:100)/3.6,target)-pace)*(1-exp(-(hover?7:3)*dt))
   const x=clamp(c.x+(cos(heading)*side-sin(heading)*pace)*dt,-11360,6820)
   const z=clamp(c.z-(sin(heading)*side+cos(heading)*pace)*dt,-7300,6250)
   const floor=obstacles.swept(c.x,c.z,x,z,trees)
   const lift=circle?clamp((obstacles.ground(x,z)+49-c.y)/16,0,1):tour?tour.rate/23:clamp((input.lift+max(0,input.forward))/max(.001,dt),held||dive.active?0:-1,1)
   const angle=sink>0?-Math.atan2(sink,max(1,pace)):lift*.31+.23*(1-fly)+(hover?.16+.24*max(0,-forward):0)
   climb+=(angle*jump-climb)*(1-exp(-5*dt))
   c.x=x;c.z=z
   // Ease through the flight safety margin while pushing off the rock.
   const perch=base+.321
   if(age<.5)c.y=perch
   else if(age<1.46)c.y=mix(perch,max(floor,perch+3.4),smooth(age,.5,1.46))
   else if(tour&&age>=2)c.y=max(floor,tour.altitude(c.y,x,z,dt))
   else c.y=max(floor,c.y+(lift*fly*6-sink)*dt)
   c.y=min(c.y,3200)
   const ease=1-exp(-dt*1.35)
   wide+=((tour?fly:0)-wide)*ease
   look+=((tour?.look??0)*fly-look)*ease
   tilt+=((tour?tour.tilt-.315:0)*fly-tilt)*ease
   // Alternate brief flapping bouts and long glides. Start on a raised wing.
   const bout=golden?sin(age*.59+.62*sin(age*.41)):cos((age-1.1)*1.12+.34*sin(age*.53))
   const effort=max(hover?.97:Math.abs(lateral)*.65,1-smooth(age,1.8,3.4),smooth(bout,golden?.76:.54,golden?.89:.84)*(golden?.78:.89),max(0,lift)*fly)
   beat+=(spread*effort*(1-smooth(dive.fold,0,.4))-beat)*(1-exp(-dt*(effort>beat?8:6)))
   // Reach overhead, drive down from the shoulders, then accelerate the beat.
   if(age<.71)phase=PI*(.15+.56*smooth(age,.12,.71))
   else phase+=dt*(golden?.79:1)*(6.9+smooth(age,.71,2)*(2.7+beat*2.2)+sin(age*2.5)*.4)
   bird.position.set(x,c.y-.038*beat*sin(phase-.55)+.014*jump*sin(elapsed*2),z)
   bird.rotation.set(0,heading,bank,'YXZ')
   animate(elapsed,age,bank,beat*(1+.24*spread*(1-smooth(age,1.3,2.3))),phase,climb,smooth(dive.fold,0,1))
   zoomTarget=clamp(zoomTarget*exp(input.zoom*.75),.45,3.8)

   clear()
   return heading
  },
  view(cam,gaze,obstacles,trees){
   const follow=smooth(age,.25,2.48),azimuth=heading-.48*(1-follow)+gaze.yaw+look
   const depression=clamp(.31+.005*follow+gaze.pitch+tilt-(1-wide)*(.072*follow+.4*max(0,climb)+.84*min(0,climb)),.03,1.38+.15*wide)
   const radius=small?max(.38,1.22*cameraDistance):max(1.27,(mix(3.35,3.24+1.55*(1-wide),follow)+.68*sin(PI*follow))*cameraDistance*(1+1.25*wide)*max(1,1.28/cam.aspect))
   cam.clearViewOffset()
   const axis=v(sin(azimuth)*cos(depression),sin(depression),cos(azimuth)*cos(depression))
   // Trim the camera boom before it enters a roof or hillside.
   let reach=radius
   for(let d=1.27;d<=radius+.5;d+=.5){
    const r=min(d,radius),p=bird.position
    // The perch is below the normal eight-metre flying clearance.
    // Use real terrain for the short camera boom until we clear the rock.
    const x=p.x+axis.x*r,z=p.z+axis.z*r
    const limit=age<1.46?obstacles.ground(x,z)+.4:obstacles.floorAt(x,z,trees)-1
    if(p.y+axis.y*r<limit){
     reach=max(1.27,r-.5);break
    }
   }
   // Retract at once for safety, extend continuously after clearing an obstacle.
   boom=min(boom??reach,reach)
   cam.position.copy(bird.position).addScaledVector(axis,boom)
   cam.rotation.set(-depression+.062*follow+.083*wide+.045*follow*(1-wide),azimuth,bank*.09,'YXZ')
   if(approach){
    // Leave the original viewpoint on a high arc, then ease onto the camera boom.
    const {eye,rotation}=approach,p=progress,d=eye.distanceTo(bird.position)
    const blend=smooth(p,0,.7),out=(1-blend)**3
    const arc=1.38*(1-smooth(p,.56,.95))
    cam.position.sub(bird.position).applyAxisAngle(v(0,1,0),arc).multiplyScalar(1+1.4*(1-smooth(p,.52,.76))).add(bird.position)
    cam.position.lerp(eye,out)
    cam.position.y+=(87+min(290,d*.2))*sin(PI*blend)**2
    const {x,z}=cam.position
    const safe=obstacles.floorAt(x,z,trees)
    cam.position.y+=max(0,safe-cam.position.y)*smooth(p,0,.1)*(1-smooth(p,.44,.61))
    const end=cam.quaternion.clone()
    cam.lookAt(bird.position)
    cam.quaternion.slerp(rotation,1-smooth(p,0,.31)).slerp(end,smooth(p,.79,.96))
   }
  }
 }
}

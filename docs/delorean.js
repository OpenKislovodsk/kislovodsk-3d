import {seatedDriver} from './driver.js?v=21200'
import * as T from './three.module.min.js'
import {axles,halfTrack,radius} from './dmc-motion.js?v=21130'

// DMC-12 in metres. The nose points down local -Z. Merge fixed components
// by finish, keeping the hinges, hubs and luminous parts independent.
const V=T.Vector3,pi=Math.PI,{sin,cos,sqrt}=Math
const alloy=0xc4cbd0,trim=0x202329,black=0x0c1016,rim=0xe0e5e9,iron=0x596069
function batch(parent,material,origin=new V()){
 const pos=[],norm=[],rgb=[],index=[],colour=new T.Color()
 const point=new V(),normal=new V(),matrix=new T.Matrix4(),nm=new T.Matrix3(),q=new T.Quaternion(),scale=new V(1,1,1)
 function add(g,c,x=0,y=0,z=0,rotation){
  matrix.compose(point.set(x,y,z),rotation??q.identity(),scale)
  nm.getNormalMatrix(matrix)
  const base=pos.length/3,p=g.attributes.position
  colour.set(c)
  for(let i=0;i<p.count;i++){
   point.fromBufferAttribute(p,i).applyMatrix4(matrix).sub(origin)
   normal.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(nm).normalize()
   pos.push(point.x,point.y,point.z);norm.push(normal.x,normal.y,normal.z)
   rgb.push(colour.r,colour.g,colour.b)
  }
  if(g.index)for(const i of g.index.array)index.push(base+i)
  else for(let i=0;i<p.count;i++)index.push(base+i)
 }
 const rot=(a,b,d)=>new T.Quaternion().setFromEuler(new T.Euler(a,b,d,'YXZ'))
 function box(x,y,z,w,h,d,c,a=0,b=0,r=0){add(new T.BoxGeometry(w,h,d),c,x,y,z,rot(a,b,r))}
 function cylinder(x,y,z,r,h,c,a=0,b=0,steps=32){add(new T.CylinderGeometry(r,r,h,steps),c,x,y,z,rot(a,0,b))}
 function panel(c,...points){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
  g.setIndex(points.length===3?[0,1,2]:[0,1,2,0,2,3])
  g.computeVertexNormals();add(g,c)
 }
 function tube(c,r,points,n=points.length*4,sides=8){
  const path=points.map(a=>new V(...a))
  const curve=path.length===2?new T.LineCurve3(...path):new T.CatmullRomCurve3(path)
  add(new T.TubeGeometry(curve,path.length===2?1:n,r,sides),c)
  return curve
 }
 function finish(){
  const g=new T.BufferGeometry()
  for(const [k,a] of [['position',pos],['normal',norm],['color',rgb]])g.setAttribute(k,new T.Float32BufferAttribute(a,3))
  g.setIndex(index)
  const mesh=new T.Mesh(g,material)
  parent.add(mesh)
  return mesh
 }
 return {box,cylinder,panel,tube,finish,add}
}

function lettering(parent,x,y,z,w,h,front,draw,resolution=1024){
 if(typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=resolution;canvas.height=Math.round(resolution*h/w)
 const c=canvas.getContext('2d')
 c.scale(canvas.width/512,canvas.height/(512*h/w))
 c.textAlign='center';c.textBaseline='middle'
 draw(c)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 face.position.set(x,y,z)
 if(front)face.rotation.y=pi
 parent.add(face)
 return face
}
function instruments(body,b,steering){
 b.box(0,.655,-.55,1.56,.225,.36,trim)
 b.box(-.375,.782,-.46,.65,.185,.21,black)
 b.box(.27,.757,-.468,.59,.22,.21,iron)
 b.box(.02,.447,-.4,.34,.36,.19,black)
 b.box(.02,.333,.04,.32,.18,.84,trim)
 b.box(0,.27,-.041,1.57,.105,1.41,black)
 b.box(0,.48,-.729,1.58,.388,.096,black)
 for(const x of [-.54,-.411,-.265]){
  b.box(x,.436,-.65,.016,.202,.026,iron,.34)
  b.box(x,.378,-.58,.083,.086,.016,trim,-.34)
  for(let i=0;i<4;i++)b.box(x,.354+i*.014,-.558,.077,.003,.006,iron)
 }
 // Centre console, vents, switches, stereo and wiring under the glovebox.
 for(let i=0;i<2;i++){
  const x=.02+(i-.5)*.136
  b.box(x,.585,-.296,.129,.065,.028,iron)
  for(let j=0;j<5;j++)b.box(x,.562+j*.012,-.277,.121,.008,.014,black,-.31)
  b.box(x,.471,-.29,.127,.067,.034,trim)
  for(let j=0;j<3;j++){
   b.cylinder(x-.043+j*.043,.474,-.263,.016,.037,black,pi/2)
   b.box(x-.043+j*.043,.482,-.243,.003,.01,.004,0xff863b)
  }
 }
 b.box(.02,.527,-.286,.269,.031,.042,iron)
 for(let i=0;i<9;i++)b.box(-.086+i*.026,.527,-.258,.02,.018,.01,[0xeb4234,0xffb429,black,trim][i%4])
 for(const x of [-.71,.71])for(let i=0;i<4;i++)
  b.tube([black,0xe64621,0x356acb,0xf3b732][i],.006,[[x,.837,-.52],[x,.69,-.38],[.88*x,.417+i*.014,-.526],[.44*x,.39,-.49]])
 const wheel=batch(steering,new T.MeshPhongMaterial({vertexColors:true,shininess:16}))
 steering.position.set(-.38,.708,-.218)
 steering.rotation.x=-.35
 body.add(steering)
 wheel.add(new T.TorusGeometry(.164,.017,12,72),black)
 wheel.box(0,0,0,.305,.039,.037,trim)
 wheel.box(0,-.076,0,.044,.135,.03,trim)
 wheel.box(0,0,.027,.104,.065,.037,black)
 wheel.finish()
 lettering(steering,0,0,.047,.088,.022,false,c=>{
  c.fillStyle='#11151c';c.fillRect(0,0,512,128)
  c.fillStyle='#d5dadf';c.font='900 130px Arial';c.fillText('D M C',256,66)
 },256)
 for(const x of [-.39,.39]){
  b.box(x,.318,.074,.54,.15,.55,trim)
  b.box(x,.64,.376,.506,.627,.14,trim,.18)
  b.box(x,.952,.434,.33,.2,.125,black,.18)
  for(const i of [-1,1])b.box(x+i*.216,.628,.306,.08,.56,.14,0x353942,.18)
 }
 // Driver's binnacle, time circuits and passenger instruments.
 const needles=[]
 lettering(body,-.375,.77,-.348,.62,.18,false,c=>{
  c.fillStyle='#11161a';c.fillRect(0,0,512,155)
  for(const x of [51,182,327,458]){
   const r=x<60||x>440?42:66
   for(let j=0;j<=32;j++){
    const a=2.38+j*.146
    c.fillStyle=j>27?'#fc542f':'#eafff8'
    c.fillRect(x+r*cos(a),76+r*sin(a),2.6,4)
    if(j%4===0){c.font='11px Arial';c.fillText(String(x===182?j*7:j*5),x+(r-13)*cos(a),76+(r-13)*sin(a))}
   }
   if(r===66){
    const needle=new T.Mesh(new T.BoxGeometry(.061,.003,.001).translate(.028,0,0),new T.MeshBasicMaterial({color:0xff6226}))
    needle.position.set(-.375+(x-256)*.62/512,.768,-.345)
    body.add(needle);needles.push(needle)
    continue
   }
   c.strokeStyle='#ff6419';c.lineWidth=3;c.beginPath();c.moveTo(x,76);c.lineTo(x-r*.74,66);c.stroke()
  }
 })
 const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Moscow',month:'short',day:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 const presentGreen='#68ff69'
 const panel=lettering(body,.269,.766,-.356,.56,.19,false,c=>{
  c.fillStyle='#14171a';c.fillRect(0,0,512,180)
  for(const [i,t] of ['FEB 17 2033  02:52','','FEB 17 1973  02:52'].entries()){
   c.fillStyle=['#ff4232',presentGreen,'#ffca36'][i];c.shadowColor=c.fillStyle;c.shadowBlur=6
   c.font='bold 34px monospace';c.fillText(t,208,23+i*56)
   c.font='12px Arial';c.fillText(['DESTINATION TIME','PRESENT TIME','LAST TIME DEPARTED'][i],208,46+i*56)
  }
  for(let i=0;i<3;i++){
   c.fillStyle='#fff4d6';c.beginPath();c.arc(462,30+56*i,21,0,pi*2);c.fill()
   c.fillStyle='#ce3229';c.fillRect(460,15+56*i,3,18)
  }
 })
 b.box(-.172,.904,-.443,.235,.061,.099,iron)
 const display=lettering(body,-.172,.904,-.392,.223,.052,false,()=>{},384)
 for(let i=0;i<14;i++)b.box(.05+i*.039,.894,-.478,.026,.028,.03,[0xff3422,0xfca632,0x9eca3f][i%3])
 for(let i=0;i<7;i++)b.tube([black,0xb42b22,0xdeac33][i%3],.005,[[-.7,.76,-.38],[-.65,.9,-.47],[-.28,.9+i*.006,-.52],[.1,.872,-.53],[.64,.82,-.44],[.71,.59,-.34]])
 b.cylinder(-.38,.702,-.291,.035,.15,black,pi/2)
 b.tube(iron,.013,[[0,.38,-.1],[0,.59,-.064]])
 b.add(new T.SphereGeometry(.034,24,16),black,0,.59,-.064)
 let lastMinute,lastValue
 return (speed,height)=>{
  if(!display)return
  const minute=Math.floor(Date.now()/60000)
  if(minute!==lastMinute){
   const map=panel.material.map,c=map.image.getContext('2d')
   c.shadowBlur=0;c.fillStyle='#14171a';c.fillRect(0,59,410,40)
   c.shadowBlur=6;c.shadowColor=c.fillStyle=presentGreen
   c.font='bold 34px monospace'
   c.fillText(clock.format(minute*60000).replaceAll(',','').toUpperCase(),208,79,400)
   map.needsUpdate=true;lastMinute=minute
  }
  needles[0].rotation.z=-2.38-Math.min(1,speed/224)*4.672
  needles[1].rotation.z=-2.38-Math.min(1,height/160)*4.672
  const value=Math.round(speed)+' / '+Math.max(0,Math.round(height))
  if(value===lastValue)return
  lastValue=value
  const map=display.material.map,c=map.image.getContext('2d')
  c.fillStyle='#191518';c.fillRect(0,0,512,120)
  c.fillStyle='#f9c9ad';c.font='bold 29px monospace';c.fillText('KM/H      ALT M',256,22)
  c.fillStyle=c.shadowColor='#ff4232';c.shadowBlur=5;c.font='bold 77px monospace'
  c.fillText(value,256,80,480);map.needsUpdate=true
 }
}
function wheel(body,mat,s,z,jet){
 const group=new T.Group()
 body.add(group)
 const b=batch(group,mat),axis=new T.Quaternion().setFromAxisAngle(new V(0,1,0),pi/2)
 b.cylinder(0,0,0,.309,.205,0x15161a,0,pi/2,80)
 for(const i of [-1,1]){
  b.add(new T.TorusGeometry(.277,.046,16,80),0x1d1e20,i*.072,0,0,axis)
  b.cylinder(i*.112,0,0,.226,.018,iron,0,pi/2,80)
  b.cylinder(i*.123,0,0,.202,.013,black,0,pi/2,80)
 }
 for(let i=0;i<80;i++){
  const a=i*pi/40
  for(const k of [-1,0,1])b.box(k*.063,.313*cos(a),.313*sin(a),.059,.018,.021,0x242529,a)
 }
 for(let i=0;i<48;i++){
  const a=i*pi/24
  b.box(s*.133,.142*cos(a),.142*sin(a),.018,.123,.007,rim,a)
 }
 for(const r of [.207,.099])b.add(new T.TorusGeometry(r,.008,10,72),rim,s*.139,0,0,axis)
 b.cylinder(s*.134,0,0,.096,.018,alloy,0,pi/2,48)
 for(let i=0;i<4;i++)b.cylinder(s*.148,.068*cos(i*pi/2),.068*sin(i*pi/2),.012,.013,black,0,pi/2,8)
 b.cylinder(s*.147,0,0,.033,.014,trim,0,pi/2)
 const tyre=b.finish()
 const flame=new T.Mesh(new T.ConeGeometry(.223,.68,40,1,true),jet)
 flame.rotation.z=-s*pi/2
 const colour=[],p=flame.geometry.attributes.position
 for(let i=0;i<p.count;i++)colour.push(.44,.9,1,p.getY(i)>.1?0:1)
 flame.geometry.setAttribute('color',new T.Float32BufferAttribute(colour,4))
 group.add(flame)
 return (k,t,spin,steer,twist)=>{
  group.position.set(s*(halfTrack+.164*k),radius-.236*k+s*(z<0?1:-1)*twist*(1-k),z)
  tyre.rotation.x=spin
  group.rotation.y=z<0?steer*(1-k):0
  group.rotation.z=-s*k*pi/2
  flame.visible=k>.7
  flame.scale.y=.82+.135*sin(t*21+z)
  flame.position.x=s*(.13+.34*flame.scale.y)
 }
}

// A small sky/ground reflection gives the steel a moving highlight even in shade.
function finishBody(body,steel){
 if(typeof document==='undefined')return
 const faces=Array.from({length:6},(_,i)=>{
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const c=canvas.getContext('2d'),g=c.createLinearGradient(0,0,0,128)
  const stops=['#b5cbe6','#eff8ff','#ffffff','#5f7275','#373b41','#8e8984']
  for(const [j,t] of [0,.37,.45,.5,.61,1].entries())g.addColorStop(t,i===2?stops[0]:i===3?stops[5]:stops[j])
  c.fillStyle=g;c.fillRect(0,0,128,128)
  return canvas
 })
 steel.envMap=new T.CubeTexture(faces)
 steel.envMap.colorSpace=T.SRGBColorSpace;steel.envMap.needsUpdate=true
 steel.combine=T.MixOperation;steel.reflectivity=.24
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const c=canvas.getContext('2d'),g=c.createRadialGradient(64,64,15,64,64,64)
 g.addColorStop(0,'#0c1016d9');g.addColorStop(.52,'#0c101687');g.addColorStop(1,'#0c101600')
 c.fillStyle=g;c.fillRect(0,0,128,128)
 const shade=new T.Mesh(new T.PlaneGeometry(3.14,6.52),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}))
 shade.rotation.x=-pi/2;shade.position.y=.045
 body.add(shade)
 return shade
}

// EAH DMC-10003, sheet 1. Approximate dimensions fitted to the sloping deck.
function greenTubes(b,d){
 const x=.46,z=1.075
 b.box(x,.987,z,.112,.009,.108,alloy,.09)
 for(const i of [-1,1])for(const j of [-1,1])
  d.cylinder(x+i*.044,.995-j*.004,z+j*.042,.006,.007,trim,.09,0,6)
 b.box(x,1.044,z,.006,.117,.099,iron)
 for(const u of [z-.048,z+.048]){
  for(const s of [-1,1]){
   b.panel(alloy,[x,1.099,u],[x+s*.024,1.109,u],[x+s*.024,1.052,u],[x,1.052,u])
   b.box(x+s*.033,1.051,u,.028,.007,.006,alloy)
  }
 }
 const axis=new T.Quaternion().setFromAxisAngle(new V(1,0,0),pi/2)
 for(const [u,y] of [[x-.049,1.073],[x+.049,1.073],[x,1.131]]){
  b.cylinder(u,y,z,.027,.16,0x458461,pi/2,0,20)
  for(const s of [-1,1]){
   const [r1,r2]=s>0?[.013,.027]:[.027,.013]
   b.add(new T.CylinderGeometry(r1,r2,.141,20,1,true),0x458461,u,y,z+s*.1505,axis)
   b.cylinder(u,y,z+s*.23,.013,.018,0x396b4a,pi/2,0,16)
   d.cylinder(u,y,z+s*.239,.01,.001,black,pi/2,0,16)
  }
 }
}

function rearPanel(b,d,s){
 const right=s>0,x=s*.619
 b.box(x,.983,1.102,.139,.014,.551,iron,.09)
 for(let i=0;i<4;i++){
  const z=.906+i*.127,y=1.144-i*.0115
  b.cylinder(x,y-.087,z,.051,.172,right?0x21569b:0xc12d27,0,0,24)
  for(const h of [y-.128,y-.009])b.cylinder(x,h,z,.053,.011,alloy,0,0,24)
  d.cylinder(x,y,z,.045,.009,black,0,0,20)
  const count=right?2:3
  for(let j=0;j<count;j++){
   const a=j*2*pi/count,u=x+.027*cos(a),v=z+.027*sin(a)
   b.cylinder(u,y+.012,v,.008,.019,0xcfa560,0,0,6)
   d.tube([0xe3aa38,black,0xb22820][j],.004,[[u,y+.018,v],[u+s*.022,y+.045,v+.015],[s*(.685+.011*j),y,z],[s*.665,y-.19,z+.048]],12,6)
  }
 }
 for(let i=0;i<3;i++){
  const u=s*(.096+i*.086)
  d.box(u,1.026,.927,.078,.09,.19,black)
  b.box(u,1.073,.927,.08,.008,.193,right?alloy:iron)
  for(const v of [.85,1.004])d.cylinder(u,1.08,v,.006,.008,trim,0,0,6)
  d.tube(i===1?0xbb3226:black,.009,[[u,1.024,1.022],[u,1.04,1.113],[u*.76,.946,1.248]],12)
 }
 if(right)greenTubes(b,d)
 else{
  b.box(-.446,.995,1.064,.202,.017,.508,alloy,.09)
  for(let i=0;i<2;i++){
   const z=.925+.165*i,y=1.084-.015*i
   d.cylinder(-.447,y-.006,z,.068,.152,black,0,0,24)
   for(const h of [y-.052,y+.062])b.cylinder(-.447,h,z,.07,.009,iron,0,0,24)
   b.cylinder(-.447,y+.075,z,.022,.016,alloy,0,0,8)
  }
  for(let j=0;j<6;j++)d.box(-.446,.995-.002*j,1.193+.019*j,.146,.006,.009,trim)
 }
 const hose=b.tube(alloy,.032,[[s*.18,.888,1.969],[s*.28,1.093,1.797],[s*.312,1.182,1.465],[s*.326,1.185,.817],[s*.175,1.24,.704]],56,12)
 const up=new V(0,1,0)
 for(const t of [.064,.31,.59,.9])for(const j of [-1,0,1]){
  const f=t+j*.017,p=hose.getPointAt(f),q=new T.Quaternion().setFromUnitVectors(up,hose.getTangentAt(f))
  b.add(new T.CylinderGeometry(.041,.041,j?.009:.038,14),j?rim:trim,p.x,p.y,p.z,q)
 }
 d.box(s*.145,.822,2.025,.286,.121,.073,trim)
 for(let i=0;i<3;i++){
  const u=s*(.053+i*.09)
  b.cylinder(u,.824,2.07,.034,.028,iron,pi/2,0,12)
  b.cylinder(u,.824,2.092,.024,.021,0xb18251,pi/2,0,8)
  d.tube(i===1?0x9e3325:black,.012,[[u,.824,2.101],[u,.854,2.148],[u+s*.026,.934,2.068],[u+s*.035,.91,1.837]],16)
 }
}

function fluxCapacitor(b,d){
 d.box(0,.899,.496,.244,.301,.092,iron)
 d.box(0,.899,.449,.22,.276,.012,black)
 for(const s of [-1,1]){
  b.box(.112*s,.899,.44,.009,.278,.011,alloy)
  b.box(0,.899+s*.139,.44,.228,.009,.011,alloy)
  for(const y of [.769,1.029])b.cylinder(.103*s,y,.435,.005,.009,iron,pi/2,0,6)
 }
 for(const [x,y] of [[-.075,.97],[.075,.97],[0,.803]]){
  b.cylinder(x,y,.435,.023,.019,0xba8946,pi/2,0,20)
  d.cylinder(x,y,.423,.015,.008,0xb62b22,pi/2,0,16)
  b.tube(0xa6e6ff,.006,[[x,y,.416],[0,.903,.416]])
  const cable=x?[[x,y,.422],[x*1.22,y+.013,.41],[x,1.014,.422],[x*.5,1.014,.445]]:
   [[0,y,.422],[.025,.78,.41],[.089,.795,.418],[.091,.907,.445]]
  d.tube(0xe4ac35,.004,cable,16)
  const [u,v]=cable.at(-1)
  b.cylinder(u,v,.44,.009,.012,iron,pi/2,0,12)
 }
 b.cylinder(0,.903,.416,.011,.014,rim,pi/2,0,12)
}

const blueGrey=0x657d91
function roofUnit(b,d){
 b.box(0,1.35,.65,.16,.04,.145,iron)
 for(const s of [-1,1]){
  b.box(s*.122,1.285,.65,.234,.104,.159,blueGrey)
  b.box(s*.153,1.342,.65,.127,.012,.123,alloy)
  for(const u of [.104,.153,.202])for(const v of [.606,.694])
   d.cylinder(s*u,1.353,v,.006,.011,black,0,0,6)
  b.cylinder(s*.046,1.403,.625,.052,.248,blueGrey,pi/2)
  b.cylinder(s*.046,1.403,.754,.04,.015,iron,pi/2)
  d.cylinder(s*.046,1.403,.763,.032,.006,black,pi/2)
  d.tube(s>0?0xc98626:0x282e37,.014,[[s*.116,1.284,.724],[s*.121,1.199,.816],[s*.132,.973,.764]],20)
  b.cylinder(s*.132,1.02,.764,.023,.042,iron,0,0,14)
 }
 b.box(0,1.405,.612,.112,.099,.223,blueGrey)
 d.box(0,1.405,.495,.161,.078,.016,black)
 for(let i=-4;i<=4;i++)b.box(i*.018,1.405,.485,.004,.072,.009,iron)
}

function fluxBox(b,d,s){
 b.box(s*.927,.469,-1.958,.06,.153,.265,blueGrey)
 b.box(s*.924,.452,-2.112,.066,.094,.045,blueGrey)
 for(const [z,w,h] of [[-2.051,.053,.104],[-1.923,.136,.074]]){
  b.box(s*.961,.47,z,.009,h,w,alloy)
  for(const a of [-1,1])for(const j of [-1,0,1])
   d.cylinder(s*.97,.47+a*(h/2-.009),z+j*(w/2-.009),.004,.009,black,0,pi/2,6)
 }
 b.box(s*.932,.552,-1.921,.058,.013,.081,alloy)
 b.cylinder(s*.936,.569,-1.921,.021,.024,iron,pi/2,0,16)
 d.tube(black,.011,[[s*.936,.569,-1.932],[s*.944,.584,-1.873],[s*.955,.617,-1.8]],10)
 for(const y of [.409,.469,.529])
  b.tube(alloy,.009,[[s*.935,y,-2.08],[s*.934,y,-2.181],[s*.898,y,-2.23],[s*.835,y,-2.239]],12)
}

export function delorean(){
 const body=new T.Group(),doors=[],wheels=[]
 const spec={side:T.DoubleSide,vertexColors:true}
 const steel=new T.MeshPhongMaterial({...spec,specular:0x9ca5b3,shininess:47})
 const shade=finishBody(body,steel)
 const dark=new T.MeshPhongMaterial({...spec,specular:0x35373a,shininess:16})
 const glass=new T.MeshPhongMaterial({...spec,transparent:true,opacity:.32,depthWrite:false,specular:0xb7dcff,shininess:24})
 const light=new T.MeshBasicMaterial({...spec})
 const jet=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.76,depthWrite:false,blending:T.AdditiveBlending})
 const b=batch(body,steel),d=batch(body,dark),g=batch(body,glass),flux=batch(body,light)
 body.name='DeLorean DMC-12'
 d.box(0,.222,0,1.36,.18,4.14,trim)
 d.box(0,.46,-1.46,1.34,.423,1.28,black)
 d.box(0,.453,1.37,1.37,.46,1.43,black)
 // Brushed hood, slanted windscreen, roof spine and rear bulkhead.
 b.panel(alloy,[-.84,.706,-2.14],[.84,.706,-2.14],[.858,.835,-.881],[-.858,.835,-.881])
 g.panel(0x44607b,[-.836,.835,-.882],[.836,.835,-.882],[.652,1.213,-.152],[-.652,1.213,-.152])
 b.box(0,1.219,.25,.36,.045,.821,alloy)
 b.box(0,1.208,-.139,1.33,.038,.06,rim)
 d.box(0,.69,.575,1.49,.86,.06,trim)
 d.box(0,.87,1.29,1.37,.186,1.401,iron,.09)
 d.box(0,.62,1.88,1.74,.34,.45,black)
 fluxCapacitor(b,d)
 d.box(0,1.119,.626,1.27,.184,.073,trim)
 for(let i=-12;i<=12;i++)b.box(i*.049,1.137,.667,.027,.106,.019,iron)
 const steering=new T.Group(),readout=instruments(body,d,steering)
 readout(0,0)
 for(const s of [-1,1]){
  const hinge=new T.Group()
  hinge.position.set(.182*s,1.22,0);body.add(hinge)
  const door=batch(hinge,steel,hinge.position),window=batch(hinge,glass,hinge.position)
  door.box(s*.424,1.214,.255,.478,.041,.765,alloy,0,0,-s*.035)
  const near=[s*.874,.829,-.868],far=[s*.873,.842,.61],top=[s*.66,1.206,.605],front=[s*.66,1.206,-.14]
  window.panel(0x263645,near,far,top,front)
  door.tube(black,.022,[near,far])
  door.tube(iron,.034,[top,far])
  door.tube(black,.009,[[.864*s,.84,-.63],[.78*s,.989,-.2],[.782*s,.99,.328],[.865*s,.85,.39]])
  door.panel(alloy,near,far,[s*.913,.588,.536],[s*.913,.588,-.804])
  door.panel(0xb1b6bb,[s*.913,.588,-.804],[s*.913,.588,.536],[s*.851,.216,.337],[s*.851,.216,-.71])
  door.box(.919*s,.592,-.133,.023,.039,1.34,trim)
  door.box(.929*s,.559,.323,.033,.04,.16,black)
  door.box(.952*s,.864,-.651,.205,.088,.117,trim,0,s*.14)
  door.box(.961*s,.868,-.589,.168,.064,.012,iron,0,s*.14)
  door.box(.793*s,.543,-.071,.078,.469,1.026,trim)
  door.tube(black,.012,[[s*.852,.22,-.707],[s*.918,.59,-.802]])
  door.finish();window.finish()
  doors.push(k=>hinge.rotation.z=s*k*1.14)
  b.tube(alloy,.034,[near,front])
  b.tube(rim,.007,[[s*.658,.718,-2.11],[s*.715,.842,-.889]])
  d.tube(black,.012,[[s*.034,.855,-.838],[s*.714,.85,-.842]])
  b.panel(alloy,[s*.66,1.209,.597],[s*.876,.842,.604],[s*.91,.81,2.074],[s*.801,.933,1.945])
  b.box(s*.846,.165,-.095,.135,.091,1.738,trim)
  // Fender stations follow both wheel apertures instead of a solid box.
  for(const z of axles){
   wheels.push(wheel(body,dark,s,z,jet))
   const front=z<0,a=front?-2.135:.54,end=front?-.807:2.102
   const heights=u=>front?.707+.102*(u+2.14):.849-.053*(u-.54)
   const wall=(u,y)=>[s*(.918-.085*Math.abs(y-.59)),y,u]
   const row=u=>{
    const lip=Math.abs(u-z)<.375?.312+sqrt(.375**2-(u-z)**2):.205
    return [wall(u,lip),wall(u,Math.max(lip,.59)),wall(u,heights(u)),[s*.831,heights(u)+.016,u]]
   }
   let prev=row(a)
   const span=[z-.376,...Array.from({length:37},(_,i)=>z-.375*cos(i*pi/36)),z+.376,end]
   for(const u of span){
    const next=row(u)
    for(let i=0;i<3;i++)b.panel(i?alloy:0xb1b6bb,prev[i],next[i],next[i+1],prev[i+1])
    prev=next
   }
   const arc=Array.from({length:25},(_,i)=>[s*.918,.312+.379*sin(i*pi/24),z-.379*cos(i*pi/24)])
   b.tube(rim,.012,arc,60)
   d.tube(black,.021,arc.map(([x,y,u])=>[x*.964,y-.017,u]),64)
   d.tube(iron,.046,[[s*.63,.36,z],[s*.809,.185,z]])
   for(const [l,r] of [[a,z-.287],[z+.287,end]])d.box(.921*s,.588,(l+r)/2,.022,.035,r-l,trim)
  }
  b.panel(alloy,[s*.853,.215,.331],[s*.914,.59,.53],[s*.91,.84,.609],[s*.854,.215,.75])
  b.panel(alloy,[s*.853,.215,-.71],[s*.914,.59,-.804],[s*.875,.83,-.876],[s*.853,.215,-.92])
  // Multi-core leads, alloy conduits and saddle clamps.
  const path=[[.91,.54,-1.98],[.955,.617,-1.8],[.949,.641,-1.6],[.949,.72,-1.34],[.949,.683,-1.105],[.945,.517,-.939],[.91,.22,-.755],[.903,.173,-.49],[.903,.173,.337],[.941,.264,.624],[.942,.721,.801],[.918,.882,.855]].map(([x,y,z])=>[x*s,y,z])
  d.tube(black,.022,path,90)
  for(const [j,col] of [0xe8a034,0xbe2933,0x3563be].entries())b.tube(col,.005,path.map(([x,y,z],i)=>[x+s*.021,y+.011*(j-1),z+.004*sin(i)]),105)
  b.tube(iron,.027,[[s*.905,.177,-.572],[s*.905,.177,.324]])
  for(let i=0;i<38;i++)b.cylinder(s*.905,.177,-.57+i*.023,.029,.009,alloy,pi/2,0,14)
  const rail=[[.16,1.272,.663],[.635,1.256,.663],[.747,1.197,.665],[.911,.897,.719],[.938,.815,.834],[.95,.789,1.591],[.948,.702,1.775],[.93,.336,1.966],[.87,.234,2.053],[.667,.188,2.152],[.04,.194,2.169]]
  for(const [j,col] of [iron,alloy,iron].entries()){
   const points=rail.map(([x,y,z],i)=>[(x+(i===3?.025*(j-1):0))*s,y+.04*(j-1),z])
   const curve=b.tube(col,.023,points,90,10)
   if(j===1){
    flux.tube(0x54dcff,.026,points.map(([x,y,z],i)=>[x+(i>1&&i<9?s*.015:0),y+.014,z+.017]),90,10)
    for(let i=0;i<24;i++){
     const a=curve.getPointAt((i+.5)/24)
     const tangent=curve.getTangentAt((i+.5)/24)
     const q=new T.Quaternion().setFromUnitVectors(new V(0,0,1),tangent)
     d.add(new T.BoxGeometry(.061,.135,.026),trim,a.x,a.y,a.z,q)
     b.add(new T.BoxGeometry(.066,.14,.012),iron,a.x,a.y,a.z,q)
    }
   }
  }
  fluxBox(b,d,s)
  for(const i of [0,1]){
   const x=s*(.516+i*.207)
   d.box(x,.587,-2.163,.208,.151,.072,black)
   b.box(x,.588,-2.203,.18,.115,.016,0xe1ecf5)
   for(let j=0;j<10;j++)b.box(x-.081+j*.018,.588,-2.215,.005,.111,.008,alloy)
  }
  for(let i=0;i<6;i++)for(let j=0;j<3;j++)
   d.box(s*(.261+i*.103),.496+j*.063,2.142,.097,.056,.029,i>3?0xff8118:i===0?0xf9eed6:j===0?0x921b19:0xfc3523)
  b.cylinder(.586*s,.223,2.121,.064,.175,alloy,pi/2)
  d.cylinder(.586*s,.223,2.213,.05,.009,black,pi/2)
  // Two rear exhaust towers with open cells, sloped hoods and cooling fins.
  const x=s*.511
  d.box(x,.944,1.835,.425,.606,.145,trim,-.22)
  for(const side of [-.201,0,.201]){
   const u=x+side
   d.panel(trim,[u,.676,1.974],[u,.657,2.293],[u,1.294,2.138],[u,.883,1.419])
  }
  d.panel(iron,[x-.205,.889,1.411],[x+.205,.889,1.411],[x+.205,1.294,2.138],[x-.205,1.294,2.138])
  for(const y of [.674,.805,.936,1.067,1.292]){
   const lip=2.293-(y-.657)*.155/.637
   d.box(x,y,lip-.156,.416,.012,.312,0x36393d)
   b.box(x,y,lip,.422,.009,.009,iron)
  }
  for(const side of [-.201,0,.201]){
   b.tube(iron,.006,[[x+side,.674,2.289],[x+side,1.292,2.139]])
   for(const y of [.674,.805,.936,1.067,1.292])
    b.cylinder(x+side,y,2.3-(y-.657)*.155/.637,.006,.01,alloy,pi/2,0,6)
  }
  rearPanel(b,d,s)
 }
 b.box(0,.728,2.042,1.768,.062,.157,alloy)
 d.box(0,.365,2.093,1.809,.19,.175,trim)
 d.box(0,.584,-2.134,1.77,.223,.1,black)
 for(let j=0;j<10;j++)d.box(0,.506+j*.018,-2.189,.818,.009,.023,iron)
 b.box(0,.438,-2.157,1.811,.098,.144,alloy)
 d.box(0,.295,-2.09,1.712,.179,.157,black)
 for(const i of [-3,-2,-1,0,1,2,3]){
  d.box(i*.268,.44,-2.233,.021,.111,.014,trim)
  for(const y of [.402,.476])b.cylinder(i*.268,y,-2.248,.007,.012,rim,pi/2,0,8)
 }
 for(let i=-9;i<=9;i++)d.box(i*.043,.30,-2.174,.014,.126,.018,iron)
 for(const y of [.392,.438,.484])b.box(0,y,-2.236,1.77,.009,.012,iron)
 for(let j=-38;j<=38;j++)d.box(j*.023,.438,-2.232,.005,.087,.005,trim)
 for(const y of [.413,.463])flux.box(0,y,-2.232,1.796,.023,.02,0x44caff)
 for(const [y,r,h,c] of [[.987,.289,.144,trim],[1.075,.291,.043,iron],[1.121,.234,.065,alloy],[1.188,.192,.081,black],[1.238,.155,.037,iron],[1.352,.126,.202,0xebe8de],[1.467,.151,.045,trim]])
  b.cylinder(0,y,1.56,r,h,c,0,0,64)
 for(let j=0;j<48;j++){
  const a=j*pi/24
  b.box(.256*sin(a),1.04,1.56+.256*cos(a),.009,.143,.104,alloy,0,a)
 }
 roofUnit(b,d)
 // The flight variant keeps the reactor above the ribbed base.
 for(const s of [-1,1]){
  b.box(.131*s,1.383,1.56,.033,.179,.048,trim)
  b.box(.131*s,1.469,1.56,.053,.026,.072,iron)
 }
 b.cylinder(0,1.498,1.56,.107,.018,black)
 b.box(0,1.521,1.56,.163,.034,.044,iron)
 const label=lettering(body,0,1.36,1.56,.252,.098,false,c=>{
  c.fillStyle='#ebe8de';c.fillRect(0,0,512,200)
  c.fillStyle='#202329';c.font='italic 900 79px Arial';c.fillText('MR. FUSION',256,80,486)
  c.fillStyle='#aa3327';c.fillRect(18,122,476,10)
  c.font='bold 31px Arial';c.fillText('HOME ENERGY REACTOR',256,160)
 },512)
 if(label){
  label.geometry.dispose()
  label.geometry=new T.CylinderGeometry(.127,.127,.098,32,1,true,-1,2)
 }
 b.tube(black,.005,[[-.794,.841,1.74],[-.837,1.91,1.831]])
 lettering(body,0,.59,-2.207,.216,.054,true,c=>{
  c.fillStyle='#101317';c.fillRect(0,0,512,128);c.fillStyle='#eef1fa';c.font='900 130px Arial';c.fillText('D M C',256,68)
 })
 lettering(body,0,.571,2.154,.438,.194,false,c=>{
  c.fillStyle='#faf8ed';c.fillRect(0,0,512,230);c.fillStyle='#d75936';c.font='bold 34px Arial';c.fillText('CALIFORNIA',256,35)
  c.fillStyle='#142d67';c.font='bold 130px monospace';c.fillText('OUTATIME',256,137,483)
 })
 lettering(body,-.54,.376,2.184,.568,.069,false,c=>{
  c.fillStyle='#232426';c.fillRect(0,0,512,70);c.fillStyle='#dee1e2';c.font='bold 58px Arial';c.fillText('D E  L O R E A N',256,32)
 })
 b.finish();d.finish();g.finish()
 const driver=seatedDriver(body,-.38,1.052,.245,steering)
 const glow=flux.finish()
 function pose(open,k,t,bank=0,spin=0,twist=0){
  steering.rotation.z=-bank*5
  driver(-bank)
  for(const door of doors)door(open)
  for(const wheel of wheels)wheel(k,t,spin,-bank,twist)
  if(shade)shade.visible=k<.01
  glow.visible=k>.15
  light.color.setScalar(.68+.28*sin(t*9))
 }
 pose(0,0,0)
 return {body,pose,readout,driver}
}

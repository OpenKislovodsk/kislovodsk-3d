import * as T from './three.module.min.js'
import {axles,halfTrack,radius} from './dmc-motion.js?v=250'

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
     b.box(a.x,a.y,a.z,.054,.129,.012,iron)
    }
   }
  }
  b.box(.927*s,.469,-1.958,.06,.153,.265,iron)
  for(const u of [-2.051,-1.875])for(const y of [.425,.518])b.cylinder(.969*s,y,u,.013,.024,rim,0,pi/2,8)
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
  for(let j=0;j<6;j++){
   d.box(x,.681+j*.119,2.127-.021*j,.422,.014,.366-.021*j,0x36393d)
   b.box(x,.687+j*.119,2.309-.032*j,.422,.009,.009,iron)
  }
  for(let i=0;i<4;i++){
   b.cylinder(s*.605,1.004,.881+i*.124,.047,.177,0xbc2132)
   b.cylinder(s*.605,1.094,.881+i*.124,.035,.025,iron)
   b.tube(i%2?0x215584:0xd19a35,.009,[[s*.6,1.107,.878+i*.124],[s*.464,1.154,1+i*.13],[s*.36,1.08,1.352+i*.074]])
  }
  b.tube(rim,.036,[[s*.18,.888,1.969],[s*.28,1.093,1.797],[s*.312,1.182,1.465],[s*.386,1.101,.817],[s*.175,1.24,.704]])
  for(let j=0;j<13;j++)b.box(.433*s,.991,.77+j*.035,.156,.036,.014,alloy)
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
 for(const y of [.39,.432,.473])flux.box(0,y,-2.232,1.796,.025,.02,0x44caff)
 for(const [y,r,h,c] of [[.987,.289,.144,trim],[1.075,.291,.043,iron],[1.121,.234,.065,alloy],[1.188,.192,.081,black],[1.238,.155,.037,iron],[1.352,.126,.202,0xebe8de],[1.467,.151,.045,trim]])
  b.cylinder(0,y,1.56,r,h,c,0,0,64)
 for(let j=0;j<48;j++){
  const a=j*pi/24
  b.box(.256*sin(a),1.04,1.56+.256*cos(a),.009,.143,.104,alloy,0,a)
 }
 b.box(0,1.293,.62,.27,.12,.199,iron)
 b.cylinder(0,1.4,.62,.053,.29,rim,0,pi/2)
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
 const glow=flux.finish()
 function pose(open,k,t,bank=0,spin=0,twist=0){
  steering.rotation.z=-bank*5
  for(const door of doors)door(open)
  for(const wheel of wheels)wheel(k,t,spin,-bank,twist)
  if(shade)shade.visible=k<.01
  glow.visible=k>.15
  light.color.setScalar(.68+.28*sin(t*9))
 }
 pose(0,0,0)
 return {body,pose,readout}
}

import * as T from './three.module.min.js'

// Procedural adaptation of the supplied front three-quarter painting.
// Fixed parts share indexed buffers by surface finish. Metres, forward -Z.
const {sin,cos,PI:p,sqrt,abs,min,max}=Math, V=T.Vector3
const red=0xd3111b, scarlet=0xff3531, wine=0x790914, rubber=0x161820,
 black=0x080a10, graphite=0x333744, steel=0x838991, silver=0xd5d9dc,
 ivory=0xffe6bc, amber=0xff8527, ice=0xbafaff
const sides=[-1,1], axles=[-1.42,1.42], R=.369
function group(parent,name,x=0,y=0,z=0){
 const o=new T.Group()
 o.position.set(x,y,z);o.name=name;parent.add(o)
 return o
}
function finish(metalness,roughness,props={}){
 return new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness,roughness,...props})
}
function batch(parent,material,name){
 const xyz=[],rgb=[],normal=[],idx=[],v=new V(),n=new V(),color=new T.Color()
 function add(g,c,x=0,y=0,z=0,q=new T.Quaternion()){
  const base=xyz.length/3, a=g.attributes
  color.set(c)
  for(let i=0;i<a.position.count;i++){
   v.fromBufferAttribute(a.position,i).applyQuaternion(q)
   n.fromBufferAttribute(a.normal,i).applyQuaternion(q)
   xyz.push(v.x+x,v.y+y,v.z+z);normal.push(n.x,n.y,n.z)
   if(typeof c==='function')color.set(c(v,i))
   rgb.push(color.r,color.g,color.b)
  }
  if(g.index)for(const i of g.index.array)idx.push(i+base)
  else for(let i=0;i<a.position.count;i++)idx.push(i+base)
 }
 const rot=(a=0,b=0,d=0)=>new T.Quaternion().setFromEuler(new T.Euler(a,b,d))
 function box(c,x,y,z,w,h,d,...angles){
  add(new T.BoxGeometry(w,h,d),c,x,y,z,rot(...angles))
 }
 function oval(c,x,y,z,w,h,d,a=0,b=0,r=0,k=24){
  add(new T.SphereGeometry(1,cuts(k),cuts(k/2)).scale(w,h,d),c,x,y,z,rot(a,b,r))
 }
 function ring(c,x,y,z,r,t,angle=0,k=64,m=10){
  add(new T.TorusGeometry(r,t,cuts(m),cuts(k)),c,x,y,z,rot(0,angle))
 }
 function rod(c,r,A,B,r2=r,k=12,open=false){
  const u=new V(...A),v=new V(...B),d=v.clone().sub(u),mid=v.add(u).multiplyScalar(.5)
  const g=new T.CylinderGeometry(r2,r,d.length(),cuts(k),1,open)
  add(g,c,...mid.toArray(),new T.Quaternion().setFromUnitVectors(new V(0,1,0),d.normalize()))
 }
 function line(c,r,path,steps=24,k=8){
  const curve=new T.CatmullRomCurve3(path.map(a=>new V(...a)))
  add(new T.TubeGeometry(curve,cuts(steps),r,cuts(k)),c)
 }
 function surface(c,nu,nv,fn){
  nu=cuts(nu);nv=cuts(nv)
  const a=[],indices=[]
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const h=a.length/3
   a.push(...fn(i/nu,j/nv))
   if(i&&j)indices.push(h-nu-2,h-nu-1,h,h,h-1,h-nu-2)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(a,3))
  g.setIndex(indices);g.computeVertexNormals();add(g,c)
 }
 function seal(){
  const g=new T.BufferGeometry()
  for(const [key,data] of Object.entries({position:xyz,normal,color:rgb}))
   g.setAttribute(key,new T.Float32BufferAttribute(data,3))
  g.setIndex(idx)
  const mesh=new T.Mesh(g,material);mesh.name=name;parent.add(mesh)
  return mesh
 }
 return {add,box,oval,ring,rod,line,surface,seal}
}
const samples=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
const mix=(a,b,t)=>a+(b-a)*t
const blend=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const bell=x=>Math.exp(-x*x)
// Width, centre height and fender rise at successive longitudinal stations.
const sections=[
 [-2.32,.877,.54,.028],[-2.15,.975,.643,.056],[-1.77,1.046,.712,.137],
 [-1.4,1.06,.766,.145],[-.93,1.004,.802,.078],[-.55,.96,.795,.017],
 [.16,.958,.765,.015],[.73,1.004,.807,.049],[1.35,1.087,.866,.089],
 [1.84,1.068,.838,.065],[2.16,1.014,.8,.036],[2.32,.957,.773,.016]]
function profile(z,k){
 let i=1
 while(i<sections.length-1&&sections[i][0]<z)i++
 const a=sections[i-1],b=sections[i],prev=sections[max(0,i-2)],next=sections[min(i+1,sections.length-1)]
 const d=b[0]-a[0],t=(z-a[0])/d
 return mix(a[k],b[k],t*t*(3-2*t))+d*t*(1-t)*(
  (1-t)*(b[k]-prev[k])/(b[0]-prev[0])-t*(next[k]-a[k])/(next[0]-a[0]))
}
function deck(x,z){
 const u=abs(x)/profile(z,1)
 return [x,profile(z,2)+profile(z,3)*bell((u-.765)/.228)-.085*u**12
  +.019*bell(u/.055)-.014*bell((u-.43)/.035),
  z+.128*u*u*bell((z+2.32)/.4)-.067*u*u*bell((z-2.32)/.26)]
}
function flank(s,z,y){
 const w=profile(z,1),[,h,d]=deck(w,z),t=(h-y)/(h-.115)
 return [s*(w+.034*sin(p*t)-.059*t*t-.111*bell((z-.11)/.66)*sin(p*t)**2),y,d]
}
function shell(b,m,d,glass,front,rear){
 for(const [a,end,n] of [[-2.32,-.78,44],[1.06,2.32,38]])
  b.surface(red,80,n,(u,v)=>{
   const z=mix(a,end,v)
   return deck((2*u-1)*profile(z,1),z)
  })
 d.box(black,0,.131,0,1.35,.052,4.32)
 d.box(graphite,0,.435,1.045,1.56,.64,.035)
 for(const s of sides){
  const sill=z=>.755+.032*z
  b.surface(red,20,62,(u,v)=>{
   const z=mix(-.78,1.06,v)
   return deck(s*mix(sill(z),profile(z,1),u),z)
  })
  d.surface(rubber,2,28,(u,v)=>{
   const z=mix(-.78,1.06,v)
   return [s*sill(z),mix(.15,deck(sill(z),z)[1],u),z]
  })
  for(const [a,e] of [[-2.32,-1.85],[-.99,.99],[1.85,2.32]]){
   b.surface(red,Math.ceil((e-a)*31),20,(u,v)=>{
    const z=mix(a,e,u)
    return flank(s,z,mix(.115,deck(profile(z,1),z)[1],v))
   })
  }
  for(const z0 of axles){
   function arch(u){
    const t=p*u
    return [z0-.43*cos(t),R+.422*sin(t)]
   }
   b.surface(red,64,9,(u,v)=>{
    const [z,y]=arch(u)
    return flank(s,z,mix(y,deck(profile(z,1),z)[1],v))
   })
   for(const h of sides)b.surface(red,2,8,(u,v)=>{
    const z=z0+h*(.43+.021*(1-u))
    const pt=flank(s,z0+h*.43,mix(.115,R,v))
    pt[0]-=s*.31*(1-u);pt[2]=z
    return pt
   })
   d.surface(black,64,2,(u,v)=>{
    const a=flank(s,...arch(u))
    a[0]-=s*.383*v
    return a
   })
   b.line(scarlet,.009,samples(20,u=>flank(s,...arch(u))),60)
   d.box(black,s*.644,.429,z0,.023,.55,.88)
  }
  const lift=(x,z,h)=>{
   const q=deck(s*x,z);q[1]+=h;return q
  }
  b.line(wine,.004,samples(12,u=>lift(.43*profile(-2.32+u*1.54,1),-2.32+u*1.54,.002)))
  // Recessed swept lamp masks and nested running lights.
  function lens(u,v,h){
   const z=-2.285+.537*u,w=.004+.096*sin(p*u)**.82
   return lift(.53+.37*u+.058*sin(u*p)+(2*v-1)*w,z,h)
  }
  d.surface(black,32,8,(u,v)=>lens(u,v,.009))
  m.surface(steel,28,5,(u,v)=>lens(.11+u*.84,.12+.71*v,.013))
  front.line(ice,.012,samples(14,u=>lens(.06+.86*u,.19,.023)),36)
  for(const u of [.52,.75]){
   const [x,y,z]=lens(u,.53,.025)
   m.oval(black,x,y,z,.054,.03,.067,-.48)
   front.oval(ice,x,y+.015,z-.012,.039,.026,.046,-.48)
   front.line(ice,.005,samples(24,t=>[x+.046*cos(t*2*p),y+.025+.025*sin(t*2*p),z+.05*sin(t*2*p)]))
  }
  // Side scallops follow the waist instead of floating on a flat door.
  function scoop(u,v){
   const y=.21+.438*u+(.008+.226*sin(p*u)**.7)*v
   const pt=flank(s,-.68+1.54*u-.055*v,y)
   pt[0]+=s*.008
   return pt
  }
  d.surface(black,42,10,scoop)
  b.line(scarlet,.015,samples(25,u=>scoop(u,1)),48)
  for(let j=1;j<15;j++){
   const u=.49+j*.031
   m.line(graphite,.006,samples(5,v=>scoop(u,v)),6)
  }
  d.line(black,.006,samples(20,t=>flank(s,-.72+.14*sin(t*p),.15+.627*t)))
  m.rod(silver,.012,flank(s,.21,.728),flank(s,.38,.736))
  d.line(graphite,.043,samples(14,t=>flank(s,-.99+1.98*t,.125)))
  b.line(red,.017,samples(14,t=>flank(s,-.99+1.98*t,.157)))
  for(let j=0;j<3;j++)d.line(black,.017,samples(5,t=>flank(s,.576+.097*j+.09*t,.179+.17*t)))
 }
 fascia(b,m,d,front,rear)
 canopy(b,m,d,glass)
}
function fascia(b,m,d,front,rear){
 for(const sign of sides){
  const z=sign*2.32,w=profile(z,1)
  function face(u,v,h=0){
   const x=u*w,[,top,depth]=deck(x,z),y=mix(.115,top,v)
   return [u*abs(flank(1,z,y)[0]),y,depth+sign*(h-.046*sin(p*v))]
  }
  b.surface(red,72,18,(u,v)=>face(2*u-1,v))
  d.line(black,.027,samples(30,t=>face(2*t-1,0,.026)),52)
  b.line(scarlet,.012,samples(30,t=>face(2*t-1,.06,.025)),52)
  if(sign<0){
   const mouth=(u,v,h=.011)=>face((u*2-1)*(.627-.21*v+.047*sin(v*p)),.052+.794*v,h)
   d.surface(black,40,12,mouth)
   for(const s of sides){
    b.line(wine,.022,samples(12,u=>mouth((1+s)/2,u,.026)))
    d.surface(rubber,9,8,(u,v)=>face(s*(.718+.171*u+.038*v),.16+v*(.15+.289*u),.009))
    for(let i=0;i<3;i++)m.line(graphite,.009,samples(6,u=>face(s*(.768+.13*u),.205+.059*i,.019)),8)
   }
   for(let i=0;i<4;i++)d.line(graphite,.009,samples(20,u=>mouth(u,.43+i*.15,.021)))
   for(let i=-3;i<=3;i++){
    const x=i*.108,h=abs(i)/3
    const base=[x,.45,-2.305+.027*h],tip=[x*1.087,.247-.063*h,-2.418+.029*h]
    const shoulder=blend(base,tip,.23)
    m.rod(steel,.055,base,shoulder,.048,12,true)
    m.rod(ivory,.048,shoulder,tip,.009,12)
    m.rod(0x916345,.039,blend(base,tip,.45),blend(base,tip,.5),.037,12,true)
   }
   b.line(red,.018,[[-.56,.14,-2.304],[-.266,.138,-2.35],[-.171,.199,-2.352],[.171,.199,-2.352],[.266,.138,-2.35],[.56,.14,-2.304]])
   for(const s of sides)m.rod(silver,.018,[s*.077,.594,-2.267],[0,.554,-2.317],.009,5)
  }else{
   d.surface(black,42,10,(u,v)=>face((2*u-1)*.92,.52+.297*v,.009))
   for(const s of sides){
    for(let j=0;j<3;j++){
     const x=.35+j*.182
     rear.line(0xff1920,.014,samples(20,t=>face(s*(x+.062*cos(2*p*t)+.028*sin(2*p*t)),.666+.097*sin(2*p*t),.029)),28)
    }
    for(let j=0;j<2;j++){
     const x=s*(.555+j*.176)
     m.rod(steel,.083,[x,.294,2.246],[x,.294,2.394],.077,40,true)
     m.ring(silver,x,.294,2.395,.073,.006)
     d.rod(black,.069,[x,.294,2.342],[x,.294,2.37],.069,40)
    }
    for(let j=0;j<4;j++)d.box(graphite,s*(.064+j*.108),.18,2.303,.017,.155,.191,-.24)
    m.rod(graphite,.033,[s*.503,.812,1.869],[s*.55,1.037,2.147],.022)
    b.surface(red,12,10,(u,v)=>[s*(1.021+.019*sin(p*v)),.928+.192*v+.045*u,1.886+.414*u])
   }
   rear.box(0xff3d29,0,.719,2.329,.587,.018,.018)
   d.box(black,0,.934,2.087,1.43,.017,.184,-.14)
   for(const s of sides)m.rod(steel,.014,[s*.34,.819,1.986],[s*.34,.932,2.091])
   for(const s of sides)b.surface(s===1?red:wine,56,16,(u,v)=>{
    const x=2*u-1
    return [1.035*x,1.016+.066*x*x+.063*v+s*.021*sin(p*v),1.879+.33*v+.09*x*x]
   })
   b.line(scarlet,.008,samples(24,t=>[2.07*t-1.035,1.079+.066*(2*t-1)**2,2.209+.09*(2*t-1)**2]))
   for(let j=0;j<7;j++){
    const z=1.17+.098*j
    d.surface(graphite,24,3,(u,v)=>{
     const pt=deck((u-.5)*1.034,z+.064*v)
     pt[1]+=.008+.03*v
     return pt
    })
   }
  }
 }
}
// A single continuous greenhouse cross section, narrow at the header.
function canopy(b,m,d,g){
 const top=(u,v)=>[u*(.594+.041*sin(p*v)),1.221+.058*sin(p*v)-.063*u*u,.006+.832*v+.047*u*u]
 for(const s of sides){
  const base=(u,end)=>deck(u*(end?.789:.73),end?1.06:-.78)
  function screen(u,v,end){
   const pt=blend(base(u,end),top(u,end),v)
   pt[2]+=(end?1:-1)*.048*sin(p*v)*(1-u*u)
   return pt
  }
  const end=s>0?1:0
  g.surface(0x718999,42,18,(u,v)=>screen(2*u-1,v,end))
  d.line(black,.016,samples(22,t=>base(2*t-1,end)))
  b.line(red,.028,samples(22,t=>top(2*t-1,end)))
  for(const a of sides)b.line(red,end?.073:.031,samples(10,t=>screen(a,t,end)))
  const window=(u,v)=>{
   const z=mix(-.78,1.06,u)
   return blend(deck(s*(.755+.032*z),z),top(s,u),v)
  }
  g.surface(0x546779,28,12,(u,v)=>window(.766*u,v))
  b.line(red,.033,samples(16,t=>window(t,1)))
  b.line(red,.029,samples(16,t=>window(t,0)))
  b.surface(red,10,16,(u,v)=>window(.766+.234*u,v))
  d.line(black,.018,samples(8,t=>window(.766,t)))
  d.rod(black,.019,[s*.779,.825,-.488],[s*.96,.898,-.454])
  b.oval(red,s*.992,.907,-.454,.115,.05,.062,0,s*.14)
  m.oval(silver,s*.992,.908,-.404,.096,.038,.021)
 }
 b.surface(red,40,32,(u,v)=>top(2*u-1,v))
 for(const s of sides){
  d.line(black,.019,samples(16,t=>top(s*(.195+.617*t),.094)))
  b.line(scarlet,.021,samples(16,t=>{
   const a=top(s*(.177+.65*t),.112);a[1]+=.023;return a
  }))
 }
}
// Local shape axes are longitudinal distance and elevation. The sharpened
// edge and oxidised flats are coloured from the bevel and vertex positions.
function crest(b,m,d){
 const shape=new T.Shape()
 shape.moveTo(-1.43,.744)
 shape.quadraticCurveTo(-1.23,1.231,-.819,1.543)
 for(const [z,y,next,height] of [[-.819,1.543,-.216,1.709],[-.216,1.709,.372,1.731],[.372,1.731,.908,1.635],[.908,1.635,1.386,1.447]]){
  shape.lineTo(z-.09,y-.221)
  shape.quadraticCurveTo(z+.019,y-.388,z+.163,y-.171)
  shape.quadraticCurveTo(next-.16,height-.055,next,height)
 }
 shape.lineTo(1.284,1.192)
 shape.quadraticCurveTo(.046,1.491,-.546,1.159)
 shape.lineTo(-1.036,.72);shape.closePath()
 const blade=new T.ExtrudeGeometry(shape,{depth:.038,bevelThickness:.012,bevelSize:.011,bevelSegments:cuts(3),curveSegments:cuts(12)})
 m.add(blade,v=>{
  if(abs(v.x)<.018)return ivory
  const patina=.5+.24*sin(v.z*53+v.y*67)+.21*cos(v.y*103-v.z*71)
  return new T.Color(0x482c25).lerp(new T.Color(0xb69877),patina)
 },.019,0,0,new T.Quaternion().setFromAxisAngle(new V(0,1,0),-p/2))
 for(const s of sides){
  m.line(0xd0ae79,.009,[[s*.03,1.198,-.58],[s*.03,1.346,-.21],[s*.03,1.388,.37],[s*.03,1.325,.91]])
  for(let i=0;i<8;i++){
   const z=-.54+.203*i
   m.rod(steel,.015,[s*.03,1.36-.219*(z-.341)**2,z],[s*.04,1.36-.219*(z-.341)**2,z],.013,6)
  }
 }
 for(const [z,y] of [[-1.181,.791],[.19,1.297],[.666,1.276]]){
  d.box(black,0,y,z,.135,.036,.26)
  b.box(wine,0,y+.023,z,.099,.083,.193)
  for(const s of sides)m.rod(silver,.012,[s*.049,y+.035,z],[s*.058,y+.035,z],.011,6)
 }
}
function wheels(body,metal,matte){
 const moving=[]
 for(const z of axles)for(const s of sides){
  const front=z<0,x=s*(front?.885:.9),half=front?.14:.167
  const hub=group(body,front?'front hub':'rear hub',x,R,z)
  const spin=group(hub,'wheel')
  moving.push({hub,spin,front})
  const t=batch(spin,matte,'rubber'),m=batch(spin,metal,'forged alloy')
  const brake=batch(hub,metal,'caliper')
  brake.oval(red,s*(half-.085),.036,.19,.037,.095,.044,.18)
  brake.box(scarlet,s*(half-.057),.036,.191,.02,.104,.043,.19)
  brake.seal()
  const polar=(a,r,h)=>[s*h,r*cos(a),r*sin(a)]
  // Rounded shoulders, four circumferential rain channels and diagonal sipes.
  const path=[[.272,-half+.009],[.291,-half],[.325,-half-.003],[.349,-half+.006],[.362,-half+.019]]
  for(let j=-2;j<=2;j++){
   const h=(half-.028)*j/2.5
   const gap=(half-.028)/5
   path.push([R-.004,h-gap+.002],[R-.0009,h-gap+.005],[R-.0009,h+gap-.005],[R-.004,h+gap-.002])
  }
  path.push([.362,half-.019],[.349,half-.006],[.325,half+.003],[.291,half],[.272,half-.009])
  t.add(new T.LatheGeometry(path.map(a=>new T.Vector2(...a)),cuts(96)),rubber,0,0,0,new T.Quaternion().setFromAxisAngle(new V(0,0,1),p/2))
  for(let i=0;i<64;i++){
   const a=p*i/32
   for(const side of sides)t.surface(0x262832,4,2,(u,v)=>polar(a+.052*u+.021*v,R-.004*u**8,side*(.003+(half-.025)*u)))
   if(i%2===0)t.box(0x292a30,...polar(a,.322,half+.003),.003,.022,.005,a)
  }
  t.ring(0x2d3036,s*half,0,0,.303,.003,p/2,80,6)
  t.seal()
  const disc=(r,h,len,c,k=64,open=false)=>m.rod(c,r,[s*(h-len),0,0],[s*h,0,0],r,k,open)
  disc(.274,half-.007,2*half-.013,graphite,80,true)
  disc(.221,half-.097,.019,steel,80)
  disc(.126,half-.092,.031,graphite)
  for(const [r,h,tone,tube] of [[.267,0,silver,.01],[.252,-.006,steel,.006],[.229,-.019,graphite,.004],[.116,-.09,silver,.003],[.207,-.097,graphite,.002]]){
   m.ring(tone,s*(half+h),0,0,r,tube,p/2,80,8)
  }
  for(let i=0;i<32;i++)for(let j=0;j<3;j++){
   const a=i*p/16+j*.07,r=.149+.022*j
   m.rod(black,.006,polar(a,r,half-.098),polar(a,r,half-.095),.005,7)
  }
  for(let i=0;i<5;i++){
   const a=2*p*i/5
   for(const branch of sides){
    const spoke=(u,v,h)=>polar(a+branch*(.055+.221*u*u)+(v-.5)*(.34-.275*u),.054+.209*u,half-.032*(1-u)**3+.009*sin(u*p)+h)
    m.surface(graphite,14,4,(u,v)=>spoke(u,v,.003*sin(v*p)))
    for(const edge of [0,1])m.surface(steel,14,2,(u,v)=>spoke(u,edge,-v*.028))
    m.line(silver,.004,samples(12,u=>spoke(u,branch>0?1:0,.001)),14,6)
   }
   m.rod(silver,.012,polar(a,.046,half-.027),polar(a,.046,half-.014),.011,6)
  }
  disc(.066,half-.024,.08,graphite,40)
  disc(.033,half-.009,.016,red,32)
  m.ring(silver,s*(half-.008),0,0,.033,.003,p/2,32,8)
  m.seal()
 }
 let roll=0
 return (speed,dt,steer)=>{
  roll=(roll-speed*dt/R)%(2*p)
  for(const {hub,spin,front} of moving){
   spin.rotation.x=roll
   if(front)hub.rotation.y=-steer*.42
  }
 }
}
const driverX=-.369
function cockpit(body,m,d,b,metal,matte,light){
 const x=driverX
 for(const s of sides){
  const a=s*.369
  d.oval(rubber,a,.278,.449,.269,.093,.357)
  d.oval(graphite,a,.639,.737,.243,.421,.08,.173)
  d.oval(black,a,.983,.793,.15,.166,.076)
  for(const h of sides){
   d.oval(wine,a+h*.206,.602,.623,.062,.331,.13,.224)
   d.line(red,.006,[[a+h*.188,.321,.213],[a+h*.208,.423,.498],[a+h*.187,.739,.548],[a+h*.139,.93,.703]])
   d.oval(rubber,a+h*.213,.341,.425,.046,.078,.243)
  }
  for(let i=0;i<8;i++)d.oval(rubber,a,.401+.056*i,.586+.01*i,.162,.035,.041,.19)
  d.box(graphite,s*.722,.483,.141,.064,.125,.655)
  m.rod(silver,.013,[s*.686,.58,-.16],[s*.686,.61,.038])
 }
 d.box(black,0,.39,.061,.188,.212,.893)
 d.box(graphite,0,.618,-.514,1.441,.298,.42)
 d.surface(rubber,48,8,(u,v)=>{
  const a=deck((u-.5)*1.46,-.78)
  return blend(a,[a[0],.754,-.32],v)
 })
 d.oval(rubber,0,.754,-.517,.733,.051,.23)
 d.oval(black,x,.768,-.419,.254,.078,.154)
 b.box(wine,0,.565,-.295,1.395,.033,.026)
 d.box(black,0,.568,-.249,.217,.279,.091,-.258)
 m.rod(silver,.015,[0,.466,.102],[0,.594,.13])
 d.oval(black,0,.606,.13,.041,.051,.043)
 for(let j=0;j<5;j++){
  for(const s of sides)m.box(graphite,s*.616,.703+.015*j,-.291,.123,.007,.024)
  for(let i=0;i<3;i++){
   const a=(i-1)*.059,y=.507+.037*j,z=-.176-.01*j
   d.box(rubber,a,y,z,.048,.027,.019,-.258)
   light.box(i===2?amber:ice,a,y+.003,z+.011,.024,.004,.004)
  }
 }
 const needles=[]
 for(const i of [-1,0,1]){
  const cx=x+.144*i,y=.748,r=i===0?.077:.052,z=-.27
  m.ring(steel,cx,y,z,r,.006)
  d.rod(black,r,[cx,y,z-.033],[cx,y,z],r,48)
  for(let j=0;j<=40;j++){
   const a=mix(-2.39,2.39,j/40),h=j%5===0?.014:.006
   light.box(j>32?0xff3411:ice,cx+sin(a)*(r-h/2-.004),y+cos(a)*(r-h/2-.004),z+.003,.0022,h,.002,0,0,-a)
  }
  const pointer=group(body,'needle',cx,y,z+.008)
  const pin=batch(pointer,new T.MeshBasicMaterial({color:0xff4a21}),'marker')
  pin.rod(red,.003,[0,0,0],[0,r*.845,0],.0009,6)
  pin.seal()
  needles.push(pointer)
  m.rod(silver,.007,[cx,y,z+.006],[cx,y,z+.014])
 }
 // Seven-segment speedometer built from geometry for headless use.
 const display=batch(body,new T.MeshBasicMaterial({vertexColors:true}),'speedometer')
 for(let i=-1;i<=1;i++){
  for(const [a,h,vertical] of [[0,1,0],[1,.5,1],[1,-.5,1],[0,-1,0],[-1,-.5,1],[-1,.5,1],[0,0,0]]){
   display.box(ice,x+i*.02+a*.007,.748+.014*h,-.254,vertical?.0022:.012,vertical?.012:.0022,.002)
  }
 }
 const leds=display.seal().geometry.attributes.color
 const on=new T.Color(ice),off=new T.Color(0x10232b)
 const stride=leds.count/21
 let previous=-1
 const wheel=group(body,'steering',x,.715,-.081)
 const rim=batch(wheel,matte,'steering rim')
 d.rod(black,.038,[x,.65,-.31],[x,.715,-.08])
 rim.ring(black,0,0,0,.158,.018,0,80,14)
 rim.ring(wine,0,0,.015,.158,.004,0,80,8)
 rim.box(amber,0,.157,0,.017,.041,.042)
 for(let i=0;i<3;i++){
  const a=i===2?p:i?1.39:-1.39
  rim.box(graphite,.092*sin(a),.092*cos(a),0,.038,.127,.019,0,0,-a)
  rim.box(silver,.088*sin(a),.088*cos(a),.012,.011,.078,.004,0,0,-a)
 }
 rim.oval(rubber,0,0,.011,.073,.059,.026)
 rim.ring(steel,0,0,.036,.023,.003)
 rim.box(red,0,0,.037,.021,.022,.005,0,0,.785)
 rim.seal()
 const animate=driver(body,wheel,matte)
 const masks=[63,6,91,79,102,109,125,7,127,111]
 return (time,speed,steer,first)=>{
  wheel.rotation.z=-steer*1.04
  animate(time,steer,first)
  const km=min(999,Math.round(abs(speed)*3.6))
  needles[0].rotation.z=1.6-.006*km
  needles[1].rotation.z=2.39-4.78*min(1,km/360)
  needles[2].rotation.z=1.97-3.78*(km%78)/78-.038*sin(time*13)
  if(previous===km)return
  previous=km
  for(let i=0;i<3;i++){
   const mask=masks[Math.floor(km/10**(2-i))%10]
   for(let j=0;j<7;j++){
    const c=mask&(1<<j)?on:off
    for(let k=0;k<stride;k++)leds.setXYZ((7*i+j)*stride+k,c.r,c.g,c.b)
   }
  }
  leds.needsUpdate=true
 }
}
function driver(body,wheel,matte){
 const x=driverX,person=group(body,'driver'),head=group(person,'helmet',x,1.017,.459)
 const suit=batch(person,matte,'race suit'),helmet=batch(head,matte,'visor')
 suit.oval(black,x,.636,.484,.183,.287,.127,.154)
 suit.oval(rubber,x,.817,.483,.221,.1,.132)
 suit.rod(wine,.071,[x,.842,.477],[x,.952,.45])
 helmet.oval(red,0,0,0,.132,.153,.143)
 helmet.oval(black,0,.022,-.067,.135,.082,.107)
 helmet.oval(0x25445b,0,.023,-.082,.131,.066,.097)
 helmet.line(silver,.004,[[-.128,.045,-.111],[-.061,.061,-.161],[.052,.061,-.164],[.128,.045,-.111]])
 helmet.oval(wine,0,-.074,-.068,.112,.055,.098)
 for(let i=-2;i<=2;i++)helmet.box(black,i*.021,-.074,-.165+.002*i*i,.012,.027,.005)
 const arms=[]
 for(const s of sides){
  helmet.rod(steel,.029,[s*.127,.008,-.041],[s*.139,.008,-.041],.028,24)
  suit.rod(rubber,.089,[x+.102*s,.384,.42],[x+.104*s,.463,.037],.069)
  suit.rod(rubber,.07,[x+.104*s,.463,.037],[x+.096*s,.209,-.33],.05)
  suit.line(red,.023,[[x+s*.119,.863,.415],[x+s*.11,.777,.35],[x+s*.062,.497,.327]])
  const gloves=group(wheel,'glove',s*.154,.034,0),hand=batch(gloves,matte,'knuckles')
  hand.oval(black,0,0,.016,.045,.055,.039)
  hand.oval(wine,0,0,.041,.039,.045,.019)
  for(let j=0;j<4;j++){
   const y=.035-.022*j
   hand.oval(graphite,.009*s,y,-.009,.034,.012,.027,0,-s*.2)
   hand.oval(red,.022*s,y,.039,.014,.009,.012)
  }
  hand.oval(rubber,-s*.031,.023,.014,.017,.033,.018,0,0,-s*.41)
  hand.seal()
  const limbs=[]
  for(let j=0;j<2;j++){
   const pivot=group(person,j?'forearm':'upper arm'),sleeve=batch(pivot,matte,'sleeve')
   sleeve.rod(rubber,j?.058:.066,[0,0,0],[0,1,0],j?.039:.057,18)
   sleeve.rod(j?wine:red,j?.045:.066,[0,.811,0],[0,.932,0],j?.044:.062,18,true)
   sleeve.seal();limbs.push(pivot)
  }
  const joint=group(person,'elbow'),pad=batch(joint,matte,'elbow pad')
  pad.oval(graphite,0,0,0,.063,.065,.062);pad.seal()
  arms.push({s,gloves,limbs,joint,shoulder:new V(x+s*.168,.817,.47)})
 }
 suit.seal();helmet.seal()
 const up=new V(0,1,0),target=new V(),delta=new V()
 function link(o,a,b){
  o.position.copy(a);delta.subVectors(b,a);o.scale.y=delta.length()
  o.quaternion.setFromUnitVectors(up,delta.normalize())
 }
 return (time,steer,first)=>{
  head.visible=!first
  head.rotation.y=-steer*.32+.021*sin(time*1.6)
  head.rotation.z=steer*.091
  head.position.y=1.017+.003*sin(time*3)
  for(const {s,gloves,limbs,joint,shoulder} of arms){
   target.copy(gloves.position).applyQuaternion(wheel.quaternion).add(wheel.position)
   joint.position.set(x+s*.238,.591+.49*(target.y-.715),.226+.029*s*steer)
   link(limbs[0],shoulder,joint.position)
   link(limbs[1],joint.position,target)
  }
 }
}

// Only the selected ride uses the fine tessellation. Thumbnails keep the base mesh.
let density=1
const cuts=n=>Math.ceil(n*density)
export function razor(detailed=false){
 density=detailed?3.6:1
 const root=new T.Group()
 root.name='Razor'
 // Balance splitter and exhaust overhang around the local origin.
 const offset=.00584
 const body=group(root,'chassis',0,0,offset)
 const metallic=finish(.54,.278),matte=finish(.07,.645)
 const b=batch(body,finish(.255,.226),'candy red'),m=batch(body,metallic,'metalwork')
 const d=batch(body,matte,'trim'),glass=batch(body,finish(.12,.128,{transparent:true,opacity:.235,depthWrite:false}),'glass')
 const lights=[]
 function luminous(name){
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  lights.push(mat)
  return batch(body,mat,name)
 }
 const front=luminous('projectors'),rear=luminous('tail lights'),light=luminous('instruments')
 shell(b,m,d,glass,front,rear)
 crest(b,m,d)
 const drive=wheels(body,metallic,matte)
 const controls=cockpit(body,m,d,b,metallic,matte,light)
 for(const part of [b,m,d,glass,front,rear,light])part.seal()
 function update({time=0,dt=0,speed=0,steer=0,first=false,night=0}={}){
  drive(speed,dt,steer)
  controls(time,speed,steer,first)
  for(const mat of lights)mat.color.setScalar(.78+night*.97)
 }
 update()
 return {body:root,update,eye:[driverX,1.046,.412+offset]}
}

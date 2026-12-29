import * as T from './three.module.min.js'

// Original procedural model, metres. Each moving assembly has its own local origin.
const {sin,cos,PI,abs,sqrt}=Math, tau=2*PI,V=T.Vector3
const red=0xd71426, dark=0x14161b, rubber=0x26272b, silver=0xdde1e4, steel=0x858d99
const cream=0xffefcf, leather=0x302b2c, seam=0xafa59b
function group(parent,name,x=0,y=0,z=0){
 const g=new T.Group()
 g.name=name;g.position.set(x,y,z);parent.add(g)
 return g
}

// Indexed grids with wrapped seams. Reverse the winding for inside skins.
function grid(n,m,point,wrap=false,flip=false,caps=false){
 n=cuts(n);m=cuts(m)
 const p=[],indices=[],w=wrap?n:n+1
 function face(a,b,c){if(flip)indices.push(a,c,b);else indices.push(a,b,c)}
 for(let j=0;j<=m;j++){
  for(let i=0;i<w;i++)p.push(...point(i/n,j/m))
  if(j)for(let i=0;i<n;i++){
   const a=(j-1)*w+i,b=(j-1)*w+(i+1)%w
   face(a,b,b+w);face(a,b+w,a+w)
  }
 }
 if(caps)for(const start of [0,m*w]){
  const center=new V()
  for(let i=0;i<w;i++)center.add(new V().fromArray(p,(start+i)*3))
  const k=p.length/3
  p.push(...center.divideScalar(w).toArray())
  for(let i=0;i<w;i++){
   const a=start+i,b=start+(i+1)%w
   if(start)face(k,a,b);else face(k,b,a)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}
function batch(root,material){
 const p=[],norm=[],col=[],idx=[],v=new V(),color=new T.Color()
 function add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),base=p.length/3
  color.set(c)
  for(let i=0;i<g.attributes.position.count;i++){
   v.fromBufferAttribute(g.attributes.position,i).applyQuaternion(q)
   p.push(v.x+x,v.y+y,v.z+z)
   v.fromBufferAttribute(g.attributes.normal,i).applyQuaternion(q).normalize()
   norm.push(v.x,v.y,v.z);col.push(color.r,color.g,color.b)
  }
  for(const i of g.index.array)idx.push(i+base)
 }
 function oval(c,x,y,z,a,b,d,rx=0,ry=0,rz=0,n=24){
  add(new T.SphereGeometry(1,cuts(n),cuts(n/2)).scale(a,b,d),c,x,y,z,rx,ry,rz)
 }
 function box(c,x,y,z,a,b,d,...rot){add(new T.BoxGeometry(a,b,d),c,x,y,z,...rot)}
 function disc(c,x,y,z,r,h,rx=0,rz=0,n=40){
  add(new T.CylinderGeometry(r,r,h,cuts(n)),c,x,y,z,rx,0,rz)
 }
 function ring(c,x,y,z,r,t,rx=0,ry=0,n=56){
  add(new T.TorusGeometry(r,t,cuts(10),cuts(n)),c,x,y,z,rx,ry)
 }
 function tube(c,r,pts,N=24,sides=10){
  const path=pts.map(a=>new V(...a)),line=path.length===2
  add(new T.TubeGeometry(line?new T.LineCurve3(...path):new T.CatmullRomCurve3(path),line?1:cuts(N),r,cuts(sides)),c)
 }
 // Sections [station, centre, half width, half height, lateral offset].
 function loft(c,rows,vertical=false,power=.83,n=48,m=40){
  const paths=rows[0].map((_,k)=>new T.CatmullRomCurve3(rows.map((r,i)=>new V(i,r[k],0)),false,'catmullrom',.42))
  const pow=x=>Math.sign(x)*abs(x)**power
  let prev,section
  add(grid(n,m,(u,v)=>{
   if(v!==prev){section=paths.map(path=>path.getPoint(v).y);prev=v}
   const [s,h,a,b,offset=0]=section,x=offset+a*pow(cos(u*tau)),y=b*pow(sin(u*tau))
   return vertical?[x,s,h-y]:[x,h+y,s]
  },true,false,true),c)
 }
 function finish(){
  const g=new T.BufferGeometry()
  for(const [name,data] of [['position',p],['normal',norm],['color',col]])g.setAttribute(name,new T.Float32BufferAttribute(data,3))
  g.setIndex(idx)
  const mesh=new T.Mesh(g,material)
  mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)
  return mesh
 }
 return {add,oval,box,disc,ring,tube,loft,finish}
}

const radius=.235
function wheel(parent,name,z,mat){
 const hub=group(parent,name,0,radius,z),b=batch(hub,mat.satin),m=batch(hub,mat.metal)
 // Turned tyre section and alternating hooked tread blocks.
 const profile=[[.146,.035],[.157,.05],[.181,.059],[.204,.057],[.219,.046],[.229,.028],[.233,0]]
 const path=new T.CatmullRomCurve3([...profile,...profile.slice(0,-1).reverse().map(([r,x])=>[r,-x])].map(([r,x])=>new V(x,r,0)))
 b.add(grid(112,36,(u,v)=>{
  const {x,y}=path.getPoint(v)
  return [x,y*cos(tau*u),y*sin(tau*u)]
 },true,true),0x1b1d21)
 for(const s of [-1,1]){
  for(let i=0;i<48;i++){
   const a=tau*(i+(s>0?.5:0))/48
   const tread=(u,v)=>{
    const t=a+.075*v+.047*u-.022*sin(v*PI),p=path.getPoint(.5-s*v*.25)
    const r=p.y+.002*(1-.5*v)
    return [p.x,r*cos(t),r*sin(t)]
   }
   b.add(grid(2,8,tread,false,s<0),rubber)
   for(const side of [0,1])b.add(grid(1,8,(u,v)=>{
    const [x,y,z]=tread(side,v)
    return [x,y*(1-u*.016),z*(1-u*.016)]
   },false,side===0?s>0:s<0),dark)
  }
  b.ring(rubber,s*.058,.0,0,.184,.0016,0,PI/2,80)
  m.ring(silver,s*.048,0,0,.15,.006,0,PI/2,88)
  b.ring(dark,s*.039,0,0,.139,.009,0,PI/2,80)
  m.ring(steel,s*.034,0,0,.048,.004,0,PI/2)
  for(let i=0;i<5;i++){
   const a=tau*i/5
   m.disc(silver,s*.04,.036*cos(a),.036*sin(a),.006,.013,0,PI/2,6)
  }
 }
 b.add(grid(80,1,(u,v)=>[.094*(v-.5),.146*cos(tau*u),.146*sin(tau*u)],true,true),dark)
 b.disc(dark,0,0,0,.048,.078,0,PI/2)
 m.disc(steel,0,0,0,.023,.1,0,PI/2)
 m.disc(silver,0,0,0,.014,.112,0,PI/2,6)
 for(let i=0;i<5;i++){
  const a=tau*(i+.5)/5
  b.oval(0x303139,0,.091*cos(a),.091*sin(a),.029,.064,.017,a+.12)
 }
 // Floating brake rotor, bobbins and drilled pattern.
 m.add(new T.RingGeometry(.066,.109,80),steel,-.051,0,0,0,-PI/2)
 m.ring(silver,-.051,0,0,.108,.0015,0,PI/2,80)
 for(let i=0;i<32;i++){
  const a=tau*i/32,r=.095+.005*sin(4*a)
  b.disc(dark,-.052,r*cos(a),r*sin(a),.003,.002,0,PI/2,10)
  if(i%4===0)m.box(steel,-.046,.052*cos(a),.052*sin(a),.011,.052,.014,a)
 }
 b.finish();m.finish()
 return hub
}

function coachwork(frame,mat){
 const p=batch(frame,mat.paint),b=batch(frame,mat.satin),m=batch(frame,mat.metal),l=batch(frame,mat.tail)
 // Step-through frame and central tunnel.
 p.loft(red,[[-.51,.218,.065,.022],[-.42,.204,.167,.051],[-.29,.185,.213,.047],[.06,.185,.22,.047],[.21,.222,.204,.087],[.34,.32,.137,.134],[.38,.36,.078,.055]],false,.56)
 p.loft(red,[[-.47,.263,.077,.061],[-.32,.236,.071,.058],[-.03,.236,.063,.052],[.15,.269,.082,.067],[.26,.336,.11,.08]])
 b.loft(dark,[[-.36,.282,.043,.005],[-.27,.291,.055,.006],[-.05,.292,.052,.006],[.092,.32,.051,.005]],false,.72,32,14)
 // Leg shield: swept perimeter, convex crown and rolled metal bead.
 const outline=new T.CatmullRomCurve3([
  [.227,-.316,.21],[.268,-.388,.226],[.46,-.522,.254],[.645,-.578,.268],
  [.822,-.551,.261],[.919,-.516,.233],[.971,-.493,.158],[.992,-.48,.065]
 ].map(a=>new V(...a)))
 function shield(u,v,back=0){
  const {x:y,y:z,z:w}=outline.getPoint(v)
  return [u*w,y,z+u*u*(.045+.038*sin(v*PI))+back]
 }
 p.add(grid(48,52,(u,v)=>shield(2*u-1,v),false,true),red)
 p.add(grid(48,52,(u,v)=>shield(2*u-1,v,.014)),0xb50c1c)
 for(const s of [-1,1]){
  const edge=Array.from({length:35},(_,i)=>shield(s,i/34,.007))
  m.tube(silver,.009,[[s*.205,.213,.19],[s*.216,.212,-.17],...edge],72,12)
  b.oval(dark,.144*s,.23,-.099,.071,.006,.244)
  for(let i=0;i<4;i++)b.tube(0x454349,.003,[[s*(.099+i*.028),.235,-.28],[s*(.099+i*.028),.235,.081]])
  // Flush indicator housings following the curvature of the shield.
  for(const [w,h,d,col] of [[.13,.124,-.003,silver],[.106,.108,-.005,0xe5dbca]]){
   m.add(grid(10,16,(u,v)=>shield(s*(.773+w*(2*u-1)+.035*v),.505+v*h*2,d),false,s===1),col)
  }
  for(let i=0;i<7;i++)m.tube(i===3?0xffab42:steel,.0016,[shield(s*.7,.525+i*.029,-.007),shield(s*.89,.525+i*.029,-.007)])
 }
 m.tube(silver,.009,[shield(-1,1,.007),shield(1,1,.007)])
 p.loft(red,[[.55,-.532,.073,.046],[.602,-.571,.087,.057],[.755,-.55,.057,.066],[.96,-.483,.049,.055],[1.03,-.466,.059,.054]],true,.68)
 for(let i=0;i<3;i++){
  const y=.603+.026*i,z=-.628+i*.0008,w=.063-.007*i
  b.oval(dark,0,y,z,w,.009,.006)
  m.tube(silver,.002,[[-w,y+.002,z+.002],[0,y-.007,z-.005],[w,y+.002,z+.002]])
 }
 p.oval(red,0,.924,-.543,.036,.042,.02,-.4)
 m.disc(silver,0,.924,-.562,.029,.006,PI/2-.4,0,6)
 b.disc(0x134385,0,.925,-.566,.026,.004,PI/2-.4,0,6)
 m.tube(cream,.0025,[[-.009,.909,-.575],[-.009,.937,-.564],[.008,.936,-.565],[.012,.929,-.568],[.008,.923,-.57],[-.008,.923,-.57]])
 // Raised script on the left shoulder of the shield.
 const script=[
  [[0,1],[.08,.04],[.18,.39],[.29,1.08],[.23,.89],[.17,.23]],
  [[.14,.11],[.32,.37],[.29,.49],[.23,.22],[.29,.05],[.44,.51],[.44,.12],[.36,.06],[.49,.22]],
  [[.56,.54],[.47,-.42],[.55,.29],[.64,.45],[.62,.12],[.55,.06],[.7,.3]],
  [[.82,.38],[.77,.5],[.68,.22],[.7,.05],[.8,.22],[.84,.5],[.8,.08],[.96,.29]]
 ]
 for(const stroke of script)m.tube(silver,.0018,stroke.map(([x,y])=>shield(.76-.455*x,.761+.042*y+.021*x,-.002)),28,8)
 // Glove compartment, ignition and bag hook facing the rider.
 p.loft(red,[[.406,-.443,.116,.049],[.503,-.486,.19,.083],[.653,-.478,.202,.096],[.79,-.46,.183,.077],[.819,-.468,.12,.047]],true,.54)
 b.disc(dark,.081,.743,-.375,.027,.014,PI/2)
 m.disc(silver,.081,.743,-.366,.018,.008,PI/2)
 b.box(dark,.081,.743,-.36,.004,.023,.005)
 m.tube(steel,.006,[[0,.771,-.388],[0,.735,-.347],[0,.752,-.334]])
 // Bottom return across the leg shield.
 p.add(grid(32,2,(u,v)=>shield(2*u-1,0,v*.014)),red)
 p.add(grid(32,2,(u,v)=>shield(2*u-1,1,v*.014),false,true),red)
 // Rear monocoque above the wheel and separate pressed side cheeks.
 p.loft(red,[[.052,.399,.084,.085],[.089,.473,.126,.184],[.167,.487,.161,.182],[.305,.538,.179,.153],[.454,.606,.187,.109],[.708,.617,.168,.118],[.843,.582,.126,.111],[.894,.551,.076,.073],[.9,.545,.044,.041]],false,.68,64,56)
 for(const s of [-1,1]){
  p.loft(red,[[.155,.427,.051,.12,.111*s],[.25,.476,.089,.168,.137*s],[.421,.504,.109,.191,.157*s],[.614,.518,.115,.196,.163*s],[.759,.499,.093,.162,.148*s],[.855,.466,.065,.114,.117*s],[.89,.457,.035,.075,.078*s]],false,.79,64,56)
  b.tube(0x740f18,.0025,[[s*.196,.339,.251],[s*.238,.369,.426],[s*.249,.378,.603],[s*.217,.397,.756],[s*.169,.41,.852]])
  for(let i=0;i<6;i++){
   const y=.42+i*.021,x=.278-.107*(abs(y-.518)/.196)**2.4
   const pts=[[s*(x-.006),y,.539],[s*x,y,.618],[s*(x-.01),y,.691],[s*(x-.023),y,.732]]
   b.tube(dark,.006,pts)
   p.tube(0xfb3741,.0017,pts.map(([x,y,z])=>[x,y-.006,z]))
  }
  m.tube(silver,.013,[[s*.166,.677,.527],[s*.205,.751,.653],[s*.183,.76,.799],[s*.118,.759,.892],[0,.759,.913]],40,12)
  m.oval(silver,s*.148,.509,.859,.032,.066,.019,0,.56*s)
  l.oval(0xff9825,s*.153,.511,.87,.022,.054,.016,0,.56*s)
  m.box(steel,s*.207,.295,.185,.029,.027,.157,-.22)
  b.box(dark,s*.209,.305,.178,.032,.015,.129,-.22)
 }
 b.loft(leather,[[.038,.713,.049,.043],[.067,.721,.123,.071],[.173,.729,.158,.076],[.352,.748,.179,.057],[.507,.777,.19,.066],[.686,.79,.177,.063],[.793,.79,.133,.05],[.821,.788,.067,.029]],false,.69,64,52)
 for(const s of [-1,1])b.tube(seam,.0027,[[0,.746,.039],[s*.102,.768,.067],[s*.142,.779,.179],[s*.163,.783,.349],[s*.176,.817,.511],[s*.16,.829,.686],[s*.12,.818,.793],[0,.813,.823]],54)
 m.oval(silver,0,.599,.887,.111,.077,.039)
 l.oval(0xe5101b,0,.601,.907,.099,.063,.031)
 for(let i=-2;i<=2;i++)l.oval(0xff4940,0,.602+i*.016,.934-i*i*.0014,.073-abs(i)*.009,.003,.004)
 b.oval(dark,0,.428,.854,.089,.059,.058)
 b.box(dark,0,.343,.896,.194,.245,.023,-.15)
 m.box(cream,0,.344,.912,.176,.136,.005,-.15)
 digits(b,2026,0,.36,.917,.022,dark)
 digits(b,26,0,.311,.923,.015,dark)
 l.box(0xd52a14,0,.248,.924,.104,.021,.006,-.15)
 // Centre stand folded back, rubber feet and spring.
 for(const s of [-1,1]){
  b.tube(dark,.011,[[s*.122,.19,.244],[s*.153,.135,.34],[s*.155,.133,.454]])
  b.box(rubber,s*.155,.13,.453,.046,.017,.032)
 }
 m.tube(steel,.009,[[-.128,.193,.245],[.128,.193,.245]])
 // Drivetrain, shock, exhaust and perforated heat guard.
 b.oval(0x41444a,-.112,.243,.492,.078,.095,.257,-.09)
 m.oval(steel,-.162,.24,.619,.046,.078,.103)
 for(let i=0;i<9;i++)b.box(dark,-.207,.24,.619,.007,.012,.124,i*PI/9)
 m.tube(steel,.014,[[-.128,.261,.596],[-.128,.46,.704]])
 b.tube(dark,.006,Array.from({length:121},(_,i)=>[-.128+.026*cos(i*PI/6),.277+i*.00136,.606+i*.00074+.026*sin(i*PI/6)]),160,8)
 m.tube(steel,.022,[[.105,.206,.28],[.154,.151,.353],[.17,.169,.557]])
 b.oval(dark,.176,.218,.627,.079,.084,.226,-.139)
 m.oval(silver,.232,.228,.621,.032,.063,.176,-.139)
 for(let i=0;i<3;i++)b.oval(dark,.26,.226+i*.014,.666,.005,.004,.054,-.14)
 m.disc(steel,.175,.251,.841,.038,.045,PI/2-.14)
 b.disc(dark,.175,.254,.865,.029,.004,PI/2-.14)
 for(const z of [.512,.728])m.disc(steel,.259,.222,z,.009,.011,0,PI/2,6)
 p.finish();b.finish();m.finish();l.finish()
}

function fork(parent,mat){
 const p=batch(parent,mat.paint),m=batch(parent,mat.metal),b=batch(parent,mat.satin)
 // Open wheel arch, flared toward the trailing edge.
 function arch(u,v,d=0){
  const a=-1.24+v*2.7,t=(u-.5)*2.65
  const r=.191+(.094-d)*cos(t)
  return [(.096-d)*sin(t),radius+r*cos(a),r*sin(a)*1.055]
 }
 p.add(grid(42,56,arch,false,true),red)
 b.add(grid(34,44,(u,v)=>arch(u,v,.009)),0x61101a)
 for(const i of [0,1]){
  p.add(grid(48,2,(u,v)=>arch(u,i,v*.009),false,i===1),red)
  p.add(grid(48,2,(u,v)=>arch(i,u,v*.009),false,i===0),red)
 }
 m.tube(silver,.006,Array.from({length:18},(_,i)=>arch(.5,.058+i*.026)),32)
 m.tube(steel,.027,[[0,.612,.057],[-.098,.476,.066],[-.099,.267,.099],[-.091,.235,0]])
 m.disc(silver,-.088,.235,0,.042,.058,0,PI/2)
 b.disc(dark,-.12,.235,0,.019,.01,0,PI/2)
 m.disc(silver,-.126,.235,0,.012,.007,0,PI/2,6)
 m.tube(silver,.013,[[-.112,.248,0],[-.112,.451,.026]])
 b.tube(dark,.006,Array.from({length:145},(_,i)=>{
  const a=i*tau/16
  return [-.112+.024*cos(a),.288+.001*i,.007+.024*sin(a)+i*.00012]
 }),180,8)
 p.oval(red,-.069,.287,.074,.022,.052,.026,-.5)
 p.finish();b.finish();m.finish()
 return wheel(parent,'front wheel',0,mat)
}

// Seven-segment figures built from solids so the dial works without a canvas.
function digits(b,value,x,y,z,k,c){
 const chars=String(value)
 for(let i=0;i<chars.length;i++){
  const mask=[63,6,91,79,102,109,125,7,127,111][+chars[i]]
  const cx=x+(i-(chars.length-1)/2)*k*1.52
  for(const [j,[dx,dy]] of [[0,1],[.5,.5],[.5,-.5],[0,-1],[-.5,-.5],[-.5,.5],[0,0]].entries()){
   if(mask&(1<<j))b.box(c,cx+dx*k,y+dy*k,z,k*(dx?.18:.87),k*(dx?.87:.18),.0004)
  }
 }
}
function controls(bars,mat){
 const p=batch(bars,mat.paint),m=batch(bars,mat.metal),b=batch(bars,mat.satin),lamp=batch(bars,mat.light)
 p.loft(red,[[-.157,.034,.093,.092],[-.102,.031,.116,.111],[-.01,.018,.128,.097],[.075,.013,.117,.072],[.124,.01,.095,.044],[.133,.008,.066,.029]],false,.89)
 p.oval(red,0,0,0,.269,.054,.072)
 m.disc(silver,0,.034,-.155,.097,.04,PI/2,0,80)
 b.disc(dark,0,.034,-.176,.087,.004,PI/2)
 lamp.oval(0xf8f2d9,0,.034,-.176,.082,.082,.021,0,0,0,48)
 for(let i=-5;i<=5;i++){
  const y=.013*i,w=sqrt(.081**2-y*y)
  m.tube(silver,.001,Array.from({length:9},(_,j)=>{
   const x=w*(j/4-1)
   return [x,.034+y,-.177-.021*sqrt(1-(x*x+y*y)/.082**2)]
  }),12,6)
 }
 m.box(steel,0,.034,-.197,.164,.007,.004)
 for(const s of [-1,1]){
  p.oval(red,s*.192,.002,.013,.082,.054,.065,0,-s*.2)
  b.disc(rubber,s*.291,0,.026,.018,.132,0,PI/2)
  for(let i=0;i<19;i++)b.ring(dark,s*(.249+.0055*i),0,.026,.018,.0011,0,PI/2,24)
  m.disc(silver,s*.358,0,.026,.019,.016,0,PI/2)
  m.disc(steel,s*.368,0,.026,.009,.005,0,PI/2,6)
  b.oval(dark,s*.229,.008,.044,.032,.04,.039)
  for(let i=-1;i<=1;i++)b.box(i===1?red:steel,s*.222,.013+i*.016,.081,.026,.009,.009)
  m.tube(silver,.006,[[s*.21,.001,-.029],[s*.244,-.012,-.051],[s*.306,-.018,-.044],[s*.359,-.02,-.027]])
  m.oval(silver,s*.359,-.02,-.027,.01,.01,.01)
  b.oval(dark,s*.184,.051,-.01,.018,.018,.018)
  m.tube(silver,.0055,[[s*.184,.051,-.01],[s*.2,.109,-.02],[s*.313,.21,-.032],[s*.349,.229,-.033]])
  m.oval(silver,s*.371,.25,-.035,.079,.049,.029,0,s*.33,s*.3,40)
  b.oval(dark,s*.38,.25,-.014,.073,.043,.012,0,s*.33,s*.3)
  m.oval(0xb3cede,s*.382,.25,-.009,.069,.04,.009,0,s*.33,s*.3,36)
 }
 p.finish();b.finish();m.finish();lamp.finish()
 const dial=group(bars,'speedometer',0,.098,.101)
 dial.rotation.x=-.86
 const dialTrim=batch(dial,mat.metal),face=batch(dial,mat.dial)
 dialTrim.disc(steel,0,0,-.024,.09,.054,PI/2,0,72)
 dialTrim.ring(silver,0,0,.004,.086,.005)
 face.disc(0x132732,0,0,.004,.081,.003,PI/2,0,80)
 for(let i=0;i<=60;i++){
  const a=-2.2+i*4.4/60,x=sin(a),y=cos(a),major=i%5===0
  face.box(i>49?0xff654b:cream,x*.073,y*.073,.006,major?.002:.0009,major?.011:.005,.0007,0,0,-a)
  if(major)digits(face,i*2,.056*x,.056*y,.006,.0038,cream)
 }
 face.box(0x9be4d9,0,-.046,.006,.061,.019,.001)
 digits(face,'002915',0,-.046,.007,.005,0x203337)
 for(let i=-1;i<=1;i++)face.disc(i?0x55e795:0x5daaff,i*.016,.029,.006,.004,.001,PI/2)
 dialTrim.finish();face.finish()
 const needle=group(dial,'speed needle',0,0,.009),hand=batch(needle,mat.dial)
 hand.box(0xff4624,0,.025,0,.0028,.08,.001)
 hand.disc(silver,0,0,.001,.008,.003,PI/2)
 hand.finish()
 return needle
}

const jacket=0x20374b,navy=0x121f2b,denim=0x3e5770,boot=0x673f30
function helmet(chest,mat){
 const head=group(chest,'helmet',0,.572,-.129)
 const shell=batch(head,mat.paint),trim=batch(head,mat.satin),glass=batch(head,mat.visor)
 shell.oval(cream,0,.001,0,.143,.157,.155,0,0,0,48)
 // Twin pinstripes over the crown and down the back.
 for(const s of [-1,1]){
  const strip=Array.from({length:28},(_,i)=>{
   const a=-1.05+i*.123
   return [s*.021,.001+.156*cos(a),.154*sin(a)]
  })
  shell.tube(red,.008,strip,52)
  trim.tube(navy,.002,strip.map(([x,y,z])=>[x+s*.013,y*.982,z*.982]),52)
  trim.disc(navy,s*.141,0,-.013,.028,.011,0,PI/2)
  shell.disc(steel,s*.149,0,-.013,.019,.007,0,PI/2)
  trim.disc(dark,s*.154,0,-.013,.009,.004,0,PI/2,6)
 }
 function visor(u,v){
  const a=(u-.5)*2.87,y=(v-.5)*.117,f=sqrt(1-(y/.17)**2)
  return [.151*sin(a)*f,y+.005,-.169*cos(a)*f]
 }
 glass.add(grid(48,18,visor,false,true),0x1d394d)
 for(const s of [0,1])trim.tube(navy,.005,Array.from({length:9},(_,i)=>visor(s,i/8)),12)
 for(const edge of [0,1])trim.tube(dark,.006,Array.from({length:25},(_,i)=>visor(i/24,edge)),40)
 shell.oval(cream,0,-.087,-.071,.127,.057,.091,.18)
 for(let i=-1;i<=1;i++)trim.oval(navy,0,-.087+i*.01,-.16-i*.001,.034,.003,.004)
 trim.oval(dark,0,-.126,.005,.112,.032,.123)
 shell.finish();trim.finish();glass.finish()
 return head
}
function sleeve(chest,mat,upper){
 const g=group(chest,upper?'upper arm':'forearm'),b=batch(g,mat.satin)
 const w=upper?.07:.059
 b.loft(jacket,[[0,0,w*.86,w*.88],[.12,0,w,w],[.58,0,w*.88,w*.92],[.78,0,w*.92,w*.93],[.91,0,w*.79,w*.82],[1,0,w*.73,w*.78]],true,.92,24,16)
 b.oval(jacket,0,0,0,w*.91,.165,w*.91)
 for(const t of [.67,.76,.87])b.oval(0x293f52,0,t,0,w*.92,.054,w*.94,.05)
 if(upper){
  for(const t of [.24,.305])b.disc(t===.24?cream:red,0,t,0,w*1.02,.049)
 }else{
  b.disc(navy,0,.956,0,.049,.142)
  b.disc(boot,0,.921,0,.051,.032)
 }
 b.finish()
 return g
}
function rider(frame,bars,mat){
 const pilot=group(frame,'rider'),legs=batch(pilot,mat.satin)
 const chest=group(pilot,'jacket',0,.918,.182),b=batch(chest,mat.satin)
 legs.oval(denim,0,.862,.206,.18,.099,.149)
 b.loft(jacket,[[-.055,.019,.168,.135],[.034,.018,.171,.132],[.149,-.005,.161,.124],[.298,-.049,.191,.132],[.404,-.079,.208,.127],[.453,-.09,.169,.103],[.477,-.098,.089,.078]],true,.78)
 b.oval(navy,0,-.022,.021,.176,.057,.141)
 b.oval(navy,0,.463,-.103,.109,.063,.1)
 b.tube(steel,.004,[[0,-.042,-.119],[0,.126,-.129],[0,.322,-.187],[0,.456,-.193]])
 b.tube(0x476075,.004,[[-.183,.352,.022],[0,.325,.079],[.183,.352,.022]])
 for(let i=0;i<3;i++)b.oval(0x30475b,0,.026*i+.036,.143-.004*i,.127,.011,.009)
 const head=helmet(chest,mat),arms=[]
 for(const s of [-1,1]){
  // Riding trousers, boot welt, ankle, tongue and crossed laces.
  legs.loft(denim,[[-.206,.717,.053,.062,s*.166],[-.161,.721,.083,.086,s*.165],[-.025,.762,.089,.093,s*.153],[.168,.861,.101,.105,s*.108],[.267,.869,.086,.084,s*.089]],false,.88,32,28)
  legs.loft(denim,[[.339,-.082,.054,.059,s*.14],[.404,-.089,.061,.064,s*.145],[.512,-.117,.067,.078,s*.151],[.637,-.15,.068,.07,s*.162],[.716,-.162,.082,.08,s*.165],[.756,-.16,.071,.061,s*.165]],true,.86,32,24)
  legs.oval(0x2b4257,s*.165,.714,-.222,.064,.076,.031)
  legs.loft(boot,[[-.293,.275,.035,.024,s*.142],[-.257,.28,.059,.038,s*.142],[-.175,.288,.061,.046,s*.142],[-.089,.306,.059,.063,s*.142],[-.021,.285,.051,.041,s*.142]],false,.74,28,18)
  legs.oval(dark,s*.142,.25,-.153,.067,.016,.149)
  legs.disc(boot,s*.142,.359,-.085,.064,.11)
  legs.disc(0x472e25,s*.142,.411,-.085,.066,.015)
  for(let i=0;i<5;i++)legs.tube(seam,.002,[[s*.142-.03,.337+.014*i,-.153],[s*.142,.343+.014*i,-.153],[s*.142+.03,.337+.014*i,-.153]],8)
  // Gloves rotate with the controls, including individual curled fingers.
  const glove=group(bars,'glove',s*.298,0,.026),hand=batch(glove,mat.satin)
  hand.oval(leather,0,.014,.025,.049,.036,.054,-.24)
  hand.oval(dark,0,.041,.015,.039,.014,.034)
  for(let j=0;j<4;j++){
   const x=s*(j-1.5)*.021
   hand.tube(leather,.0102,[[x,.035,.021],[x,.028,-.016],[x,.006,-.031],[x,-.018,-.021],[x,-.021,.004]],15)
   hand.oval(0x514441,x,.035,-.007,.009,.009,.012)
  }
  hand.tube(boot,.014,[[-s*.032,.014,.044],[-s*.047,-.011,.019],[-s*.04,-.026,-.008]])
  hand.finish()
  const upper=sleeve(pilot,mat,true),lower=sleeve(pilot,mat,false)
  const shoulder=new V(),wrist=new V(),elbow=new V(),line=new V(),pole=new V(),axis=new V(0,1,0)
  function connect(part,start,end){
   part.position.copy(start)
   line.subVectors(end,start)
   part.scale.y=line.length()
   part.quaternion.setFromUnitVectors(axis,line.normalize())
  }
  arms.push(()=>{
   shoulder.set(s*.192,.398,-.079).applyQuaternion(chest.quaternion).add(chest.position)
   wrist.set(s*.298,.009,.083).applyQuaternion(bars.quaternion).add(bars.position)
   line.subVectors(wrist,shoulder)
   const d=line.length()
   line.normalize()
   pole.set(s*.45,-1,.21)
   pole.addScaledVector(line,-pole.dot(line)).normalize()
   elbow.lerpVectors(shoulder,wrist,.51).addScaledVector(pole,sqrt(Math.max(.001,.319**2-d*d/4)))
   connect(upper,shoulder,elbow);connect(lower,elbow,wrist)
  })
 }
 b.finish();legs.finish()
 return (time,steer,speed,first,lean)=>{
  const tuck=Math.min(1,abs(speed)/24)
  chest.rotation.set(-.085*tuck+.007*sin(time*2.7),.052*steer,.18*lean)
  head.visible=!first
  head.rotation.set(.055*tuck+.015*sin(time*2),.24*steer,-.52*lean)
  for(const pose of arms)pose()
  return head
 }
}

// Only the selected ride uses the fine tessellation. Thumbnails keep the base mesh.
let density=1
const cuts=n=>Math.ceil(n*density)
export function vespa(detailed=false){
 density=detailed?3.35:1
 const body=new T.Group(),frame=group(body,'lean',0,0,-.01431)
 const material=(metalness,roughness,emissive=0)=>new T.MeshStandardMaterial({vertexColors:true,metalness,roughness,emissive})
 const mat={
  paint:material(.26,.205),metal:material(.64,.24),satin:material(.065,.64),
  visor:material(.39,.115),light:material(.06,.17,0xffedc1),
  tail:material(.08,.27,0xd7160a),dial:material(.04,.43,0x18454b)
 }
 coachwork(frame,mat)
 const rear=wheel(frame,'rear wheel',.622,mat)
 const steering=group(frame,'fork',0,0,-.625),front=fork(steering,mat)
 const bars=group(frame,'handlebars',0,1.091,-.47),needle=controls(bars,mat)
 const pose=rider(frame,bars,mat),eye=[0,0,0],point=new V()
 function update({time=0,dt=0,speed=0,steer=0,first=false,night=0,bank=0}={}){
  const pace=abs(speed),angle=.405*steer/(1+.08*pace)
  const lean=T.MathUtils.clamp(bank+.34*steer*Math.min(1,pace/9),-.48,.48)
  frame.rotation.z=lean
  frame.position.y=(radius-.139)*(1-cos(lean))
  steering.rotation.y=bars.rotation.y=angle
  front.rotation.x=rear.rotation.x=(rear.rotation.x-speed*dt/radius)%tau
  needle.rotation.z=2.2-4.4*Math.min(1,pace*3.6/120)
  mat.light.emissiveIntensity=.19+1.55*night
  mat.tail.emissiveIntensity=.18+.86*night
  mat.dial.emissiveIntensity=.06+.48*night
  const head=pose(time,steer,speed,first,lean)
  point.set(0,.01,-.105)
  for(let g=head;g!==body;g=g.parent)point.applyQuaternion(g.quaternion).add(g.position)
  point.toArray(eye)
 }
 update()
 return {body,update,eye}
}

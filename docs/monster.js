import * as T from './three.module.min.js'

// Original procedural panel truck, dimensions in metres. Forward is -Z.
const {sin,cos,PI:pi,abs}=Math, tau=2*pi, sides=[-1,1], V=T.Vector3
const lime=0x44f329,green=0x12bc46,ink=0x10111b,steel=0x78838e,
 chrome=0xdde5ee,iron=0x333642,violet=0x8225cb,red=0xff252a
import {suspension,track,base,radius} from './truck-chassis.js?v=21130'
function group(parent,name,x=0,y=0,z=0){
 const g=new T.Group()
 g.name=name
 g.position.set(x,y,z)
 parent.add(g)
 return g
}

// Bake rigid details into indexed meshes. A single wheel is shared by all four hubs.
function batch(parent,name,material){
 const p=[],n=[],c=[],idx=[],color=new T.Color()
 function add(g,tint,x=0,y=0,z=0,a=0,b=0,d=0){
  if(a||b||d)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(a,b,d,'YXZ')))
  color.set(tint)
  const start=p.length/3,{position,normal}=g.attributes
  for(let i=0;i<position.count;i++){
   p.push(x+position.getX(i),y+position.getY(i),z+position.getZ(i))
   n.push(normal.getX(i),normal.getY(i),normal.getZ(i))
   c.push(color.r,color.g,color.b)
  }
  if(g.index)for(const i of g.index.array)idx.push(i+start)
  else for(let i=0;i<position.count;i++)idx.push(start+i)
 }
 function box(x,y,z,w,h,l,t,...rot){add(new T.BoxGeometry(w,h,l),t,x,y,z,...rot)}
 function oval(x,y,z,w,h,l,t,...rot){add(new T.SphereGeometry(1,cuts(24),cuts(16)).scale(w,h,l),t,x,y,z,...rot)}
 function cyl(x,y,z,r,h,t,a=0,d=0,count=32){add(new T.CylinderGeometry(r,r,h,cuts(count)),t,x,y,z,a,0,d)}
 function ring(x,y,z,r,h,t,a=0,b=0,steps=48){add(new T.TorusGeometry(r,h,cuts(10),cuts(steps)),t,x,y,z,a,b)}
 function rod(t,r,...points){
  const path=points.map(v=>new V(...v)),line=path.length===2
  const curve=line?new T.LineCurve3(...path):new T.CatmullRomCurve3(path)
  add(new T.TubeGeometry(curve,line?1:cuts(path.length*4),r,cuts(12)),t)
 }
 function finish(){
  const g=new T.BufferGeometry()
  for(const [k,v] of [['position',p],['normal',n],['color',c]])g.setAttribute(k,new T.Float32BufferAttribute(v,3))
  g.setIndex(idx)
  const mesh=new T.Mesh(g,material)
  mesh.name=name
  parent.add(mesh)
  return mesh
 }
 return {add,box,oval,cyl,ring,rod,finish}
}
function surface(points,indices,uv){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
function quad(index,i,j,k,l){index.push(i,j,k,i,k,l)}

// Cross section in the axle/radius plane. The inner bead is open to the rim.
function lathe(profile,segments=96){
 segments=cuts(segments)
 const p=[],idx=[]
 for(const [x,r] of profile){
  for(let i=0;i<segments;i++){
   const a=tau*i/segments,k=p.length/3,j=i===segments-1?k-i:k+1
   p.push(x,r*cos(a),r*sin(a))
   if(k>=segments)quad(idx,k-segments,j-segments,j,k)
  }
 }
 return surface(p,idx)
}
function wheel(parent,rubber,metal){
 const w=group(parent,'wheel'),b=batch(w,'traction',rubber),m=batch(w,'beadlocks',metal)
 const half=[[.45,.31],[.453,.375],[.461,.46],[.464,.56],[.456,.63],[.437,.69],[.406,.74],[.36,.77],[.29,.781],[.15,.786]]
 b.add(lathe([...half.map(([x,r])=>[-x,r]),[0,.787],...half.reverse()]),0x222229)
 // Swept V lugs follow the shoulders. Each has a tapered base and a bevel.
 const lugs=22
 for(const s of sides){
  for(let i=0;i<lugs;i++){
   const p=[],idx=[],angle=tau*i/lugs+.055
   const section=[[-.077,-.008],[-.067,.034],[-.055,.046],[.055,.046],[.067,.034],[.077,-.008]]
   const divisions=cuts(12)
   for(let j=0;j<=divisions;j++){
    const u=j/divisions,x=.004+.433*u,a=angle-.31*u+.07*u*u
    const baseR=.787-.02*u*u-.077*u**12
    for(const [da,h] of section){
     const t=a+da*(1-.18*u),r=baseR+h+.007*(1-u)
     const k=p.length/3
     p.push(x,r*cos(t),r*sin(t))
     if(j&&k%6)quad(idx,k-7,k-6,k,k-1)
    }
   }
   for(let j=1;j<5;j++)idx.push(0,j+1,j,divisions*6,divisions*6+j,divisions*6+j+1)
   const lug=surface(p,idx)
   // Reflect across X while retaining the same forward tread direction.
   if(s<0){
    lug.scale(-1,1,1)
    lug.setIndex(idx.reverse())
   }
   b.add(lug,i%3===0?0x2d2c31:0x28272d)
  }
  for(const [x,r,h] of [[.458,.417,.007],[.463,.535,.005],[.451,.65,.008],[.441,.682,.004]]){
   b.ring(s*x,0,0,r,h,0x353439,0,pi/2,80)
  }
  for(let i=0;i<44;i++){
   const a=tau*i/44
   b.box(s*.461,.592*cos(a),.592*sin(a),.008,.076,.022,0x303036,a+.22)
  }
  m.ring(s*.45,0,0,.316,.023,green,0,pi/2,72)
  m.ring(s*.465,0,0,.295,.009,lime,0,pi/2,72)
  m.ring(s*.452,0,0,.341,.008,steel,0,pi/2,72)
  for(let i=0;i<28;i++){
   const a=tau*i/28
   m.cyl(s*.473,.32*cos(a),.32*sin(a),.009,.013,chrome,0,pi/2,6)
  }
 }
 m.add(lathe([[-.452,.335],[-.45,.29],[-.42,.27],[-.2,.26],[.12,.249],[.36,.263],[.442,.284],[.451,.331]].reverse()),steel)
 m.cyl(0,0,0,.26,.07,iron,0,pi/2,64)
 m.cyl(.058,0,0,.16,.061,steel,0,pi/2)
 m.cyl(.109,0,0,.087,.055,ink,0,pi/2)
 m.ring(.14,0,0,.073,.008,lime,0,pi/2)
 for(let i=0;i<10;i++){
  const a=tau*i/10
  m.cyl(.101,.123*cos(a),.123*sin(a),.017,.03,chrome,0,pi/2,6)
  m.cyl(.039,.204*cos(a),.204*sin(a),.033,.01,ink,0,pi/2,16)
 }
 b.finish();m.finish()
 return w
}

function runningGear(b,m,axles){
 // Triangulated cradle, roof hoops and rear X brace
 for(const s of sides){
  const x=s*.67
  b.rod(green,.043,[x,1.56,-2.36],[x,1.36,-1.47],[x,.96,-.63],[x,.96,.66],[x,1.42,1.58],[x,1.57,2.38])
  b.rod(lime,.036,[x,1.61,-2.38],[x,1.73,-1.4],[x,1.61,0],[x,1.75,1.6],[x,1.61,2.39])
  b.rod(green,.039,[x,1.19,-1.11],[x,2.51,-.89],[x,3.18,-.36],[x,3.21,.55],[x,2.11,1.72],[x,1.4,1.57])
  b.rod(green,.038,[x,1.33,1.39],[x,3.19,.54])
  b.rod(lime,.029,[x,1.61,.14],[x,1.03,-.69])
  b.rod(green,.029,[x,1.61,.14],[x,.99,.67])
  b.rod(green,.035,[x,1.57,2.38],[-x,2.55,1.26])
  b.rod(green,.032,[x,2.9,.8],[-x,1.47,.8])
  b.rod(green,.036,[x,1.25,1.16],[x,2.57,2.11],[x,1.6,2.36])
  for(const end of sides){
   const z=end*base
   b.rod(green,.034,[x,1.02,end*.67],[x,1.7,end*1.41])
   b.rod(green,.035,[x,1.62,end*2.35],[x,2.18,z],[x,1.71,end*1.27])
   b.rod(green,.03,[x,1.61,end*2.33],[-x,1.73,end*1.43])
   const axle=axles[end<0?0:1]
   axle.cyl(.55*s,.84,z,.113,1.1,iron,0,pi/2)
   axle.cyl(.91*s,.84,z,.168,.17,steel,0,pi/2)
   axle.rod(steel,.023,[.82*s,.76,z],[.93*s,.83,z+.17*end])
   for(const a of sides){
    const zz=z+a*.103
    const top=[.695*s,2.14,zz],bottom=[s*.846,.85,zz]
    const point=t=>top.map((v,i)=>v+(bottom[i]-v)*t)
    axle.oval(...bottom,.066,.071,.07,iron)
    // Separate reservoirs and hydraulic return lines
    m.rod(steel,.039,[.81*s,1.98,zz],[.85*s,1.59,zz])
    m.rod(ink,.012,[.81*s,1.96,zz],[.84*s,2.09,zz],point(.07))
    m.rod(ink,.011,point(.34),[.77*s,1.75,zz+a*.083],[.81*s,1.62,zz])
   }
  }
  // Exhaust primaries merge above the lower frame rails.
  for(let i=0;i<4;i++){
   const z=.23+i*.134
   m.rod(i%2?steel:0x958579,.046,[s*.34,1.75,z],[s*.55,1.71,z],[s*.71,1.42,z-.16],[s*.8,1.35,.04+i*.054])
  }
  m.rod(iron,.1,[s*.78,1.35,.16],[s*.9,1.35,.05],[s*.98,1.4,-.17])
  m.ring(s*.98,1.4,-.17,.094,.009,chrome,.22,-.28)
 }
 for(const e of sides){
  const z=base*e
  const axle=axles[e<0?0:1]
  axle.oval(0,.84,z,.29,.26,.24,iron)
  axle.cyl(0,.84,z+e*.19,.173,.086,steel,pi/2)
  for(let i=0;i<12;i++){
   const a=tau*i/12
   axle.cyl(.144*cos(a),.84+.144*sin(a),z+e*.238,.015,.02,chrome,pi/2,0,6)
  }
  axle.rod(iron,.036,[-.95,.83,z+.17*e],[.95,.83,z+.17*e])
  b.rod(lime,.04,[-.68,1.6,2.32*e],[-.44,1.59,2.45*e],[.44,1.59,2.45*e],[.68,1.6,2.32*e])
  b.rod(green,.037,[-.67,1.72,1.46*e],[.67,1.72,1.46*e])
  b.rod(green,.037,[-.67,1,.6*e],[.67,1,.6*e])
  b.rod(green,.038,[-.67,3.18,.45*e],[.67,3.18,.45*e])
 }
 m.box(0,1.41,.4,.75,.53,.76,iron)
 m.box(0,1.85,.54,.66,.42,.49,steel)
 m.box(0,1.93,1.16,1.02,.66,.16,ink)
 for(let i=-21;i<=21;i++)m.box(i*.022,1.93,1.25,.008,.61,.022,steel)
 for(const x of [-.24,.24]){
  m.ring(x,1.94,1.29,.214,.018,iron)
  for(let j=0;j<7;j++){
   const a=tau*j/7
   m.box(x+.109*cos(a),1.94+.109*sin(a),1.29,.179,.063,.024,iron,0,.32,a)
  }
  m.cyl(x,1.94,1.308,.061,.061,steel,pi/2)
 }
}

function paint(kind,flip=false){
 if(typeof document==='undefined')return null
 const canvas=document.createElement('canvas')
 const scale=density>1&&kind==='side'?2:1
 canvas.width=2048*scale;canvas.height=768*scale
 const c=canvas.getContext('2d')
 if(!c)return null
 c.scale(scale,scale)
 if(flip){c.translate(2048,0);c.scale(-1,1)}
 const bg=c.createLinearGradient(0,0,0,768)
 for(const [t,col] of [[0,'#090819'],[.27,'#250d42'],[.53,'#702396'],[.72,'#16142f'],[1,'#11101f']])bg.addColorStop(t,col)
 c.fillStyle=bg;c.fillRect(0,0,2048,768)
 function disc(x,y,w,h,color,angle=0){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fill()
 }
 function path(d,col,line,width){
  const shape=new Path2D(d)
  if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke(shape)}
  if(col){c.fillStyle=col;c.fill(shape)}
 }
 function skull(x,y,k){
  c.save();c.translate(x,y);c.scale(k,k)
  path('M-65 41 Q-116 -92 0 -95 Q116 -92 65 41 L44 46 L30 88 L-30 88 L-44 46Z','#dad4ff','#160c2a',11)
  for(const s of sides){
   disc(s*34,-4,30,20,'#150c24',-s*.46)
   disc(s*35,-4,14,5,'#80ff18',-s*.46)
   disc(s*7,26,6,13,'#160d28',s*.34)
  }
  for(let i=-3;i<=3;i++)disc(i*10,74,2,18,'#21112c')
  c.restore()
 }
 function title(x,y,w,size){
  c.save();c.translate(x,y);c.rotate(-.05)
  c.font='italic 1000 '+size+'px Impact, Arial Black, sans-serif'
  c.lineJoin='round';c.textAlign='center'
  for(const [col,width] of [['#120823',25],['#ee222d',14],['#ff793b',5]]){
   c.lineWidth=width;c.strokeStyle=col;c.strokeText('GRAVE DIGGER',0,0,w)
  }
  c.fillStyle='#fffae1';c.fillText('GRAVE DIGGER',0,0,w)
  c.restore()
 }
 if(kind==='side'){
  for(let j=0;j<18;j++){
   c.beginPath()
   for(let x=0;x<=2050;x+=8)c.lineTo(x,226+j*21+34*sin(x*.016+j*.21)+13*cos(x*.044))
   c.strokeStyle=j%3?'#ac4bc8':'#e297ef';c.lineWidth=3;c.stroke()
  }
  disc(828,405,119,119,'#e1b4ff')
  disc(828,405,108,108,'#fffada')
  path('M761 498 L770 403 L752 410 L788 341 L801 375 L831 313 L855 376 L870 351 L901 409 L887 407 L892 498Z','#19122b')
  for(let j=0;j<3;j++)for(let i=0;i<5;i++)disc(786+i*21,409+26*j,4,8,'#ffb435')
  for(let j=0;j<4;j++){
   c.beginPath()
   for(let x=0;x<=2050;x+=5)c.lineTo(x,500+53*j+32*sin(x*.01+j))
   c.lineTo(2048,800);c.lineTo(0,800);c.closePath()
   c.fillStyle=['#24815e','#18574c','#193841','#120f24'][j];c.fill()
   c.strokeStyle='#83ff9d';c.lineWidth=7;c.stroke()
   for(let i=0;i<25;i++){
    const x=550+i*62+sin(i*4+j)*16,y=500+53*j+32*sin(x*.01+j)
    c.save();c.translate(x,y);c.rotate(.22*sin(i+j))
    path('M-13 6 L-13 -21 Q0 -42 13 -21 L13 6','#172131','#9afdaa',3)
    c.fillStyle='#82d28d';c.fillRect(-2,-22,4,17);c.fillRect(-7,-17,14,3);c.restore()
   }
  }
  for(const x of [1150,1440,1840]){
   path(`M${x} 208 l-96 78 64 -19 -95 104 66 -31 -89 130`,null,'#ddcaff',7)
  }
  skull(1340,293,1.14)
  c.save()
  if(flip)c.setTransform(scale,0,0,scale,0,0)
  title(flip?423:1625,158,737,116)
  c.restore()
  c.fillStyle='#0c0b17';c.fillRect(0,0,596,330)
  path('M0 0 H464 Q409 75 225 96 Q339 142 563 49 Q482 153 276 160 Q303 208 472 188 Q368 291 102 224 Q154 276 211 277 Q69 322 0 282Z','#27db25','#ffda52',10)
  path('M0 64 Q169 74 291 27 Q201 113 0 139Z','#0a0a15')
 }else if(kind==='rear'){
  const mist=c.createRadialGradient(1024,325,15,1024,325,805)
  mist.addColorStop(0,'#ffecff');mist.addColorStop(.38,'#884aaa');mist.addColorStop(.67,'#481c72');mist.addColorStop(1,'#0c091d')
  c.fillStyle=mist;c.fillRect(0,0,2048,768)
  for(const s of sides){
   c.save();c.translate(1024,0);c.scale(s,1)
   for(let i=0;i<15;i++){
    c.strokeStyle=i%4?'#a16fd391':'#fcddffc9';c.lineWidth=3
    c.beginPath()
    for(let x=0;x<=1040;x+=10)c.lineTo(x,206+20*i+51*sin(x*.009+i*.32)+19*cos(x*.02+i*.18))
    c.stroke()
   }
   path('M350 598 Q575 461 490 286 Q604 310 668 422 Q732 293 631 145 Q898 235 824 409 Q952 353 1024 164 L1024 768 H245Z','#08422a','#74ff82',12)
   path('M435 585 Q629 559 563 385 Q633 401 712 507 Q833 426 736 264 Q925 416 811 570 Q955 538 1024 391 V768 H280Z','#080d1a','#33da50',7)
   c.restore()
  }
  for(let i=0;i<30;i++){
   const x=i*74,y=635+44*cos(i*.45)
   c.save();c.translate(x,y);c.rotate(.29*sin(i*7))
   path('M-25 34 V-17 Q0 -42 25 -17 V34Z','#14172b','#8cb99c',4)
   c.fillStyle='#a5dabb';c.fillRect(-3,-16,6,36);c.fillRect(-13,-6,26,6)
   c.restore()
  }
  for(let i=0;i<12;i++){
   c.beginPath()
   for(let x=0;x<=2050;x+=10)c.lineTo(x,659+12*i+29*sin(x*.005+i*.3))
   c.lineTo(2048,800);c.lineTo(0,800);c.closePath()
   c.fillStyle=i%2?'#0c1323':'#27504c';c.fill()
   c.strokeStyle='#82efb0';c.lineWidth=2;c.stroke()
  }
  c.save();c.translate(1024,415);c.scale(1.95,1);skull(0,0,2.1);c.restore()
  title(1024,182,1550,171)
 }else{
  c.fillStyle='#090b14';c.fillRect(0,0,2048,768)
  for(const s of sides){
   c.save();c.translate(1024,0);c.scale(s,1)
   path('M0 0 H1024 V752 Q859 700 870 382 Q733 570 791 697 Q540 569 696 240 Q516 302 508 530 Q384 428 442 200 Q260 328 315 488 Q180 398 0 57Z','#19c638','#ffe55e',14)
   path('M930 0 Q745 172 757 344 Q858 121 1024 114 V0Z','#101121')
   c.restore()
  }
  if(kind==='roof'){skull(1024,404,2.5);title(1024,195,1190,177)}
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
 map.minFilter=T.LinearMipmapLinearFilter
 return map
}
function shell(parent,b,m,lamps){
 function skin(name,kind,flip=false){
  const p=[],uv=[],idx=[]
  function patch(rows,cols,fn){
   rows=cuts(rows);cols=cuts(cols)
   const stride=cols+1
   for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
    const [x,y,z,u,v]=fn(i/rows,j/cols),k=p.length/3
    p.push(x,y,z);uv.push(u,v)
    if(i&&j)quad(idx,k-stride-1,k-stride,k,k-1)
   }
  }
  function finish(){
   const map=paint(kind,flip)
   const mesh=new T.Mesh(surface(p,idx,uv),new T.MeshStandardMaterial({
    map,color:map?0xffffff:kind==='hood'?green:0x381359,roughness:.31,metalness:.22,side:T.DoubleSide
   }))
   mesh.name=name;parent.add(mesh)
  }
  return {patch,finish}
 }
 const width=z=>.947-.139*Math.max(0,(abs(z)-2.15)/.39)**2
 const sill=z=>1.59+.76*Math.sqrt(Math.max(0,1-((abs(z)-base)/.98)**2))
 const belt=z=>2.53-.096*Math.max(0,(-z-1.42)/1.12)**2
 const crown=z=>3.37-.17*Math.max(0,(z-2.12)/.42)**2
 const edge=(z,t)=>[width(z)-.154*(1-cos(t*pi/2)),2.53+(crown(z)-2.53)*sin(t*pi/2),z]
 for(const s of sides){
  const side=skin('mural','side',s>0)
  function project([x,y,z]){
   const u=(z+2.54)/5.08
   return [s*x,y,z,s>0?1-u:u,(y-1.55)/1.83]
  }
  const lower=(z,t)=>[width(z)-.095*(1-t)**2,sill(z)+(belt(z)-sill(z))*t,z]
  side.patch(160,10,(a,t)=>project(lower(5.08*a-2.54,t)))
  side.patch(53,16,(a,t)=>project(edge(.59+1.95*a,t)))
  side.patch(24,7,(a,t)=>project(edge(-.42+1.01*a,.67+.33*t)))
  side.finish()
  const lip=[]
  for(let i=0;i<=110;i++)lip.push(project(lower(5.08*i/110-2.54,0)).slice(0,3))
  b.rod(0x69ea57,.011,...lip)
  const corner=project(edge(-.42,.67)).slice(0,3)
  b.rod(ink,.061,[s*.931,2.51,-.99],corner,[s*.815,3.324,-.38])
  b.rod(ink,.047,[s*.933,2.53,.59],[s*.921,2.99,.59],[s*.817,3.31,.59])
  b.rod(ink,.032,[s*.94,2.53,-1.02],[s*.95,2.53,.59])
  b.rod(green,.03,[s*.78,2.48,-1.02],[s*.718,3.2,-.4])
  for(let i=0;i<8;i++)m.cyl(s*.955,2.5,-.88+i*.193,.009,.012,chrome,0,pi/2,6)
  // Dropped fender tips surround the red sealed beams.
  b.oval(s*.682,2.308,-2.496,.165,.167,.084,ink)
  m.ring(s*.682,2.31,-2.568,.114,.019,chrome)
  b.ring(s*.682,2.31,-2.561,.143,.009,0xffd345)
  lamps.oval(s*.682,2.31,-2.574,.098,.098,.045,red)
  m.oval(s*.656,2.346,-2.616,.023,.013,.008,chrome)
  lamps.cyl(s*.662,2.459,2.546,.052,.022,red,pi/2)
  m.ring(s*.662,2.459,2.561,.055,.008,steel)
  m.ring(s*.662,2.459,2.562,.039,.004,chrome)
  for(let j=0;j<7;j++){
   const a=tau*j/7
   lamps.cyl(s*.662+.025*cos(a),2.459+.025*sin(a),2.565,.007,.008,0xff7252,pi/2)
  }
  for(let j=0;j<8;j++){
   const x=s*(.11+.088*j)
   m.cyl(x,2.132,2.548,.009,.014,steel,pi/2)
  }
  m.rod(iron,.015,[s*.77,2.133,2.544],[0,2.133,2.544])
 }
 const hood=skin('flames','hood')
 hood.patch(48,40,(a,u)=>{
  const z=-2.54+1.55*a,v=2*u-1
  return [v*width(z),belt(z)+.099*(1-v**6),z,u,1-a]
 })
 hood.finish()
 const roof=skin('roof','roof')
 roof.patch(50,36,(a,u)=>{
  const z=-.42+2.96*a,v=2*u-1
  return [v*(width(z)-.154),crown(z)+.047*(1-v*v),z,u,1-a]
 })
 roof.finish()
 b.rod(ink,.057,[-.84,3.308,-.42],[0,3.37,-.42],[.84,3.308,-.42])
 b.rod(ink,.041,[-.81,3.353,-.417],[0,3.388,-.417],[.81,3.353,-.417])
 b.rod(ink,.045,[-.93,2.535,-.99],[0,2.59,-.99],[.93,2.535,-.99])
 for(const e of sides){
  const end=skin('valance',e<0?'hood':'rear')
  end.patch(18,42,(a,u)=>{
   const z=e*2.54,v=2*u-1,h=e<0?belt(z)+.099*(1-v**6):crown(z)+.047*(1-v*v)
   const bottom=sill(z)+(e<0?.21*(1-v**4):0)
   const y=bottom+(h-bottom)*a
   const x=e<0?width(z)-.095*(1-a)**2:width(z)-.154*(1-Math.sqrt(Math.max(0,1-Math.max(0,(y-2.53)/(crown(z)-2.53))**2)))
   return [v*x,y,z,u,a]
  })
  end.finish()
 }
}

function cockpit(parent,b,m,mat,light){
 const driver=group(parent,'driver'),head=group(driver,'helmet',0,2.911,.022)
 const pilot=batch(driver,'suit',mat),helmet=batch(head,'shell',mat)
 const column=group(parent,'column',0,2.511,-.508)
 column.rotation.x=-.36
 const wheel=group(column,'steering'),rim=batch(wheel,'rim',mat)
 const hands=batch(group(wheel,'gloves'),'fingers',mat)
 const gauges=batch(parent,'instrument lights',light)
 b.box(0,1.93,-.13,1.43,.104,1.61,ink)
 b.box(0,2.392,-.827,1.45,.29,.232,iron,-.21)
 b.box(0,2.534,-.813,1.48,.06,.27,ink)
 b.box(0,2.303,.193,.54,.156,.578,ink)
 b.box(0,2.6,.303,.514,.67,.135,iron,-.13)
 b.oval(0,2.906,.266,.197,.191,.076,ink)
 m.rod(iron,.041,[0,2.403,-.79],[0,2.511,-.508])
 rim.ring(0,0,0,.197,.021,ink,0,0,72)
 rim.box(0,.196,0,.022,.045,.045,lime)
 for(const a of [0,pi,-pi/2]){
  rim.box(.099*cos(a),.099*sin(a),0,.166,.043,.018,steel,0,0,a)
  for(const r of [.074,.112,.15])rim.cyl(r*cos(a),r*sin(a),.011,.011,.006,ink,pi/2)
 }
 rim.cyl(0,0,.012,.057,.032,iron,pi/2)
 rim.ring(0,0,.031,.038,.004,lime)
 rim.cyl(0,0,.03,.021,.011,violet,pi/2,0,6)
 rim.finish()
 // Seven-segment speed display in the driver's sight line.
 b.box(.305,2.615,-.771,.241,.108,.053,ink)
 const segments=[],indices=[],digits=[63,6,91,79,102,109,125,7,127,111]
 for(let i=0;i<3;i++){
  const x=.305+(i-1)*.059
  for(const [dx,dy] of [[0,2],[1,1],[1,-1],[0,-2],[-1,-1],[-1,1],[0,0]]){
   const horizontal=!dx
   const k=segments.length/3
   quad(indices,k,k+1,k+2,k+3)
   for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]])
    segments.push(x+.02*dx+u*(horizontal?.016:.003),2.615+.019*dy+v*(horizontal?.003:.015),-.743)
  }
 }
 const display=surface(segments,indices)
 const leds=new T.Float32BufferAttribute(new Float32Array(segments.length),3)
 display.setAttribute('color',leds)
 const speedometer=new T.Mesh(display,light)
 speedometer.name='km/h'
 parent.add(speedometer)
 let previous=-1
 function showSpeed(speed){
  const value=Math.min(999,Math.round(abs(speed)*3.6))
  if(value===previous)return
  previous=value
  for(let i=0;i<3;i++){
   const k=Math.floor(value/10**(2-i)),mask=k||i===2?digits[k%10]:0
   for(let j=0;j<7;j++){
    const on=!!(mask&(1<<j))
    for(let n=0;n<4;n++)leds.setXYZ(28*i+4*j+n,.018,on?1:.047,on?.26:.03)
   }
  }
  leds.needsUpdate=true
 }
 const needles=[]
 for(let i=-1;i<=1;i++){
  const x=i*.225,r=i?.072:.11
  m.cyl(x,2.486,-.688,r,.044,ink,pi/2)
  m.ring(x,2.486,-.664,r,.006,chrome)
  for(let j=0;j<=32;j++){
   const a=pi*(1.24-j*1.48/32)
   gauges.box(x+r*.842*cos(a),2.486+r*.842*sin(a),-.66,j%4?r*.093:r*.18,.004,.004,j>25?red:lime,0,0,a)
  }
  const g=group(parent,'needle',x,2.486,-.652),needle=batch(g,'pointer',light)
  needle.box(r*.32,0,0,r*.86,.007,.006,0xff6821)
  needle.cyl(0,0,.004,.011,.008,chrome,pi/2)
  needle.finish();needles.push(g)
 }
 for(const s of sides){
  for(let i=0;i<4;i++){
   const x=s*(.375+.075*i)
   gauges.box(x,2.478,-.684,.05,.024,.021,[lime,0xff9911,red,0x33caff][i])
   m.cyl(x,2.391,-.683,.021,.045,ink,pi/2)
   m.rod(chrome,.007,[x,2.391,-.668],[x,2.407,-.623])
  }
  b.oval(.244*s,2.557,.141,.064,.272,.146,ink,-.13)
  pilot.rod(violet,.093,[s*.125,2.386,.079],[s*.159,2.316,-.342],[s*.146,2.078,-.568])
  pilot.oval(s*.15,2.059,-.593,.097,.068,.142,ink)
  pilot.rod(lime,.031,[s*.13,2.798,.105],[s*.128,2.703,-.088],[s*.076,2.466,-.098],[0,2.403,-.083])
  helmet.cyl(.146*s,0,0,.047,.021,steel,0,pi/2)
  helmet.cyl(.16*s,0,0,.032,.011,lime,0,pi/2)
  helmet.rod(lime,.01,[.136*s,.037,.067],[.082*s,.146,.028],[.051*s,.148,-.076],[.103*s,.079,-.126])
  hands.oval(.188*s,.057,.011,.05,.063,.045,violet,0,0,.29*s)
  for(let i=0;i<4;i++)hands.oval((.202-.005*i)*s,.017+i*.023,-.017,.041,.013,.024,i===3?lime:ink,0,0,.24*s)
  hands.oval(.157*s,.057,.018,.021,.043,.024,lime,0,0,-.52*s)
 }
 gauges.finish();hands.finish()
 pilot.oval(0,2.575,.045,.212,.251,.139,0x311456)
 pilot.box(0,2.431,-.096,.089,.056,.031,chrome)
 pilot.finish()
 helmet.oval(0,0,0,.152,.172,.181,violet)
 helmet.oval(0,.016,-.075,.151,.084,.136,0x132c42)
 helmet.rod(chrome,.006,[-.14,.043,-.104],[0,.068,-.183],[.14,.043,-.104])
 helmet.oval(0,-.088,-.086,.13,.06,.118,green)
 for(let i=-2;i<=2;i++)helmet.box(i*.023,-.091,-.204+.0015*i*i,.012,.032,.006,ink)
 helmet.finish()
 const arms=sides.map(s=>{
  const shoulder=new V(.183*s,2.695,.03),elbow=new V(),wrist=new V(.188*s,.057,.011)
  function sleeve(){
   const joint=group(driver,'arm'),cloth=batch(joint,'sleeve',mat)
   cloth.add(new T.CylinderGeometry(.055,.078,1,18,1,true),violet,0,.5,0)
   cloth.cyl(0,.87,0,.061,.084,lime)
   cloth.oval(0,0,0,.078,.19,.078,0x421372)
   cloth.finish()
   const up=new V(0,1,0),dir=new V()
   return (a,b)=>{
    joint.position.copy(a);dir.subVectors(b,a)
    joint.scale.y=dir.length()
    joint.quaternion.setFromUnitVectors(up,dir.normalize())
   }
  }
  const upper=sleeve(),lower=sleeve(),hand=new V()
  return ()=>{
   hand.copy(wrist).applyQuaternion(wheel.quaternion).applyQuaternion(column.quaternion).add(column.position)
   elbow.lerpVectors(shoulder,hand,.47)
   elbow.x+=s*.096;elbow.y-=.151
   upper(shoulder,elbow);lower(elbow,hand)
  }
 })
 return (t,speed,steer,first)=>{
  showSpeed(speed)
  head.visible=!first
  head.rotation.set(.025*sin(t*4),-.34*steer,.086*steer)
  wheel.rotation.z=-steer*1.17
  for(const arm of arms)arm()
  needles[0].rotation.z=1.94+.079*sin(t*2)
  needles[1].rotation.z=pi*(1.24-1.48*Math.min(1,abs(speed)*3.6/180))
  needles[2].rotation.z=3.41-2.95*((abs(speed)%12)/12)-.05*sin(t*12)
 }
}

// A stack of progressively shorter steel leaves. The eyes follow the
// frame and the centre clamp follows the axle, including on one-wheel bumps.
function leafPacks(body,mount,axles,alloy){
 const pack=batch(body,'leaf springs',alloy),spans=[]
 for(const [i,e] of sides.entries())for(const s of sides){
  const z=e*base,x=.655*s
  for(let j=0;j<5;j++){
   const leaf=new T.BoxGeometry(.094,.018,1.06-j*.136,1,1,24)
   pack.add(leaf,j%2?steel:iron,x,1.53-.021*j,z)
  }
  pack.box(x,1.478,z,.127,.144,.123,steel)
  for(const d of sides){
   pack.cyl(x,1.53,z+.53*d,.047,.142,iron,0,pi/2,16)
   pack.cyl(x,1.53,z+.53*d,.024,.153,chrome,0,pi/2,8)
  }
  spans.push({axle:axles[i],at:new V(x,1.53,z),bed:new V(x,1.065,z),delta:new V()})
 }
 const obj=pack.finish(),g=obj.geometry,p=g.attributes.position
 const rest=p.array.slice(),u=new V()
 obj.frustumCulled=false
 return ()=>{
  for(const {at,bed,delta,axle} of spans){
   delta.copy(bed).applyQuaternion(axle.quaternion).add(axle.position)
   delta.sub(u.copy(at).applyQuaternion(mount.quaternion).add(mount.position))
  }
  for(let i=0;i<p.count;i++){
   u.fromArray(rest,3*i)
   const {at,delta}=spans[(u.z>0?2:0)+(u.x>0?1:0)]
   const bend=Math.max(0,1-((u.z-at.z)/.53)**2)
   u.applyQuaternion(mount.quaternion).add(mount.position).addScaledVector(delta,bend)
   p.setXYZ(i,u.x,u.y,u.z)
  }
  p.needsUpdate=true
  g.computeVertexNormals()
 }
}
// The springs and four links share their mounts with the actual axles.
function suspensionRig(body,mount,alloy,axles){
 const leaves=leafPacks(body,mount,axles,alloy)
 const links=[],up=new V(0,1,0),dir=new V()
 const spring=batch(body,'coilover',alloy)
 spring.cyl(0,.5,0,.033,1,chrome)
 spring.cyl(0,.69,0,.065,.51,iron)
 for(const y of [.08,.32,.61,.86,.92])spring.cyl(0,y,0,.101,.027,y===.61?red:chrome)
 const points=Array.from({length:115},(_,i)=>{
  const t=i/114,a=t*tau*9
  return [.092*sin(a),.1+.81*t,.092*cos(a)]
 })
 spring.add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),162,.014,10),lime)
 const coil=spring.finish()
 const bar=batch(body,'trailing arm',alloy)
 bar.cyl(0,.5,0,.041,1,steel)
 const arm=bar.finish()
 for(const [i,e] of sides.entries()){
  const z=base*e
  const link=(obj,top,bottom)=>links.push({obj,a:new V(...top),b:new V(...bottom),axle:axles[i]})
  for(const s of sides){
   for(const a of sides){
    const zz=z+a*.103
    const obj=links.length?coil.clone():coil
    if(!obj.parent)body.add(obj)
    link(obj,[.695*s,2.14,zz],[s*.846,.85,zz])
   }
   for(const [a,b] of [[[.6*s,.98,.46*e],[.82*s,.76,z]],[[.47*s,1.25,.67*e],[.29*s,.98,z]]]){
    const obj=arm.clone()
    body.add(obj);link(obj,a,b)
   }
  }
  const shaft=i?arm.clone():arm
  if(i)body.add(shaft)
  link(shaft,[0,1.24,.35*e],[0,.84,z])
 }
 return ()=>{
  leaves()
  for(const {obj,a,b,axle} of links){
   obj.position.copy(b).applyQuaternion(axle.quaternion).add(axle.position)
   dir.copy(a).applyQuaternion(mount.quaternion).add(mount.position).sub(obj.position)
   obj.scale.y=dir.length()
   obj.quaternion.setFromUnitVectors(up,dir.normalize())
  }
 }
}
// Only the selected ride uses the fine tessellation. Thumbnails keep the base mesh.
let density=1
const cuts=n=>Math.ceil(n*density)
export function monster(detailed=false){
 density=detailed?3.8:1
 const body=new T.Group(),eye=[0,2.933,-.071]
 body.name='monster'
 const finish=(roughness,metalness)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness})
 const enamel=finish(.34,.21),alloy=finish(.27,.61),rubber=finish(.87,.026)
 const lights=new T.MeshBasicMaterial({vertexColors:true})
 const mount=group(body,'sprung frame'),axles=sides.map(()=>group(body,'live axle'))
 const parts=axles.map(a=>batch(a,'differential',alloy))
 const b=batch(mount,'space frame',enamel),m=batch(mount,'powertrain',alloy),lamps=batch(mount,'headlamps',lights)
 runningGear(b,m,parts)
 for(const part of parts)part.finish()
 const rig=suspensionRig(body,mount,alloy,axles),solve=suspension()
 shell(mount,b,m,lamps)
 const drive=cockpit(mount,b,m,enamel,lights)
 b.finish();m.finish();lamps.finish()
 const hubs=[]
 let template
 for(const e of sides)for(const s of sides){
  const hub=group(body,e<0?'front':'rear',s*track,radius,e*base)
  if(!template)template=wheel(hub,rubber,alloy)
  else hub.add(template.clone())
  hub.children[0].scale.x=s
  hubs.push(hub)
 }
 let spin=0
 function update({time=0,dt=0,speed=0,steer=0,first=false,night=0,road}={}){
  spin=(spin-speed*dt/radius)%tau
  const pose=solve(dt,speed,steer,road?.floor??[0,0,0,0],road?.approaching)
  mount.position.y=pose.heave
  mount.rotation.set(pose.pitch,0,pose.roll)
  for(const [i,a] of axles.entries()){
   const l=pose.wheels[2*i],r=pose.wheels[2*i+1]
   a.position.y=(l+r)*.5
   a.rotation.z=Math.atan2(r-l,2*track)
  }
  rig()
  for(const [i,hub] of hubs.entries()){
   hub.position.y=radius+pose.wheels[i]
   hub.rotation.z=axles[i>>1].rotation.z
   hub.rotation.y=hub.position.z<0?-.38*steer:0
   hub.children[0].rotation.x=spin
  }
  lights.color.setScalar(.91+1.6*night)
  drive(time,speed,steer,first)
  return {...pose,mount}
 }
 update()
 return {body,update,eye}
}

import * as T from './three.module.min.js'

// Marseille 406. Sections run from the nose (-Z) to the boot (+Z).
const {sin,cos,PI:pi,abs,sqrt}=Math, tau=2*pi, V=T.Vector3
const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>Math.max(0,Math.min(1,t))
const white=0xf5f7fa, rubber=0x16191e, trim=0x252930, seam=0x555962,
 silver=0xd7dfea, blue=0x133758, leather=0x343a43, dark=0x0b0e13,
 skin=0xbc7955, red=0xb20918, sides=[-1,1]
function group(parent,name,x=0,y=0,z=0){
 const g=new T.Group()
 g.name=name;g.position.set(x,y,z);parent.add(g)
 return g
}

// Indexed fixed parts share one draw per finish in each moving assembly.
function batch(parent,material){
 const p=[],n=[],c=[],ix=[],color=new T.Color(),v=new V()
 function add(g,tint,x=0,y=0,z=0,a=0,b=0,d=0){
  const q=new T.Quaternion().setFromEuler(new T.Euler(a,b,d,'YXZ'))
  const start=p.length/3,attr=g.attributes
  color.set(tint)
  for(let i=0;i<attr.position.count;i++){
   v.fromBufferAttribute(attr.position,i).applyQuaternion(q)
   p.push(v.x+x,v.y+y,v.z+z)
   v.fromBufferAttribute(attr.normal,i).applyQuaternion(q)
   n.push(v.x,v.y,v.z);c.push(color.r,color.g,color.b)
  }
  for(const i of g.index.array)ix.push(start+i)
 }
 function box(t,x,y,z,w,h,l,...angles){add(new T.BoxGeometry(w,h,l),t,x,y,z,...angles)}
 function oval(t,x,y,z,w,h,l,a=0,b=0,d=0,count=20){
  add(new T.SphereGeometry(1,cuts(count),cuts(count/2)).scale(w,h,l),t,x,y,z,a,b,d)
 }
 function disk(t,x,y,z,r,h,a=pi/2,b=0,d=0,k=32){
  add(new T.CylinderGeometry(r,r,h,cuts(k)),t,x,y,z,a,b,d)
 }
 function tube(t,r,pts,steps=pts.length*3,sides=8){
  const points=pts.map(u=>new V(...u))
  const line=pts.length===2
  const path=line?new T.LineCurve3(...points):new T.CatmullRomCurve3(points)
  add(new T.TubeGeometry(path,line?1:cuts(steps),r,cuts(sides)),t)
 }
 function patch(t,w,h,point){
  w=cuts(w);h=cuts(h)
  const g=new T.BufferGeometry(),pts=[],idx=[]
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
   const k=pts.length/3
   pts.push(...point(i/w,j/h))
   if(i<w&&j<h)idx.push(k,k+1,k+w+1,k+1,k+w+2,k+w+1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  g.setIndex(idx);g.computeVertexNormals();add(g,t)
 }
 function finish(){
  const g=new T.BufferGeometry()
  for(const [key,arr] of [['position',p],['normal',n],['color',c]])
   g.setAttribute(key,new T.Float32BufferAttribute(arr,3))
  g.setIndex(ix)
  const m=new T.Mesh(g,material)
  parent.add(m)
  return m
 }
 return {add,box,oval,disk,tube,patch,finish}
}
function label(parent,x,y,z,w,h,str,ink,front=false,font='bold 104px Arial'){
 if(typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=128
 const ctx=canvas.getContext('2d')
 ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=ink
 ctx.translate(512,66);ctx.scale(990/ctx.measureText(str).width,1);ctx.fillText(str,0,0)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
 m.position.set(x,y,z);m.rotation.y=front?pi:0
 parent.add(m)
}

const axles=[-1.339,1.361],R=.315
function wheels(parent,mat,metal){
 const moving=[]
 for(const z of axles)for(const s of sides){
  const king=group(parent,z<0?'Front steering':'Rear axle',s*.747,R,z)
  const hub=group(king,'Rolling wheel')
  const tire=batch(hub,mat),rim=batch(hub,metal)
  // Radial cross-section, with bead, sidewall lettering ribs and rain channels.
  function turn(b,t,profile,steps=104){
   const path=new T.CatmullRomCurve3(profile.map(([x,r])=>new V(x,r,0)),false,'catmullrom',.23)
   b.patch(t,steps,profile.length-1,(u,v)=>{
    const {x,y:r}=path.getPoint(v)
    return [s*x,r*cos(tau*u),r*sin(tau*u)]
   })
  }
  const shoulder=[[.110,.208],[.116,.216],[.117,.225],[.115,.227],[.118,.23],[.119,.25],
   [.118,.268],[.115,.279],[.113,.282],[.114,.284],[.11,.295],[.105,.301],[.097,.307],[.089,.31]]
  const tread=[[-.055,.311],[-.052,.305],[-.046,.305],[-.043,.311],[-.007,.311],
   [-.004,.305],[.004,.305],[.007,.311],[.043,.311],[.046,.305],[.052,.305],[.055,.311]]
  turn(tire,rubber,[...shoulder.map(([x,r])=>[-x,r]),...tread,...shoulder.slice().reverse()])
  for(let k=0;k<64;k++)for(const side of sides)for(let band=0;band<2;band++){
   const start=band?.055:.007,end=band?.09:.043
   const pt=(u,v,r)=>{
    const a=tau*(k+.83*v+.28*u+.29*band)/64
    return [s*side*mix(start,end,u),r*cos(a),r*sin(a)]
   }
   tire.patch(0x212327,2,2,(u,v)=>pt(u,v,R))
   for(const e of [0,1]){
    tire.patch(rubber,2,1,(u,v)=>pt(u,e,.309+.006*v))
    tire.patch(rubber,2,1,(u,v)=>pt(e,u,.309+.006*v))
   }
  }
  turn(rim,silver,[[-.11,.208],[-.11,.199],[.078,.199],[.095,.197],[.107,.2],[.112,.204],[.11,.208]])
  turn(rim,0x89929f,[[.114,.045],[.11,.051],[.104,.057],[.099,.068],[.098,.097],[.095,.147],[.091,.191],[.095,.197]])
  for(let j=0;j<36;j++){
   rim.patch(j%2?0xa9b1bc:0xc2c9d2,5,9,(u,v)=>{
    const a=tau*(j+.85*u+.66*v)/36,r=.065+.126*v
    return [s*(.101-.009*v+.006*sin(u*pi)),r*cos(a),r*sin(a)]
   })
  }
  rim.disk(blue,s*.109,0,0,.045,.02,0,0,pi/2)
  rim.disk(silver,s*.121,0,0,.021,.006,0,0,pi/2)
  for(let j=0;j<4;j++)rim.disk(trim,s*.113,.034*cos(pi*j/2),.034*sin(pi*j/2),.007,.018,0,0,pi/2,6)
  tire.disk(seam,-s*.075,0,0,.199,.025,0,0,pi/2)
  tire.finish();rim.finish();moving.push({king,hub,z})
 }
 return (dt,speed,steer)=>{
  for(const {king,hub,z} of moving){
   if(z<0)king.rotation.y=steer*.42
   hub.rotation.x=(hub.rotation.x-speed*dt/R)%tau
  }
 }
}

// Only the selected ride uses the fine tessellation. Thumbnails keep the base mesh.
let density=1
const cuts=n=>Math.ceil(n*density)
export function taxi406(detailed=false){
 density=detailed?3.34:1
 const body=new T.Group(),car=group(body,'Marseille 406',0,0,.04457)
 const finish=(roughness,metalness=0,extra={})=>new T.MeshStandardMaterial({
  vertexColors:true,side:T.DoubleSide,roughness,metalness,...extra})
 const paint=finish(.205,.205),soft=finish(.75),chrome=finish(.29,.55)
 const lamps=finish(.22,.23,{emissive:0xfff1cc}),tail=finish(.25,.18,{emissive:0xfe0011})
 const b=batch(car,paint),m=batch(car,chrome),d=batch(car,soft)
 const glass=batch(car,finish(.18,.15,{transparent:true,opacity:.22,depthWrite:false}))
 const light=batch(car,lamps),brake=batch(car,tail)
 const roll=wheels(car,soft,chrome)
 const sample=(k,f)=>Array.from({length:k+1},(_,i)=>f(i/k))
 const front=-2.30,rear=2.30
 const belt=z=>.87+.05*z-.046*z*z/5
 const width=z=>.878-.074*(z/2.3)**6
 const arch=z=>Math.min(...axles.map(a=>abs(a-z)))
 const edge=(z,t=0)=>width(z)+.017*Math.exp(-((arch(z)/.48)**4))-.046*t**4+.008*sin(pi*t)
 const endZ=(z,x)=>z-Math.sign(z)*.152*(abs(z)/2.30)**7*x**4
 const side=(s,z,t)=>[s*edge(z,t),belt(z)-t*(belt(z)-.143),endZ(z,1)]
 // Piecewise side panels end at the actual arch cutouts.
 for(const s of sides){
  function sheet(at,low,count){
   b.patch(white,count,16,(u,v)=>{
    const z=at(u),t=v*(belt(z)-low(u))/(belt(z)-.143)
    return side(s,z,t)
   })
  }
  for(const [lo,hi] of [[front,axles[0]-.36],[axles[0]+.36,axles[1]-.36],[axles[1]+.36,rear]]){
   sheet(u=>mix(lo,hi,u),()=>.143,44)
   for(const [y,r,col] of [[.47,.025,trim],[.492,.004,silver]]){
    const path=sample(24,u=>{
     const z=mix(lo,hi,u)
     return [s*edge(z,(belt(z)-y)/(belt(z)-.143)),y,endZ(z,1)]
    })
    ;(col===trim?d:m).tube(col,r,path,32)
   }
  }
  for(const a of axles){
   const at=u=>a-.36*cos(pi*u),low=u=>R+.369*sin(pi*u)
   sheet(at,low,64)
   const lip=u=>{
    const z=at(u)
    return side(s,z,(belt(z)-low(u))/(belt(z)-.143))
   }
   const path=[side(s,a-.36,1),...sample(48,lip),side(s,a+.36,1)]
   b.tube(white,.012,path,84)
   d.patch(dark,64,3,(u,v)=>{
    const [x,y,z]=lip(u)
    return [mix(x,s*.55,v),y,z]
   })
   d.box(dark,s*.544,.412,a,.012,.535,.73)
  }
  b.box(white,s*.849,.159,0,.08,.08,1.968)
  b.tube(white,.023,[[s*.876,.204,-.977],[s*.876,.204,.999]])
  for(const [z0,z1] of [[-.85,-.83],[.27,.21],[1.235,.908]]){
   d.tube(seam,.003,sample(32,u=>{
    const t=u*(z0>1?.462:.913),z=mix(z0,z1,u**2)
    const p=side(s,z,t);p[0]+=s*.0025
    return p
   }),36,6)
  }
  for(const z of [.08,.95]){
   const y=belt(z)-.113,x=s*edge(z,.15)
   d.oval(seam,x,y,z,.009,.027,.086)
   b.box(white,x+s*.011,y+.005,z,.028,.03,.146)
  }
  b.box(0xe98939,s*.911,.471,-.908,.022,.028,.068)
 }
 d.box(dark,0,.167,0,1.12,.076,4.24)
 d.box(trim,0,.226,0,1.62,.078,1.94)
 d.box(trim,0,.493,-.915,1.67,.556,.046)
 d.box(rubber,0,.382,-.548,1.52,.251,.126)
 d.box(trim,0,.588,1.505,1.48,.614,.049)
 // Hood, parcel deck and bumper caps follow the same plan curvature.
 const crown=(z,u)=>belt(z)+.046*(1-u*u)+.013*sin(pi*abs(u))**2
 for(const [lo,hi] of [[front,-.94],[1.53,rear]]){
  const deck=(u,v)=>{
   const z=mix(lo,hi,v)
   return [edge(z)*u,crown(z,u),endZ(z,u)]
  }
  b.patch(white,56,40,(u,v)=>deck(u*2-1,v))
  for(const s of sides)d.tube(seam,.0027,sample(24,v=>deck(s*(.69+.118*v),v)))
 }
 const face=(z,u,v)=>[u*edge(z,v),mix(crown(z,u),.143,v),endZ(z,u)]
 for(const z of [front,rear]){
  b.patch(white,64,20,(u,v)=>face(z,2*u-1,v))
  const sign=Math.sign(z)
  for(const [y,h,col] of [[.463,.083,trim],[.51,.012,silver],[.398,.023,white],[.168,.064,white]]){
   const stripe=(u,v)=>{
    const x=u*2-1
    return [x*edge(z,.48),y+h*(v-.5),endZ(z,x)+sign*(.014+.009*sin(pi*v))]
   }
   ;(col===trim?d:b).patch(col,64,6,stripe)
  }
  const y=z<0?.47:.672
  d.box(dark,0,y,z+sign*.032,.545,.133,.029)
  b.box(z<0?white:0xffc246,0,y,z+sign*.048,.524,.116,.005)
  label(car,0,y,z+sign*.052,.488,.112,'724 LNB 13','#101522',z<0,'bold 112px monospace')
 }

 // Window apertures share the roof rail and cowl boundary curves.
 const A=t=>-.94+.724*t-.042*sin(pi*t)
 const C=t=>1.53-.676*t+.055*sin(pi*t)
 const rail=(s,z,t)=>[s*(mix(edge(z),.667,t)+.024*sin(pi*t)),
  mix(belt(z),1.348,t)+.017*sin(pi*t),endZ(z,1)]
 for(const s of sides){
  const window=(u,t)=>rail(s,mix(A(t),C(t),u),t)
  const panels=[
   [()=>0,()=>.046,b,white],[()=>.046,t=>.498-.032*t,glass,0x5386a6],
   [t=>.498-.032*t,t=>.538+.001*t,d,trim],[t=>.538+.001*t,t=>.846-.001*t,glass,0x5386a6],
   [t=>.846-.001*t,t=>.856+.01*t,d,trim],[t=>.856+.01*t,t=>.961-.088*t**3,glass,0x5386a6],
   [t=>.961-.088*t**3,()=>1,b,white]]
  for(const [left,right,part,col] of panels)
   part.patch(col,12,24,(u,t)=>window(mix(left(t),right(t),u),t))
  for(const fn of [panels[1][0],panels[1][1],panels[3][0],panels[5][1]])
   d.tube(rubber,.012,sample(18,t=>window(fn(t),t)))
  for(const t of [0,1]){
   const line=sample(24,u=>window(u,t))
   d.tube(trim,.015,line)
   if(t)b.tube(white,.025,line.map(([x,y,z])=>[x,y+.016,z]))
   else m.tube(silver,.004,line.map(([x,y,z])=>[x+s*.014,y+.003,z]))
  }
  d.tube(trim,.025,[[s*.85,.854,-.755],[s*.935,.874,-.698]])
  b.oval(white,s*.935,.913,-.718,.112,.068,.074,0,s*.14)
  m.oval(0x7796a7,s*.939,.914,-.663,.094,.052,.016,0,s*.22)
 }
 function wind(fn,u,t){
  const z=fn(t),[x,y,zz]=rail(1,z,t)
  return [x*u,y+mix(crown(z,u)-belt(z),.057*(1-u*u),t),
   mix(zz,endZ(z,u),1-t)+Math.sign(z)*.056*sin(t*pi)*(1-u*u)]
 }
 for(const fn of [A,C]){
  glass.patch(0x83aeca,42,24,(u,t)=>wind(fn,2*u-1,t))
  for(const s of sides){
   b.tube(white,fn===A?.031:.042,sample(20,t=>wind(fn,s,t)))
   d.tube(trim,.011,sample(20,t=>wind(fn,s*.947,t)))
  }
  for(const t of [0,1])d.tube(trim,.011,sample(24,u=>wind(fn,2*u-1,t)))
 }
 b.patch(white,52,36,(v,t)=>{
  const u=2*v-1
  return [.667*u,1.348+.057*(1-u*u)+.021*sin(pi*t),mix(endZ(A(1),1),endZ(C(1),1),t)]
 })
 for(const x of [-.9,-.08]){
  d.tube(trim,.008,sample(12,u=>wind(A,x+.79*u,.026+u*.059)))
  d.tube(rubber,.009,[wind(A,x+.6,.008),wind(A,x+.38,.061)])
 }
 for(let k=1;k<11;k++)m.tube(0x9e684e,.0009,sample(12,u=>wind(C,(u*2-1)*.92,k/12)))
 // Phase I wedge lamps and the narrow two-bar grille.
 const nose=(x,offset=0)=>endZ(front,x/edge(front))-.009-offset
 for(const s of sides){
  const lens=(u,v,o=0)=>{
   const x=.357+.42*u+.052*(1-v)*(1-u)
   return [s*x,.567+.012*u+v*(.074+.059*u+.016*sin(pi*u)),nose(x,.008+.005*sin(v*pi)+o)]
  }
  light.patch(0xa6b8cf,32,12,(u,v)=>lens(u,v))
  for(const e of [0,1]){
   d.tube(trim,.006,sample(18,u=>lens(u,e)))
   d.tube(trim,.006,sample(10,v=>lens(e,v)))
  }
  for(const u of [.265,.635,.884]){
   const [x,y,z]=lens(u,.49,.004)
   m.oval(silver,x,y,z,.069,.043,.012,0,-s*.35)
   light.oval(u>.8?0xffdb9a:0xf2f9ff,x,y,z-.012,.045,.031,.012,0,-s*.35)
  }
  for(let j=1;j<26;j++)m.tube(0xb7c7d6,.0017,sample(6,v=>lens(j/26,v,.013)),6,5)
  const tailPoint=(u,v)=>{
   const x=.427+.357*u-.055*v*(1-u)
   return [s*x,.606+.18*v+.048*u,endZ(rear,x/edge(rear))+.018]
  }
  for(const [lo,hi,col] of [[0,.39,red],[.39,.58,0xfcc584],[.58,1,red]]){
   const part=col===red?brake:b
   part.patch(col,24,6,(u,v)=>tailPoint(u,mix(lo,hi,v)))
   d.tube(trim,.004,sample(18,u=>tailPoint(u,hi)))
  }
  for(let j=1;j<19;j++)b.tube(0x8c1122,.0016,sample(4,v=>tailPoint(j/19,v)),4,5)
  // Continue the lenses around the corners of the wings.
  for(const [z,from,to,col,part] of [[front,.58,.69,0xb6c1cc,m],[rear,.655,.835,red,brake]]){
   const corner=(u,v)=>{
    const at=z-Math.sign(z)*u*.233
    const y=mix(from+.042*u*u,to-.021*u*u,v)
    return [s*(edge(at,(belt(at)-y)/(belt(at)-.143))+.005),y,endZ(at,1)]
   }
   const join=(u,v)=>{
    const start=z===rear?tailPoint(1,v):lens(1,v)
    const end=corner(0,v)
    return [mix(start[0],end[0],u)+s*.011*sin(pi*u),mix(start[1],end[1],u),
     mix(start[2],end[2],u)+Math.sign(z)*.006*sin(pi*u)]
   }
   part.patch(col,8,8,join)
   if(z===rear)b.patch(0xffbe6e,8,2,(u,v)=>{
    const p=join(u,.39+.19*v);p[0]+=s*.002;p[2]+=.001
    return p
   })
   part.patch(col,18,8,corner)
   for(const v of [0,1])d.tube(trim,.004,sample(12,u=>corner(u,v)))
   d.tube(trim,.004,sample(6,v=>corner(1,v)))
   if(z===rear)b.patch(0xffbe6e,16,2,(u,v)=>{
    const p=corner(u,.39+.19*v);p[0]+=s*.002
    return p
   })
  }
  // Fog lamp recess and front aero fences.
  d.oval(trim,s*.58,.316,-2.27,.094,.035,.017,0,-s*.2)
  light.oval(silver,s*.58,.316,-2.286,.062,.024,.012,0,-s*.2)
  b.patch(white,12,8,(u,v)=>[s*(.772+.039*u),.106+v*(.302-.137*u),-2.158-.276*u])
  b.tube(white,.009,[[s*.772,.408,-2.158],[s*.811,.271,-2.434],[s*.811,.106,-2.434]])
  b.box(white,s*.79,.157,-1.945,.162,.137,.443)
  b.box(white,s*.758,.174,1.986,.17,.118,.48)
 }
 d.patch(dark,32,4,(u,v)=>{
  const x=(u*2-1)*(.399-.046*v)
  return [x,.555+.112*v,nose(x)]
 })
 for(const y of [.568,.625,.666])
  b.tube(white,.015,sample(24,u=>{
   const x=(2*u-1)*(y===.568?.39:.362)
   return [x,y,nose(x,.012)]
  }))
 d.patch(dark,36,12,(u,v)=>{
  const x=(2*u-1)*(.347+.102*sqrt(v))
  return [x,.218+.152*v,nose(x)]
 })
 for(let i=0;i<4;i++)d.tube(trim,.006,sample(16,u=>{
  const x=(2*u-1)*(.356+.022*i)
  return [x,.246+.034*i,nose(x,.008)]
 }))
 b.box(white,0,.123,-2.305,1.624,.038,.251)
 b.tube(white,.028,[[-.811,.171,-2.434],[.811,.171,-2.434]],1,20)
 function lion(part,x,y,z,scale,sign){
  const line=pts=>part.tube(silver,.005*scale,pts.map(([u,v])=>[x+sign*u*scale,y+v*scale,z]))
  line([[-.028,.024],[-.009,.041],[.016,.031],[.02,.011],[-.009,-.016],[.012,-.038],[-.004,-.04]])
  line([[.005,.014],[-.016,.018],[-.032,.032]])
  line([[.009,.006],[-.012,.003],[-.035,.011]])
  line([[-.008,-.01],[-.024,-.032],[-.036,-.034]])
  line([[.006,-.007],[.035,.001],[.031,.034]])
 }
 for(const s of sides){
  const y=s<0?.617:.832,z=s<0?-2.342:2.312
  m.box(silver,0,y,z,.141,.121,.015)
  d.box(blue,0,y,z+s*.009,.128,.108,.006)
  lion(m,0,y,z+s*.016,1,s)
 }
 label(car,-.263,.822,2.306,.188,.034,'P E U G E O T','#263648')
 label(car,.293,.822,2.306,.109,.042,'406','#263648')
 // The boot surround, lock, rub strip and recessed lower valance are
 // visible at chase-camera distance, even when the lights are off.
 d.tube(0x41444d,.0045,sample(72,u=>{
  const x=(u-.5)*1.354
  return [x,.555+.027*(x/.677)**6,endZ(rear,x/edge(rear))+.009]
 }))
 for(const s of sides){
  const join=sample(16,t=>{
   const x=s*(.694-.282*Math.sin(t*pi*.5))
   return [x,.582+.041*t,endZ(rear,x/edge(rear))+.011]
  })
  d.tube(trim,.004,join)
  d.tube(trim,.004,sample(24,t=>{
   const x=s*(.412-.053*t+.015*t**4)
   return [x,.62+.35*t,endZ(rear,x/edge(rear))+.01]
  }))
  m.disk(silver,s*.235,.708,2.353,.005,.009)
  m.disk(0x9399a1,s*.584,.177,2.359,.051,.011)
  d.disk(dark,s*.584,.177,2.366,.042,.007)
  m.add(new T.TorusGeometry(.049,.004,16,96),silver,s*.584,.177,2.366)
  b.patch(0xe5e8ec,22,10,(u,v)=>{
   const x=.66+.115*u
   return [s*x,.232+.115*v,endZ(rear,x/edge(rear))+.024+.012*sin(pi*v)]
  })
  brake.oval(0x9c1020,s*.715,.294,endZ(rear,.715/edge(rear))+.044,.049,.014,.006,0,-s*.44)
 }
 d.patch(0x282e38,48,8,(u,v)=>[(u-.5)*.995,.172+.061*v,2.323-.019*(u*2-1)**4])
 for(let i=-4;i<=4;i++)d.box(trim,i*.104,.173,2.322,.011,.094,.069,-.26)
 m.disk(0xdce6e9,0,.752,2.314,.014,.016)
 d.box(trim,0,.751,2.323,.003,.012,.003)
 for(let i=1;i<=9;i++)d.tube(0x674538,.0009,sample(18,u=>{
  const [x,y,z]=wind(C,(u-.5)*1.82,.05+i*.079)
  return [x,y,z-.002]
 }),18,4)
 // Airfoil, pylons and swept end plates.
 for(const s of sides){
  b.box(white,s*.559,1.074,2.077,.046,.292,.107,.33)
  b.patch(white,14,6,(u,v)=>[s*.831,1.106+.157*v+.04*u,1.936+.379*u+.04*v])
  b.tube(white,.008,[[s*.831,1.106,1.936],[s*.831,1.146,2.315],[s*.831,1.303,2.355],[s*.831,1.263,1.976],[s*.831,1.106,1.936]])
  m.disk(silver,s*.584,.177,2.267,.055,.173)
  d.disk(dark,s*.584,.177,2.355,.044,.005)
 }
 b.patch(white,32,36,(u,v)=>[(2*u-1)*.833,1.183+.026*sin(tau*v)+.026*cos(tau*v)+.013*(2*u-1)**2,2.143+.145*cos(tau*v)])
 brake.box(0xc11921,0,1.205,2.289,.385,.017,.007)
 // Marseille roof light with three tariff indicators.
 for(const s of sides){
  m.tube(silver,.012,[[s*.21,1.396,.164],[s*.167,1.495,.164]])
 }
 b.box(white,0,1.508,.164,.418,.058,.116)
 b.box(white,0,1.565,.164,.218,.076,.103)
 for(const s of sides){
  label(car,0,1.568,.164+s*.053,.174,.088,'TAXI','#9a1021',s<0)
  label(car,0,1.504,.164+s*.06,.363,.045,'M A R S E I L L E','#14233a',s<0)
 }
 for(let k=-1;k<=1;k++)b.oval([0xca2720,0xffac20,0x1957a9][k+1],k*.057,1.463,.164,.021,.027,.022)
 d.tube(trim,.005,[[0,1.42,.651],[0,1.591,.811]])

 // Cockpit. Individual needles pivot in front of the instrument faces.
 const dialMat=finish(.45,.1,{emissive:0xffb76b})
 const marks=batch(car,dialMat)
 const driverX=-.369,eye=[driverX,1.167,.151+car.position.z]
 d.box(leather,0,.665,-.689,1.627,.292,.445)
 d.oval(leather,0,.803,-.703,.825,.088,.231)
 d.oval(trim,driverX,.853,-.598,.284,.121,.163)
 d.box(dark,driverX,.845,-.456,.471,.152,.038)
 d.box(leather,0,.415,-.338,.314,.493,.224)
 d.box(trim,0,.317,.085,.276,.159,.765)
 d.box(seam,0,.399,-.092,.147,.009,.204)
 d.tube(rubber,.022,[[0,.401,-.091],[0,.54,-.068]])
 d.oval(leather,0,.551,-.068,.038,.041,.045)
 m.box(silver,0,.59,-.068,.031,.006,.034)
 d.tube(trim,.021,[[.075,.399,.345],[.075,.433,.11]])
 d.box(trim,.448,.655,-.458,.49,.193,.025)
 m.box(silver,.448,.701,-.437,.121,.012,.018)
 for(const x of [-.694,-.078,.078,.695]){
  d.box(dark,x,.755,-.452,.144,.082,.021)
  for(let i=0;i<6;i++)d.box(seam,x,.724+i*.012,-.437,.132,.004,.014,-.33)
  m.box(silver,x,.755,-.427,.024,.009,.007)
 }
 d.box(dark,0,.608,-.215,.278,.078,.026)
 d.box(0x1d343a,0,.62,-.199,.166,.034,.008)
 label(car,0,.619,-.194,.14,.026,'MARSEILLE   93.8','#ffb062')
 for(const s of sides){
  m.disk(silver,s*.111,.609,-.193,.019,.016)
  d.disk(trim,s*.111,.609,-.182,.016,.009)
 }
 for(let i=-1;i<=1;i++){
  const x=i*.088
  d.disk(dark,x,.506,-.215,.039,.037)
  m.disk(seam,x,.506,-.19,.031,.018)
  d.disk(trim,x,.506,-.177,.029,.012)
  marks.box(white,x,.526,-.168,.003,.012,.004)
  for(let j=0;j<=12;j++){
   const a=j*.38-2.28
   d.box(i===-1?(j>6?red:0x318bdc):silver,x+.042*sin(a),.506+.042*cos(a),-.212,.003,.006,.03,0,0,-a)
  }
 }
 const needles=[]
 for(const [offset,r,max] of [[-.172,.035,1],[-.067,.064,8],[.067,.064,240],[.172,.035,1]]){
  const x=driverX+offset,y=.847,z=-.427
  m.disk(seam,x,y,z,r+.005,.022,pi/2,0,0,64)
  d.disk(dark,x,y,z+.012,r,.005,pi/2,0,0,64)
  const ticks=max===1?10:max===8?40:60
  for(let j=0;j<=ticks;j++){
   const a=-2.36+4.72*j/ticks,long=j%5===0,dist=r*(long?.85:.91)
   marks.box(max===8&&j>33?red:white,x+dist*sin(a),y+dist*cos(a),z+.016,.0016,r*(long?.19:.071),.002,0,0,-a)
   if(long&&max>1)label(car,x+r*.633*sin(a),y+r*.633*cos(a),z+.018,.0064*String(j*max/ticks).length,.012,String(j*max/ticks),'#fff4db')
  }
  if(max>1)label(car,x,y-.029,z+.018,.048,.009,max===8?'x1000 rpm':'km/h','#ffd5a1')
  const pivot=group(car,'Needle '+max,x,y,z+.022)
  const needle=batch(pivot,paint)
  needle.box(0xfa4420,0,r*.346,0,.0036,r*.955,.002)
  needle.disk(seam,0,0,.003,.006,.005)
  needle.finish();needles.push(pivot)
 }
 // Rear-view mirror and upholstery.
 d.tube(rubber,.012,[[0,1.309,-.316],[0,1.243,-.279]])
 d.box(trim,0,1.231,-.266,.247,.069,.03,0,-.17)
 m.box(0x7994a5,0,1.231,-.249,.231,.055,.009,0,-.17)
 d.box(leather,0,.523,1.292,1.439,.568,.193,.21)
 d.box(leather,0,.397,1.003,1.419,.154,.5)
 d.box(trim,0,.863,1.449,1.57,.108,.19)
 for(const s of sides){
  const x=.369*s
  for(const z of [.419,1.353]){
   for(const a of sides)m.disk(silver,x+.076*a,.945,z,.009,.31,0)
   d.oval(leather,x,1.065,z,.151,.117,.077)
  }
  d.oval(leather,x,.403,.153,.253,.099,.311)
  d.oval(leather,x,.696,.372,.25,.329,.096,.183)
  for(const a of sides){
   d.oval(trim,x+a*.201,.701,.323,.064,.292,.095,.186)
   d.oval(trim,x+a*.207,.443,.126,.055,.078,.249)
   d.tube(seam,.003,[[x+a*.132,.473,.229],[x+a*.132,.677,.277],[x+a*.132,.911,.344]])
  }
  for(let j=-4;j<=4;j++)d.tube(seam,.002,[[x+j*.029,.495,.026],[x+j*.029,.498,.215]])
  d.box(leather,s*.808,.567,.104,.108,.464,1.788)
  for(const z of [-.244,.625]){
   d.box(trim,s*.726,.543,z,.102,.069,.498)
   m.box(silver,s*.745,.712,z,.026,.032,.148)
  }
 }
 // The steering column tilts towards the driver. Hands live in wheel space.
 const column=group(car,'Column',driverX,.687,-.234)
 column.rotation.x=-.351
 const wheel=group(column,'Steering wheel')
 const w=batch(wheel,soft)
 w.add(new T.TorusGeometry(.171,.016,cuts(16),cuts(88)),rubber)
 w.add(new T.TorusGeometry(.164,.0024,8,88),seam,0,0,.014)
 for(const s of sides){
  w.box(leather,s*.103,-.012,0,.129,.046,.026,0,0,s*.188)
  w.box(leather,s*.056,-.096,0,.046,.124,.024,0,0,s*.456)
  w.box(seam,s*.096,-.01,.016,.043,.027,.009,0,0,s*.188)
  for(let j=-1;j<=1;j++)w.box(rubber,s*.096+.011*j,-.01+.002*j*s,.008+.014,.008,.019,.004)
  d.tube(trim,.012,[[driverX,.714,-.31],[driverX+s*.18,.73,-.325]])
 }
 w.oval(trim,0,-.013,.009,.089,.073,.03)
 lion(w,0,-.006,.042,.611,1)
 w.finish()
 d.tube(trim,.051,[[driverX,.683,-.513],[driverX,.687,-.234]])

 const person=group(car,'Driver')
 const clothes=batch(person,soft),shirt=0x203e58
 clothes.oval(shirt,driverX,.773,.208,.214,.267,.119,.149)
 clothes.oval(white,driverX,.894,.133,.119,.113,.053)
 clothes.tube(trim,.022,[[driverX-.19,.961,.124],[driverX-.038,.817,.065],[driverX+.174,.536,.091]])
 for(const s of sides){
  clothes.oval(0x263346,driverX+s*.107,.526,.053,.101,.092,.227)
  clothes.tube(0x263346,.072,[[driverX+s*.107,.523,-.113],[driverX+s*.093,.305,-.325]])
  clothes.oval(rubber,driverX+s*.09,.313,-.365,.074,.052,.128)
 }
 clothes.finish()
 const head=group(person,'Head',driverX,1.148,.244)
 const h=batch(head,soft)
 h.disk(skin,0,-.149,0,.065,.148,0)
 h.oval(skin,0,0,0,.103,.139,.108)
 h.oval(skin,0,-.055,-.032,.084,.085,.082)
 h.oval(0x261b17,0,.081,.013,.11,.08,.113)
 h.oval(0x261b17,0,.019,.069,.104,.115,.056)
 h.oval(skin,0,-.006,-.111,.016,.029,.021)
 h.tube(0x773b33,.0035,[[-.03,-.054,-.105],[0,-.058,-.111],[.03,-.054,-.105]])
 for(const s of sides){
  h.oval(skin,s*.101,-.008,0,.016,.031,.019)
  h.oval(white,s*.041,.019,-.099,.02,.008,.006)
  h.oval(blue,s*.041,.019,-.105,.007,.008,.003)
  h.tube(0x36211c,.005,[[s*.019,.035,-.106],[s*.049,.041,-.097],[s*.069,.036,-.084]])
 }
 h.finish()
 const arms=[]
 for(const s of sides){
  const grip=group(wheel,'Grip',s*.165,.043,.006)
  const hand=batch(grip,soft)
  hand.oval(skin,0,0,.019,.034,.044,.031)
  hand.oval(skin,-s*.024,.004,.016,.016,.031,.016,0,0,-s*.44)
  for(let i=-1.5;i<2;i++)hand.oval(skin,s*.012,i*.018,-.012,.025,.009,.016,0,0,s*.148,12)
  hand.finish()
  const shoulder=new V(driverX+s*.178,.927,.193)
  const upper=group(person,'Sleeve'),lower=group(person,'Forearm')
  for(const limb of [upper,lower]){
   const l=batch(limb,soft),r=limb===upper?.069:.045
   l.oval(limb===upper?shirt:skin,0,.5,0,r,.615,r)
   l.finish()
  }
  const wrist=new V(),elbow=new V(),axis=new V(0,1,0),dir=new V()
  function pose(limb,a,b){
   limb.position.copy(a);dir.subVectors(b,a)
   limb.scale.y=dir.length();limb.quaternion.setFromUnitVectors(axis,dir.normalize())
  }
  arms.push(()=>{
   wrist.set(0,0,.035).applyMatrix4(grip.matrix).applyMatrix4(wheel.matrix).applyMatrix4(column.matrix)
   elbow.copy(wrist).lerp(shoulder,.56)
   elbow.y-=.162;elbow.x+=s*.064;elbow.z+=.048
   pose(upper,shoulder,elbow);pose(lower,elbow,wrist)
  })
  grip.updateMatrix()
 }
 column.updateMatrix()
 for(const part of [b,d,m,light,brake,glass,marks])part.finish()
 function update({time=0,dt=0,speed=0,steer=0,first=false,night=0,bank=0}={}){
  roll(dt,speed,steer)
  wheel.rotation.z=steer*1.08
  wheel.updateMatrix()
  for(const move of arms)move()
  head.visible=!first
  head.rotation.y=steer*.321+.027*sin(time*1.63)
  head.rotation.z=.049*steer+.08*bank
  head.position.y=1.148+.004*sin(time*2.7)
  const kph=abs(speed)*3.6
  needles[0].rotation.z=.15
  needles[1].rotation.z=2.36-4.72*clamp((.9+Math.min(kph,37)*.102+(kph>37?1.28*sin(kph*.19):0))/8)
  needles[2].rotation.z=2.36-4.72*clamp(kph/240)
  needles[3].rotation.z=-1.05
  lamps.emissiveIntensity=.08+night*1.42
  tail.emissiveIntensity=.14+night*.78
  dialMat.emissiveIntensity=.16+night*.94
 }
 update()
 return {body,update,eye}
}

import * as T from './three.module.min.js'
import {sculpt} from './sculpt.js?v=2721'
import {hull,skin} from './hull.js?v=1'

// Single-seat Su-27 in flight. Dimensions in metres, nose along -Z.
export const pilotEye=[0,1.24,-5.27]
const white=0xe9ebe7,pale=0xa3c4d6,mid=0x6f9db9,deep=0x3f6883,belly=0x9dbccd,edge=0x587084,ink=0x141b22,
 metal=0x8f979e,dark=0x2e353c,red=0xc9282a
const {cos,sin,PI,abs,min,max}=Math

// Proportions and markings follow air-to-air photographs of Russian Su-27s.
export function su27({root,add,rod,oval,joint}){
 const {loft,tube}=sculpt({add}),shade=new T.Color(),coat=new T.Color()
 const blend=(base,...layers)=>{
  shade.set(base)
  for(const [colour,d,soft=.09] of layers)shade.lerp(coat.set(colour),min(1,max(0,.5+d/soft)))
  return shade
 }
 function panel(parent,color,...points){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
  g.computeVertexNormals()
  add(parent,g,color,0,0,0)
 }
 // Broad three-tone camouflage with soft sprayed borders. It is slightly
 // different on the two sides, as on the real aircraft.
 function camouflage(x,y,z){
  const a=sin(z*.78+x*.52+.6)+.75*sin(z*.41-x*.93+2.1)+.35*sin(z*1.7+x*1.1)
  const b=sin(z*.63-x*.74+4)+.7*sin(z*.36+x*1.02+.9)+.3*sin(z*1.9-x*.7)
  return blend(pale,[mid,a-.45,.3],[deep,b-.95,.3])
 }
 const stain=(x,y,z)=>.5+.5*sin(z*3.1+x*5)*sin(x*7.3-z*1.3)
 // The radome dips below the cockpit. The shoulders broaden into the wing roots.
 const body=hull([
  [-10.62,.025,-.355,-.305,-.33,2,2],[-10.32,.16,-.46,-.12,-.29,2,2],[-9.73,.35,-.56,.14,-.21,2,2],[-9.12,.5,-.62,.36,-.13,2,2],
  [-8.36,.63,-.69,.55,-.08,2,2.1],[-7.6,.72,-.71,.69,-.03,2,2.1],[-6.88,.76,-.72,.79,.0,2,2.2],[-6.08,.79,-.74,.87,.0,2,2.3],
  [-5.18,.81,-.75,.93,.02,2,2.4],[-4.26,.83,-.7,.95,.04,2,2.5],[-3.45,.87,-.58,.93,.07,2,2.6],[-2.7,1.05,-.5,.86,.08,1.8,2.6],
  [-1.7,1.42,-.48,.78,.08,1.7,2.8],[-.4,1.83,-.46,.67,.07,1.7,3],[1.2,2.14,-.41,.57,.05,1.8,3],[3.1,2.15,-.38,.49,.04,1.9,3],
  [4.65,2.03,-.38,.45,.03,1.9,3],[5.95,1.8,-.32,.4,.03,2,2.8],[6.7,1.25,-.29,.33,.02,2,2.4],[7.4,.72,-.28,.31,.01,2,2],
  [8.2,.52,-.26,.28,.01,2,2],[9.2,.38,-.2,.23,.02,2,2],[10,.27,-.15,.19,.02,2,2],[10.4,.17,-.11,.15,.02,2,2],[10.55,.03,-.01,.05,.02,2,2]
 ])
 body.draw(add,root,(x,y,z)=>{
  if(z<-8.3)return blend(z<-8.42?0xdfe0da:camouflage(x,y,z),[edge,.018-abs(z+8.34),.03],[0xc4c7c3,stain(x,y,z)-1.1,.6])
  const under=y+.12+.1*sin(z*.8)
  return blend(camouflage(x,y,z),[belly,-under,.12],[white,z-10.12,.06])
 },230,88)
 // Pitot boom with its small vanes, then static ports beneath the cockpit.
 rod(root,metal,[0,-.33,-10.6],[0,-.4,-11.05],.034,.022);rod(root,metal,[0,-.4,-11.05],[0,-.42,-11.35],.013,.007)
 for(const s of [-1,1]){
  rod(root,metal,[s*.012,-.385,-10.93],[s*.1,-.39,-10.97],.007)
  rod(root,metal,[s*.73,-.02,-7.75],[s*.86,-.02,-7.98],.016,.01)
 }
 // Panel joins follow the skin around the forward fuselage and the spine.
 const seam=(z,from=-2.1,to=2.1,r=.006)=>{
  const row=body.row(z)
  tube(root,edge,Array.from({length:21},(_,i)=>{const p=body.ring(row,from+(to-from)*i/20);return [p[0]*1.002,p[1]+.002,z]}),r,40,4)
 }
 for(const z of [-7.62,-6.98,-3.3])seam(z)
 for(const z of [-2.2,-.9,.7,2.3,3.9,5.4])seam(z,-1.05,1.05,.007)
 for(const s of [-1,1])for(let i=0;i<2;i++){
  tube(root,edge,Array.from({length:15},(_,k)=>{const z=-2.9+k*.58,p=body.ring(body.row(z),s*(.3+.33*i));return [p[0],p[1]+.004,z]}),.0055,42,4)
 }
 // Dorsal spine between the canopy and the tail boom.
 const spine=hull([[-3.95,.1,.6,.95,.75,2,2],[-3.2,.33,.6,1.12,.8,2,2],[-2.2,.36,.5,1.06,.72,2,2],[-.6,.36,.4,.9,.6,2,2],[1.4,.33,.3,.75,.5,2,2],[3.6,.28,.2,.6,.4,2,2],[5.6,.2,.15,.47,.3,2,2],[6.8,.04,.1,.33,.2,2,2]])
 spine.draw(add,root,camouflage,80,36)
 // Bubble canopy, sill, arch, seat, pilot and the search-and-track ball.
 const bubble=hull([[-7.05,.06,.7,.76,.71,2,2],[-6.72,.27,.6,1.03,.7,2,2],[-6.2,.43,.6,1.37,.7,2,2],[-5.75,.49,.6,1.55,.7,2,2],[-5.3,.52,.6,1.61,.7,2,2],
  [-4.8,.52,.6,1.56,.7,2,2],[-4.3,.47,.6,1.38,.7,2,2],[-3.8,.38,.6,1.13,.7,2,2],[-3.4,.2,.6,.92,.7,2,2]])
 const glazing=joint(root,0,0,0)
 glazing.userData.glass=true
 const rows=[]
 for(let i=0;i<=44;i++){
  const row=bubble.row(-7.03+3.61*i/44)
  rows.push(Array.from({length:33},(_,j)=>bubble.ring(row,-PI/2+PI*j/32)))
 }
 skin(add,glazing,rows,(x,y,z)=>blend(0x3a4e59,[0x27414f,y-1.2,.6]))
 for(const s of [-1,1])tube(root,deep,Array.from({length:23},(_,i)=>{const p=bubble.ring(bubble.row(-7+3.55*i/22),s*PI/2);return [p[0]*1.01,p[1],p[2]]}),.03,66,7)
 for(const [z,r] of [[-6.18,.026],[-4.02,.02]])tube(root,z<-5?mid:deep,Array.from({length:25},(_,i)=>bubble.ring(bubble.row(z),-PI/2+PI*i/24)),r,48,7)
 oval(root,ink,0,.74,-5.3,.46,.08,1.35)
 loft(root,ink,[[0,.7,-6.62,.12,.06],[0,.86,-6.45,.3,.12],[0,.92,-6.12,.35,.17],[0,.84,-5.95,.33,.1]],20,3)
 loft(root,dark,[[0,.72,-4.95,.23,.12],[0,1.02,-4.78,.24,.11],[0,1.28,-4.68,.17,.09],[0,1.4,-4.67,.12,.05]],20,4)
 rod(root,0xb23a2c,[-.13,1.31,-4.76],[.13,1.31,-4.76],.028)
 loft(root,0x4d5b45,[[0,.75,-5.05,.21,.14],[0,.92,-5.03,.23,.14],[0,1.05,-5.0,.2,.12],[0,1.12,-5.02,.08,.08]],20,3)
 oval(root,white,0,1.26,-5.06,.155,.17,.18);oval(root,ink,0,1.27,-5.16,.135,.095,.115);oval(root,dark,0,1.16,-5.19,.07,.075,.08)
 tube(root,dark,[[0,1.13,-5.26],[-.07,1.0,-5.3],[-.2,.88,-5.12]],.026,12,7)
 for(const s of [-1,1])loft(root,0x4d5b45,[[s*.2,1.02,-5.02,.07,.07],[s*.29,.89,-5.13,.06,.06],[s*.24,.83,-5.36,.05,.05]],12,3)
 oval(root,edge,.0,.79,-7.13,.125,.1,.17);oval(root,0x152b36,.0,.845,-7.17,.092,.092,.1)
 const surfaces=[]
 // Smooth airfoil through span stations: x, y, leading and trailing z, thickness.
 function wing(parent,sections,tint,s,steps=5){
  const n=sections.length*steps
  skin(add,parent,Array.from({length:n+1},(_,i)=>{
   const f=min(.999999,i/n)*(sections.length-1),k=Math.floor(f),u=f-k
   const [x,y,front,back,t]=sections[k].map((v,q)=>v+(sections[k+1][q]-v)*u)
   return Array.from({length:41},(_,j)=>{
    const a=2*PI*j/40,c=(1+cos(a))/2,h=sin(a)*(1.9*Math.sqrt(max(0,c))*(1-c)+.1*c*(1-c))
    return [s*x,y+t*h*1.25,front+(back-front)*c]
   })
  }),tint,true)
 }
 const line=(parent,colour,r,...points)=>{for(let i=1;i<points.length;i++)rod(parent,colour,points[i-1],points[i],r)}
 for(const s of [-1,1]){
  const P=(x,y,z)=>[s*x,y,z]
  // Red star with a white and red outline.
  function star(point,radius,cuts=1){
   const flat=(color,a,b,c)=>{
    const at=(i,j)=>a.map((v,q)=>v+(b[q]-v)*i/cuts+(c[q]-v)*j/cuts)
    for(let i=0;i<cuts;i++)for(let j=0;j<cuts-i;j++){
     const list=[[at(i,j),at(i+1,j),at(i,j+1)]]
     if(i+j<cuts-1)list.push([at(i+1,j),at(i+1,j+1),at(i,j+1)])
     for(const t of list)panel(root,color,...t.map(p=>point(...p)))
    }
   }
   for(const [size,color,offset] of [[radius,red,0],[radius*.9,white,.006],[radius*.76,red,.012]]){
    const v=Array.from({length:10},(_,i)=>{
     const a=i*PI/5,r=size*(i%2?.4:1)
     return [r*sin(a),r*cos(a),offset]
    })
    for(let i=0;i<10;i++)flat(color,[0,0,offset],v[i],v[(i+1)%10])
   }
  }
  // Board number 27 seated on the skin beside the cockpit.
  const number=[
   [[0,.86],[.1,1],[.45,1],[.55,.86],[.55,.62],[0,0],[.57,0]],
   [[0,1],[.57,1],[.2,0]]
  ]
  for(const [i,lines] of number.entries())for(const [colour,r,lift] of [[white,.046,.0],[red,.03,.022]]){
   const points=lines.map(([u,v])=>{
    const y=-.2+v*.53,z=-6.62+s*(.41-i*.48-u*.5)
    return P(body.side(y,z)+lift,y,z)
   })
   line(root,colour,r,...points)
   for(const p of points)oval(root,colour,...p,r,r,r)
  }
  // The curved leading edges of the root extensions run into the swept wings.
  const paint=(x,y,z)=>y<.1-.02*abs(x)-.006?blend(belly):camouflage(x,y,z)
  wing(root,[
   [.6,.14,-5.5,4.9,.3],[.8,.14,-5.2,4.9,.3],[1.05,.13,-4.62,4.86,.28],[1.4,.11,-3.85,4.8,.26],[1.85,.09,-2.9,4.72,.23],
   [2.3,.08,-1.92,4.6,.2],[2.75,.07,-1.12,4.52,.18],[3.15,.06,-.75,4.45,.165],[4.04,.03,.06,4.31,.145],[4.96,.01,.91,4.18,.125],
   [5.9,-.01,1.78,4.05,.105],[6.65,-.03,2.46,3.93,.085],[7.25,-.05,3.03,3.84,.065]
  ],paint,s,8)
  // Slat line, flaperon gaps, skin joins and fuel caps.
  const over=(x,z)=>{
   const t=(x-3.15)/4.1,front=-.75+3.78*t,back=4.45-.61*t,c=(z-front)/(back-front),y=.06-.11*t,th=.165-.1*t
   return P(x,y+th*1.25*Math.sqrt(max(0,4*c*(1-c)))*(1.9*Math.sqrt(max(0,c))*(1-c)+.1*c*(1-c))/(2*Math.sqrt(max(1e-6,c*(1-c))))+.004,z)
  }
  line(root,edge,.007,...Array.from({length:12},(_,i)=>{const x=3.2+i*.36;return over(x,-.75+3.78*(x-3.15)/4.1+.5-.02*i)}))
  for(const x of [3.4,4.3,5.35,6.4]){
   const front=-.75+3.78*(x-3.15)/4.1,back=4.45-.61*(x-3.15)/4.1
   line(root,edge,.006,...Array.from({length:12},(_,i)=>over(x,front+.12+(back-front-.4)*i/11)))
  }
  star((u,v,d)=>{const x=5.6+u,z=2.9-v,p=over(x,z);return [p[0],p[1]+.02+d,p[2]]},.5,3)
  star((u,v,d)=>P(5.45+u,-.15-d+.012*u,2.75-v),.5)
  wing(root,[[2.56,.07,4.42,5.17,.055],[4.76,.015,4.1,4.87,.046]],(x,y,z)=>y<.03?blend(belly):camouflage(x,y,z),s,3)
  const aileron=joint(root,0,0,4.12)
  wing(aileron,[[4.8,.015,.0,.73,.055],[7.22,-.05,-.32,.4,.042]],(x,y,z)=>y<-.02?blend(belly):camouflage(x,y,z+4.12),s,3)
  // Wingtip rail, pylons and air-to-air missiles.
  loft(root,edge,[P(7.26,-.05,2.62).concat(.03,.04),P(7.26,-.05,2.9).concat(.065,.07),P(7.26,-.05,4.5).concat(.06,.07),P(7.26,-.05,4.85).concat(.03,.04)],14,3)
  function missile(x,y,z,length,r,span,nose){
   const at=(u,w)=>[s*x,y,z+u*length,w,w]
   loft(root,white,[at(0,.004),at(.02,r*.45),at(.055,r*.82),at(.1,r),at(.55,r),at(.985,r),at(1,r*.8)],18,3)
   loft(root,nose,[at(-.004,.003),at(.02,r*.47),at(.052,r*.83)],18,3)
   rod(root,dark,[s*x,y,z+length*.995],[s*x,y,z+length*1.003],r*.72)
   for(const [u,color] of [[.33,0x2f3337],[.72,0x8c2a26]])rod(root,color,[s*x,y,z+u*length],[s*x,y,z+u*length+.035],r*1.015)
   for(let i=0;i<4;i++){
    const a=PI/4+i*PI/2,c=cos(a),q=sin(a)
    const f=(k,l,o)=>[s*x+c*(r+o),y+q*(r+o),z+(k+l)*length]
    for(const [k,l,o] of [[.2,.07,span*.62],[.84,.13,span]]){
     const v=[f(k,0,-.01),f(k,l*.62,o),f(k,l,o),f(k,l,-.01)]
     panel(root,0xd2d6d6,v[0],v[1],v[2],v[0],v[2],v[3])
    }
   }
  }
  const pylon=(x,top,bottom,a,b)=>loft(root,belly,[[s*x,top,(a+b)/2,.045,(b-a)/2],[s*x,(top+bottom)/2,(a+b)/2,.04,(b-a)/2-.05],[s*x,bottom,(a+b)/2,.05,(b-a)/2-.02]],14,3)
  pylon(5.75,-.06,-.31,1.9,3.5);missile(5.75,-.41,1.25,2.9,.085,.17,0x40484d)
  pylon(4.25,-.05,-.36,.7,2.9);missile(4.25,-.49,-.25,4.05,.115,.3,0xc9ccc8)
  oval(root,s>0?0x20d790:0xff3b30,s*7.29,-.03,2.98,.045,.05,.09)
  // Intake with a raked lip, splitter gap and a dark duct.
  const x=s*1.44
  const station=(z,w,low,high,k)=>[z,w,low,high,(low+high)/2,k,k]
  const nacelle=hull([station(-1.95,.72,-1.4,-.42,6),station(-1.2,.75,-1.45,-.34,6),station(-.2,.79,-1.5,-.2,5),station(1.1,.83,-1.52,.04,4),
   station(2.7,.86,-1.5,.24,3.2),station(4.2,.86,-1.41,.42,2.7),station(5.5,.84,-1.33,.44,2.3),station(6.2,.815,-1.25,.4,2),station(6.32,.8,-1.225,.38,2)])
  const shape=[]
  for(let i=0;i<=70;i++){
   const row=nacelle.row(-1.95+8.25*(i/70)**1.1)
   // Rake the mouth forward at the top.
   const rake=max(0,1-i/10)
   shape.push(Array.from({length:53},(_,j)=>{const p=nacelle.ring(row,2*PI*j/52);return [x+p[0],p[1],p[2]-rake*.62*(p[1]+1.4)]}))
  }
  skin(add,root,shape,(px,y,z)=>blend(belly,[mid,sin(z*.9+px)-.75+.4*(y+.7),.4],[0x707f88,z-5.6,.5]),true)
  const mouth=(w,h,d)=>Array.from({length:53},(_,j)=>{const p=nacelle.ring(nacelle.row(-1.95),2*PI*j/52);return [x+p[0]*w,-.91+(p[1]+.91)*h,-1.95-.62*(p[1]+1.4)+d]})
  skin(add,root,[mouth(1,1,0),mouth(.965,.955,-.015),mouth(.93,.91,.03),mouth(.9,.87,.8),mouth(.02,.02,1.3)],(px,y,z)=>blend(0x59656d,[ink,z+2.15-(y+.9)*-.62,.5]),true)
  tube(root,metal,mouth(.985,.98,-.005),.018,90,6)
  panel(root,0x46525a,P(.77,-.5,-2.42),P(2.1,-.5,-2.42),P(2.1,-.72,-1.5),P(.77,-.5,-2.42),P(2.1,-.72,-1.5),P(.77,-.72,-1.5))
  for(let j=0;j<7;j++)rod(root,dark,P(.95,-1.505,-.35+j*.1),P(1.93,-1.505,-.35+j*.1),.012)
  for(const z of [.9,2.4,3.8,5.1]){
   const row=nacelle.row(z)
   tube(root,edge,Array.from({length:23},(_,i)=>{const p=nacelle.ring(row,PI/2+.1+(PI-.2)*i/22);return [x+p[0]*1.003,p[1]-.002,z]}),.006,44,4)
  }
  // Bare metal bands lead to interlocking convergent-divergent petals.
  const centre=-.42
  const pipe=(list,tint,n=73)=>skin(add,root,list.map(([z,r])=>Array.from({length:n},(_,j)=>{const a=2*PI*j/(n-1);return [x+r*sin(a),centre+r*cos(a),z]})),tint,true)
  pipe([[6.28,.79],[6.5,.785],[6.52,.77],[6.86,.765],[6.88,.755],[7.2,.75],[7.22,.735],[7.5,.72]],(px,y,z)=>blend(0x6e6d69,[0x86796a,.1-abs(z-6.7),.2],[0x4f4e50,.1-abs(z-7.05),.2]))
  for(let j=0;j<32;j++){
   const a=j*PI/16,b=PI/32*.86,q=(r,t,z)=>[x+r*sin(a+t),centre+r*cos(a+t),z]
   const petal=[[7.48,.722,1],[7.8,.7,1],[8.15,.65,.95],[8.48,.59,.9]].map(([z,r,w])=>[-1,-.5,0,.5,1].map(k=>q(r+.012*(1-k*k),k*b*w,z)))
   skin(add,root,petal,(px,y,z)=>blend(j%2?0x4a4644:0x5d5650,[0x776453,.12-abs(z-7.95),.3],[0x2d2c2d,z-8.36,.2]))
   rod(root,dark,q(.712,PI/32,7.5),q(.585,PI/32,8.47),.011,.008)
  }
  pipe([[8.48,.575],[8.3,.55],[7.9,.47],[7.55,.43],[7.1,.5],[6.8,.5]],(px,y,z)=>blend(0x322f2e,[0x54402f,7.9-z,.8]),49)
  pipe([[6.8,.5],[6.81,.3],[6.79,.24],[6.7,.02]],0x3a2a22,33)
  for(const r of [.18,.33,.44])add(root,new T.TorusGeometry(r,.016,6,32),0x7c5a42,x,centre,6.86)
  // Fixed fin with a pale dielectric cap, rudder and air scoop.
  function fin(sections,tint,parent=root,offset=1.81,steps=5){
   const n=(sections.length-1)*steps
   skin(add,parent,Array.from({length:n+1},(_,i)=>{
    const f=min(n-1e-6,i)/steps,k=Math.floor(f),u=f-k
    const [y,front,back,t]=sections[k].map((v,q)=>v+(sections[k+1][q]-v)*u)
    return Array.from({length:33},(_,j)=>{
     const a=2*PI*j/32,c=(1+cos(a))/2
     return [s*offset+t*sin(a)*(1.9*Math.sqrt(c)*(1-c)+.35*c*(1-c)+.03),y,front+(back-front)*c]
    })
   }),tint,true)
  }
  fin([[.18,2.75,6.5,.1],[.5,3.08,6.5,.095],[3.35,5.58,6.72,.065],[3.38,5.61,7.6,.062],[4.2,6.14,7.6,.045],[4.32,6.28,7.57,.03],[4.36,6.42,7.5,.008]],(px,y,z)=>
   blend(camouflage(px*0+y*1.4,y,z*1.1+2).getHex(),[white,min(y-3.42,9),.05],[edge,.012-abs(y-3.41),.03]))
  star((u,v,d)=>P(1.81+.087+d-.012*v,2.5+v,5.62+u),.46);star((u,v,d)=>P(1.81-.087-d+.012*v,2.5+v,5.62+u),.46)
  const rudder=joint(root,s*1.81,0,6.49)
  fin([[.25,-.02,1.08,.05],[3.33,.2,1.09,.038]],(px,y,z)=>camouflage(y*1.4,y,(z+6.49)*1.1+2),rudder,0,8)
  loft(root,deep,[P(1.81,.36,5.05).concat(.05,.05),P(1.81,.36,5.5).concat(.19,.2),P(1.81,.35,6.8).concat(.21,.2),P(1.81,.33,7.62).concat(.1,.11),P(1.81,.33,7.72).concat(.03,.03)],20,4)
  // Ventral strake beneath the outer nacelle edge.
  const strake=[P(2.24,-.68,4.86),P(2.29,-1.56,6.74),P(2.27,-1.56,7.56),P(2.24,-.5,7.6)]
  for(const q of [-.022,.022]){const v=strake.map(p=>[p[0]+q,p[1],p[2]]);panel(root,mid,v[0],v[1],v[2],v[0],v[2],v[3])}
  line(root,edge,.024,...strake)
  // All-moving tailplanes, with the pivot on the outer shoulder.
  const tail=joint(root,s*2.12,0,6.65)
  wing(tail,[[0,.04,-1.9,2.1,.13],[1.22,.01,-.88,1.96,.095],[2.7,-.028,.39,1.76,.05],[2.86,-.03,.62,1.74,.03]],(px,y,z)=>y<0?blend(belly):camouflage(px+s*2,y,z+6.65),s,6)
  line(tail,edge,.007,[s*.35,.15,-1.1],[s*.35,.13,1.7]);line(tail,edge,.007,[s*1.6,.09,-.2],[s*1.6,.06,1.65])
  surfaces.push({s,tail,aileron,rudder})
 }
 // Semi-active missiles in tandem along the tunnel between the engines.
 for(const z of [-1.55,2.75]){
  loft(root,white,[[0,-.72,z,.004,.004],[0,-.72,z+.2,.07,.07],[0,-.72,z+.5,.115,.115],[0,-.72,z+2,.115,.115],[0,-.72,z+3.9,.115,.115],[0,-.72,z+3.95,.09,.09]],18,4)
  loft(root,0xc9ccc8,[[0,-.72,z-.02,.004,.004],[0,-.72,z+.2,.073,.073],[0,-.72,z+.42,.108,.108]],18,3)
  loft(root,belly,[[0,-.42,z+2,.07,.8],[0,-.6,z+2,.06,.7]],12,2)
  for(let i=0;i<4;i++){
   const a=PI/4+i*PI/2,q=(r,k)=>[r*cos(a),-.72+r*sin(a),z+k]
   for(const [k,l,o] of [[1.15,.42,.36],[3.35,.5,.3]]){const v=[q(.1,k),q(o,k+l*.55),q(o,k+l),q(.1,k+l*.8)];panel(root,0xd2d6d6,v[0],v[1],v[2],v[0],v[2],v[3])}
  }
 }
 // Blade antenna and anti-collision light.
 loft(root,edge,[[0,.92,-.5,.012,.14],[0,1.16,-.34,.008,.06]],10,3)
 oval(root,0xe83a2c,0,.79,1.6,.05,.05,.09)
 for(const s of [-1,1])for(let i=0;i<8;i++)rod(root,dark,[s*.27,.23+.02*(i%2),8.35+i*.13],[s*.33,.2,8.35+i*.13],.026)
 // The exhaust stays attached to the nozzles as the aircraft banks.
 const geometry=new T.ConeGeometry(.49,1,16,1,true)
 geometry.rotateX(Math.PI/2)
 geometry.translate(0,0,.5)
 const positions=geometry.attributes.position
 const colors=[]
 for(let i=0;i<positions.count;i++){
  const t=positions.getZ(i)
  colors.push(1,.78-.46*t,.48-.3*t,1-t)
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4))
 const material=new T.MeshBasicMaterial({
  vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false
 })
 const plumes=[-1.44,1.44].map(x=>{
  const plume=new T.Mesh(geometry,material)
  plume.position.set(x,-.42,8.48)
  plume.visible=false
  root.add(plume)
  return plume
 })
 let wheels
 function landingGear(){
  const tire=new T.CylinderGeometry(.38,.38,.3,18).rotateZ(PI/2)
  const rubber=new T.MeshLambertMaterial({color:0x171b20})
  const steel=new T.MeshLambertMaterial({color:metal})
  const strut=new T.CylinderGeometry(.105,.105,1.75,10)
  const hub=new T.CylinderGeometry(.18,.18,.32,12).rotateZ(PI/2)
  return [[0,-6.3],[-2.12,1.35],[2.12,1.35]].map(([x,z])=>{
   const leg=joint(root,x,-.49,z)
   const wheel=new T.Mesh(tire,rubber)
   const piston=new T.Mesh(strut,steel)
   wheel.position.y=-1.75
   piston.position.y=-.875
   wheel.add(new T.Mesh(hub,steel))
   leg.add(piston,wheel)
   return {leg,wheel}
  })
 }
 return (dt,turn,phase,climb,travel,speed=0,gear=0)=>{
  if(gear&&!wheels)wheels=landingGear()
  if(wheels)for(const {leg,wheel} of wheels){
   leg.visible=gear>0
   leg.scale.y=gear
   wheel.rotation.x-=travel/.38
  }
  const thrust=T.MathUtils.smoothstep(speed,300,1235)
  material.opacity=.68*thrust
  for(const plume of plumes){
   plume.visible=thrust>0
   plume.scale.z=1+thrust*(4+.22*Math.sin(phase*.47))
  }
  for(const {s,tail,aileron,rudder} of surfaces){
   tail.rotation.x=climb*.45+s*turn*.14
   aileron.rotation.x=s*turn*.24
   rudder.rotation.y=turn*.16
  }
 }
}

import * as T from './three.module.min.js'
import {sculpt} from './sculpt.js?v=2721'
import {hull,skin,pane,spline} from './hull.js?v=1'

const {sin,cos,abs,min,max,PI,hypot}=Math
// Dimensions in metres, measured from the main rotor axis. The model faces
// -Z. Proportions, the three-point gear with a tail wheel, the ducted tail
// rotor and the red, white and navy livery follow photographs of board 623.
export function ka62({root,box,oval,joint,rod,add}){
 const {loft,tube}=sculpt({add})
 const white=0xf2f3f1,navy=0x13233f,red=0xd3262b,steel=0x9aa3ab,dark=0x1a1f26,black=0x0c0f13,seal=0x23282f
 const shade=new T.Color(),coat=new T.Color()
 function mix(base,...layers){
  shade.set(base)
  for(const [colour,d] of layers)shade.lerp(coat.set(colour),min(1,max(0,.5+d/.045)))
  return shade
 }
 const glazing=joint(root,0,0,0)
 glazing.userData.surface=new T.MeshStandardMaterial({vertexColors:true,roughness:.09,metalness:.35})
 // z, half-width, keel, roof, widest height and the squareness of each half.
 const fuselage=hull([
  [-4.66,.04,-.7,-.62,-.66,2,2],[-4.56,.2,-.8,-.5,-.66,2,2],[-4.2,.47,-.95,-.24,-.62,2.1,2.1],[-3.7,.7,-1.06,.05,-.55,2.15,2.3],
  [-3.1,.87,-1.13,.42,-.45,2.2,2.6],[-2.5,.97,-1.16,.84,-.32,2.35,2.9],[-1.95,1.01,-1.17,1.1,-.22,2.7,3.1],[-1.3,1.02,-1.17,1.19,-.18,3.1,3.2],
  [0,1.02,-1.17,1.21,-.18,3.2,3.2],[1.3,1.02,-1.15,1.2,-.16,3.2,3.1],[2.15,.96,-1.04,1.15,-.08,3,2.8],[2.95,.81,-.76,1.08,.08,2.7,2.5],
  [3.8,.6,-.36,1.0,.28,2.4,2.3],[4.8,.41,.02,.95,.46,2.2,2.2],[6.1,.29,.29,.94,.61,2.1,2.1],[7.3,.22,.43,1.0,.7,2,2],[7.9,.17,.5,1.05,.77,2,2]
 ])
 const curve=z=>z<-1.4?-.62+.05*(z+1.4):spline([[-.62],[-.5],[-.2],[.22],[.44],[.55]],(z+1.4)/9.3)[0]
 fuselage.draw(add,root,(x,y,z)=>{
  const d=y-curve(z)
  // Signed distances to the paint edges, feathered over one mesh cell.
  const nose=min(-3.42-z+.12*(y+.5),y+.86+.18*(z+4.6))
  const roof=max(z-1.72,y-.98-.03*z,min(-1.6-z,y-.2),(y-1.62+1.02*(z-1.05))*.7)
  return mix(white,[navy,-.36-d],[navy,min(roof,d)],[red,.075-abs(d-.075)],[black,nose])
 },260,144)
 // Seats a window or a door on the curved side of the cabin.
 const onSide=(s,lift)=>(z,y)=>[s*(fuselage.side(y,z)+lift),y,z]
 // Two-piece windscreen. Its plane follows the crown of the nose.
 const crown=(s,lift)=>(a,z)=>{
  const [x,y]=fuselage.ring(fuselage.row(z),s*a),m=fuselage.row(z)[4],l=hypot(x,y-m)||1
  return [x*(1+lift/l),m+(y-m)*(1+lift/l),z-lift*.5]
 }
 const windscreen=[[.045,-3.32],[.98,-2.98],[.86,-2.05],[.045,-1.84]]
 const grow=(list,k)=>{
  const c=list.reduce((q,p)=>[q[0]+p[0]/4,q[1]+p[1]/4],[0,0])
  return list.map(p=>[p[0]+Math.sign(p[0]-c[0])*k,p[1]+Math.sign(p[1]-c[1])*k])
 }
 for(const s of [-1,1]){
  pane(add,root,crown(s,.006),grow(windscreen,.04),seal,{round:.16,n:16})
  pane(add,glazing,crown(s,.013),windscreen,0x16222d,{round:.16,n:16})
  // Lower chin window beside the pilots' feet.
  const chin=[[-3.62,-.72],[-3.02,-.8],[-2.98,-.5],[-3.45,-.42]]
  pane(add,root,onSide(s,.005),grow(chin,.035),seal,{round:.3})
  pane(add,glazing,onSide(s,.012),chin,0x22323f,{round:.3})
  // Crew door, two cabin doors and four side windows in pale frames.
  const windows=[[[-2.92,-.2],[-1.98,-.2],[-1.86,.66],[-2.4,.6]],[[-1.62,-.06],[-1.13,-.06],[-1.13,.7],[-1.62,.7]],
   [[-.92,-.06],[-.2,-.06],[-.2,.7],[-.92,.7]],[[.02,-.06],[.74,-.06],[.74,.7],[.02,.7]],[[.98,-.06],[1.62,-.06],[1.5,.7],[.98,.7]]]
  for(const w of windows){
   pane(add,root,onSide(s,.005),grow(w,.075),0xd9dcdc,{round:.3,n:16})
   pane(add,root,onSide(s,.009),grow(w,.035),seal,{round:.28,n:16})
   pane(add,glazing,onSide(s,.015),w,0x18242e,{round:.26,n:16})
  }
  const seam=(points,r=.007,c=dark)=>{
   const path=[]
   for(let i=1;i<points.length;i++)for(let k=0;k<8;k++){
    const u=k/8,[a,b]=points[i-1],[c2,d]=points[i]
    path.push(onSide(s,.003)(a+(c2-a)*u,b+(d-b)*u))
   }
   path.push(onSide(s,.003)(...points.at(-1)))
   tube(root,c,path,r,path.length*2,5)
  }
  seam([[-3.08,-.36],[-2.1,-.92],[-1.76,-.92],[-1.72,.85]]);seam([[-3.08,-.36],[-2.45,.72],[-1.72,.88]])
  seam([[-1.03,.86],[-1.03,-.95],[.86,-.95],[.86,.86],[-1.03,.86]])
  seam([[-1.05,-.3],[2.35,-.3]],.013,steel);seam([[-1.05,.9],[2.1,.9]],.016,steel)
  for(const z of [-1.86,-.93])rod(root,steel,onSide(s,.022)(z,-.24),onSide(s,.022)(z+.13,-.24),.016)
  // Rivet lines and access hatches on the tail cone.
  seam([[2.25,.75],[2.25,-.8]],.005);seam([[3.35,.85],[3.35,-.4]],.005);seam([[5.05,.8],[5.05,.15]],.005)
  seam([[2.5,-.15],[3.0,-.08],[3.0,.32],[2.5,.32],[2.5,-.15]],.006)
  // Sponson with the trailing arm of the main gear and a boarding step.
  const pod=hull([[-2.62,.02,-.02,.02,0,2,2],[-2.45,.17,-.12,.1,0,2,2],[-1.95,.29,-.2,.17,0,2.4,2.4],[-1.2,.31,-.21,.18,0,2.6,2.6],[-.45,.25,-.17,.14,0,2.4,2.4],[.15,.12,-.08,.07,0,2,2],[.35,.02,-.01,.01,0,2,2]])
  pod.draw((o,g,...r)=>add(o,g.translate(s*1.0,-.95,0),...r),root,(x,y)=>x*s>0||y>-.1?white:white,40,30)
  const wheelY=-1.84+.33
  rod(root,steel,[s*1.02,-1.03,-1.62],[s*1.13,wheelY+.05,-1.18],.07,.055)
  rod(root,0xd7dbde,[s*1.05,-1.0,-1.05],[s*1.12,wheelY+.16,-1.2],.045)
  rod(root,steel,[s*1.05,-.98,-1.02],[s*1.08,-1.28,-1.12],.068)
  wheel(s*1.24,wheelY,-1.18,.33,.115)
  rod(root,steel,[s*1.08,wheelY,-1.18],[s*1.3,wheelY,-1.18],.04)
  // Hot exhaust stub, intake lip and louvres of each engine.
  rod(root,0x5f5750,[s*.44,1.42,2.02],[s*.68,1.5,2.62],.19,.175)
  add(root,new T.TorusGeometry(.172,.02,8,28).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(s*.24,.08,.6).normalize())),0x82776c,s*.68,1.5,2.62)
  rod(root,black,[s*.66,1.495,2.57],[s*.678,1.499,2.612],.155)
  loft(root,steel,[[s*.5,1.36,-1.05,.2,.16],[s*.5,1.36,-.98,.215,.175],[s*.5,1.36,-.9,.2,.16]],24,3)
  loft(root,black,[[s*.5,1.36,-1.08,.165,.125],[s*.5,1.36,-1.0,.16,.12]],20,2)
  for(let i=0;i<7;i++)box(root,black,s*.716,1.3,.35+i*.1,.03,.13,.045,0,0,-s*.3)
  oval(root,s<0?0xff4438:0x3fdc7a,s*1.31,-.93,-1.7,.03,.035,.07)
 }
 function wheel(x,y,z,r,t){
  add(root,new T.TorusGeometry(r-t*.78,t*.82,14,40).scale(1,1,1.12).rotateY(PI/2),0x15181b,x,y,z)
  for(const s of [-1,1]){
   rod(root,0xcfd4d7,[x,y,z],[x+s*t*.62,y,z],r*.56,r*.5)
   rod(root,steel,[x+s*t*.6,y,z],[x+s*t*.78,y,z],r*.2)
   for(let i=0;i<6;i++){const a=i*PI/3;rod(root,dark,[x+s*t*.6,y+r*.34*cos(a),z+r*.34*sin(a)],[x+s*t*.655,y+r*.34*cos(a),z+r*.34*sin(a)],r*.06)}
  }
 }
 // Engine and gearbox cowling rises smoothly behind the cabin roof.
 const cowl=hull([[-1.72,.1,1.0,1.1,1.04,2,2],[-1.35,.45,.95,1.33,1.08,2.3,2],[-.8,.7,.95,1.58,1.12,2.7,2],[-.1,.74,.95,1.7,1.14,2.8,2],[.7,.74,.95,1.7,1.14,2.8,2],
  [1.5,.7,.92,1.63,1.12,2.6,2],[2.3,.58,.85,1.46,1.08,2.4,2],[3.1,.4,.75,1.2,.98,2.1,2],[3.8,.16,.7,.99,.88,2,2]])
 cowl.draw(add,root,(x,y,z)=>mix(navy,[red,min(.05-abs(y-1.22+.04*z),z+.7)]),130,84)
 for(const z of [-.45,1.28])tube(root,black,Array.from({length:17},(_,i)=>{const p=cowl.ring(cowl.row(z),-1.35+2.7*i/16);return [p[0]*1.003,p[1]+.002,z]}),.0065,48,5)
 // Tail wheel under the rear of the cabin.
 rod(root,steel,[0,-.42,3.55],[0,-1.12,3.72],.075,.06)
 rod(root,0xd7dbde,[0,-1.05,3.7],[0,-1.4,3.8],.045)
 for(const s of [-1,1])rod(root,steel,[s*.1,-1.3,3.78],[s*.1,-1.6,3.88],.028)
 rod(root,steel,[-.11,-1.31,3.78],[.11,-1.31,3.78],.035);rod(root,steel,[-.13,-1.6,3.88],[.13,-1.6,3.88],.03)
 wheel(0,-1.6,3.88,.24,.085)
 // Ducted tail rotor. A lofted shroud blends into the boom and the fin.
 const hub=[0,.98,8.55],open=.62
 const shroud=[]
 for(let i=0;i<=64;i++){
  const a=2*PI*i/64,row=[]
  // Broader at the top, where the fin grows out of the duct.
  const outer=.9+.1*max(0,cos(a))
  for(let j=0;j<=20;j++){
   const b=2*PI*j/20,mid=(open+outer)/2,half=(outer-open)/2
   const r=mid+half*cos(b)*(abs(cos(b))**-.25||1),x=.17*Math.sign(sin(b))*abs(sin(b))**.7
   row.push([x,hub[1]+r*cos(a),hub[2]+r*sin(a)])
  }
  shroud.push(row)
 }
 skin(add,root,shroud,(x,y,z)=>{
  const r=hypot(y-hub[1],z-hub[2])
  return mix(navy,[red,open+.085-r],[dark,open+.02-r])
 },true)
 const tail=joint(root,...hub)
 for(const s of [-1,1])for(let i=0;i<3;i++){
  const a=.5+i*2*PI/3
  if(s>0)loft(root,steel,[[.07,hub[1]+.12*cos(a),hub[2]+.12*sin(a),.03,.014],[.07,hub[1]+.65*cos(a),hub[2]+.65*sin(a),.03,.014]],8,2)
 }
 rod(root,navy,[-.02,...hub.slice(1)],[.15,...hub.slice(1)],.15,.12)
 rod(tail,steel,[-.12,0,0],[-.02,0,0],.11,.14)
 for(let i=0;i<12;i++){
  const a=i*PI/6,rows=Array.from({length:6},(_,k)=>{
   const r=.12+.485*k/5,c=.052+.012*k/5,p=.62-.3*k/5
   return [-1,-.3,.4,1].map((v,j)=>{
    const u=c*v*cos(p),x=-.06+c*v*sin(p)+[0,.008,.006,0][j]
    return [x,r*cos(a)-u*sin(a),r*sin(a)+u*cos(a)]
   })
  })
  skin(add,tail,rows,0x2a3036)
 }
 // Airfoil surface between two or more sections across the span.
 function foil(sections,tint,upright=false,steps=6){
  const fine=Array.from({length:sections.length*steps},(_,i)=>spline(sections,i/(sections.length*steps-1)))
  skin(add,root,fine.map(([p,q,front,back,t])=>Array.from({length:41},(_,j)=>{
   const a=2*PI*j/40,u=(1-cos(a))/2,h=t*sin(a)*(1.35*Math.sqrt(u)*(1-u)*1.6+.08)
   const z=front+(back-front)*u
   return upright?[q+h,p,z]:[p,q+h,z]
  })),tint,true)
 }
 foil([[1.55,0,8.0,9.42,.17],[1.95,0,8.42,9.6,.15],[2.5,0,8.98,9.88,.125],[2.98,0,9.42,10.14,.1],[3.04,0,9.52,10.12,.03]],(x,y,z)=>{
  const d=y-1.55-(z-8.3)*.75
  return mix(navy,[white,min(d-.16,2.7-y)],[red,min(.07-abs(d-.09),2.7-y)])
 },true)
 foil([[-1.38,2.93,9.62,10.02,.075],[-.7,2.93,9.52,10.05,.09],[0,2.93,9.45,10.1,.1],[.7,2.93,9.52,10.05,.09],[1.38,2.93,9.62,10.02,.075]],navy)
 for(const s of [-1,1])foil([[2.74,s*1.39,9.7,10.06,.03],[2.93,s*1.39,9.56,10.08,.045],[3.16,s*1.39,9.74,10.12,.03]],red,true)
 rod(root,steel,[0,.09,8.6],[0,-.22,8.92],.03,.02)
 oval(root,0xff4338,0,3.08,9.86,.045,.06,.09);oval(root,0xff4338,0,1.73,1.1,.06,.06,.09)
 // Pitot heads, blade antennas, wiper arms, belly light.
 for(const s of [-1,1]){
  rod(root,steel,[s*.3,-.72,-4.36],[s*.33,-.76,-4.62],.014,.009)
  rod(root,black,[s*.1,.03,-3.38],[s*.47,.42,-2.88],.013)
 }
 loft(root,white,[[0,1.02,4.3,.012,.1],[0,1.3,4.42,.01,.05]],10,3);loft(root,dark,[[0,-1.15,1.2,.012,.1],[0,-1.4,1.3,.01,.05]],10,3)
 oval(root,dark,0,-1.12,-2.9,.17,.09,.17);oval(glazing,0xf7efc9,0,-1.17,-2.95,.13,.07,.13)
 // Mast, swashplate, pitch links and five swept composite blades.
 rod(root,steel,[0,1.6,0],[0,1.84,0],.17,.11)
 rod(root,dark,[0,1.7,0],[0,1.75,0],.27)
 const rotor=joint(root,0,1.93,0)
 rod(rotor,dark,[0,-.1,0],[0,.06,0],.2,.25);loft(rotor,steel,[[0,.05,0,.24,.24],[0,.12,0,.17,.17],[0,.155,0,.03,.03]],24,4)
 for(let i=0;i<5;i++){
  const spin=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),i*2*PI/5)
  const turned=(o,g,c)=>add(o,g.applyQuaternion(spin),c,0,0,0)
  const local=sculpt({add:turned})
  local.loft(rotor,steel,[[0,-.01,.16,.1,.06],[0,-.005,.42,.075,.045],[0,.0,.72,.085,.034],[0,.0,.95,.13,.026]],14,4)
  local.tube(rotor,dark,[[.15,-.2,.17],[.17,-.02,.3]],.02,4,6)
  const v=[[-.12,.5],[.12,.5]].map(([x,z])=>new T.Vector3(x,.02,z))
  for(const p of v)turned(rotor,new T.CylinderGeometry(.025,.025,.09,8).translate(p.x,p.y,p.z),dark)
  const rows=Array.from({length:30},(_,k)=>{
   const u=k/29,r=.9+5.95*u,tip=max(0,(u-.93)/.07),root2=min(1,u/.09)
   const chord=(.16+.27*root2)*(1-.55*tip**2),sweep=.24*tip**2,droop=-.16*u*u,pitch=.13*(1-u)
   return Array.from({length:13},(_,j)=>{
    const a=2*PI*j/12,c=(1-cos(a))/2,h=.046*sin(a)*(1-.55*c)*(1-.5*tip)
    const x=(c-.3)*chord+sweep
    return [x,droop+h-x*pitch,r]
   })
  })
  skin(turned,rotor,rows,(x,y,z)=>{const r=hypot(x,z);return mix(0x23282e,[0xe9ebeb,r-6.12],[red,.12-abs(r-6.49)])},true)
 }
 return dt=>{rotor.rotation.y+=dt*28;tail.rotation.x-=dt*66}
}

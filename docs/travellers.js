import {motorcyclePlate} from './vehicle-details.js?v=2129'
import {twoWheelRig} from './vehicle-wheels.js?v=2112'
import {su27} from './su27.js?v=2112'
import {quadcopter} from './quadcopter.js?v=1'
import {sculpt} from './sculpt.js?v=2721'
import {figure} from './person.js?v=1'
import {ka62} from './ka62.js?v=2112'
import * as T from './three.module.min.js'

// Metres, facing -Z. Bake rigid parts into one coloured mesh per moving joint.
const rubber=0x202530,chrome=0xc6cdd2,glass=0x284456,blue=0x1556ab,red=0xc03424,
 ivory=0xf5ebce,coat=0xd86a32,denim=0x304665,skin=0xc98962
const up=new T.Vector3(0,1,0),V=(...v)=>new T.Vector3(...v)
import {atv} from './atv.js?v=2751'
import {steed} from './horse.js?v=2112'
import {animals,mammal,woodpecker} from './wildlife.js?v=2112'
export function kit(){
 const root=new T.Group(),parts=new Map()
 const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,side:T.DoubleSide})
 function joint(parent,x,y,z){
  const g=new T.Group()
  g.position.set(x,y,z);parent.add(g);return g
 }
 function add(parent,g,c,x,y,z,rotation){
  if(!parts.has(parent))parts.set(parent,{p:[],n:[],rgb:[]})
  const {p,n,rgb}=parts.get(parent),color=new T.Color(c)
  if(rotation)g.applyQuaternion(rotation)
  g.translate(x,y,z)
  const {position,normal,color:colors}=g.attributes
  for(let i=0;i<(g.index||position).count;i++){
   const j=g.index?g.index.getX(i):i
   p.push(position.getX(j),position.getY(j),position.getZ(j))
   n.push(normal.getX(j),normal.getY(j),normal.getZ(j))
   if(colors)rgb.push(colors.getX(j),colors.getY(j),colors.getZ(j))
   else rgb.push(color.r,color.g,color.b)
  }
  g.dispose()
 }
 const box=(o,c,x,y,z,w,h,d,a=0,b=0,r=0)=>add(o,new T.BoxGeometry(w,h,d),c,x,y,z,new T.Quaternion().setFromEuler(new T.Euler(a,b,r)))
 const oval=(o,c,x,y,z,w,h,d)=>add(o,new T.SphereGeometry(1,16,10).scale(w,h,d),c,x,y,z)
 function rod(o,c,a,b,r,end=r){
  const v=V(...b).sub(V(...a)),m=V(...a).addScaledVector(v,.5)
  add(o,new T.CylinderGeometry(end,r,v.length(),12),c,m.x,m.y,m.z,new T.Quaternion().setFromUnitVectors(up,v.normalize()))
 }
 function finish(){
  for(const [o,{p,n,rgb}] of parts){
   const g=new T.BufferGeometry()
   for(const [key,data] of [['position',p],['normal',n],['color',rgb]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
   const material=o.userData.glass?new T.MeshPhongMaterial({
    vertexColors:true,transparent:true,opacity:.64,shininess:55,specular:0x8daabf,depthWrite:false
   }):o.userData.surface??paint
   o.add(new T.Mesh(g,material))
  }
  return root
 }
 return {root,paint,joint,box,oval,rod,add,finish}
}

// Thin spoke with four sides.
function rodless(a,b,r){
 const v=V(...b).sub(V(...a)),m=V(...a).addScaledVector(v,.5),g=new T.CylinderGeometry(r,r,v.length(),4,1,true)
 return g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())).translate(m.x,m.y,m.z)
}
function street(k,id,geometry,visitor){
 const {root:o,box,oval,rod,joint,add}=k
 const car=id==='niva',walk=id==='walk',motor=id==='moto',wheels=[],legs=[],arms=[]
 const radius=.35
 const rig=geometry&&twoWheelRig(geometry,motor,o,k.paint)
 const seat=rig?(motor?[1.065,.145]:[1.124,.32]):[.98,.18]
 const grip=rig?(motor?[.36,1.18,-.32]:[.35,1.047,-.302]):[.33,.995,-.383]
 if(car){
  box(o,blue,0,.758,0,1.65,.534,3.64)
  box(o,rubber,0,.387,0,1.31,.25,3.23)
  box(o,blue,0,.396,0,1.66,.19,1.47)
  box(o,blue,0,1.038,-1.34,1.58,.065,1.04)
  box(o,glass,0,1.29,.43,1.54,.56,2.26)
  box(o,glass,0,1.29,-.79,1.5,.65,.24,.55)
  box(o,blue,0,1.605,.45,1.57,.1,2.32)
  box(o,chrome,0,1.568,.45,1.61,.028,2.37)
  box(o,rubber,0,.77,-1.83,1.57,.33,.06)
  for(let i=0;i<5;i++)box(o,chrome,0,.65+i*.054,-1.865,.9,.015,.025)
  box(o,chrome,0,.48,-1.9,1.7,.105,.15)
  box(o,chrome,0,.48,1.87,1.7,.105,.15)
  box(o,blue,0,1.27,1.61,1.6,.64,.13,-.31)
  box(o,glass,0,1.29,1.688,1.4,.48,.03,-.31)
  box(o,chrome,0,1.01,1.828,1.56,.022,.03)
  box(o,rubber,0,.963,1.837,.29,.052,.04)
  box(o,chrome,-.44,.918,1.838,.25,.036,.015)
  box(o,rubber,0,.77,1.832,1.47,.05,.04)
  box(o,ivory,0,.68,1.858,.52,.13,.03)
  for(const s of [-1,1]){
   rod(o,blue,[s*.77,1,-1.06],[s*.75,1.59,-.69],.052)
   for(const z of [.43,1.51])box(o,blue,s*.77,1.29,z,.064,.58,.104)
   for(const z of [-1.12,1.12]){
    add(o,new T.TorusGeometry(.376,.038,6,16,Math.PI).rotateZ(-Math.PI/2).rotateY(Math.PI/2),rubber,s*.838,.35,z)
    box(o,rubber,s*.74,.28,z+.38,.21,.29,.04)
   }
   box(o,rubber,s*.833,.741,0,.018,.025,3.52)
   box(o,rubber,s*.83,.731,.43,.015,.54,.016)
   box(o,chrome,s*.83,1,0,.022,.035,3.58)
   box(o,chrome,s*.84,.93,.28,.04,.044,.21)
   box(o,rubber,s*.88,1.14,-.69,.2,.14,.08)
   box(o,red,s*.63,.79,1.84,.28,.17,.05)
   box(o,0xffac23,s*.71,.79,1.87,.105,.15,.02)
   rod(o,chrome,[s*.61,.77,-1.86],[s*.61,.77,-1.9],.144)
   rod(o,ivory,[s*.61,.77,-1.9],[s*.61,.77,-1.91],.118)
   box(o,0xffa32d,s*.61,.982,-1.831,.23,.069,.04)
  }
 }else if(rig&&motor){
  // Enduro guards, lamp, mirrors and the rear light on the original frame.
  const {fork}=rig
  box(fork,rubber,0,-.22,-.235,.254,.201,.104,-.26)
  box(fork,ivory,0,-.211,-.288,.18,.1,.023,-.26)
  box(fork,chrome,0,-.205,-.3,.142,.055,.016,-.26)
  for(const side of [-1,1]){
   rod(fork,rubber,[side*.22,.018,0],[side*.346,.171,.002],.012)
   oval(fork,rubber,side*.355,.193,.005,.071,.048,.021)
   oval(fork,chrome,side*.355,.193,.016,.062,.04,.012)
   rod(fork,chrome,[side*.216,-.018,-.034],[side*.38,-.046,-.092],.009)
   box(o,rubber,side*.148,.39,.049,.149,.054,.102)
   box(o,0xffaa22,side*.136,.93,1.037,.052,.048,.066)
  }
  box(o,rubber,0,.93,1.042,.253,.03,.025)
  box(o,red,0,.935,1.067,.22,.06,.047)
  const plate=motorcyclePlate('enduro-motorcycle')
  if(plate)o.add(plate)
 }else if(!walk&&!rig){
  // Hardtail with a sloping top tube, suspension fork and a narrow saddle.
  const {tube}=sculpt(k),alloy=0x9aa2aa
  const bb=[0,.36,0],head=[0,.86,-.43],crown=[0,.74,-.475],seatTop=[0,.78,.16]
  rod(o,red,bb,crown,.029,.031);rod(o,red,seatTop,head,.021,.023);rod(o,red,bb,seatTop,.019)
  rod(o,rubber,[0,.7,-.49],[0,.89,-.42],.026)
  rod(o,alloy,seatTop,[0,.925,.205],.0135)
  rod(o,rubber,[-.055,.69,-.5],[.055,.69,-.5],.026)
  for(const s of [-1,1]){
   rod(o,alloy,[s*.055,.7,-.497],[s*.055,.53,-.572],.0155)
   rod(o,rubber,[s*.055,.58,-.55],[s*.055,.345,-.665],.022,.018)
   rod(o,red,[s*.03,.36,.03],[s*.062,.35,.66],.0105)
   rod(o,red,[s*.02,.74,.165],[s*.062,.35,.66],.0085)
   rod(o,rubber,[s*.27,1.0,-.392],[s*.385,.995,-.375],.0165)
   rod(o,alloy,[s*.27,.995,-.41],[s*.235,.985,-.465],.005)
   tube(o,0x15181c,[[s*.25,.99,-.42],[s*.12,.94,-.52],[s*.03,.8,-.5]],.0035,10,5)
  }
  tube(o,0x2a2e33,[[-.385,.995,-.375],[-.2,1.0,-.405],[0,.985,-.43],[.2,1.0,-.405],[.385,.995,-.375]],.0125,20,10)
  rod(o,0x2a2e33,[0,.9,-.415],[0,.985,-.435],.022)
  sculpt(k).loft(o,rubber,[[0,.925,.055,.013,.012],[0,.935,.12,.022,.015],[0,.94,.2,.05,.019],[0,.945,.285,.069,.021],[0,.948,.315,.03,.012]],16,4)
  // Chain, cassette and the disc brake rotors.
  rod(o,0x4b5157,[.047,.455,.0],[.047,.395,.67],.0042);rod(o,0x4b5157,[.047,.265,.0],[.047,.305,.67],.0042)
  rod(o,rubber,[.05,.27,.69],[.05,.2,.665],.011)
  k.crank=joint(o,...bb)
  add(k.crank,new T.TorusGeometry(.09,.007,6,32).rotateY(Math.PI/2),alloy,.047,0,0)
  for(let i=0;i<5;i++){const a=i*Math.PI*.4;rod(k.crank,alloy,[.047,0,0],[.047,.088*Math.cos(a),.088*Math.sin(a)],.006)}
  rod(k.crank,0x2a2e33,[-.07,0,0],[.07,0,0],.017)
  for(const s of [-1,1]){
   rod(k.crank,0x2a2e33,[s*.068,0,0],[s*.078,0,-s*.15],.0125,.01)
   rod(k.crank,0x2a2e33,[s*.075,0,-s*.15],[s*.165,0,-s*.15],.012)
  }
 }
 if(!walk&&!rig)for(const z of [-1,1])for(const x of car?[-.755,.755]:[0]){
  const wheel=joint(o,x,radius,z*(car?1.12:.67)),t=car?.105:.026
  wheels.push(wheel)
  add(wheel,new T.TorusGeometry(radius-t,t,10,40).rotateY(Math.PI/2),rubber,0,0,0)
  if(car){
   rod(wheel,chrome,[-.11,0,0],[.11,0,0],.19)
   rod(wheel,rubber,[-t-.02,0,0],[t+.02,0,0],.064)
   for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    box(wheel,rubber,Math.sign(x)*.114,.137*Math.cos(a),.137*Math.sin(a),.012,.045,.045)
   }
   continue
  }
  // Knobbly tread, aluminium rim, crossed spokes, hub and rotor.
  for(let i=0;i<48;i++){
   const a=i*Math.PI/24
   box(wheel,rubber,(i%2?1:-1)*.012,.348*Math.cos(a),.348*Math.sin(a),.017,.007,.016,a)
  }
  add(wheel,new T.TorusGeometry(.296,.0105,8,40).scale(1,1,1.25).rotateY(Math.PI/2),0x2a2e33,0,0,0)
  rod(wheel,chrome,[-.048,0,0],[.048,0,0],.0155);rod(wheel,0x2a2e33,[-.062,0,0],[.062,0,0],.0085)
  add(wheel,new T.TorusGeometry(.071,.0085,4,28).scale(1,1,.18).rotateY(Math.PI/2),chrome,-.04,0,0)
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,b=a+(i%4<2?.42:-.42),side=i%2?.03:-.03
   add(wheel,rodless([side,.021*Math.cos(b),.021*Math.sin(b)],[0,.289*Math.cos(a),.289*Math.sin(a)],.0014),chrome,0,0,0)
  }
 }
 if(!car){
  const h=walk?.91:seat[0],z=walk?0:seat[1],lean=walk?0:1
  const jackets=[0x28726d,0xbf4233,0x345587,0xefab37,0x84426b,0x547d49]
  const jacket=walk?jackets[(visitor??0)%jackets.length]:0x1f6f9c
  const body=figure(k),cloth=walk?0x4d5663:0x191c21
  // Torso follows the back from the pelvis to the collar.
  const trunk=[[-.07,.03,.12,.092],[.03,.02,.158,.118],[.15,-.02,.148,.105],[.29,-.095,.17,.12],[.42,-.165,.192,.116],[.5,-.21,.165,.09],[.552,-.232,.085,.068],[.575,-.24,.066,.064]]
  body.dyed(o,(x,y,zz)=>{
   const v=y-h-(walk?0:.42*(zz-z+.1))
   if(v<.02)return cloth
   if(walk)return Math.abs(x)<.006&&zz<z?0x23272c:v<.05?0x23272c:jacket
   // Jersey with a pale chest band and a front zip.
   return Math.abs(x)<.005&&zz<z-.1?0x14181d:v>.26&&v<.34?0xf0ede4:v>.34&&v<.37?0xe2622b:jacket
  },trunk.map(([y,q,w,d])=>[0,h+y,z+q*lean,w,d]),walk?24:36,walk?4:12)
  const face=[0,h+.735,z-.285*lean-(walk?.005:0)]
  body.neck(o,[0,h+.55,z-.232*lean],[0,h+.655,z-.262*lean])
  body.head(o,...face,{glasses:!walk,bare:walk,hair:walk?[0x35241a,0x5d3c22,0x1d1815][(visitor??0)%3]:0x35241a})
  if(!walk)body.bikeHelmet(o,...face,0xf2f1ec,0xe2622b)
  if(walk){
   // Day pack with a lid, side pockets and padded shoulder straps.
   const {loft,tube}=body
   loft(o,0x2f4a66,[[0,h+.08,z+.2,.12,.05],[0,h+.13,z+.21,.148,.088],[0,h+.34,z+.21,.145,.09],[0,h+.48,z+.185,.125,.07],[0,h+.52,z+.17,.06,.03]],24,4)
   loft(o,0x3d5f80,[[0,h+.13,z+.29,.09,.02],[0,h+.17,z+.3,.108,.034],[0,h+.29,z+.3,.105,.03],[0,h+.32,z+.29,.08,.012]],18,3)
   for(const s of [-1,1])tube(o,0x22303f,[[s*.1,h+.5,z+.13],[s*.115,h+.525,z+.01],[s*.12,h+.42,z-.112],[s*.135,h+.24,z-.09],[s*.15,h+.15,z+.09]],.0165,18,6)
  }
  for(const s of [-1,1]){
   const hip=joint(o,(walk?.092:.1)*s,h,z),knee=joint(hip,0,-.437,0)
   legs.push({hip,knee,s})
   body.thigh(hip,cloth,.437,{short:!walk})
   body.calf(knee,cloth,.39,{short:!walk})
   body.shoe(knee,-.408,-.03,walk?{colour:0x5a4230,sole:0x2a2521}:{colour:0x22262b,sole:0xe2622b})
   const root=[s*.178,h+(walk?.475:.46),z-.19*lean]
   const arm=joint(o,...root)
   arms.push(arm)
   if(walk)body.arm(arm,[0,0,0],[s*.052,-.27,.012],[s*.062,-.52,-.055],jacket,{grip:false})
   else{
    const hand=[s*grip[0]-root[0],grip[1]-root[1]+.016,grip[2]-root[2]+.012]
    body.arm(arm,[0,0,0],[hand[0]*.62+s*.055,hand[1]*.5-.085,hand[2]*.46],hand,jacket,{long:false,glove:0x202429})
   }
  }
 }
 return (dt,turn,phase,climb,travel)=>{
  if(rig){
   rig.fork.rotation.y=turn*.22
   for(const {joint,r} of rig.wheels)joint.rotation.x-=travel/r
  }
  if(k.crank)k.crank.rotation.x=-phase
  for(const w of wheels){
   w.rotation.order='YXZ';w.rotation.x-=travel/radius
   if(w.position.z<0)w.rotation.y=turn*.36
  }
  legs.forEach(({hip,knee,s},i)=>{
   const step=s*Math.sin(phase)
   if(walk){
    hip.rotation.x=.52*step;knee.rotation.x=-.67*Math.max(0,s*Math.cos(phase))
    arms[i].rotation.x=-.49*step
   }else{
    // Solve a two-link leg to keep the feet on opposing crank arms.
    const down=rig?seat[0]-(motor?.45:.41)-.14*(motor?0:step):.54+(motor?0:.15*step)
    const ahead=rig?seat[1]-(motor?.04:.075)+.14*(motor?0:s*Math.cos(phase)):.18+(motor?.06:.15*s*Math.cos(phase))
    const bend=Math.acos(T.MathUtils.clamp((down*down+ahead*ahead-.437**2-.408**2)/(2*.437*.408),-1,1))
    hip.rotation.x=Math.atan2(ahead,down)+Math.atan2(.408*Math.sin(bend),.437+.408*Math.cos(bend))
    knee.rotation.x=-bend
   }
  })
 }
}
export function traveller(id,geometry,visitor){
 const k=kit(),animate=id==='atv'||id==='moto'&&!geometry?atv(k,id==='moto'):id==='horse'?steed(k,geometry):animals[id]?mammal(k,id):id==='woodpecker'?woodpecker(k):id==='quad'?quadcopter(k):id==='drone'?ka62(k):id==='plane'?su27(k):street(k,id,geometry,visitor)
 const result={body:k.finish(),animate,paint:k.paint}
 animate?.afterBake?.()
 if(id==='moto'){
  const front=new T.Mesh(new T.PlaneGeometry(.137,.047),new T.MeshBasicMaterial({color:0xfff5d8}))
  front.position.set(0,-.205,-.312)
  front.rotation.set(-.26,Math.PI,0,'YXZ')
  const rear=new T.Mesh(new T.PlaneGeometry(.205,.048),new T.MeshBasicMaterial({color:0xe12416}))
  rear.position.set(0,.935,1.092)
  if(geometry)k.root.children[0].add(front)
  else{
   front.position.set(0,.614,.028)
   k.root.userData.wheels[0].fork.add(front)
   const plate=typeof Path2D!=='undefined'&&motorcyclePlate('enduro-motorcycle')
   if(plate)k.root.add(plate)
  }
  k.root.add(rear)
  front.visible=rear.visible=false
  result.motorcycle={front,rear}
 }
 return result
}

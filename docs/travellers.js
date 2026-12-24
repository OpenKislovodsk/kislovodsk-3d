import {twoWheelRig} from './vehicle-wheels.js?v=369'
import {ka62} from './ka62.js?v=370'
import * as T from './three.module.min.js'

// Metres, facing -Z. Bake rigid parts into one coloured mesh per moving joint.
const rubber=0x202530,chrome=0xc6cdd2,glass=0x284456,blue=0x1556ab,red=0xc03424,
 ivory=0xf5ebce,coat=0xd86a32,denim=0x304665,skin=0xc98962
const up=new T.Vector3(0,1,0),V=(...v)=>new T.Vector3(...v)
function kit(){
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
  const {position,normal}=g.attributes
  for(let i=0;i<(g.index||position).count;i++){
   const j=g.index?g.index.getX(i):i
   p.push(position.getX(j),position.getY(j),position.getZ(j))
   n.push(normal.getX(j),normal.getY(j),normal.getZ(j))
   rgb.push(color.r,color.g,color.b)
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
   o.add(new T.Mesh(g,paint))
  }
  return root
 }
 return {root,paint,joint,box,oval,rod,add,finish}
}

function aircraft(k){
 const {root:o,joint,box,oval,rod,add}=k
 // Swept planform, twin nacelles, spaced fins and centre tail boom.
 const ice=0x9ebdd6,slate=0x51749b
 function foil(points,depth,color,x,y,z,vertical=false){
  const shape=new T.Shape(points.map(([a,b])=>new T.Vector2(a,b)))
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false})
  if(vertical)g.rotateY(Math.PI/2)
  else g.rotateX(Math.PI/2)
  add(o,g,color,x,y,z)
 }
 oval(o,ice,0,0,-1.1,1.13,1,7.88)
 rod(o,ivory,[0,0,-7.56],[0,-.22,-10.65],.66,.038)
 rod(o,chrome,[0,-.22,-10.64],[0,-.23,-11.31],.026)
 oval(o,slate,0,.67,-2.43,.82,.59,4.43)
 oval(o,glass,0,1.01,-5.27,.61,.68,1.95)
 rod(o,ice,[0,.06,3],[0,.24,10.55],1,.18)
 const elevators=[]
 for(const s of [-1,1]){
  foil([[0,-5.55],[s*2.08,-2.9],[s*7.35,3.55],[s*7.35,5.08],[s*1.74,4.6],[0,6]],.23,ice,0,.14,0)
  foil([[s*1.8,-2.6],[s*4,.0],[s*3.1,2.6],[s*1,1]],.03,slate,0,.17,0)
  rod(o,slate,[s*1.39,-.11,-2.2],[s*1.39,0,6.6],.81,.7)
  box(o,glass,s*1.39,-.5,-1.8,1.46,.86,1,-.28)
  rod(o,rubber,[s*1.39,0,6.55],[s*1.39,0,8.48],.72,.56)
  for(let i=0;i<4;i++)rod(o,0x596275,[s*1.39,0,6.7+i*.37],[s*1.39,0,6.78+i*.37],.73-i*.03)
  rod(o,0x10151e,[s*1.39,0,8.49],[s*1.39,0,8.51],.45)
  foil([[-2,.3],[-5.65,4.19],[-7.12,4.19],[-7.38,.22]],.16,slate,s*1.78-.08,0,0,true)
  box(o,ivory,s*1.78,4.12,6.39,.18,.18,1.49)
  const e=joint(o,s*1.9,0,6)
  box(e,ice,s*1.32,0,1.2,3.54,.15,1.95,0,-s*.44)
  elevators.push(e)
  oval(o,s>0?0x28eb95:red,s*7.32,.05,4.3,.12,.13,.69)
 }
 return (dt,turn,phase,climb)=>elevators.forEach((e,i)=>e.rotation.x=climb*.4+(i?1:-1)*turn*.18)
}

function street(k,id,geometry){
 const {root:o,box,oval,rod,joint,add}=k
 const car=id==='niva',walk=id==='walk',motor=id==='moto',wheels=[],legs=[],arms=[]
 const radius=motor?.31:.35
 const rig=geometry&&twoWheelRig(geometry,motor,o,k.paint)
 const seat=rig?(motor?[1.065,.145]:[1.124,.32]):[.98,.18]
 const grip=rig?(motor?[.36,1.18,-.32]:[.35,1.047,-.302]):[.313,1.06,-.41]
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
   box(o,0xffaa22,side*.136,.85,.924,.052,.048,.066)
  }
  box(o,red,0,.87,.984,.22,.06,.047)
  box(o,rubber,0,.758,.98,.175,.223,.035,.28)
  box(o,ivory,0,.728,1.011,.168,.113,.012,.28)
 }else if(!walk&&!rig){
  const r=motor?.056:.023
  for(const s of [-1,1]){
   rod(o,chrome,[s*.1,.34,-.67],[s*.1,1.04,-.44],r)
   rod(o,rubber,[s*.09,.34,.67],[0,.4,0],r)
   rod(o,red,[s*.09,.34,.67],[0,.9,.2],r)
  }
  rod(o,red,[0,.4,0],[0,.94,-.46],r)
  rod(o,red,[0,.4,0],[0,.91,.2],r)
  rod(o,red,[0,.88,.2],[0,.94,-.46],r)
  box(o,rubber,0,.89,.24,.21,.08,motor?.68:.27)
  rod(o,rubber,[-.39,1.06,-.41],[.39,1.06,-.41],.027)
  if(motor){
   oval(o,red,0,.87,-.22,.25,.19,.36)
   box(o,chrome,0,.53,-.04,.39,.39,.43)
   rod(o,chrome,[.19,.41,.05],[.24,.49,.93],.089)
   rod(o,ivory,[0,.9,-.51],[0,.9,-.74],.13)
   box(o,red,0,.84,.69,.19,.09,.08)
  }
 }
 if(!walk&&!rig)for(const z of [-1,1])for(const x of car?[-.755,.755]:[0]){
  const wheel=joint(o,x,radius,z*(car?1.12:.67)),t=car?.105:motor?.084:.028
  wheels.push(wheel)
  add(wheel,new T.TorusGeometry(radius-t,t,8,24).rotateY(Math.PI/2),rubber,0,0,0)
  if(car)rod(wheel,chrome,[-.11,0,0],[.11,0,0],.19)
  rod(wheel,rubber,[-t-.02,0,0],[t+.02,0,0],.064)
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   if(car)box(wheel,rubber,Math.sign(x)*.114,.137*Math.cos(a),.137*Math.sin(a),.012,.045,.045)
   else rod(wheel,chrome,[0,0,0],[0,(radius-t)*Math.cos(a),(radius-t)*Math.sin(a)],motor?.023:.007)
  }
 }
 if(!car){
  const h=walk?.91:seat[0],z=walk?0:seat[1]
  oval(o,walk?0x28726d:coat,0,h+.31,z-(walk?0:.14),.226,.39,.155)
  oval(o,skin,0,h+.741,z-(walk?0:.27),.122,.158,.134)
  if(!rig)oval(o,walk?0x48322a:ivory,0,h+.81,z-(walk?-.02:.255),.15,.122,.16)
  if(rig){
   const helmet=motor?0xf6cc42:0x3b7b96
   oval(o,helmet,0,h+.792,z-.28,.163,.158,.185)
   oval(o,rubber,0,h+.751,z-.39,.146,.076,.084)
   box(o,0x232d39,0,h+.7,z-.262,.246,.12,.175)
   for(const side of [-1,1]){
    rod(o,denim,[side*.115,h,z],[side*.102,h+.172,z-.07],.099,.108)
    rod(o,rubber,[side*.13,h+.735,z-.292],[side*.085,h+.65,z-.385],.012)
   }
   oval(o,denim,0,h+.069,z-.032,.208,.132,.16)
   box(o,rubber,0,h+.762,z-.429,.252,.073,.046)
   if(motor){
    box(o,helmet,0,h+.859,z-.463,.264,.027,.15,.19)
    box(o,helmet,0,h+.66,z-.401,.198,.098,.118,-.35)
    box(o,rubber,0,h+.66,z-.455,.09,.045,.019)
    for(const side of [-1,1]){
     oval(o,rubber,.157*side,h+.748,z-.266,.014,.035,.036)
     box(o,0xf1b932,.207*side,h+.437,z-.225,.099,.141,.152,-.29)
    }
   }
  }
  box(o,denim,0,h+.34,z+.09,.3,.43,.17,walk?0:-.34)
  box(o,0x53769a,0,h+.29,z+.185,.266,.216,.063,walk?0:-.34)
  box(o,ivory,0,h+.32,z+.225,.19,.021,.015,walk?0:-.34)
  for(const s of [-1,1]){
   const hip=joint(o,.115*s,h,z),knee=joint(hip,0,-.437,0)
   legs.push({hip,knee,s})
   rod(hip,denim,[0,0,0],[0,-.44,0],.099,.074)
   rod(knee,denim,[0,0,0],[0,-.39,0],.075,.052)
   box(knee,rubber,0,-.408,-.056,.139,.108,.247)
   const arm=joint(o,s*.205,h+.52,z-(walk?0:.23))
   arms.push(arm)
   const elbow=[s*.088,-.31,walk?0:-.08]
   const hand=walk?[s*.108,-.58,-.095]:[s*(grip[0]-.205),grip[1]-h-.52,grip[2]-z+.23]
   rod(arm,coat,[0,0,0],elbow,.083,.061);rod(arm,coat,elbow,hand,.062,.047)
   oval(arm,rig?rubber:skin,...hand,.061,.079,.055)
   if(rig)box(knee,rubber,0,-.345,-.03,.149,.145,.143)
  }
 }
 return (dt,turn,phase,climb,travel)=>{
  if(rig){
   rig.fork.rotation.y=turn*.22
   for(const {joint,r} of rig.wheels)joint.rotation.x-=travel/r
  }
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
function quadcopter({root:o,joint,box,oval,rod}){
 const props=[]
 box(o,chrome,0,0,0,.32,.14,.46)
 box(o,rubber,0,.076,.036,.26,.055,.32)
 box(o,0xff8826,0,.106,.08,.23,.012,.08)
 for(const x of [-1,1])for(const z of [-1,1]){
  const a=x*.36,b=z*.31
  rod(o,chrome,[x*.1,0,z*.13],[a,.02,b],.054,.031)
  rod(o,rubber,[a,-.04,b],[a,.09,b],.049)
  oval(o,z>0?red:0x43fdb4,a,-.048,b,.038,.015,.038)
  const p=joint(o,a,.1,b)
  box(p,rubber,0,0,0,.48,.012,.039)
  for(const s of [-1,1])box(p,ivory,.214*s,.001,0,.025,.014,.04)
  oval(p,chrome,0,.012,0,.029,.022,.029)
  props.push([p,x*z])
  rod(o,rubber,[x*.11,-.03,z*.14],[x*.16,-.19,z*.16],.013)
 }
 for(const s of [-1,1])rod(o,rubber,[s*.16,-.19,-.22],[s*.16,-.19,.22],.017)
 const camera=joint(o,0,-.091,-.19)
 box(camera,rubber,0,-.019,0,.126,.092,.114)
 rod(camera,chrome,[0,-.018,-.054],[0,-.018,-.078],.045)
 oval(camera,glass,0,-.018,-.08,.035,.035,.008)
 return dt=>{
  for(const [p,sign] of props)p.rotation.y+=sign*dt*71
  camera.rotation.x=-o.rotation.x*.8
 }
}

export function traveller(id,geometry){
 const k=kit(),animate=id==='quad'?quadcopter(k):id==='drone'?ka62(k):id==='plane'?aircraft(k):street(k,id,geometry)
 return {body:k.finish(),animate,paint:k.paint}
}

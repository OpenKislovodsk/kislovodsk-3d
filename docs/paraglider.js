import * as T from './three.module.min.js'
import {kit} from './travellers.js?v=2129'
import {figure} from './person.js?v=1'
import {sculpt} from './sculpt.js?v=2721'

const gold=0xffbc24,orange=0xe85520,navy=0x163347,white=0xf8f5e8
const charcoal=0x232b32,metal=0xb4c7cf,red=0xc93624
const cells=40,halfSpan=4.8
const {sin,PI}=Math

// Inflated wing, measured from the pilot's seat. The outer cells taper and
// curl down, and each strip of cloth bulges between its two supporting ribs.
function point(span,u,upper,bulge=0){
 const s=span*span
 const chord=3.14-1.54*s-.63*s*s*s
 const depth=(u-.44)*chord-.28*s
 const airfoil=(.049+.084*Math.sqrt(u))*(1-u)
 const arc=5.96-2.03*s-.52*s*s*s
 const y=arc+chord*(.053*sin(PI*u)+(upper?1:-1)*(airfoil+.014*bulge*(1-u)))
 return [span*halfSpan,y,depth]
}

function canopy({root,add}){
 const positions=[],colours=[],color=new T.Color()
 function panel(a,b,c,d,shade){
  color.set(shade)
  for(const p of [a,c,b,b,c,d]){
   positions.push(...p)
   colours.push(color.r,color.g,color.b)
  }
 }
 // The lip of each intake is sewn to a dark recessed inner wall.
 const stations=[0,.035,.09,.18,.3,.44,.58,.71,.81,.89,.96,1]
 for(let i=0;i<cells;i++){
  const left=i*2/cells-1,right=left+2/cells
  const band=Math.abs(i+.5-cells/2)
  for(const upper of [true,false]){
   let prev=stations.map(u=>point(left,u,upper))
   for(let j=1;j<=4;j++){
    const span=left+(right-left)*j/4
    const row=stations.map(u=>point(span,u,upper,sin(j*PI/4)))
    for(let k=1;k<stations.length;k++){
     const stripe=k+Math.floor(band/4)
     const shade=band>17?navy:stripe===8?white:stripe>8?navy:
      k===1||band>14?orange:gold
     const a=prev[k-1],b=row[k-1],c=prev[k],d=row[k]
     if(upper)panel(a,b,c,d,shade)
     else panel(b,a,d,c,shade)
    }
    prev=row
   }
  }
  const rim=span=>[point(span,0,true),point(span,0,false)]
  const a=rim(left),b=rim(right)
  if(band>16)panel(a[0],b[0],a[1],b[1],navy)
  else{
   const back=span=>[point(span,.09,true),point(span,.09,false)]
   const c=back(left),d=back(right)
   panel(c[0],d[0],c[1],d[1],0x542719)
   panel(a[0],c[0],a[1],c[1],orange)
   panel(b[0],b[1],d[0],d[1],orange)
  }
 }
 for(const side of [-1,1])for(let k=1;k<stations.length;k++){
  const a=stations[k-1],b=stations[k]
  panel(point(side,a,true),point(side,b,true),point(side,a,false),point(side,b,false),navy)
 }
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 mesh.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 mesh.computeVertexNormals()
 add(root,mesh,gold,0,0,0)
}

function rig({root,add,rod,oval,box,joint}){
 const {loft,tube}=sculpt({add})
 const brakes=[]
 const up=new T.Vector3(0,1,0)
 function line(a,b,color,radius=.006){
  const end=new T.Vector3(...b),v=end.clone().sub(new T.Vector3(...a))
  const centre=end.addScaledVector(v,-.5)
  const geometry=new T.CylinderGeometry(radius,radius,v.length(),4,1,true)
  add(root,geometry,color,centre.x,centre.y,centre.z,new T.Quaternion().setFromUnitVectors(up,v.normalize()))
 }
 for(const side of [-1,1]){
  const hook=[side*.262,.13,-.045]
  rod(root,metal,hook,[hook[0],.22,hook[2]],.025)
  // Each group branches into three pairs of lines at the middle of the fan.
  for(const [u,z,shade] of [[.08,-.18,red],[.37,-.04,navy],[.67,.105,0x277b8a]]){
   const riser=[side*.335,1.12,z]
   rod(root,shade,hook,riser,.016)
   for(const span of [.19,.52,.84]){
    const fork=[side*(.24+span*2.1),3.22,z*3]
    line(riser,fork,shade,.008)
    for(const end of [span-.115,span+.115])line(fork,point(side*end,u,false),shade)
   }
  }
  const elbow=[side*.39,.19,.036]
  const arm=joint(root,...elbow)
  loft(root,0x197187,[[side*.15,.44,-.05,.05,.055],[side*.2,.415,-.03,.06,.066],[side*.3,.3,.006,.053,.058],[...elbow,.047,.05]],18,4)
  loft(arm,0x20778a,[[0,-.02,.006,.035,.035],[side*.002,.012,-.004,.048,.05],[side*.017,.11,-.043,.046,.049],[side*.042,.27,-.106,.034,.037]],18,4)
  loft(arm,charcoal,[[side*.041,.255,-.1,.038,.041],[side*.045,.3,-.115,.034,.036],[side*.046,.335,-.12,.041,.032],[side*.046,.365,-.12,.036,.028],[side*.046,.38,-.12,.015,.014]],16,4)
  for(let i=0;i<4;i++)tube(arm,charcoal,[[side*.046+.03-i*.02,.36,-.105],[side*.046+.03-i*.02,.378,-.135],[side*.046+.03-i*.02,.355,-.158],[side*.046+.03-i*.02,.332,-.15]],.0095,8,6)
  rod(arm,red,[side*.046,.3,-.12],[side*.046,.39,-.12],.018)
  const anchor=[side*.36,1.16,.135],fork=[side*1.56,3.27,.65]
  line(anchor,fork,red,.008)
  for(const s of [.22,.47,.73,.95])line(fork,point(s*side,.96,false),red)
  const brake=joint(root,...anchor)
  rod(brake,red,[0,0,0],[0,-1,0],.008)
  brakes.push({side,arm,brake,handle:new T.Vector3(side*.046,.39,-.12)})
 }
 return brakes
}

export function paraglider(){
 const k=kit(),{root,paint,rod,oval,box}=k
 canopy(k)
 const brakes=rig(k)
 const {add}=k,{head,neck,loft,tube,bead}=figure(k),suit=0x24394c
 // Footwear is modelled around x=0 and moved to each side.
 const boot=(s,...args)=>figure({...k,add:(o,g,c,x,y,z,q)=>add(o,g,c,x+s*.15,y,z,q),rod:(o,c,a,b,r)=>rod(o,c,[a[0]+s*.15,a[1],a[2]],[b[0]+s*.15,b[1],b[2]],r)}).shoe(root,...args)
 // Pod harness: airbag, side wall, padded seat, reserve and buckled straps.
 loft(root,navy,[[0,.56,.13,.13,.06],[0,.45,.2,.2,.13],[0,.24,.25,.235,.2],[0,.04,.21,.25,.23],[0,-.13,.08,.245,.17],[0,-.2,-.06,.2,.08]],32,6)
 loft(root,charcoal,[[0,-.16,.2,.14,.02],[0,-.13,.08,.23,.06],[0,-.115,-.12,.23,.055],[0,-.1,-.3,.2,.045],[0,-.09,-.36,.12,.015]],26,5)
 tube(root,gold,[[-.225,.3,.3],[-.13,.33,.43],[0,.335,.455],[.13,.33,.43],[.225,.3,.3]],.0095,30,6)
 tube(root,orange,[[-.24,.05,.26],[-.13,.06,.42],[0,.065,.445],[.13,.06,.42],[.24,.05,.26]],.0095,30,6)
 loft(root,0x197187,[[0,-.03,.02,.16,.125],[0,.08,.0,.17,.125],[0,.2,-.03,.166,.118],[0,.34,-.055,.19,.12],[0,.43,-.06,.176,.1],[0,.485,-.068,.092,.076],[0,.525,-.075,.075,.07]],30,5)
 rod(root,0x0f3f4c,[0,.06,-.124],[0,.47,-.142],.005)
 for(const s of [-1,1]){
  // Shoulder and chest webbing runs over the jacket into the carabiners.
  tube(root,charcoal,[[s*.12,.47,.03],[s*.125,.5,-.06],[s*.115,.4,-.172],[s*.13,.24,-.158],[s*.2,.12,-.1]],.0185,20,6)
  tube(root,charcoal,[[s*.13,.26,-.16],[s*.07,.245,-.176],[0,.24,-.178]],.014,8,6)
  box(root,metal,s*.05,.243,-.186,.05,.034,.014)
  tube(root,charcoal,[[s*.262,.13,-.045],[s*.25,.02,-.02],[s*.22,-.09,.0]],.02,10,6)
  add(root,new T.TorusGeometry(.031,.0085,8,24).scale(.8,1.25,1).rotateY(PI/2),metal,s*.262,.15,-.045)
  // Seated legs: thigh, knee pad, shin and a boot turned slightly down.
  loft(root,suit,[[s*.1,-.01,-.02,.09,.1],[s*.112,-.03,-.16,.092,.1],[s*.128,-.07,-.34,.08,.086],[s*.14,-.115,-.5,.066,.07],[s*.142,-.165,-.555,.058,.06]],22,5)
  loft(root,suit,[[s*.14,-.12,-.545,.045,.045],[s*.142,-.175,-.56,.062,.064],[s*.145,-.3,-.6,.06,.066],[s*.148,-.44,-.665,.048,.053],[s*.15,-.56,-.715,.048,.055]],20,5)
  bead(root,charcoal,s*.141,-.135,-.592,.045,.055,.03)
  loft(root,charcoal,[[s*.149,-.49,-.685,.055,.062],[s*.15,-.55,-.71,.052,.06],[s*.15,-.6,-.722,.048,.06]],18,3)
  boot(s,-.622,-.752,{colour:0x3a332d,sole:0x111417,lace:0xc95b2b})
 }
 rod(root,red,[.237,.146,.225],[.237,.252,.226],.017);tube(root,red,[[.237,.25,.2],[.237,.285,.215],[.237,.285,.24],[.237,.25,.25]],.009,10,6)
 neck(root,[0,.5,-.07],[0,.59,-.092]);head(root,0,.665,-.11,{glasses:true})
 // Full-cut helmet with an open face, trim line and chin strap.
 loft(root,white,[[0,.63,-.06,.09,.07],[0,.67,-.066,.1,.092],[0,.715,-.092,.103,.126],[0,.765,-.096,.093,.114],[0,.8,-.094,.06,.076],[0,.813,-.093,.014,.018]],30,5)
 for(const s of [-1,1]){
  loft(root,white,[[s*.088,.7,-.09,.02,.06],[s*.092,.65,-.09,.018,.046],[s*.083,.605,-.1,.013,.026]],14,4)
  tube(root,orange,[[s*.05,.755,-.2],[s*.095,.745,-.13],[s*.1,.735,-.05],[s*.06,.73,.022]],.0065,16,6)
  rod(root,charcoal,[s*.08,.612,-.105],[s*.02,.54,-.15],.0055)
 }
 const body=k.finish()
 const down=new T.Vector3(0,-1,0),direction=new T.Vector3()
 function animate(dt,turn,phase){
  for(const {side,arm,brake,handle} of brakes){
   const pull=Math.max(0,turn*side)
   arm.rotation.x=-.72*pull+.04*sin(phase*.08)
   direction.copy(handle).applyQuaternion(arm.quaternion).add(arm.position).sub(brake.position)
   brake.scale.y=direction.length()
   brake.quaternion.setFromUnitVectors(down,direction.normalize())
  }
 }
 animate(0,0,0)
 return {body,paint,animate}
}

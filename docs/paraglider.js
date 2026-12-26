import * as T from './three.module.min.js'
import {kit} from './travellers.js?v=379'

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
  rod(root,0x197187,[side*.18,.426,-.026],elbow,.079,.065)
  rod(arm,0x20778a,[0,0,0],[side*.046,.31,-.12],.065,.048)
  oval(arm,charcoal,side*.046,.327,-.12,.064,.071,.059)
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
 // Harness with back protector, rescue handle and a padded seat.
 oval(root,navy,0,.084,.116,.29,.45,.232)
 oval(root,charcoal,0,-.08,-.02,.293,.18,.316)
 oval(root,0x197187,0,.245,-.071,.216,.324,.144)
 box(root,0x242d38,0,-.094,-.072,.466,.12,.507)
 box(root,gold,0,.211,.337,.292,.055,.018)
 for(const s of [-1,1]){
  rod(root,charcoal,[s*.132,.474,-.108],[s*.16,.117,-.207],.035)
  rod(root,charcoal,[s*.16,.117,-.207],[s*.258,.109,-.056],.033)
  rod(root,navy,[s*.109,.004,-.13],[s*.14,-.171,-.52],.094,.086)
  rod(root,navy,[s*.14,-.171,-.52],[s*.149,-.57,-.71],.08,.05)
  oval(root,charcoal,s*.149,-.608,-.782,.085,.084,.17)
  box(root,0x111b24,s*.149,-.676,-.782,.152,.032,.232)
  box(root,metal,s*.134,.19,-.214,.066,.043,.02)
 }
 rod(root,red,[.237,.146,.225],[.237,.252,.226],.025)
 rod(root,navy,[0,.461,-.081],[0,.584,-.11],.088)
 oval(root,charcoal,0,.667,-.11,.132,.151,.15)
 oval(root,white,0,.732,-.104,.147,.149,.166)
 oval(root,0x20384c,0,.681,-.21,.14,.076,.079)
 for(const s of [-1,1])oval(root,orange,s*.134,.711,-.093,.023,.064,.07)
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

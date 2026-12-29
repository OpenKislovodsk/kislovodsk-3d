import * as T from './three.module.min.js'

const skin=0xdba17b,hair=0x392c2b,coat=0x224e69,denim=0x283642
const up=new T.Vector3(0,1,0)

// Batch a seated figure by moving part. Measurements are relative to the eyes.
function parts(){
 const p=[],n=[],rgb=[],idx=[]
 function add(g,c,x,y,z){
  const v=g.attributes.position,a=g.attributes.normal,base=p.length/3,color=new T.Color(c)
  for(let i=0;i<v.count;i++){
   p.push(v.getX(i)+x,v.getY(i)+y,v.getZ(i)+z)
   n.push(a.getX(i),a.getY(i),a.getZ(i));rgb.push(color.r,color.g,color.b)
  }
  for(const i of g.index.array)idx.push(i+base)
  g.dispose()
 }
 function oval(c,x,y,z,w,h,d){
  add(new T.SphereGeometry(1,12,8).scale(w,h,d),c,x,y,z)
 }
 function rod(c,a,b,r,t=r){
  const u=new T.Vector3(...a),v=new T.Vector3(...b).sub(u)
  const g=new T.CylinderGeometry(t,r,v.length(),10)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()))
  add(g,c,...u.lerp(new T.Vector3(...b),.5).toArray())
 }
 function mesh(name){
  const g=new T.BufferGeometry()
  for(const [key,data] of [['position',p],['normal',n],['color',rgb]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
  g.setIndex(idx)
  const o=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}))
  o.name=name
  return o
 }
 return {oval,rod,mesh}
}
function grip(s){
 const h=parts()
 h.oval(skin,0,0,.022,.042,.055,.025)
 for(let i=0;i<4;i++){
  const y=.035-i*.021
  h.rod(skin,[s*.015,y,.03],[s*.036,y,.001],.011,.01)
  h.rod(skin,[s*.036,y,.001],[s*.014,y,-.022],.01,.008)
 }
 h.rod(skin,[-s*.022,.003,.035],[-s*.033,.045,.009],.015,.012)
 return h.mesh('Кисть')
}
export function seatedDriver(body,x,y,z,steering){
 const torso=parts(),face=parts()
 torso.oval(coat,0,-.39,.077,.205,.251,.129)
 torso.oval(coat,0,-.254,.075,.232,.119,.118)
 torso.rod(skin,[0,-.215,.065],[0,-.067,.06],.067)
 torso.rod(0xe4ddca,[0,-.21,.06],[0,-.178,.062],.096,.088)
 torso.rod(0x151b27,[-.17,-.18,-.019],[.134,-.586,-.049],.021)
 torso.oval(denim,0,-.603,.102,.193,.109,.133)
 face.oval(skin,0,-.019,.051,.097,.128,.101)
 face.oval(skin,0,-.068,.011,.078,.073,.075)
 face.oval(hair,0,.054,.068,.103,.08,.105)
 face.oval(hair,0,.002,.117,.095,.105,.06)
 face.oval(skin,0,-.032,-.059,.018,.028,.021)
 face.rod(0x894944,[-.023,-.082,-.062],[.023,-.082,-.062],.005)
 for(const s of [-1,1]){
  face.oval(skin,s*.096,-.029,.064,.017,.031,.02)
  face.oval(0xeee7d6,s*.036,-.007,-.044,.018,.009,.009)
  face.oval(0x302722,s*.036,-.007,-.051,.007,.008,.005)
  face.rod(hair,[s*.02,.008,-.041],[s*.06,.014,-.029],.006)
  torso.rod(denim,[s*.108,-.59,.094],[s*.139,-.493,-.309],.085,.073)
  torso.rod(denim,[s*.139,-.493,-.309],[s*.131,-.781,-.532],.074,.042)
  torso.oval(0x26232a,s*.131,-.78,-.579,.051,.045,.118)
  torso.rod(coat,[s*.18,-.24,.08],[s*.236,-.436,-.096],.069,.055)
 }
 const suit=torso.mesh('Водитель'),head=face.mesh('Голова')
 body.add(suit);suit.position.set(x,y,z);suit.add(head)
 const wheel=steering??new T.Group()
 if(!steering){
  wheel.position.set(x,y-.344,z-.463);wheel.rotation.x=-.35
  wheel.add(new T.Mesh(new T.TorusGeometry(.164,.017,8,36),new T.MeshLambertMaterial({color:0x151821})))
  body.add(wheel)
 }
 const arms=[-1,1].map(s=>{
  const hand=grip(s)
  hand.position.set(s*.153,.059,0);hand.rotation.z=s*.37;wheel.add(hand)
  const elbow=new T.Vector3(s*.236,-.436,-.096)
  const sleeve=new T.Mesh(new T.CylinderGeometry(.037,.056,1,12),new T.MeshLambertMaterial({color:coat}))
  suit.add(sleeve)
  const v=new T.Vector3()
  return ()=>{
   v.copy(hand.position);v.z+=.044
   v.applyAxisAngle(new T.Vector3(0,0,1),wheel.rotation.z).applyAxisAngle(new T.Vector3(1,0,0),wheel.rotation.x)
   v.add(wheel.position).sub(suit.position)
   sleeve.position.copy(elbow).lerp(v,.5)
   v.sub(elbow);sleeve.scale.y=v.length()+.045
   sleeve.quaternion.setFromUnitVectors(up,v.normalize())
  }
 })
 function pose(turn,first=false){
  if(!steering)wheel.rotation.z=turn*.85
  head.visible=!first;head.rotation.y=turn*.32
  for(const update of arms)update()
 }
 pose(0)
 return pose
}

// GLBs in the garage bake window colour into opaque triangle batches.
// Split just the cockpit glazing; the shared traffic meshes remain untouched.
export function garageDriver(car,body,geometry,length){
 const seat={niva:.075,'VAZ-2101':-.245,'GAZ-24':-.16,'UAZ-452':-1.43,
  'GAZ-66':-1.82,minibus:-1.17,'Ikarus-280':-7.48}
 const z=seat[car.key]??.008
 const y=Math.min(car.eye,car.height-.185),x=-car.width*.225
 const {position:p,color:c}=geometry.attributes,index=geometry.index.array
 const bus=car.key==='Ikarus-280'
 const shell=[],windows=[]
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],d=index[i+2]
  const h=(p.getY(a)+p.getY(b)+p.getY(d))*length/3
  const depth=-(p.getZ(a)+p.getZ(b)+p.getZ(d))*length/3
  const side=Math.abs(p.getX(a)+p.getX(b)+p.getX(d))*length/3
  const blue=c.getZ(a),red=c.getX(a)
  if(bus&&side>1.16&&depth>-7.84&&depth< -6.47){
   // Behind the outer pane this bus has a second, full-height lining.
   const minY=Math.min(p.getY(a),p.getY(b),p.getY(d))*length
   const maxY=Math.max(p.getY(a),p.getY(b),p.getY(d))*length
   if(minY<.42&&maxY>2.7&&p.getX(a)>0)continue
   if(minY>1.79&&maxY<2.6&&maxY-minY>.78&&p.getX(a)>0){windows.push(a,b,d);continue}
  }
  const glass=blue>red*1.14&&blue<.16||car.key==='UAZ-452'&&red>.97&&side>.52&&Math.abs(z-depth)<.42
  const pane=glass&&h>y-.264&&h<y+.136&&depth>z-1.16&&depth<z+.65
  ;(pane?windows:shell).push(a,b,d)
 }
 if(windows.length){
  geometry.setIndex(shell)
  const g=new T.BufferGeometry()
  g.setAttribute('position',p);g.setIndex(windows);g.computeVertexNormals()
  const pane=new T.Mesh(g,new T.MeshPhongMaterial({color:0x487487,transparent:true,opacity:.23,side:T.DoubleSide,depthWrite:false,shininess:62}))
  pane.rotation.y=Math.PI;pane.scale.setScalar(length)
  pane.name='Стёкла кабины';body.add(pane)
 }
 return seatedDriver(body,x,y,z)
}

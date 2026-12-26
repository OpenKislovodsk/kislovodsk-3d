import * as T from './three.module.min.js'

// Single-seat Su-27 in flight. Dimensions in metres, nose along -Z.
export const pilotEye=[0,1.24,-5.27]
const white=0xf1f1eb,sky=0x8bc5e9,blue=0x477faa,navy=0x345578,
 pale=0xb7d9ec,belly=0x79b8dd,edge=0x627b94,ink=0x182632,
 metal=0x919aa4,dark=0x37434d,red=0xd62b2a
const {cos,sin,PI}=Math

export function su27({root,add,rod,oval,joint}){
 // Build smooth normals across each surface before baking its individual paint panels.
 function surface(parent,rows,paint){
  const vertices=rows.flat(2),indices=[],width=rows[0].length
  for(let i=1;i<rows.length;i++)for(let j=1;j<width;j++){
   const a=(i-1)*width+j-1,b=a+width
   indices.push(a,b,a+1,b,b+1,a+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  const mesh=g.toNonIndexed(),colors=[],c=new T.Color()
  for(let i=1;i<rows.length;i++)for(let j=1;j<width;j++){
   c.set(paint(i,j))
   for(let k=0;k<6;k++)colors.push(c.r,c.g,c.b)
  }
  mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  add(parent,mesh,white,0,0,0)
  g.dispose()
 }
 function panel(parent,color,...points){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
  g.computeVertexNormals()
  add(parent,g,color,0,0,0)
 }
 function loft(x,stations,paint,steps=32){
  const rows=stations.map(([z,y,w,h])=>Array.from({length:steps+1},(_,j)=>{
   const a=2*PI*j/steps
   return [x+w*sin(a),y+h*cos(a),z]
  }))
  surface(root,rows,paint)
 }
 // The radome dips below the cockpit. The shoulders broaden into the wing roots.
 const hull=[
  [-10.62,-.33,.025,.025],[-10.32,-.29,.16,.17],[-9.73,-.21,.35,.35],
  [-9.12,-.13,.5,.49],[-8.36,-.07,.64,.62],[-7.68,-.01,.71,.69],
  [-7.58,0,.72,.70],[-6.88,.04,.75,.75],[-6.08,.06,.77,.8],
  [-5.18,.08,.79,.82],[-4.26,.12,.81,.8],[-3.45,.17,.84,.71],
  [-2.7,.16,1.05,.65],[-1.7,.13,1.42,.62],[-.4,.09,1.83,.55],
  [1.2,.07,2.14,.48],[3.1,.05,2.15,.43],[4.65,.04,2.03,.42],
  [5.95,.04,1.83,.36],[6.6,.01,1.61,.31],[7.3,0,1.13,.29],
  [8,0,.67,.28],[8.8,.01,.46,.25],[9.8,.02,.3,.2],[10.35,.02,.18,.14],[10.55,.02,.04,.04]
 ]
 loft(0,hull,(i,j)=>{
  if(i<6)return white
  if(i===6)return edge
  if(i>23)return i===24?edge:white
  if(j>8&&j<=24)return belly
  if(i<11)return j===7||j===26?sky:blue
  const stripe=Math.min(j,33-j)
  if(i<14||i>=20)return sky
  return stripe<=(i<15?2:i<17?4:3)&&i<19?navy:i>16?blue:sky
 })
 rod(root,metal,[0,-.42,-11.35],[0,-.33,-10.62],.009,.036)
 // Bubble canopy, windscreen bow, headrest and helmet.
 const canopy=[
  [-6.98,.77,.04,.03],[-6.62,.76,.25,.36],[-6.16,.75,.4,.66],
  [-5.78,.74,.47,.81],[-5.34,.72,.52,.87],[-4.85,.72,.52,.85],
  [-4.35,.72,.48,.68],[-3.85,.72,.39,.41],[-3.38,.72,.18,.13]
 ]
 const glass=canopy.map(([z,y,w,h])=>Array.from({length:21},(_,j)=>{
  const a=PI*(j/20-.5)
  return [w*sin(a),y+h*cos(a),z]
 }))
 const glazing=joint(root,0,0,0)
 glazing.userData.glass=true
 surface(glazing,glass,(i,j)=>i===3?edge:j<3||j>18?0x193245:i<3?0x294e67:0x375674)
 for(const side of [-1,1]){
  for(let i=1;i<glass.length;i++){
   const j=side<0?0:20
   rod(root,navy,glass[i-1][j],glass[i][j],.035)
  }
 }
 for(let j=1;j<=20;j++){
  rod(root,sky,glass[2][j-1],glass[2][j],.024)
 }
 oval(root,ink,0,1.04,-4.67,.33,.39,.25)
 oval(root,ink,0,.78,-5.24,.47,.12,1.45)
 oval(root,dark,0,1,-5.1,.32,.22,.33)
 oval(root,white,0,1.22,-5.24,.17,.2,.2)
 oval(root,ink,0,1.24,-5.38,.16,.12,.08)
 oval(root,metal,.03,.85,-7.08,.13,.13,.15)
 oval(root,0x243749,.03,.91,-7.14,.1,.094,.107)
 // The curved leading edges of the root extensions run into the swept wings.
 const surfaces=[]
 for(const s of [-1,1]){
  const P=(x,y,z)=>[s*x,y,z]
  // Painted markings lie just above the skin on both sides.
  function star(point,radius){
   for(const [size,color,offset] of [[radius,white,0],[radius*.86,red,.008]]){
    const v=Array.from({length:10},(_,i)=>{
     const a=i*PI/5,r=size*(i%2?.42:1)
     return point(r*sin(a),r*cos(a),offset)
    })
    for(let i=0;i<10;i++)panel(root,color,point(0,0,offset),v[i],v[(i+1)%10])
   }
  }
  const number=[
   [[0,1],[.55,1],[.55,.5],[0,.5],[0,0],[.55,0]],
   [[0,1],[.59,1],[.19,0]]
  ]
  for(const [i,lines] of number.entries()){
   const points=lines.map(([u,v])=>P(.78-.055*(v-.44)**2,-.22+v*.57,-6.77+s*(.41-i*.48-u*.5)))
   for(let k=1;k<points.length;k++){
    rod(root,white,points[k-1],points[k],.048)
    const raised=point=>[point[0]+s*.032,point[1],point[2]]
    rod(root,red,raised(points[k-1]),raised(points[k]),.032)
   }
  }
  function wing(parent,sections,paint){
   const rows=sections.map(([x,y,front,back,t])=>{
    const mid=front+(back-front)*.32
    return [[front,0],[front+.08,.52],[mid,1],[back-.34,.28],[back,0],
     [back-.34,-.28],[mid,-1],[front+.08,-.52],[front,0]].map(([z,h])=>P(x,y+t*h,z))
   })
   surface(parent,rows,paint)
  }
  wing(root,[
   [.68,.15,-5.34,4.86,.39],[.91,.14,-4.9,4.86,.33],[1.18,.12,-4.31,4.83,.29],
   [1.56,.1,-3.43,4.78,.26],[2.05,.08,-2.48,4.68,.22],[2.52,.07,-1.43,4.55,.19],
   [3.15,.06,-.75,4.45,.15],[4.04,.03,.06,4.31,.13],[4.96,.01,.91,4.18,.11],
   [5.9,-.01,1.78,4.05,.09],[6.65,-.03,2.46,3.93,.075],[7.25,-.05,3.03,3.84,.06]
  ],(i,j)=>{
   if(j>4)return belly
   if(i<=3)return j===1?blue:sky
   if(i<6)return j<3?navy:blue
   if(i<8)return j<=(i===6?1:2)?sky:navy
   if(i<10)return j<=i-7?blue:sky
   return j<=2?blue:pale
  })
  // Thin seams and moving outer trailing edges.
  for(const [x,y,front,back,t] of [[3.15,.06,-.75,4.45,.15],[4.96,.01,.91,4.18,.11],[6.65,-.03,2.46,3.93,.075]]){
   const mid=P(x,y+t,front+(back-front)*.32)
   rod(root,edge,P(x,y+t*.52,front+.08),mid,.012)
   rod(root,edge,mid,P(x,y+t*.28,back-.34),.012)
   rod(root,edge,P(x,y+t*.28,back-.34),P(x,y,back),.012)
  }
  star((u,v,d)=>P(5.74+u,.097-u*.021+v*.023+d,2.89-v),.53)
  wing(root,[[2.56,.07,4.52,5.17,.055],[4.76,.015,4.2,4.87,.046]],()=>sky)
  const aileron=joint(root,0,0,4.12)
  wing(aileron,[[4.8,.015,.08,.73,.055],[7.22,-.05,-.28,.4,.042]],(i,j)=>j<5?blue:belly)
  rod(root,edge,P(7.26,-.05,2.8),P(7.26,-.05,4.83),.087,.071)
  rod(root,white,P(7.26,-.05,2.56),P(7.26,-.05,2.8),.015,.085)
  oval(root,s>0?0x20d790:red,s*7.29,-.01,2.85,.06,.065,.08)
  // Intake lips with a sloping upper edge and recessed dark duct.
  const lip=[P(.74,-.45,-2.58),P(2.15,-.45,-2.58),P(2.19,-1.49,-1.81),P(.71,-1.49,-1.81)]
  const duct=[P(.87,-.55,-1.12),P(2.02,-.55,-1.12),P(2.01,-1.39,-.84),P(.88,-1.39,-.84)]
  const aft=[P(.63,-.18,.42),P(2.25,-.18,.42),P(2.24,-1.53,.42),P(.65,-1.53,.42)]
  for(let j=0;j<4;j++){
   const k=(j+1)%4
   panel(root,dark,lip[j],lip[k],duct[k],lip[j],duct[k],duct[j])
   panel(root,belly,lip[j],lip[k],aft[k],lip[j],aft[k],aft[j])
   rod(root,metal,lip[j],lip[k],.033)
  }
  panel(root,ink,duct[0],duct[1],duct[2],duct[0],duct[2],duct[3])
  for(let j=0;j<5;j++)rod(root,edge,P(.8,-1.55,.11+j*.085),P(2.12,-1.55,.11+j*.085),.014)
  // Separate nacelles, heat-stained metal bands and petalled nozzle rims.
  const x=s*1.44
  loft(x,[[.1,-.8,.8,.73],[1.1,-.73,.83,.84],[2.9,-.61,.85,.92],[4.4,-.49,.84,.94],
   [5.65,-.44,.83,.9],[6.1,-.42,.81,.83],[6.24,-.42,.8,.81],[6.8,-.42,.76,.76],
   [7.17,-.42,.74,.74],[7.3,-.42,.735,.735],[7.55,-.42,.715,.715],[8.48,-.42,.59,.59]],
   (i,j)=>i<5?belly:i===5?edge:i===6?dark:i===7?0x797c7c:i===8?0x696564:i===9?dark:j%2?0x605c57:0x928877,24)
  for(let j=0;j<24;j++){
   const a=j*PI/12
   rod(root,dark,[x+.715*sin(a),-.42+.715*cos(a),7.55],[x+.59*sin(a),-.42+.59*cos(a),8.48],.018,.011)
  }
  loft(x,[[8.48,-.42,.59,.59],[8.48,-.42,.535,.535],[7.94,-.42,.48,.48],
   [7.94,-.42,.29,.29],[7.94,-.42,.015,.015]],i=>[ink,metal,dark,0x8e4b2a,0xb66b3e][i],24)
  // Fixed fin, movable rudder and lower strake.
  const fin=(color,...points)=>{
   for(const side of [-1,1]){
    const v=points.map(([z,y])=>P(1.81+side*.07,y,z))
    panel(root,color,v[0],v[1],v[2],v[0],v[2],v[3])
   }
  }
  fin(blue,[2.87,.21],[5.58,3.35],[6.72,3.35],[6.46,.21])
  fin(white,[5.58,3.35],[6.29,4.36],[7.58,4.36],[7.58,3.35])
  for(const side of [-1,1]){
   const v=[[2.87,.21],[4.62,2.24],[5.95,1.7],[5.84,.21]].map(([z,y])=>P(1.81+side*.076,y,z))
   panel(root,navy,v[0],v[1],v[2],v[0],v[2],v[3])
  }
  for(const side of [-1,1])star((u,v,d)=>P(1.81+side*(.082+d),2.61+v,5.65+u),.49)
  rod(root,edge,P(1.81,.21,2.87),P(1.81,3.35,5.58),.075,.057)
  rod(root,white,P(1.81,3.35,5.58),P(1.81,4.36,6.29),.058,.04)
  rod(root,white,P(1.81,4.36,6.29),P(1.81,4.36,7.58),.04)
  rod(root,white,P(1.81,4.36,7.58),P(1.81,3.35,7.58),.045)
  rod(root,navy,P(1.81,.25,7.58),P(1.81,3.35,7.58),.035)
  const rudder=joint(root,s*1.81,0,6.49)
  const r=(y,z)=>[0,y,z]
  panel(rudder,sky,r(.25,0),r(3.35,.23),r(3.35,1.09),r(.25,0),r(3.35,1.09),r(.25,1.08))
  rod(rudder,edge,r(.25,0),r(3.35,.23),.037)
  rod(root,navy,P(1.81,.35,5.48),P(1.81,.35,7.69),.24,.135)
  panel(root,blue,P(2.22,-.68,4.86),P(2.27,-1.56,6.74),P(2.25,-1.56,7.56),
   P(2.22,-.68,4.86),P(2.25,-1.56,7.56),P(2.22,-.49,7.58))
  // All-moving tailplanes, with the pivot on the outer shoulder.
  const tail=joint(root,s*2.12,0,6.65)
  wing(tail,[[0,.04,-1.9,2.1,.15],[1.22,.01,-.88,1.96,.11],[2.86,-.03,.52,1.74,.061]],
   (i,j)=>j>4?belly:i===1?blue:sky)
  rod(tail,edge,[0,.04,-1.9],[s*2.86,-.03,.52],.04,.021)
  surfaces.push({s,tail,aileron,rudder})
 }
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

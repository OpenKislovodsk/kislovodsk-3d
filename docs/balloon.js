import * as T from './three.module.min.js'

// The basket floor is the origin, the passenger faces -Z. Each moving part
// has a single vertex-coloured mesh, including all the individual strands.
const {sin,cos,PI}=Math
const tau=2*PI
const up=new T.Vector3(0,1,0)
const dark=0x202633,steel=0xb2bdc3,brass=0xd8ad65,leather=0x633624

function batch(){
 const positions=[],colors=[],indices=[]
 function add(geometry,color){
  const start=positions.length/3
  const {position}=geometry.attributes
  const shade=new T.Color(color)
  for(let i=0;i<position.count;i++){
   positions.push(position.getX(i),position.getY(i),position.getZ(i))
   const light=geometry.attributes.color?.getX(i)??1
   colors.push(shade.r*light,shade.g*light,shade.b*light)
  }
  for(let i=0;i<geometry.index.count;i++)indices.push(start+geometry.index.getX(i))
  geometry.dispose()
 }
 function rod(a,b,r,color,sides=6,end=r){
  const start=new T.Vector3(...a),delta=new T.Vector3(...b).sub(start)
  const g=new T.CylinderGeometry(end,r,delta.length(),sides)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize()))
  const mid=start.addScaledVector(delta,.5)
  add(g.translate(mid.x,mid.y,mid.z),color)
 }
 function box(x,y,z,w,h,d,color){
  add(new T.BoxGeometry(w,h,d).translate(x,y,z),color)
 }
 function oval(x,y,z,w,h,d,color){
  add(new T.SphereGeometry(1,12,8).scale(w,h,d).translate(x,y,z),color)
 }
 function finish(material){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return new T.Mesh(g,material)
 }
 return {add,rod,box,oval,finish}
}

// The crown and open throat are joined by 24 slightly inflated fabric gores.
// Narrow dark seams follow the vertical load tapes through each colour band.
function envelope({add,rod}){
 const outline=[
  [3.72,1.02],[4.38,1.38],[5.15,1.64],[6.3,2.56],[7.6,4.14],
  [9.1,5.94],[10.65,7.18],[12.35,7.8],[13.9,7.64],[15.4,6.91],
  [16.65,5.75],[17.7,4.36],[18.46,3.03],[18.97,1.86],[19.29,.89],[19.4,0]
 ]
 const profile=new T.CatmullRomCurve3(outline.map(([y,r])=>new T.Vector3(r,y,0)))
 const bands=[dark,dark,0x163954,0x165575,0x168d9a,0x2eb1a8,0xfff0c4,
  0xf7a634,0xf07930,0xd34a31,0xb73533,0xffdf91,0xf5a028,0xb52a30,0xb52a30]
 const steps=8,gores=24
 const rows=profile.getPoints((outline.length-1)*3)
 for(let panel=0;panel<gores;panel++){
  for(let band=0;band<bands.length;band++){
   const points=[],triangles=[],tapes=[]
   for(let k=0;k<=3;k++){
    const {x:r,y}=rows[band*3+k]
    for(let j=0;j<=steps;j++){
     const angle=tau*(panel+j/steps)/gores
     const inflated=r*(1+.013*sin(PI*j/steps))
     points.push(inflated*cos(angle),y,inflated*sin(angle))
     const value=j===0||j===steps ? .66 : 1
     tapes.push(value,value,value)
     if(j&&k){
      const i=k*(steps+1)+j
      triangles.push(i-steps-2,i-1,i,i-steps-2,i,i-steps-1)
     }
    }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(points,3))
   g.setAttribute('color',new T.Float32BufferAttribute(tapes,3))
   g.setIndex(triangles)
   const shade=new T.Color(bands[band]).multiplyScalar(panel%2?.91:1)
   add(g,shade)
  }
  // Three lines from each corner reach the reinforced lip of the skirt.
  if(panel%2===1){
   const angle=panel*tau/gores
   const x=cos(angle)>0?1:-1,z=sin(angle)>0?1:-1
   rod([x*.82,2.14,z*.62],[1.02*cos(angle),3.72,1.02*sin(angle)],.012,steel,5)
  }
 }
 // The open lower edge stays visible when looking up through the basket.
 for(const [y,r,color] of [[3.72,1.02,0x171e2a],[4.38,1.38,0x414b57],[18.97,1.86,0xffcf75]]){
  add(new T.TorusGeometry(r,.027,6,72).rotateX(PI/2).translate(0,y,0),color)
 }
}

function basket({add,box,rod,oval}){
 // Rounded rectangular perimeter, the spacing stays constant around corners.
 const stakes=[]
 for(let i=0;i<4;i++){
  const angle=PI*i/2
  const x=i===0||i===3 ? .83 : -.83,z=i<2?.64:-.64
  for(let j=0;j<5;j++){
   const a=angle+j*PI/8
   stakes.push([x+.13*cos(a),z+.13*sin(a)])
  }
  const length=i%2?1.28:1.66
  for(let j=1;j<=(i%2?15:19);j++){
   const u=length*j/(i%2?16:20)
   const a=angle+PI/2
   stakes.push([x+.13*cos(a)-u*sin(a),z+.13*sin(a)+u*cos(a)])
  }
 }
 const count=stakes.length
 const reeds=[0xb87939,0xc98944,0xe0a45c,0xd19250,0xae703c]
 box(0,.05,0,1.84,.1,1.46,0x704322)
 for(const x of [-.7,.7])box(x,.025,0,.12,.05,1.54,leather)
 for(const [x,z] of stakes)rod([x,.09,z],[x,1.08,z],.014,0xa36b36,5)
 for(let j=0;j<26;j++){
  const points=[],indices=[]
  for(let i=0;i<count;i++){
   const [x,z]=stakes[i]
   const prev=stakes[(i+count-1)%count],next=stakes[(i+1)%count]
   const dx=next[0]-prev[0],dz=next[1]-prev[1],n=Math.hypot(dx,dz)
   const weave=(i+j)%2?.019:-.019
   const u=x+dz/n*weave,v=z-dx/n*weave,y=.137+j*.036
   points.push(u,y-.018,v,u,y+.018,v)
   const a=i*2,b=(a+2)%(count*2)
   indices.push(a,b,a+1,b,b+1,a+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(indices)
  add(g,reeds[j%reeds.length])
 }
 for(let i=0;i<count;i++){
  const [x,z]=stakes[i],[u,v]=stakes[(i+1)%count]
  rod([x,.11,z],[u,.11,v],.04,leather)
  rod([x,1.08,z],[u,1.08,v],.048,leather)
 }
 for(const x of [-.82,.82])for(const z of [-.62,.62]){
  rod([x,1.04,z],[x,2.12,z],.041,dark,10)
  for(const y of [1.14,1.95,2.1])rod([x,y,z],[x,y+.062,z],.048,steel,10)
  box(x,.53,z,.097,.9,.095,leather)
  rod([x,.07,z],[x,1.06,z],.063,leather,8)
 }
 for(const x of [-.82,.82])rod([x,2.14,-.62],[x,2.14,.62],.026,steel)
 for(const z of [-.62,.62])rod([-.82,2.14,z],[.82,2.14,z],.026,steel)
 for(const x of [-.24,.24]){
  rod([x,2.14,-.62],[x,2.14,.62],.022,steel)
  rod([x,2.01,0],[x,2.36,0],.164,steel,18)
  rod([x,2.08,0],[x,2.2,0],.182,dark,18)
  for(let j=0;j<5;j++){
   add(new T.TorusGeometry(.167,.014,6,20).rotateX(PI/2).translate(x,2.22+j*.034,0),brass)
  }
  rod([x,2.365,0],[x,2.37,0],.134,dark,18)
  rod([x,2.02,0],[x,1.95,0],.068,brass)
  rod([x,1.96,0],[x-.14,1.96,0],.021,brass)
  oval(x-.14,1.96,0,.037,.039,.037,0xb63e26)
 }
 for(const x of [-.68,.68]){
  rod([x,.13,.51],[x,.91,.51],.146,steel,16)
  rod([x,.91,.51],[x,.997,.51],.115,steel,16,.064)
  rod([x,.997,.51],[x,1.071,.51],.045,brass,10)
  for(const y of [.38,.69])rod([x,y,.51],[x,y+.068,.51],.15,dark,16)
  rod([x,1.066,.51],[x,1.44,.57],.018,dark)
  rod([x,1.44,.57],[x*.36,2.06,.25],.016,dark)
 }
}

function pilot({oval,rod,box}){
 const jacket=0xa73227,skin=0xd39b72,hair=0x392c26
 const x=-.49
 oval(x,1.17,0,.216,.315,.145,jacket)
 oval(x,1.48,0,.116,.112,.118,0xeeb450)
 oval(x,1.64,-.03,.121,.168,.134,skin)
 oval(x,1.731,-.015,.135,.101,.145,hair)
 oval(x,1.758,-.034,.14,.084,.149,0x24415b)
 box(x,1.718,-.162,.266,.018,.174,0x24415b)
 for(const side of [-1,1]){
  const a=x+side*.178
  rod([a,1.39,0],[a+.034,1.201,-.173],.079,jacket,9,.059)
  const hand=side<0?[x-.184,1.14,-.588]:[x+.134,1.63,-.135]
  rod([a+.034,1.201,-.173],hand,.059,jacket,9,.046)
  oval(...hand,.055,.059,.059,dark)
  oval(x+side*.056,1.653,-.15,.058,.034,.018,dark)
  oval(x+side*.056,1.653,-.166,.045,.024,.007,0x4f6e82)
  rod([x+side*.097,1.659,-.14],[x+side*.116,1.65,-.034],.008,dark)
 }
 rod([x-.118,1.655,-.13],[x+.118,1.655,-.13],.008,dark)
 oval(x,1.608,-.158,.019,.027,.019,skin)
 rod([x-.031,1.568,-.142],[x+.031,1.568,-.142],.004,hair)
 box(x+.04,1.413,.144,.083,.192,.025,0xeeb450)
}

export function balloon(){
 const body=new T.Group(),shell=batch(),person=batch(),burner=batch()
 const paint=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.8})
 envelope(shell)
 basket(shell)
 pilot(person)
 const rider=person.finish(paint)
 for(const x of [-.24,.24]){
  burner.rod([x,0,0],[x,.65,0],.082,0xffaf31,12,.016)
  burner.rod([x,0,0],[x,.36,0],.055,0xffeca3,12,.011)
 }
 const flame=burner.finish(new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.86,depthWrite:false}))
 flame.position.y=2.37
 body.add(shell.finish(paint),rider,flame)
 let time=0
 return {
  body,paint,showPilot(show){rider.visible=show},
  animate(dt,turn,phase,slope){
   time+=dt
   flame.scale.y=(.2+.8*Math.max(0,sin(time*.56))+.14*Math.max(0,slope))*(1+.13*sin(time*17))
   flame.visible=flame.scale.y>.27
  }
 }
}

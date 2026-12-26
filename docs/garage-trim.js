import * as T from './three.module.min.js'

// Close-up trim is made in metres, facing +Z like the source vehicle.
// Batch the separate mouldings, mirror housings and wipers into one draw.
export function garageTrim(car,body){
 const vertices=[],colors=[],normals=[]
 const black=0x191e20,metal=0x90999e,chrome=0xc2c8ca
 const p=new T.Vector3(),normal=new T.Vector3()
 const box=new T.BoxGeometry(),ball=new T.SphereGeometry(1,20,12)
 function add(shape,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz))
  matrix.scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
  const nm=new T.Matrix3().getNormalMatrix(matrix),c=new T.Color(color)
  const {position,normal:direction}=shape.attributes
  for(const j of shape.index.array){
   p.fromBufferAttribute(position,j).applyMatrix4(matrix)
   normal.fromBufferAttribute(direction,j).applyNormalMatrix(nm)
   vertices.push(p.x,p.y,p.z)
   normals.push(normal.x,normal.y,normal.z)
   colors.push(c.r,c.g,c.b)
  }
 }
 const bar=(color,...args)=>add(box,color,...args)
 const oval=(color,...args)=>add(ball,color,...args)
 function wiper(x,y,z,length,angle){
  oval(black,x,y,z,.026,.023,.024)
  const dx=length*Math.cos(angle),dy=length*Math.sin(angle)
  bar(black,x+dx*.5,y+dy*.5,z,.99*length,.014,.017,0,0,angle)
  bar(black,x+dx,y+dy,z,.44,.024,.011,0,0,angle-.14)
  bar(metal,x+dx,y+dy+.014,z,.41,.003,.012,0,0,angle-.14)
 }
 function mirror(side,x,y,z,width,height,depth){
  const center=side*(x+width*.5)
  bar(black,side*(x+.034),y-.045,z,.13,.045,.05,0,0,side*.28)
  oval(black,center,y,z,width*.56,height*.57,depth*.58)
  oval(0x65747c,center,y,z-depth*.41,width*.48,height*.47,depth*.23)
  oval(0x1f2428,center,y,z+depth*.31,width*.48,height*.5,depth*.34)
 }
 function handle(side,x,y,z){
  oval(black,side*x,y,z,.018,.029,.104)
  bar(chrome,side*(x+.02),y,z,.019,.021,.172)
  oval(metal,side*(x+.025),y,z-.08,.011,.013,.013)
 }
 const ring=new T.TorusGeometry(1,.06,10,48)
 const {key}=car
 if(key==='niva'){
  const green=0x455e55
  for(const s of [-1,1]){
   // Upper indicators, the outer lip around each projector and the fog lamps.
   oval(black,s*.556,.904,1.686,.16,.069,.031)
   bar(0x293539,s*.558,.902,1.701,.256,.079,.022)
   bar(0x697675,s*.558,.926,1.715,.22,.005,.004)
   add(ring,0x20282a,s*.55,.718,1.753,.119,.119,.108)
   add(ring,metal,s*.55,.718,1.759,.101,.101,.076)
   add(ring,0x343c3f,s*.55,.718,1.761,.056,.056,.038)
   add(ring,black,s*.586,.434,1.833,.067,.067,.047)
   oval(0x758488,s*.586,.434,1.835,.054,.054,.013)
   for(let k=-2;k<=2;k++)bar(0x4c5556,s*.586+k*.017,.434,1.85,.005,.065,.003)
   bar(green,s*.662,.377,1.751,.238,.085,.145,0,s*.28)
   bar(black,s*.757,.812,-.443,.009,.013,1.535)
   bar(0x202829,s*.756,.887,.919,.02,.034,.126)
   bar(0x919696,s*.77,.888,.92,.007,.016,.088)
   for(let k=0;k<3;k++)bar(0x23292c,s*.704,1.19+k*.069,-1.265,.024,.053,.048)
   bar(0x232929,s*.757,.954,-.415,.018,.04,.151)
   for(const x of [.575,.705])bar(0x212627,s*x,.69,-1.751,.021,.23,.056)
   for(const y of [.583,.799])bar(0x212627,s*.64,y,-1.754,.141,.019,.058)
   bar(0x385349,s*.672,.461,-1.76,.201,.109,.102,0,-s*.37)
   bar(black,s*.61,.295,1.826,.216,.04,.063,0,s*.43)
  }
  for(let i=0;i<4;i++){
   const y=.632+i*.057
   bar(0x282e32,0,y,1.758,.855,.019,.037)
   bar(0x42494b,0,y+.01,1.778,.836,.003,.005)
  }
  for(let i=-4;i<=4;i++)bar(black,i*.087,.72,1.741,.013,.205,.02)
  oval(0x272d30,0,.712,1.784,.129,.063,.02)
  add(ring,metal,0,.712,1.802,.111,.052,.052)
  bar(chrome,.012,.71,1.806,.07,.012,.007,0,0,.24)
  bar(black,0,.297,1.875,1.24,.036,.052)
  bar(black,0,.841,-1.723,.596,.047,.059)
  bar(0x1b2527,0,.465,-1.821,.825,.132,.041)
  wiper(.032,1.059,-1.691,.21,.38)
 }else if(key==='GAZ-24'){
  // The first-series grille carries a narrow enamel badge.
  bar(0xc9cace,0,.728,2.313,.075,.122,.018)
  bar(0x981420,0,.728,2.324,.062,.11,.008)
  bar(0xebd7c5,0,.719,2.329,.044,.007,.003)
  for(const side of [-1,1]){
   add(ring,chrome,side*.695,.698,2.247,.105,.105,.09)
   for(const z of [-1.19,1.59]){
    const cap=new T.TorusGeometry(.129,.006,8,40)
    add(cap,0xb7bdc0,side*.83,.324,z,1,1,1,0,Math.PI/2)
   }
  }
 }else if(key==='GAZ-66'){
  for(const s of [-1,1]){
   handle(s,1.024,1.419,1.358)
   bar(black,s*.983,1.055,1.753,.043,.087,.32)
   bar(0x829064,s*.978,1.096,1.748,.051,.018,.325)
   bar(0x2e3430,s*.884,1.045,2.628,.054,.21,.036)
   bar(0x797c71,s*.955,1.607,2.193,.035,.14,.063)
   for(const z of [-2.64,-1.45,-.227]){
    bar(0x343932,s*1.024,1.256,z,.035,.454,.05)
    for(let i=0;i<2;i++)oval(metal,s*1.048,1.135+i*.23,z,.013,.02,.02)
   }
   bar(0x121910,s*.875,.834,-2.59,.367,.47,.024)
   bar(0x404838,s*.881,1.071,-2.601,.376,.055,.043)
   bar(0x262922,s*.746,.761,2.919,.114,.143,.043)
   bar(metal,s*.749,.77,2.947,.049,.06,.044)
  }
  for(let i=-8;i<=8;i++)bar(0x313826,i*.057,1.29,2.724,.015,.454,.033)
  for(const y of [1.067,1.51])bar(0x727953,0,y,2.745,1.0,.021,.029)
  bar(0x242625,0,1.59,2.696,.144,.046,.048)
  bar(chrome,0,1.59,2.721,.078,.01,.006)
 }else if(key==='minibus'){
  for(const s of [-1,1]){
   mirror(s,.967,1.737,1.044,.246,.338,.158)
   handle(s,1.004,1.289,.383)
   bar(black,s*1.012,.778,-.906,.023,.06,3.58)
   bar(0x343637,s*1.004,1.214,-2.473,.019,.04,.21)
   bar(0x202427,s*.981,1.173,1.28,.021,.753,.014)
   bar(0xcccac2,s*.939,.571,2.248,.017,.028,.733)
   bar(0x272c31,s*.772,.417,3.03,.239,.091,.045)
   oval(0xbec9c8,s*.772,.416,3.058,.084,.035,.015)
  }
  for(const y of [.741,.814,.888,.961])bar(0xbec5c9,0,y,3.054,.993,.025,.017)
  bar(0x171e22,0,1.291,2.117,1.51,.056,.048)
  wiper(-.585,1.325,2.138,.35,.11)
  wiper(.108,1.325,2.138,.35,.11)
 }else if(key==='Ikarus-280'){
  for(const s of [-1,1]){
   mirror(s,1.187,2.13,8.145,.205,.406,.139)
   bar(black,s*1.046,2.451,8.171,.032,.054,.065)
   bar(0x322f26,s*1.163,.596,8.188,.114,.1,.042)
   for(const z of [1.07,3.23,5.41,7.57]){
    bar(0x5d543b,s*1.252,.77,z,.009,.128,.186)
    bar(0xebb838,s*1.259,.769,z,.008,.087,.146)
   }
   for(const z of [1.44,6.31])bar(0x222526,s*1.251,1.36,z,.018,.025,.625)
   bar(0x777d7c,s*.916,.927,8.213,.244,.244,.018)
   add(ring,0xb5bdbd,s*.916,.937,8.245,.121,.121,.104)
  }
  for(let n=0;n<6;n++)bar(0x292d2c,0,.827+.039*n,8.235,1.39,.023,.024)
  for(let n=0;n<5;n++)bar(0x919392,0,.846+.039*n,8.254,1.393,.006,.012)
  bar(0x252525,0,.564,8.336,2.35,.079,.044)
 }
 if(!vertices.length)return
 const geometry=new T.BufferGeometry()
 for(const [key,array] of [['position',vertices],['normal',normals],['color',colors]]){
  geometry.setAttribute(key,new T.Float32BufferAttribute(array,3))
 }
 const trim=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true}))
 trim.rotation.y=Math.PI
 body.add(trim)
}

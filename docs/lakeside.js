import * as T from './three.module.min.js'

const {PI,cos,sin,atan2,hypot}=Math
// OpenStreetMap r6951471, the former shoreline at the Podkumok.
export const newLakeOutline=[
 -474,-4291,-472,-4281,-455,-4251,-421,-4222,-415,-4205,-405,-4192,
 -350,-4152,-309,-4134,-282,-4127,-256,-4131,-215,-4153,-197,-4158,
 -191,-4153,-193,-4144,-210,-4131,-235,-4118,-241,-4112,-243,-4103,
 -241,-4086,-238,-4078,-231,-4072,-214,-4070,-198,-4078,-194,-4086,
 -168,-4091,-162,-4097,-157,-4124,-150,-4129,-123,-4133,-116,-4137,
 -106,-4161,-99,-4168,-89,-4169,-85,-4177,-81,-4184,-75,-4184,
 -67,-4177,-69,-4168,-62,-4167,-30,-4184,240,-4375,255,-4400,
 250,-4417,95,-4670,77,-4671,50,-4664,-195,-4527,-288,-4492,
 -313,-4478,-324,-4454,-322,-4436,-292,-4399,-266,-4375,-259,-4360,
 -271,-4357,-274,-4350,-313,-4332,-350,-4323,-358,-4318,-376,-4298,
 -423,-4293,-459,-4300,-468,-4297,-474,-4291,
]
const bronze='#66493b',wood='#8f643c',metal='#424447'

// The seated sculpture is a park landmark. Its position along the walk
// is approximate until the individual bench is georeferenced.
function bench(art,height){
 const x=-1862,z=-1265
 const b=art.place(x,height(x,z),z,.65)
 for(const u of [-1.04,1.04]){
  b.box(u,.24,0,.06,.48,.52,metal)
  b.box(u,.71,-.25,.07,.66,.08,metal)
  b.box(u,.57,0,.07,.05,.56,metal)
 }
 for(let j=0;j<5;j++){
  b.box(0,.47,.22-j*.11,2.34,.05,.094,wood)
  b.box(0,.57+j*.1,-.25,2.34,.087,.054,wood)
 }
 const y=b.frame(.22,0,.04)
 y.part('orb',0,.78,.06,.6,.69,.42,bronze)
 y.part('cup',0,.59,.14,.63,.32,.53,bronze)
 y.part('orb',0,1.19,.07,.31,.36,.3,bronze)
 y.part('orb',0,1.31,.045,.36,.17,.35,bronze)
 y.part('spire',-.04,1.42,.015,.28,.21,.34,bronze,0,.42)
 y.part('orb',0,1.19,.226,.066,.094,.14,'#805a43')
 for(const s of [-1,1]){
  y.part('orb',s*.055,1.22,.203,.058,.022,.032,'#473125')
  y.part('orb',s*.13,1.12,.04,.13,.21,.26,bronze)
 }
 y.rod(-.24,.94,.03,-.47,1.01,-.12,.13,bronze)
 y.rod(-.47,1.01,-.12,-.93,1.03,-.19,.09,bronze)
 y.part('orb',-.95,1.02,-.17,.2,.08,.15,bronze)
 y.rod(.24,.96,.04,.27,.77,.23,.12,bronze)
 y.rod(.27,.77,.23,.12,.68,.39,.09,bronze)
 y.part('orb',-.16,.51,.34,.34,.33,.63,bronze)
 y.part('orb',.11,.61,.29,.37,.35,.6,bronze)
 y.rod(-.12,.5,.48,-.06,.17,.47,.21,bronze)
 y.rod(.02,.65,.49,.37,.38,.54,.18,bronze)
 y.part('orb',-.07,.085,.57,.16,.16,.34,bronze)
 y.part('orb',.42,.32,.63,.19,.16,.33,bronze,0,.46)
}

function cafe(art,height){
 const x=-1971,z=-1444
 const p=art.place(x,height(x,z),z,-.16)
 const wall='#d2aa74',roof='#8c5448',frame='#634130'
 for(const [u,v,w,d,a] of [[0,0,12,5.8,0],[6.8,3.9,5.2,3.5,PI/2]]){
  const f=p.frame(u,0,v,a)
  f.box(0,1.4,0,w,3.8,d,wall)
  f.box(0,.25,0,w+.04,.58,d+.04,'#997551')
  for(const s of [-1,1]){
   f.box(0,3.67,s*d*.28,w+.6,.19,d*.6,roof,0,0,0,s*.35)
   for(let n=0;n<Math.ceil(w/.32);n++)f.box(n*.32-w/2,3.75,s*d*.28,.084,.14,d*.6,'#ad7060',0,0,0,s*.35)
   f.box(0,3.24,s*d*.56,w+.6,.16,.23,'#e4d3b5')
   for(let j=0;j<15;j++)f.box(0,.61+j*.17,s*(d/2+.03),w,.022,.04,'#be945d')
  }
  for(let j=0;j<4;j++){
   const a=(j-1.5)*w/4
   f.box(a,1.91,-d/2,w/4-.65,1.89,.12,frame)
   f.box(a,1.91,-d/2-.08,w/4-.86,1.69,.08,'#416068',0,0,2)
  }
 }
 p.box(-3.14,1.85,2.96,4.54,1.92,.18,frame)
 for(let j=0;j<4;j++)p.box(-4.82+j*1.12,1.92,3.07,1.02,1.59,.08,'#39474b',0,0,2)
 for(const u of [0,1.1])p.box(u,1.7,2.97,.5,1.81,.12,'#313936')
 p.box(4.38,1.24,2.97,1.6,2.48,.14,frame)
 p.sign(0,4.72,2.25,8.7,.88,'Под Самолётом','#e2f3fe','#365461',true)
 for(const u of [-4,4])p.rod(u,3.56,2.24,u,4.7,2.24,.067,metal)
 for(const u of [-3,0,3]){
  const f=p.frame(u,0,5.43)
  f.cyl(0,.4,0,.12,.8,metal)
  f.cyl(0,.8,0,1.2,.09,wood)
  for(const s of [-1,1])f.box(s*.82,.23,0,.45,.46,.5,wood)
 }
}

function hotel(art,height){
 const x=-1948,z=-1414
 const p=art.place(x,height(x,z),z,-.16)
 const plaster='#e8c67f',frame='#594338'
 p.box(0,2.7,0,18.1,6.9,10.3,plaster)
 for(const s of [-1,1]){
  p.box(0,6.57,s*2.54,18.5,.23,5.92,'#864a39',0,0,0,s*.38)
  p.box(0,3.24,s*5.2,18.16,.23,.21,'#f4ddae')
  for(let i=0;i<6;i++)for(const y of [1.58,4.61]){
   const u=i*2.88-7.2
   if(s===1&&i===3&&y<2)continue
   p.box(u,y,s*5.19,1.75,1.97,.13,'#f5e6ca')
   p.box(u,y,s*5.29,1.49,1.72,.12,'#51616a',0,0,2)
   p.box(u,y,s*5.37,.075,1.76,.08,frame)
   p.box(u,y+.35,s*5.37,1.52,.058,.08,frame)
   p.box(u,y-.99,s*5.3,1.84,.12,.31,frame)
  }
 }
 p.box(1.44,1.19,5.23,1.71,2.38,.16,frame)
 p.box(1.44,2.82,6.33,4.15,.16,2.42,'#493e39',0,0,0,.09)
 for(const u of [-.42,3.32])p.cyl(u,1.33,7.43,.14,2.66,frame)
 p.sign(1.45,3.31,7.41,3.9,.57,'На Озёрной','#f7ebd3','#594338',true)
 for(let i=0;i<6;i++){
  const [u,,v]=p.world(1.37,0,8.15+i*.85)
  const walkway=art.place(u,height(u,v),v,-.16)
  walkway.box(0,.05,0,2.1,.17,.86,'#c5bdb2')
  for(const side of [-1,1]){
   const q=walkway.frame(side*1.42,0,0)
   q.part('hedge',0,.25,0,.68,.57,.78,'#4e6f35')
   for(let j=0;j<3;j++)q.part('orb',(j-1)*.15,.51,.04,.13,.13,.14,j%2?'#ffddd7':'#cf4566')
  }
 }
}

function trout(art,height,lakes,road){
 const fish=new T.InstancedMesh(new T.SphereGeometry(1,7,4),new T.MeshLambertMaterial({color:0xe6a273}),180)
 fish.name='Форель · проточные бассейны'
 road.add(fish)
 const matrix=new T.Object3D(),swimmers=[]
 for(const ring of lakes){
  if(ring.length!==10||ring[0]<-1850||ring[0]>-1660||ring[1]>-3030||ring[1]<-3130)continue
  const [x,z,u,v,a,b]=ring
  const length=hypot(u-x,v-z),width=hypot(a-u,b-v)
  if(length<33||width>12)continue
  const angle=atan2(v-z,u-x)
  const cx=(x+a)*.5,cz=(z+b)*.5
  // Each basin has a level water surface. Lift the rim above all four
  // corners of the piecewise planar terrain, including the middle seam.
  const y=Math.max(height(cx,cz),height(x,z),height(u,v),height(a,b),height(ring[6],ring[7]))
  const f=art.place(cx,y,cz,angle)
  const depth=Math.max(1,y-Math.min(height(x,z),height(u,v),height(a,b),height(ring[6],ring[7]))+.35)
  for(const side of [-1,1]){
   const k=side*width*.5
   f.box(0,.66-depth*.5,k,length+.48,depth,.34,'#d2c9ae')
   f.box(0,.68,k,length+.48,.11,.47,'#eee5d2')
   f.box(side*length*.5,.66-depth*.5,0,.34,depth,width,'#d8d4c2')
   f.box(side*length*.5,.65,0,.12,.15,1.3,metal)
  }
  f.box(0,.42,0,length-.18,.08,width-.26,'#3f6d63')
  for(let i=0;i<10;i++)swimmers.push({cx,cz,y,angle,length,width,phase:i*2.133+cx})
 }
 fish.count=swimmers.length
 fish.frustumCulled=false
 return (time,cam,season)=>{
  fish.visible=season!=='winter'&&hypot(cam.position.x+1740,cam.position.z+3090)<145
  if(!fish.visible)return
  for(const [i,{cx,cz,y,angle,length,width,phase}] of swimmers.entries()){
   const t=time*.095+phase
   const a=length*.4*sin(t),b=width*.35*cos(t*2+phase)
   matrix.position.set(cx+a*cos(angle)-b*sin(angle),y+.52,cz+a*sin(angle)+b*cos(angle))
   matrix.rotation.y=-angle-atan2(-width*.7*sin(t*2+phase),length*.4*cos(t))
   matrix.scale.set(.29,.063,.081)
   matrix.updateMatrix()
   fish.setMatrixAt(i,matrix.matrix)
  }
  fish.instanceMatrix.needsUpdate=true
 }
}

export function lakeside(art,height,lakes,scene){
 art.level('land',850)
 art.identify('Баба-яга · Комсомольский парк')
 bench(art,height)
 art.level('public',1200)
 art.identify('Кафе «Под самолётом»')
 cafe(art,height)
 art.level('hotel',1200)
 art.identify('Гостиница на Озёрной')
 hotel(art,height)
 art.level('water',1200)
 art.identify('Форелевый племенной завод')
 const update=trout(art,height,lakes,scene)
 art.identify(null)
 return update
}

import {taxiways} from './kmv-taxiways.js?v=1'
import {gradeRunway} from './kmv-flights.js?v=8'
import {kmvNetwork} from './kmv-network.js?v=1'
import {exhibitionCentre} from './kmv-expo.js?v=1'
import {airportSquare} from './airport-square.js?v=1'
import {terminalFacade} from './kmv-terminal.js?v=2'
import {kmvBounds,regionalCover} from './kmv.js?v=5'
import {stationRoads} from './rail-data.js?v=5'
import {buildRail} from './rail-terrain.js?v=7'
import {roadsideHouses,roadsideTrees} from './airport-rural.js?v=1'
import * as T from './three.module.min.js'
import {mountainTerrain,roadMesh} from './jilyTerrain.js?v=32'
import {airportLine,airportBranches,airportOutlines,monasteryOutlines,airportMore,airportBridges} from './airport-data.js?v=1'
import {airportAt,airportName,airportRoad,airportBase,airportParking,airportStops,roadLabels,airportLocal,expoBase,expoLane,connectCityRoads} from './airport.js?v=7'

const {sin,cos,atan2,PI,hypot}=Math
export function airportTerrain(bytes){
 const terrain=mountainTerrain(bytes,kmvBounds)
 gradeRunway(terrain.geometry)
 const {position}=terrain.geometry.attributes
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),z=position.getZ(i)
  const hit=airportAt(x,z,8)
  if(hit&&position.getY(i)>hit.y-.17){
   const cut=1-T.MathUtils.smoothstep(hit.edge,2,8)
   position.setY(i,T.MathUtils.lerp(position.getY(i),hit.y-.17,cut))
  }
  if(x<28300||x>30050||z< -35670||z> -34400)continue
  const [u,v]=airportLocal(x,z)
  const edge=Math.max(-420-u,u-236,-330-v,v-137)
  const expoEdge=Math.max(28565-x,x-28822,-34890-z,z+34628)
  const target=edge<expoEdge?airportBase:expoBase
  const weight=1-T.MathUtils.smoothstep(Math.min(edge,expoEdge),0,90)
  position.setY(i,T.MathUtils.lerp(position.getY(i),target-.35,weight))
 }
 terrain.geometry.computeVertexNormals()
 return terrain
}
function surface(group,outline,y,color,name){
 const geometry=new T.ShapeGeometry(new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z))))
 geometry.rotateX(-PI/2)
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({color,side:T.DoubleSide}))
 mesh.position.y=y
 mesh.name=name
 group.add(mesh)
}

function terminal(art,road,terrain){
 const angle=atan2(116,181)
 const at=(x,z)=>art.place(x,airportBase,z,angle)
 const hall=at(29708,-35200)
 art.level('public',2200)
 art.identify(airportName)
 const windows='#345065',frame='#c1c8c9',wall='#e2e1dc',steel='#647686'
 terminalFacade(art,hall)
 for(const [x,z,w,d,h] of [[29393,-35399,112,40,8],[29444,-35297,45,30,5.6],[29383,-35195,37,23,5]]){
  const q=at(x,z)
  q.box(0,h/2,0,w,h,d,wall)
  q.box(0,h+.21,0,w+.75,.42,d+.9,steel)
  for(const side of [-1,1]){
   q.box(0,h*.58,side*d*.5,w-.8,h*.57,.15,windows)
   for(let i=0;i<w/3;i++)q.box(-w/2+i*3,h*.58,side*(d*.5+.12),.16,h*.68,.18,frame)
  }
 }
 art.identify('Грузовой терминал')
 const cargo=at(29234,-35418)
 cargo.box(0,4,0,70,8,28,wall)
 cargo.box(0,8.4,0,71,.8,29,steel)
 for(let i=-2;i<=2;i++){
  cargo.box(i*12,2.6,14.1,6.8,5.2,.25,'#41535c')
  cargo.box(i*12,5.9,15.7,8,.35,3.6,steel)
 }
 cargo.sign(0,7.05,14.3,26,1.25,'ГРУЗОВОЙ ТЕРМИНАЛ','#fff',steel)
 art.identify(airportName)
 const arrival=at(29393,-35399)
 for(const z of [-20,20]){
  for(const y of [2.7,5.6])arrival.box(0,y,z,111,1.72,.26,'#244766')
  for(let i=0;i<15;i++)arrival.box((i-7)*7.45,4.05,z+.2,.13,6.14,.23,'#dbe3e4')
 }
 arrival.box(0,8.9,20,114,1.34,1.8,'#ebedef')
 arrival.sign(-24,9.14,21.05,29,1.72,'АЭРОПОРТ','#234977','#ebedef')
 arrival.sign(0,7.7,20.21,30,1.22,'ПРИЛЁТ  ·  ARRIVALS','#fff','#354867')
 arrival.sign(33,7.7,20.21,24,1.22,'ТАМОЖНЯ  ·  CUSTOMS','#fff','#354867')
 art.level('land',1900)
 art.identify(airportParking)
 const parking=at(29547,-35200)
 const bus=parking.frame(-2,0,128)
 parking.box(-2,-.08,119,67,.36,33,'#777e81')
 parking.box(-2,.15,107,62,.16,4,'#d5d6cc')
 parking.box(-2,.14,77,6,.21,59,'#6d7778')
 for(const u of [-28,-16,12,24]){
  parking.box(u,.22,111,.12,.04,10,'#f7f3dc')
  parking.cyl(u,3.1,124,.2,6.2,steel)
  parking.box(u,6.15,122.75,.48,.22,2.8,'#e8e7df')
 }
 bus.box(0,.12,0,25,.24,9,'#bdbab3')
 bus.box(0,3.52,0,25,.33,7,steel)
 for(const u of [-11,-4,4,11]){
  bus.box(u,1.7,-2.6,.28,3.4,.28,steel)
  bus.box(u,1.7,2.6,.28,3.4,.28,steel)
 }
 bus.box(0,1.5,-2.6,22,2.84,.14,windows)
 bus.sign(0,3.69,3.64,20,1.12,'АВТОСТАНЦИЯ · АЭРОПОРТ','#fff','#1d5274')
 parking.box(90,-.18,9,184,.58,21,'#595e61')
 parking.box(90,-.08,23,187,.34,8,'#56585a')
 parking.box(90,.12,20.4,186,.04,.12,'#e0ded7')
 parking.box(90,.12,25.8,186,.04,.12,'#e0ded7')
 parking.box(-6,-.22,13,23,.6,14,'#56585a')
 parking.box(154,.07,-8,60,.23,6,'#bcb7a9')
 parking.box(118,.06,-19,145,.21,22,'#bcb7a9')
 parking.box(93,.12,-3,197,.24,4,'#bdb8ab')
 for(let i=0;i<45;i++){
  const x=2+i*4
  parking.box(x,.13,5.2,.11,.05,6.8,'#e7e2cf')
  if(i%6===1){
   parking.cyl(x,3,-2.1,.19,6,steel)
   parking.box(x,6,.15,.41,.15,4.6,steel)
   parking.box(x,5.92,2.3,1.13,.14,.64,'#eae5c8',0,0,1)
  }
 }
 parking.box(38,.16,9.2,16,.08,.14,'#d6bf78')
 parking.box(38,1.58,-1,.16,3.15,.16,steel)
 parking.sign(38,2.43,-.87,6.3,1.16,'ПРОКАТ АВТО  ·  CAR RENTAL','#fff','#1d5274')
 for(const [i,p] of airportOutlines.entries()){
  if(i<3)continue
  surface(road,p,airportBase+.12,'#787976',airportParking)
 }
 art.identify(airportName)
 for(const [i,p] of airportMore.entries())if(i)surface(road,p,airportBase+.07,i===1?'#6a6b6b':'#a7a89f',airportName)
 const pad=art.place(29205,terrain.surface(29205,-35741,true),-35741,angle)
 pad.cyl(0,.06,0,34,.28,'#62676a')
 pad.cyl(0,.21,0,24,.04,'#ecede1')
 pad.cyl(0,.25,0,22,.06,'#646a6b')
 for(const side of [-1,1])pad.box(side*3.5,.31,0,1.5,.04,11,'#f8f8eb')
 pad.box(0,.31,0,7,.04,1.5,'#f8f8eb')
 const apron=at(29608,-35432)
 apron.box(0,-.3,0,640,.78,160,'#a3a29d')
 for(let i=-15;i<=15;i++)apron.box(i*20,.105,0,.14,.03,160,'#8c8b87')
 for(let i=-3;i<=3;i++)apron.box(0,.105,i*20,640,.03,.14,'#8c8b87')
 for(const x of [-210,-120,-38,52,144,223]){
  apron.box(x,.135,0,.23,.04,70,'#edbc3d')
  apron.box(x,.136,35,26,.04,.23,'#edbc3d')
 }
 for(const [x,z,yaw] of [[29619,-35432,angle],[29403,-35519,angle],[29795,-35361,angle]]){
  const a=art.place(x,airportBase+.18,z,yaw)
  a.part('cyl',0,2.35,0,3.8,35,3.8,'#e6e5e1',0,0,0,PI/2)
  a.part('orb',0,2.35,17.4,3.8,3.8,5.8,'#ededeb')
  a.part('orb',0,2.35,-17.4,3.8,3.8,5.8,'#ededeb')
  a.box(0,2.03,0,35,.34,4,'#cfcecc',.29)
  a.box(0,5.18,-14.6,.5,6,4.1,'#3479bc',0,0,0,-.42)
  a.box(0,4.6,-15.4,12,.28,3.1,'#f5f4f0')
  for(const side of [-1,1]){
   a.part('cyl',side*6,1.55,2.7,2.35,4.7,2.35,'#406391',0,0,0,PI/2)
   a.part('cyl',side*6,1.55,5.08,2.16,.1,2.16,'#2f3438',0,0,0,PI/2)
  }
 }
 art.identify(null)
}
function monastery(art,terrain){
 const height=(x,z)=>terrain.surface(x,z,true)
 const name=airportStops[9][1]
 art.level('public',2700)
 art.identify(name)
 const cream='#eee9d9',red='#a54c37',gold='#d7aa49',stone='#b4ac96'
 const f=art.place(7340,height(7340,-14231),-14231,.06)
 f.box(0,3.1,0,19,7,16,cream)
 f.box(0,4.5,0,12,10,19,cream)
 f.box(0,7.12,0,19.4,.44,16.4,stone)
 f.part('pyr',0,8,0,20,2,17,red)
 for(const u of [-7,0,7])for(const side of [-1,1]){
  f.box(u,3.7,side*8.08,1.26,3.6,.18,'#374751')
  f.box(u,5.55,side*8.13,1.56,.27,.21,stone)
 }
 for(const [x,z,k] of [[0,0,1],[-6,-6,.44],[-6,6,.44],[6,-6,.44],[6,6,.44]]){
  const a=f.frame(x,8.5,z)
  a.cyl(0,k*2,0,k*6,k*4,cream)
  for(let j=0;j<8;j++){
   const w=PI*j/4
   a.box(cos(w)*3*k,k*2.3,sin(w)*3*k,k*.8,k*2.4,k*.18,'#38454d',PI/2-w)
  }
  a.cyl(0,k*4.1,0,k*6.42,k*.39,stone)
  a.part('orb',0,k*5.4,0,k*6.2,k*4.9,k*6.2,gold)
  a.part('spire',0,k*7.36,0,k*3.6,k*3.21,gold)
  a.cyl(0,k*9.8,0,k*.21,k*2.75,gold)
  a.box(0,k*10.5,0,k*1.5,k*.18,k*.18,gold)
 }
 const tower=art.place(7315,height(7315,-14233),-14233)
 tower.box(0,6.6,0,5.8,13.2,5.8,cream)
 for(let i=0;i<4;i++){
  const q=tower.frame(0,0,0,i*PI/2)
  q.box(0,10.48,2.91,2.3,4,.12,'#394043')
  q.box(0,13.12,2.95,5.96,.4,.34,stone)
 }
 tower.part('pyr',0,15.7,0,6.8,5.3,6.8,red)
 tower.cyl(0,19,0,.17,2.4,gold)
 tower.box(0,19.5,0,1.54,.16,.16,gold)
 for(const outline of monasteryOutlines.slice(4)){
  const xs=outline.map(p=>p[0]),zs=outline.map(p=>p[1])
  const x=(Math.max(...xs)+Math.min(...xs))/2,z=(Math.max(...zs)+Math.min(...zs))/2
  const w=Math.max(...xs)-Math.min(...xs),d=Math.max(...zs)-Math.min(...zs)
  const q=art.place(x,height(x,z),z)
  q.box(0,2.56,0,w,6,d,cream)
  q.part('mansard',0,6.5,0,w+.86,2,d+.86,red)
  for(let i=0;i<w/3;i++)q.box(1.3+i*3-w/2,3.26,d/2+.07,1.1,1.52,.2,'#3d4e50')
 }
 art.level('land',2000)
 const wall=monasteryOutlines[0]
 for(let i=1;i<wall.length;i++){
  const [x,z]=wall[i-1],[u,v]=wall[i],n=Math.ceil(hypot(x-u,z-v)/10)
  for(let j=0;j<n;j++){
   const a=x+(u-x)*j/n,b=z+(v-z)*j/n,c=x+(u-x)*(j+1)/n,d=z+(v-z)*(j+1)/n
   const y=height(a,b),top=height(c,d)
   art.place((a+c)/2,(top+y)/2,(b+d)/2,atan2(d-b,c-a)).box(0,.96,0,hypot(c-a,d-b)+.15,2.15,.47,stone,0,atan2(top-y,hypot(c-a,d-b)))
  }
 }
 art.identify(null)
}

function petrol(art,terrain){
 for(const [x,z,angle] of [[21075,-28981,1.94],[21673,-29827,1.94],[7913,-15422,1.22]]){
  const f=art.place(x,terrain.surface(x,z,true),z,angle)
  art.level('public',1600)
  art.identify('АЗС · Роснефть')
  f.box(0,-.25,0,52,.62,36,'#6d6f71')
  f.box(0,2.08,-11,24,4.3,9,'#deded6')
  f.box(0,2.14,-6.45,22,2.52,.1,'#394e58')
  f.box(0,5.5,4,29,.67,12,'#efba17')
  for(const u of [-10,0,10]){
   f.box(u,2.66,4,.45,5.32,.45,'#343535')
   f.box(u,1.05,5,.93,2.08,1.27,'#c3c4bf')
   f.box(u,1.43,5.66,.65,.59,.09,'#343535')
  }
  f.sign(0,5.53,10.05,13,.75,'РОСНЕФТЬ','#232020','#efba17')
  art.identify(null)
 }
}
function roadside(art,terrain){
 const walls=['#c6b9a6','#d4caba','#d5d1be','#c4c1b7']
 const roofs=['#775348','#737e7f','#9c5442','#948a74']
 art.level('private',1450)
 for(const [x,z,w,d,yaw,h] of roadsideHouses){
  if(hypot(x-29550,z+35230)<410||hypot(x-28665,z+34789)<145)continue
  if(airportAt(x,z,Math.min(8,Math.min(w,d)/2)))continue
  const y=terrain.surface(x,z,true)
  if(y==null)continue
  const q=art.place(x,y,z,yaw)
  const i=Math.abs(Math.round(x+z))%4
  q.box(0,h/2-.9,0,w,h+1.8,d,walls[i])
  q.part('mansard',0,h+.65,0,w+.5,1.45,d+.5,roofs[i])
  for(const side of [-1,1])q.box(0,h*.54,side*(d*.5+.04),w*.75,1.1,.13,'#4b5c60')
 }
 art.level('trees',1100)
 for(const [x,z] of roadsideTrees){
  const y=terrain.surface(x,z,true)
  if(hypot(x-29550,z+35230)<410||hypot(x-28665,z+34789)<145)continue
  if(y==null||airportAt(x,z,4))continue
  const q=art.place(x,y,z)
  const size=5.2+2.4*sin(x*2.35+z*.22)
  q.cyl(0,size*.28,0,.37,size*.66,'#66513e')
  q.part('hedge',0,size*.86,0,size*.82,size*.98,size*.82,sin(z)>.1?'#466334':'#567841')
 }
}
export function buildAirport(scene,art,terrain,refresh,cityRoads){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 // The render cutout must not replace the elevation index used for
 // road queries and the cached terrain cells.
 const renderGeometry=new T.BufferGeometry()
 for(const [name,attribute] of Object.entries(terrain.geometry.attributes))renderGeometry.setAttribute(name,attribute)
 const land=new T.Mesh(renderGeometry,material),road=new T.Group()
 const {position}=terrain.geometry.attributes
 const indices=terrain.geometry.index.array,kept=[]
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2]
  if([a,b,c].some(k=>position.getZ(k)<=-9000||position.getX(k)>=8000))kept.push(a,b,c)
 }
 renderGeometry.setIndex(kept)
 // Trim crossing triangles at the city edge, without losing the outer half.
 material.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   if(groundPos.z> -9000. && groundPos.x<8000.)discard;
   #include <opaque_fragment>`)
 }
 regionalCover(land,refresh)
 const tint=new T.Color(),colors=terrain.geometry.attributes.color
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),z=position.getZ(i)
  tint.setRGB(1,1,1).multiplyScalar(.92+.08*sin(x*.03+z*.02)).toArray(colors.array,i*3)
 }
 colors.needsUpdate=true
 scene.add(land,road)
 land.name=airportName
 const asphalt='#56585a',white='#eee9db',edge='#9f9379'
 function strip(points,width,name,main){
  const w=width/2
  const rows=[[-w-1.6,-.9],[-w,.14],[-w+.23,.15],[w-.23,.15],[w,.14],[w+1.6,-.9]]
  const mesh=roadMesh(points,rows,[edge,edge,asphalt,asphalt,edge,edge])
  mesh.name=name
  road.add(mesh)
  if(width<6)return
  for(const side of [-1,1]){
   const d=side*(w-.28)
   road.add(roadMesh(points,[[d-.065,.175],[d+.065,.175]],[white,white]))
  }
  if(main){
   const dash=[]
   let distance=0
   for(let i=1;i<points.length;i++){
    const [x,z,h]=points[i-1],[u,v,y]=points[i],length=hypot(u-x,v-z)
    const dx=(u-x)/length,dz=(v-z)/length
    for(let s=Math.ceil(distance/12)*12;s<distance+length;s+=12){
     const start=s-distance,end=Math.min(length,start+3.6)
     if(end-start<.3)continue
     const a=x+dx*start,b=z+dz*start,c=x+dx*end,d=z+dz*end
     const bottom=h+(y-h)*start/length-879.81,top=h+(y-h)*end/length-879.81
     const ox=dz*.07,oz=-dx*.07
     dash.push(a-ox,bottom,b-oz,a+ox,bottom,b+oz,c-ox,top,d-oz,
      c-ox,top,d-oz,a+ox,bottom,b+oz,c+ox,top,d+oz)
    }
    distance+=length
   }
   const geometry=new T.BufferGeometry()
   geometry.setAttribute('position',new T.Float32BufferAttribute(dash,3))
   road.add(new T.Mesh(geometry,new T.MeshBasicMaterial({color:white,side:T.DoubleSide})))
  }
 }
 const entry=roadLabels[1][2]
 const access=[]
 for(let i=0;i<entry.length;i+=2)access.push([entry[i],entry[i+1],airportBase+880])
 strip(access,7,airportParking,false)
 strip(expoLane,6,'МинводыЭКСПО',false)
 for(const [name,width,points] of connectCityRoads(cityRoads,terrain)){
  if(points.some(([x,z])=>z< -9000||x>8000))strip(points,width,name,false)
 }
 for(let i=0;i<airportLine.length-1;i+=240)strip(airportLine.slice(i,i+241),7.6,airportRoad,true)
 for(const [,width,,,existing,points] of kmvNetwork){
  if(existing)continue
  const w=width/2
  const mesh=roadMesh(points,[[-w-.7,-.38],[-w,.12],[w,.12],[w+.7,-.38]],
   [edge,asphalt,asphalt,edge])
  mesh.name='Дороги КМВ'
  road.add(mesh)
  if(width>=7.6){
   const d=w-.22
   for(const side of [-1,1])road.add(roadMesh(points,[[side*d-.06,.15],[side*d+.06,.15]],[white,white]))
  }
 }
 for(const line of taxiways){
  const points=line.map(([x,z])=>[x,z,880+terrain.surface(x,z,true)])
  const asphalt=roadMesh(points,[[-12,.21],[12,.21]],['#666b6d','#666b6d'])
  const stripe=roadMesh(points,[[-.16,.29],[.16,.29]],['#f6c338','#f6c338'])
  asphalt.name=stripe.name='Рулёжные дорожки · Минеральные Воды'
  road.add(asphalt,stripe)
 }
 buildRail(road,art,terrain)
 for(const [name,width,points] of stationRoads)strip(points,width,name,false)
 for(const [,width,name,points] of airportBranches)strip(points,width,name||airportRoad,false)
 for(let i=0;i<airportLine.length-1;i+=6){
  const [x,z,h]=airportLine[i]
  if(z< -35050)continue
  const next=airportLine[i+1]
  const a=atan2(next[1]-z,next[0]-x)
  const f=art.place(x,h-880,z,a)
  art.level('land',700)
  for(const side of [-1,1]){
   f.box(0,.4,side*4.43,.16,.8,.15,'#d8d6c8')
   f.box(0,.61,side*4.43,.17,.24,.17,'#404444')
   f.box(0,.64,side*4.43,.19,.11,.18,'#b94537')
  }
 }
 for(const [start,end] of airportBridges){
  let along=0
  for(let i=1;i<airportLine.length;i++){
   const [x,z,h]=airportLine[i-1],[u,v,y]=airportLine[i]
   const length=hypot(x-u,z-v)
   along+=length
   if(along<start||along>end)continue
   const f=art.place((x+u)/2,(h+y)/2-880,(z+v)/2,atan2(v-z,u-x))
   f.box(0,-.54,0,length+.3,1.28,8.2,'#aba9a4',0,atan2(y-h,length))
   for(const side of [-1,1])f.box(0,.67,side*4.04,length+.3,.82,.21,'#a5a6a2',0,atan2(y-h,length))
  }
 }
 // Sign positions and distances are calculated on the playable axis.
 const marks=new Map([[2,96],[4,1583],[5,2688],[6,3817],[7,3871],[8,4250],[10,4708],[11,4824]])
 const distance=[0]
 for(let i=1;i<airportLine.length;i++){
  const [x,z]=airportLine[i-1],[u,v]=airportLine[i]
  distance.push(distance[i-1]+hypot(u-x,v-z))
 }
 let cityDistance=distance.at(-1)
 const city=roadLabels[0][2]
 for(let i=2*airportLine.length;i<city.length;i+=2)cityDistance+=hypot(city[i]-city[i-2],city[i+1]-city[i-1])
 for(const [id,name] of airportStops){
  const split=marks.get(id)
  if(!split)continue
  let i=split
  while(i>1&&distance[split]-distance[i]<110)i--
  const [u,v,y]=airportLine[i],a=airportLine[i-1],b=airportLine[i+1]
  const f=art.place(u,y-880,v,atan2(b[1]-a[1],b[0]-a[0]))
  const target=({2:'Р-217  Кавказ',4:'Железноводск  6 км',5:'Лермонтов 12 · Пятигорск 20 км',
   7:'Санамер · Пятигорск 24 км',8:'Ессентуки  4 км',11:'Ессентуки  7 км'})[id]??name.replace(/^(Поворот на |Съезд на )/,'')
  art.level('land',1000)
  art.identify(name)
  for(const side of [-1,1])f.box(0,3.9,side*4.65,.26,7.8,.23,'#828989')
  f.box(0,6.85,0,.25,2.04,8.75,'#214f76')
  const front=f.frame(0,6.85,0,PI/2)
  front.sign(0,.52,.14,8.48,.91,target+'   ↗','#fff','#214f76')
  front.sign(0,-.48,.14,8.48,.94,'↑  Кисловодск   '+Math.round((cityDistance-distance[i])/1000)+' км','#fff','#214f76')
  const back=f.frame(0,6.85,0,-PI/2)
  back.sign(0,.5,.14,8.48,.91,'↑  Аэропорт   '+Math.round(distance[i]/1000)+' км','#fff','#214f76')
  back.sign(0,-.48,.14,8.48,.94,'А-157  ·  Минеральные Воды','#fff','#214f76')
 }
 art.identify(null)
 terminal(art,road,terrain)
 airportSquare(art)
 exhibitionCentre(art)
 monastery(art,terrain)
 petrol(art,terrain)
 roadside(art,terrain)
 // All road and rail meshes use world coordinates. Cache the nearest
 // possible point along any viewing direction for the whole corridor.
 const bounds=new T.Box3().setFromObject(road)
 const center=bounds.getCenter(new T.Vector3())
 const half=bounds.getSize(new T.Vector3()).multiplyScalar(.5)
 const direction=new T.Vector3()
 function roadInView(camera,far){
  camera.getWorldDirection(direction)
  const depth=direction.dot(center)-direction.dot(camera.position)
  const extent=Math.abs(direction.x)*half.x+Math.abs(direction.y)*half.y+Math.abs(direction.z)*half.z
  return depth-extent<far
 }
 return {land,road,roadInView}
}

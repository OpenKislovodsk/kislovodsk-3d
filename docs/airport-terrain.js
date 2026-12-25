import {stationRoads} from './rail-data.js?v=4'
import {buildRail} from './rail-terrain.js?v=4'
import {roadsideHouses,roadsideTrees} from './airport-rural.js?v=1'
import * as T from './three.module.min.js'
import {mountainTerrain,roadMesh} from './jilyTerrain.js?v=28'
import {airportLine,airportBranches,airportOutlines,monasteryOutlines,airportMore,airportBridges} from './airport-data.js?v=1'
import {airportAt,airportName,airportRoad,airportBase,airportParking,airportStops,airportWest,airportNorth,airportEast,roadLabels} from './airport.js?v=5'

const {sin,cos,atan2,PI,hypot}=Math
export function airportTerrain(bytes){
 return mountainTerrain(bytes,{x0:airportWest,z0:airportNorth,step:.625,right:airportEast,bottom:-7200})
}
function surface(group,outline,y,color,name){
 const geometry=new T.ShapeGeometry(new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z))))
 geometry.rotateX(-PI/2)
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({color,side:T.DoubleSide}))
 mesh.position.y=y
 mesh.name=name
 group.add(mesh)
}

function terminal(art,road){
 const angle=atan2(116,181)
 const at=(x,z)=>art.place(x,airportBase,z,angle)
 const hall=at(29708,-35200)
 art.level('public',2200)
 art.identify(airportName)
 const windows='#345065',frame='#c1c8c9',wall='#e2e1dc',steel='#647686'
 hall.box(0,5.6,0,125,11.2,60,wall)
 hall.box(0,11.36,0,130,.65,63,steel)
 hall.box(0,11.81,0,107,.42,43,'#e5e4dc')
 for(const side of [-1,1]){
  const f=hall.frame(0,0,side*30,side===1?0:PI)
  f.box(0,5.65,.1,123,9.4,.24,windows,0,0,1)
  for(let i=-30;i<=30;i++)f.box(i*2,5.65,.31,.15,9.56,.27,frame)
  for(const y of [2.9,5.7,8.6])f.box(0,y,.29,123,.21,.24,frame)
  for(let i=-5;i<=5;i++)f.box(i*11,5.65,.39,.67,10.93,.62,wall)
 }
 hall.box(0,5.11,35,128,.54,10.1,frame)
 for(let i=-6;i<=6;i++){
  hall.cyl(i*10,2.41,38,.5,4.84,steel)
  hall.box(i*10,4.72,35,.48,.4,8.9,frame)
 }
 for(const x of [-40,-20,0,20,40]){
  hall.box(x,1.8,30.47,7,3.6,.18,windows)
  for(let i=-2;i<=2;i++)hall.box(x+i*1.4,1.8,30.58,.11,3.6,.12,frame)
 }
 hall.sign(0,10.84,30.7,59,2.63,'МИНЕРАЛЬНЫЕ ВОДЫ','#fafafa','#243748')
 hall.sign(0,4.86,40.12,21,1.3,'ВЫЛЕТ  ·  DEPARTURES','#f9f9f8','#305c86')
 for(const [x,z,w,d,h] of [[29393,-35399,112,40,8],[29444,-35297,45,30,5.6],[29383,-35195,37,23,5]]){
  const q=at(x,z)
  q.box(0,h/2,0,w,h,d,wall)
  q.box(0,h+.21,0,w+.75,.42,d+.9,steel)
  for(const side of [-1,1]){
   q.box(0,h*.58,side*d*.5,w-.8,h*.57,.15,windows)
   for(let i=0;i<w/3;i++)q.box(-w/2+i*3,h*.58,side*(d*.5+.12),.16,h*.68,.18,frame)
  }
 }
 const arrival=at(29393,-35399)
 arrival.sign(0,7.7,20.21,30,1.22,'ПРИЛЁТ  ·  ARRIVALS','#fff','#354867')
 art.level('land',1900)
 art.identify(airportParking)
 const parking=at(29547,-35200)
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
  if(y==null||airportAt(x,z,4))continue
  const q=art.place(x,y,z)
  const size=5.2+2.4*sin(x*2.35+z*.22)
  q.cyl(0,size*.28,0,.37,size*.66,'#66513e')
  q.part('hedge',0,size*.86,0,size*.82,size*.98,size*.82,sin(z)>.1?'#466334':'#567841')
 }
}
export function buildAirport(scene,art,terrain){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const land=new T.Mesh(terrain.geometry,material),road=new T.Group()
 const {position}=terrain.geometry.attributes
 const indices=terrain.geometry.index.array,kept=[]
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2]
  if([a,b,c].every(k=>position.getZ(k)<=-9000||position.getX(k)>=8000))kept.push(a,b,c)
 }
 terrain.geometry.setIndex(kept)
 const tint=new T.Color(),field=new T.Color('#b4ac74'),colors=terrain.geometry.attributes.color
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),z=position.getZ(i)
  const grass=.5+.25*sin(x*.004+z*.01)+.25*cos(z*.003-x*.002)
  tint.set('#809560').lerp(field,grass)
  if(x>7000&&x<7500&&z> -14600&&z< -13900)tint.set('#84965d')
  tint.multiplyScalar(.82+.14*sin(x*.03+z*.02)).toArray(colors.array,i*3)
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
 for(let i=0;i<airportLine.length-1;i+=240)strip(airportLine.slice(i,i+241),7.6,airportRoad,true)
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
 for(const [id,name,,, ,point] of airportStops){
  if(id<2||id===3||id===9||id===12||id===13)continue
  const [x,z]=point
  const closest=airportLine.reduce((a,b)=>hypot(b[0]-x,b[1]-z)<hypot(a[0]-x,a[1]-z)?b:a)
  // Put the sign before the split, facing the approaching traffic.
  const i=airportLine.indexOf(closest)-10
  const [u,v,y]=airportLine[i],a=airportLine[i-1],b=airportLine[i+1]
  const f=art.place(u,y-880,v,atan2(b[1]-a[1],b[0]-a[0]))
  art.level('land',1000)
  art.identify(name)
  for(const u of [-4.1,4.1])f.box(0,3.8,u,.26,7.6,.23,'#828989')
  f.box(0,6.68,0,.25,1.52,7.2,'#214f76')
  f.frame(0,6.67,0,PI/2).sign(0,0,.14,6.94,1.38,name.replace(/^(Поворот на |Съезд на )/,'')+(id===11?'  ↖':'  ↗'),'#fff','#214f76')
 }
 art.identify(null)
 terminal(art,road)
 monastery(art,terrain)
 petrol(art,terrain)
 roadside(art,terrain)
 return {land,road}
}

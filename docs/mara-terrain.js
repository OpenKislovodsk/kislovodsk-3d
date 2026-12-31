import {flowing} from './water-surface.js?v=21323'
import {roundRibbon} from './road-bends.js?v=21320'
import {guardrail} from './guardrail.js?v=1'
import * as T from './three.module.min.js'
import {mountainTerrain,roadMesh} from './jilyTerrain.js?v=21323'
import {maraLine,maraBridges,maraHouses,maraRivers,maraStreets} from './mara-data.js?v=3'
import {maraName} from './mara.js?v=7'

const {hypot,atan2,PI}=Math
export function maraTerrain(bytes){
 return mountainTerrain(bytes,{x0:-70000,z0:7000,step:.625,right:-46800,bottom:18000})
}

export function river(group,name,width,line){
 const w=width/2
 const offsets=[[-w-2,-.7],[-w,.08],[0,.15],[w,.08],[w+2,-.7]]
 const mesh=flowing(roadMesh(line,offsets,['#8b8066','#547972','#668e91','#547972','#8b8066']),offsets)
 mesh.name=name
 group.add(mesh)
}

export function bridge(art,first,last,line=maraLine){
 const [x,z,h]=line[first],[u,v,y]=line[last]
 const length=hypot(x-u,z-v)
 const f=art.place((x+u)/2,(y+h)/2-880,(z+v)/2,atan2(v-z,u-x))
 const slope=atan2(y-h,length)
 f.box(0,-.5,0,length+.45,1.2,8.7,'#a7a49d',0,slope)
 for(const side of [-1,1]){
  f.box(0,.56,side*4.12,length,.96,.27,'#a6a6a0',0,slope)
  f.box(0,1.09,side*4.12,length,.11,.19,'#575e60',0,slope)
 }
 // The barrier stands in front of the parapet and follows the deck.
 const dx=(u-x)/length,dz=(v-z)/length
 for(const side of [-1,1]){
  const edge=([a,b,c],along)=>[a-dz*side*3.72+dx*along,c-880+.1,b+dx*side*3.72+dz*along]
  guardrail(art,[edge(line[first],.3),edge(line[last],-.3)],-side)
 }
 const spans=Math.ceil(length/25)
 for(let i=0;i<=spans;i++){
  const t=i/spans-.5
  f.box(t*length,(y-h)*t-4,0,1.55,7.2,7.25,'#8e8a80')
 }
}

function signs(art){
 for(const [i,text] of [[66,'КАРАЧАЕВСК'],[1250,'ВЕРХНЯЯ МАРА'],[1850,'НИЖНЯЯ МАРА'],[3434,'СЫРНЫЕ ПЕЩЕРЫ'],[4142,'КАРАЧАЕВСК']]){
  const [x,z,h]=maraLine[i],[u,v]=maraLine[i+1]
  const f=art.place(x,h-880,z,atan2(v-z,u-x)).frame(0,0,5.7,PI/2)
  const width=Math.max(3,text.length*.31)
  for(const side of [-1,1])f.cyl(side*width*.39,1.4,0,.1,2.9,'#91979b')
  f.box(0,2.73,0,width,.87,.13,'#ddd')
  f.sign(0,2.73,.08,width-.14,.73,text,'#fff','#2c5a83',true)
 }
}

// The rock face sits above the north side of the road. Recesses vary in size
// and depth, with a larger opening near the foot of the outcrop.
function caves(art,height){
 art.level('land',1900)
 art.identify('Сырные пещеры')
 const x=-59539,z=13988
 const f=art.place(x,height(x,z)-1,z,.55)
 const stone=['#b59a73','#c4ad8d','#aa906e','#cfba92']
 for(let i=0;i<11;i++){
  const u=(i-5)*3.6,h=7+6*Math.cos(u*.077)+2*Math.sin(i*2.3)
  f.part('stone',u,h*.46,-4,8,h*1.35,13,stone[i%4],.4*i,.12)
  f.part('stone',u,h*.4,0,6,h*1.15,6,stone[(i+1)%4],.2*i)
  for(let k=0;k<5;k++){
   const r=.6+.54*Math.sin(i*7+k*3.2)**2
   f.part('orb',u+.9*Math.sin(k*2.3),2.1+k*1.6,2.85,r*1.4,r,.42,'#675445')
  }
 }
 f.part('orb',0,2.3,3.12,4.7,4.1,.72,'#342b26')
 for(let i=0;i<12;i++)f.part('stone',i*3-16,1,4,3.1,2.8,3.5,stone[i%4],i)
 art.identify(null)
}

function centre(art,height){
 const x=-65040.6,z=14339.9
 const f=art.place(x,height(x,z),z,.28)
 art.level('public',1600)
 art.identify('Горянка · Карачаевск')
 f.cyl(0,.04,0,19.8,.23,'#8e8f82')
 f.cyl(0,.2,0,18.7,.18,'#698346')
 f.cyl(0,.34,0,9,.26,'#d1c8ad')
 f.cyl(0,.63,0,6.4,.42,'#6c7779')
 f.cyl(0,1.44,0,3.9,1.48,'#878379')
 f.cyl(0,2.2,0,4.2,.27,'#b4afa1')
 const bronze='#5e6e69',light='#899691'
 f.part('cup',0,3.51,0,1.66,2.38,1.56,bronze,0,PI)
 f.part('orb',0,4.9,0,.85,1.48,.55,bronze)
 f.part('orb',0,5.85,0,.51,.67,.51,light)
 f.part('spire',0,6.28,0,.55,.64,.56,bronze)
 for(const side of [-1,1]){
  f.rod(side*.33,5.28,0,side*.54,4.79,.57,.22,bronze)
  f.rod(side*.54,4.79,.57,side*.32,4.96,1.1,.2,light)
  f.part('stone',side*.8,3.95,-.21,.32,2.63,.44,light,0,side*.27)
 }
 f.part('cup',0,5.1,1.1,1.05,.43,1.05,light)
 f.cyl(0,5.32,1.1,1.07,.09,bronze)
 art.identify(null)
 const fountain=art.place(-64933.77,height(-64933.77,14416.84),14416.84)
 fountain.cyl(0,.4,0,11,.92,'#b7b4a6')
 fountain.cyl(0,.91,0,10.2,.15,'#7aabb1')
 fountain.cyl(0,1.58,0,.73,1.55,'#d8d8c6')
 fountain.part('cup',0,2.45,0,4.6,.62,4.6,'#c7c4b5')
 fountain.cyl(0,2.78,0,4.55,.05,'#8ec2c8')
}

export function buildMara(scene,art,terrain,height,drawHouses){
 // The distant landscape material masks the footprint of this higher-resolution terrain.
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const land=new T.Mesh(terrain.geometry,material),road=new T.Group()
 land.name='Долина Мары'
 scene.add(land,road)
 for(const [name,width,line] of maraRivers)river(road,name,width,line)
 for(const [name,width,line] of maraStreets){
  const w=width/2
  const mesh=roadMesh(roundRibbon(line,width),[[-w-.7,-.25],[-w,.12],[w,.12],[w+.7,-.25]],['#999281','#56595c','#56595c','#999281'],undefined,false,true)
  mesh.name=name
  // Side streets meet the highway at a common grade. Keep their edges
  // below the centreline marking even at a shallow viewing angle.
  mesh.material.polygonOffset=true
  mesh.material.polygonOffsetFactor=1
  mesh.material.polygonOffsetUnits=2
  road.add(mesh)
 }
 const edge='#b2a893',asphalt='#51565a',white='#ede9d9'
 const sections=[[-8,-2.1],[-4.4,-.3],[-3.6,.13],[-3.26,.15],[-3.12,.16],[-3,.16],
  [3,.16],[3.12,.16],[3.26,.15],[3.6,.13],[4.4,-.3],[8,-2.1]]
 const tones=[edge,edge,edge,white,white,asphalt,asphalt,white,white,edge,edge,edge]
 for(let i=0;i<maraLine.length-1;i+=240){
  const part=maraLine.slice(i,i+241)
  for(const mesh of [roadMesh(part,sections,tones,undefined,false,true),roadMesh(part,[[-.07,.18],[.07,.18]],[white,white],undefined,false,true)]){
   mesh.name=maraName
   if(mesh.geometry.attributes.position.count===part.length*2){
    mesh.material.polygonOffset=true
    mesh.material.polygonOffsetFactor=-1
    mesh.material.polygonOffsetUnits=-2
   }
   road.add(mesh)
  }
 }
 art.level('land',1400)
 for(const [first,last] of maraBridges)bridge(art,first,last)
 for(let i=5;i<4100;i+=6){
  if(maraBridges.some(([first,last])=>i>=first-2&&i<=last+2))continue
  const [x,z,h]=maraLine[i],[u,v]=maraLine[i+1]
  const f=art.place(x,h-880,z,atan2(v-z,u-x))
  for(const side of [-1,1]){
   f.box(0,.41,side*4.58,.14,.83,.15,'#dddcd1')
   f.box(0,.68,side*4.58,.16,.19,.16,'#46494b')
   f.box(0,.7,side*4.58,.18,.08,.18,side===1?'#ce4838':'#fff')
  }
 }
 signs(art)
 caves(art,height)
 centre(art,height)
 drawHouses(art,height,maraHouses)
 return {land,road}
}

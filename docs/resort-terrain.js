import * as T from './three.module.min.js'
import {mountainTerrain,roadMesh} from './jilyTerrain.js?v=24'
import {river,bridge} from './mara-terrain.js?v=6'
import {dombayLine,dombayBridges,arkhyzLine,arkhyzBridges,resortWater,resortLakes,resortStreets,resortHouses,resortLifts} from './resort-data.js?v=3'
import {village} from './gum.js?v=9'

const {hypot,atan2,PI}=Math
export function resortTerrain(bytes){
 return mountainTerrain(bytes,{x0:-136000,z0:-5200,step:1.25,right:-56000,bottom:75600})
}

function highway(road,art,line,bridges,name,signs){
 const edge='#b1a589',asphalt='#54585b',white='#f1eddc'
 const strips=[[-7.7,-2.1],[-4.6,-.36],[-3.65,.14],[-3.25,.16],[-3.12,.16],[-3,.16],
  [3,.16],[3.12,.16],[3.25,.16],[3.65,.14],[4.6,-.36],[7.7,-2.1]]
 const colors=[edge,edge,edge,white,white,asphalt,asphalt,white,white,edge,edge,edge]
 for(let i=0;i<line.length-1;i+=250){
  const p=line.slice(i,i+251)
  for(const mesh of [roadMesh(p,strips,colors),roadMesh(p,[[-.065,.18],[.065,.18]],[white,white])]){
   mesh.name=name
   road.add(mesh)
  }
 }
 art.level('land',1350)
 for(const [a,b] of bridges)bridge(art,a,b,line)
 for(let i=50;i<line.length;i+=5){
  if(bridges.some(([a,b])=>i>=a-2&&i<=b+2))continue
  const [x,z,h]=line[i],[u,v]=line[i+1]??line[i-1]
  const f=art.place(x,h-880,z,atan2(v-z,u-x))
  for(const side of [-1,1]){
   f.box(0,.38,side*4.4,.14,.78,.16,'#f2eee1')
   f.box(0,.66,side*4.4,.16,.16,.17,'#494d4f')
   f.box(0,.66,side*4.4,.18,.065,.19,side===1?'#d54c3c':'#eee')
  }
 }
 for(const [i,title] of signs){
  const [x,z,h]=line[i],[u,v]=line[i+1]
  const f=art.place(x,h-880,z,atan2(v-z,u-x)).frame(0,0,6.8,PI/2)
  const w=Math.max(3.6,title.length*.34)
  for(const side of [-1,1])f.cyl(side*w*.4,1.45,0,.1,3,'#92979a')
  f.box(0,2.75,0,w,1,.14,'#ddd')
  f.sign(0,2.75,.08,w-.12,.9,title,'#fff','#2e5d86',true)
 }
}

function resortLake(road,name,y,outline){
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(outline.flatMap(([x,z])=>[x,y-880,z]),3))
 mesh.setIndex(T.ShapeUtils.triangulateShape(outline.map(([x,z])=>new T.Vector2(x,z)),[]).flat())
 mesh.computeVertexNormals()
 const lake=new T.Mesh(mesh,new T.MeshLambertMaterial({color:'#397f87',side:T.DoubleSide}))
 lake.name=name
 road.add(lake)
}

function park(art,height){
 art.identify('Тебердинский национальный парк')
 art.level('public',1500)
 const x=-78845,z=50654
 const f=art.place(x,height(x,z),z,.11)
 for(const side of [-1,1]){
  f.box(side*5,2.2,0,.57,4.7,.62,'#65492d')
  f.box(side*10,1.1,0,9,2.25,.34,'#745440')
  for(let i=0;i<9;i++)f.box(side*(6+i),1.15,0,.2,2.38,.48,'#c0a27a')
 }
 f.box(0,4.39,0,11.1,1.45,.5,'#564539')
 f.sign(0,4.39,.26,10.45,1.12,'ТЕБЕРДИНСКИЙ НАЦИОНАЛЬНЫЙ ПАРК','#eee6c4','#3e5845')
 f.sign(0,4.39,-.26,10.45,1.12,'ТЕБЕРДИНСКИЙ НАЦИОНАЛЬНЫЙ ПАРК','#eee6c4','#3e5845')
 for(const side of [-1,1])f.box(0,5.27,side*.67,12,.25,1.48,'#315541',0,0,0,side*.32)
 art.identify(null)
}

function station(art,height,x,z,yaw,title,color){
 const f=art.place(x,height(x,z),z,yaw)
 art.identify(title)
 art.level('public',1900)
 f.box(0,3.5,0,19,8.2,21,'#e3e1da')
 f.box(0,4.3,0,19.4,4.1,21.4,'#34424a')
 f.box(0,7.5,0,20.4,1.5,22.2,color)
 f.box(0,8.32,0,21,.22,22.8,'#e4e6e4')
 for(const side of [-1,1]){
  for(let i=-4;i<=4;i++)f.box(side*9.8,4.3,i*2.3,.18,4.25,.18,'#9ba2a1')
  f.box(side*7,2.2,10.61,3.2,4.4,.18,'#3e4e54')
 }
 f.sign(0,7.5,11.15,18.3,1,title,'#fff',color)
 f.sign(0,7.5,-11.15,18.3,1,title,'#fff',color)
 art.identify(null)
}

function cableways(art,road,height){
 const cabins=[]
 for(const [name,kind,line] of resortLifts){
  const [x,z]=line[0],[u,v]=line.at(-1)
  const length=hypot(u-x,v-z),angle=atan2(v-z,u-x)
  const f=art.place(x,0,z,angle)
  const count=Math.max(2,Math.ceil(length/150))
  const seats=kind==='chair_lift',color=seats?'#c79733':x< -100000?'#336da7':'#c23b32'
  const heights=[]
  art.level('land',4500)
  for(let i=0;i<=count;i++){
   const along=length*i/count
   const y=height(x+(u-x)*i/count,z+(v-z)*i/count)
   const top=y+(i===0||i===count?6:12)
   heights.push(top)
   f.cyl(along,(top+y)/2,0,.63,top-y,'#777e82')
   f.box(along,top,0,1.3,.36,6.8,'#667078')
   for(const side of [-1,1])f.box(along,top+.26,side*2.65,2.1,.35,.62,'#3b4750')
   if(!i)continue
   const prev=heights[i-1],start=length*(i-1)/count
   for(const side of [-1,1])f.rod(start,prev+.33,side*2.65,along,top+.33,side*2.65,.11,'#35383e')
  }
  const n=kind==='cable_car'?1:Math.max(2,Math.ceil(length/(seats?68:110)))
  for(const side of [-1,1])for(let i=0;i<n;i++)cabins.push({x,z,u,v,angle,length,count,heights,side,i,n,color,seats})
 }
 const geometry=new T.BoxGeometry(1,1,1)
 const pieces=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),cabins.length*3)
 const part=new T.Object3D()
 pieces.frustumCulled=false
 road.add(pieces)
 function update(sec){
  let i=0
  for(const c of cabins){
   const {x,z,u,v,length,count,side,heights,seats}=c
   const phase=(c.i/c.n+sec*4.4/length)%1
   const t=side===1?phase:1-phase
   const step=Math.min(count-1,Math.floor(t*count)),fraction=t*count-step
   const h=heights[step]+(heights[step+1]-heights[step])*fraction
   const px=x+(u-x)*t-(v-z)*side*2.65/length,pz=z+(v-z)*t+(u-x)*side*2.65/length
   part.rotation.y=-c.angle
   for(const [dy,w,b,d,tint] of [[-.49,.12,1.54,.12,'#383f42'],[-1.56,1.8,.61,2.1,c.color],[-2.5,1.72,1.32,2.04,seats?'#6c717b':'#364452']]){
    part.position.set(px,h+dy,pz)
    part.scale.set(w,b,d)
    part.updateMatrix()
    pieces.setMatrixAt(i,part.matrix)
    if(!sec)pieces.setColorAt(i,new T.Color(tint))
    i++
   }
  }
  pieces.instanceMatrix.needsUpdate=true
 }
 update(0)
 for(const [x,z,yaw,title,color] of [
  [-87867,67643,1.57,'ДОМБАЙ','#a84036'],[-88024,67717,1.57,'ДОМБАЙ','#454c55'],
  [-123580,39536,.27,'МЛЕЧНЫЙ ПУТЬ','#326aa3'],[-123709,39558,-.42,'СЕВЕРНОЕ СИЯНИЕ','#485d9a'],
  [-124484,38737,.77,'ЛУННЫЙ ЭКСПРЕСС','#1b7894'],[-124565,38688,.3,'ЗЕЛЁНАЯ ПЛАНЕТА','#3e7950']
 ])station(art,height,x,z,yaw,title,color)
 return update
}

export function buildResorts(scene,art,terrain,height){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const land=new T.Mesh(terrain.geometry,material),road=new T.Group()
 land.name='Теберда · Домбай · Архыз'
 scene.add(land,road)
 for(const [name,width,line] of resortWater)river(road,name,width,line)
 for(const [name,y,outline] of resortLakes)resortLake(road,name,y,outline)
 for(const [name,width,line] of resortStreets){
  const w=width/2
  const mesh=roadMesh(line,[[-w-.55,-.33],[-w,.12],[w,.12],[w+.55,-.33]],['#999482','#59595a','#59595a','#999482'])
  mesh.name=name
  road.add(mesh)
 }
 highway(road,art,dombayLine,dombayBridges,'А-155 · Дорога на Домбай',[
  [1140,'НОВАЯ ТЕБЕРДА'],[1550,'НИЖНЯЯ ТЕБЕРДА'],[3040,'ВЕРХНЯЯ ТЕБЕРДА'],[3940,'ТЕБЕРДА'],
  [4263,'НАЦИОНАЛЬНЫЙ ПАРК →'],[6300,'ДОМБАЙ']])
 highway(road,art,arkhyzLine,arkhyzBridges,'Дорога на Архыз',[
  [1541,'ЗЕЛЕНЧУКСКАЯ →'],[2902,'КАРДОНИКСКАЯ'],[3978,'ЗЕЛЕНЧУКСКАЯ'],[6284,'НИЖНИЙ АРХЫЗ'],
  [8715,'АРХЫЗ'],[9760,'РОМАНТИК'],[9910,'ЛУННАЯ ПОЛЯНА']])
 village(art,height,resortHouses)
 park(art,height)
 const update=cableways(art,road,height)
 return {land,road,update}
}

import {roundRibbon} from './road-bends.js?v=1'
import * as T from './three.module.min.js'
import {relief} from './ranges.js?v=487'
import {mountainTerrain,roadMesh} from './jilyTerrain.js?v=32'
import {river,bridge} from './mara-terrain.js?v=10'
import {dombayLine,dombayBridges,arkhyzLine,arkhyzBridges,resortWater,resortLakes,resortStreets} from './resort-data.js?v=4'
import {refineDombay,gradeDombay,allDombayLines} from './dombay-lifts.js?v=5'
import {arkhyzLines} from './arkhyz-lifts.js?v=1'
import {resortPlaces} from './dombay-places.js?v=5'
import {buildDombay} from './dombay-scene.js?v=5'
import {sofiaFalls} from './sofia.js?v=1'
import {resortActivity} from './resort-activity.js?v=1'
import {dombayActivity} from './dombay-activity.js?v=1'
import {arkhyzActivity} from './arkhyz-activity.js?v=1'
import {resortLife} from './resort-life.js?v=7'
import {village} from './gum.js?v=12'

const {hypot,atan2,PI}=Math
export function resortTerrain(bytes){
 const terrain=mountainTerrain(bytes,{x0:-136000,z0:-5200,step:1.25,right:-56000,bottom:75600,refine:refineDombay})
 // The original grid cut around Mara leaves one diagonal face short of
 // the rectangular join. Close it using its measured corner vertices.
 const g=terrain.geometry,p=g.attributes.position
 const corners=[[-56000,6800],[-56200,7000],[-56000,7200]]
 const ids=corners.map(([x,z])=>{
  for(let i=0;i<p.count;i++)if(p.getX(i)===x&&p.getZ(i)===z)return i
 })
 if(ids.every(Number.isInteger)){
  const source=g.index.array,indices=new Uint32Array(source.length+3)
  indices.set(source)
  indices.set(ids,source.length)
  g.setIndex(new T.BufferAttribute(indices,1))
 }
 gradeDombay(terrain)
 for(const [,water,outline] of resortLakes)gradeShore(g,water-880,outline)
 return terrain
}

// The DEM samples nearby hills at some shoreline vertices. Bring those
// vertices down to the mapped waterline, blending only the adjacent bank.
function gradeShore(geometry,level,outline){
 const points=geometry.getAttribute('position')
 const xs=outline.map(p=>p[0]),zs=outline.map(p=>p[1])
 const margin=24,left=Math.min(...xs)-margin,right=Math.max(...xs)+margin
 const north=Math.min(...zs)-margin,south=Math.max(...zs)+margin
 for(let i=0;i<points.count;i++){
  const x=points.getX(i),z=points.getZ(i)
  if(x<left||x>right||z<north||z>south)continue
  let inside=false,dist=Infinity
  for(let j=1;j<outline.length;j++){
   const [a,b]=outline[j-1],[u,v]=outline[j],dx=u-a,dz=v-b
   const t=T.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1)
   dist=Math.min(dist,hypot(x-a-t*dx,z-b-t*dz))
   if((b>z)!==(v>z)&&x<a+dx*(z-b)/dz)inside=!inside
  }
  const blend=inside?0:T.MathUtils.smoothstep(dist,2,margin)
  const y=points.getY(i)
  points.setY(i,T.MathUtils.lerp(Math.min(level-.45,y),y,blend))
 }
 geometry.computeVertexNormals()
}

function highway(road,art,line,bridges,name,signs){
 const edge='#b1a589',asphalt='#54585b',white='#f1eddc'
 const strips=[[-7.7,-2.1],[-4.6,-.36],[-3.65,.14],[-3.25,.16],[-3.12,.16],[-3,.16],
  [3,.16],[3.12,.16],[3.25,.16],[3.65,.14],[4.6,-.36],[7.7,-2.1]]
 const colors=[edge,edge,edge,white,white,asphalt,asphalt,white,white,edge,edge,edge]
 for(let i=0;i<line.length-1;i+=250){
  const p=line.slice(i,i+251)
  for(const mesh of [roadMesh(p,strips,colors,undefined,false,true),roadMesh(p,[[-.065,.18],[.065,.18]],[white,white],undefined,false,true)]){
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
 const lake=new T.Mesh(mesh,new T.MeshPhongMaterial({color:'#397f87',specular:'#365364',shininess:22,side:T.DoubleSide}))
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

export function buildResorts(scene,art,terrain,height,hasMara=true){
 // The higher-resolution Mara survey owns this shared rectangle.
 const material=relief(scene,hasMara?[[-70000,7000,-56000,18000]]:[])
 const land=new T.Mesh(terrain.geometry,material),road=new T.Group()
 land.name='Теберда · Домбай · Архыз'
 scene.add(land,road)
 for(const [name,width,line] of resortWater){
  // Retain the survey profile unless it runs below the local valley floor.
  const profile=line.map(([x,z,h])=>[x,z,Math.max(h,(terrain.surface(x,z,true)??-Infinity)+880)])
  river(road,name,width,profile)
 }
 for(const [name,y,outline] of resortLakes)resortLake(road,name,y,outline)
 for(const [name,width,line] of resortStreets){
  const w=width/2
  const mesh=roadMesh(roundRibbon(line,width),[[-w-.55,-.33],[-w,.12],[w,.12],[w+.55,-.33]],['#999482','#59595a','#59595a','#999482'],undefined,false,true)
  mesh.name=name
  road.add(mesh)
 }
 highway(road,art,dombayLine,dombayBridges,'А-155 · Дорога на Домбай',[
  [1140,'НОВАЯ ТЕБЕРДА'],[1550,'НИЖНЯЯ ТЕБЕРДА'],[3040,'ВЕРХНЯЯ ТЕБЕРДА'],[3940,'ТЕБЕРДА'],
  [4263,'НАЦИОНАЛЬНЫЙ ПАРК →'],[6300,'ДОМБАЙ']])
 highway(road,art,arkhyzLine,arkhyzBridges,'Дорога на Архыз',[
  [1541,'ЗЕЛЕНЧУКСКАЯ →'],[2902,'КАРДОНИКСКАЯ'],[3978,'ЗЕЛЕНЧУКСКАЯ'],[6284,'НИЖНИЙ АРХЫЗ'],
  [8715,'АРХЫЗ'],[9760,'РОМАНТИК'],[9910,'ЛУННАЯ ПОЛЯНА']])
 const dombay=buildDombay(art,road,height,allDombayLines(height))
 const arkhyz=buildDombay(art,road,height,arkhyzLines(height))
 const network=(x)=>x< -100000?arkhyz:dombay
 const lifts={
  ends:[...dombay.ends,...arkhyz.ends],
  near:(x,z,limit)=>network(x).near(x,z,limit),
  platform:(x,z)=>network(x).platform(x,z),
  update:(t,ride,external,x)=>network(x).update(t,ride,external)
 }
 village(art,height,resortPlaces(art,height,lifts.ends))
 park(art,height)
 const life=resortLife(art,road,height,lifts.ends)
 const activity=resortActivity(road,height,[
  ...dombayActivity(height),...arkhyzActivity(height)
 ])
 const falls=sofiaFalls(road,height)
 return {land,road,activity,update(time,cam,enabled,day,season){
  life(time,cam,enabled,day,season)
  falls(time,cam,season,day)
 },lifts,lakes:resortLakes.map(([, ,ring])=>ring.flat())}
}

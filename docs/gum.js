import {flowing} from './water-surface.js?v=21323'
import {relief} from './ranges.js?v=21200'
import {gumStreams} from './gum-water.js?v=1'
import * as T from './three.module.min.js'
import {gumLine,gumBridges,lookout,villages,parkingLoop} from './gum-road.js?v=2'
import {roadMesh,mountainTerrain} from './jilyTerrain.js?v=21323'

export function gumTerrain(bytes){
 return mountainTerrain(bytes,{x0:-46800,z0:-9000,step:.625,right:-12000,bottom:18000})
}

const asphalt='#525456',edge='#a79980',white='#e9e5d4'
const sections=[[-9,-2.4],[-5.4,-.6],[-3.9,.12],[-3.47,.14],[-3.37,.16],[-3.23,.16],[-3.19,.16],
 [3.19,.16],[3.23,.16],[3.37,.16],[3.47,.14],[3.9,.12],[5.4,-.6],[9,-2.4]]
const shades=['#79804f',edge,edge,edge,white,white,asphalt,asphalt,white,white,edge,edge,edge,'#79804f']
const {hypot,atan2,ceil}=Math

export function village(art,height,buildings=villages){
 art.level('private',2050)
 const plaster=['#c4b99f','#ded6c5','#baa791','#a6a9a3']
 const roofs=['#775649','#72655f','#646768','#834a37','#6d785f']
 for(const [x,z,w,d,a,h] of buildings){
  const id=Math.floor(Math.abs(x+z))
  const base=height(x,z),floors=Math.max(1,Math.round(h/3.1))
  const f=art.place(x,base,z,a)
  const c=Math.cos(a),s=Math.sin(a)
  let depth=1.8
  for(const u of [-w/2,w/2])for(const v of [-d/2,d/2]){
   const corner=height(x+u*c-v*s,z+u*s+v*c)
   if(Number.isFinite(corner))depth=Math.max(depth,base-corner+.35)
  }
  f.box(0,(h-depth)/2,0,w,h+depth,d,plaster[id%plaster.length])
  if(floors>2){
   f.box(0,h+.1,0,w+.3,.22,d+.3,roofs[id%roofs.length])
   for(const side of [-1,1])for(let i=0;i<floors;i++){
    const y=(i+.5)*h/floors
    f.box(0,y,side*(d/2+.035),w-.9,1.35,.08,'#495557')
    f.box(side*(w/2+.035),y,0,.08,1.35,d-.9,'#495557')
   }
   continue
  }
  const roof=roofs[id%roofs.length]
  const rise=Math.min(d*.26,2.1),tilt=atan2(2*rise,d)
  for(const side of [-1,1]){
   f.box(0,h+rise/2,side*d*.25,w+.45,.19,hypot(d/2,rise)+.42,roof,0,0,0,side*tilt)
   for(let i=0;i<Math.floor(w/3);i++){
    const u=(i+.5)*w/Math.floor(w/3)-w/2
    for(let j=0;j<floors;j++)f.box(u,(j+.5)*h/floors,side*(d*.5+.04),1.22,1.37,.12,'#495557')
   }
  }
  f.box(0,h+rise/2,0,w-.2,rise,d*.43,roof)
 }
}

function bridge(art,first,last){
 const [x,z,y]=gumLine[first],[u,v,h]=gumLine[last]
 const length=hypot(x-u,z-v),angle=atan2(v-z,u-x)
 const f=art.place((x+u)/2,(y+h)/2-880,(z+v)/2,angle)
 const slope=atan2(h-y,length)
 f.box(0,-.52,0,length+.6,1,8.62,'#b6afa1',0,slope)
 for(const side of [-1,1]){
  const n=ceil(length/2.6)
  for(let i=0;i<=n;i++){
   const t=i/n-.5
   f.box(t*length,.6+(h-y)*t,side*4.2,.12,1.13,.14,'#777d7e')
  }
  for(const lift of [.53,1.1])f.box(0,lift,side*4.2,length,.12,.11,'#adadab',0,slope)
 }
 for(const side of [-1,1])f.box(side*(length/2-1),-2.1,0,2.4,4.8,9.4,'#928d80')
 if(length>30)f.box(0,-3,0,1.4,5.4,7.8,'#938f83')
}

function viewpoint(art,height,road){
 const h=gumLine.at(-1)[2]
 const f=art.place(-42929,h-879.83,13702,-.34)
 // The car park follows the surveyed loop, with the service lane on its east edge.
 const points=parkingLoop
 const geometry=new T.BufferGeometry()
 const shape=points.map(([x,z])=>new T.Vector2(x,z))
 const verts=points.flatMap(([x,z])=>[x,h-879.83,z])
 geometry.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 geometry.setIndex(T.ShapeUtils.triangulateShape(shape,[]).flat())
 geometry.computeVertexNormals()
 const pad=new T.Mesh(geometry,new T.MeshLambertMaterial({color:'#9b9487',side:T.DoubleSide}))
 pad.name='Смотровая площадка · Гум-Баши'
 road.add(pad)
 for(let i=0;i<8;i++){
  f.box(11-3.2*i,.02,-8,.12,.03,5,'#dfd9c8')
 }
 const rail=art.place(-42970,h-879.83,13714,.43)
 for(let i=-5;i<=5;i++)rail.box(.1,.48,2*i,.13,1.22,.14,'#706e63')
 for(const y of [.57,1.12])rail.box(0,y,0,.12,.11,20,'#8b877a')
 for(const [x,z,a] of [[-42939,13707,-.34],[-41106,13650,.48]]){
  const cafe=art.place(x,x< -42000?h-879.83:height(x,z),z,a)
  cafe.box(0,1.24,0,8,3.7,5.6,'#b5a081')
  cafe.box(0,3.13,0,8.6,.24,6.2,'#784834')
  cafe.box(0,1.7,2.85,6,1.55,.11,'#384449')
  cafe.sign(0,2.91,2.93,5.7,.65,'ГУМ-БАШИ','#f5e9cb','#755539',true)
 }
}

export function buildGum(scene,art,terrain,height){
 const land=new T.Mesh(terrain.geometry,relief(scene))
 const road=new T.Group()
 scene.add(land,road)
 land.name='Перевал Гум-Баши'
 function strip(points,offsets,colors){
  const mesh=roadMesh(points,offsets,colors)
  mesh.name='Дорога на Гум-Баши'
  road.add(mesh)
 }
 for(const [name,width,axis] of gumStreams){
  const line=[]
  for(let i=0;i<axis.length;i+=2){
   const x=axis[i],z=axis[i+1]
   const y=terrain.surface(x,z,true)??height(x,z)
   line.push([x,z,880+y+.22])
  }
  const w=width/2
  const offsets=[[-w-.6,-.38],[-w,.02],[0,.14],[w,.02],[w+.6,-.38]]
  const river=flowing(roadMesh(line,offsets,['#82795e','#56878a','#749fa5','#56878a','#82795e']),offsets)
  river.name=name||'Горный ручей'
  road.add(river)
 }
 for(let i=0;i<lookout;i+=230){
  const part=gumLine.slice(i,Math.min(lookout,i+230)+1)
  strip(part,sections,shades)
  strip(part,[[-.065,.19],[.065,.19]],[white,white])
 }
 strip(gumLine.slice(lookout),[[-3.4,-.25],[-2.65,.12],[2.65,.12],[3.4,-.25]],
  [edge,asphalt,asphalt,edge])
 art.level('land',1800)
 for(const [start,end] of gumBridges)bridge(art,start,end)
 for(const [i,text] of [[1208,'УЧКЕКЕН'],[1492,'ПЕРВОМАЙСКОЕ'],[2301,'ТЕРЕЗЕ'],[6524,'ГУМ-БАШИ'],[7120,'СМОТРОВАЯ']]){
  const [x,z,h]=gumLine[i],[u,v]=gumLine[i+1]
  const sign=art.place(x,h-880,z,atan2(v-z,u-x)+Math.PI/2).frame(6,0,0)
  for(const side of [-1,1])sign.cyl(side*1.75,1.36,0,.1,2.95,'#848782')
  sign.box(0,2.7,0,4.75,.8,.12,'#dadee0')
  sign.sign(0,2.7,.07,4.62,.69,text,'#f7f8f1','#34618a',true)
 }
 for(let i=4;i<lookout;i+=7){
  if(gumBridges.some(([a,b])=>i>=a-2&&i<=b+2))continue
  const [x,z,h]=gumLine[i],[u,v]=gumLine[i+1]
  const f=art.place(x,h-880,z,atan2(v-z,u-x))
  for(const side of [-1,1]){
   f.box(0,.39,side*4.65,.12,1,.16,'#e2dfd4')
   f.box(0,.75,side*4.65,.14,.2,.16,'#3c4042')
   f.box(0,.77,side*4.65,.16,.07,.17,side===1?'#da4b36':'#f8f8eb')
  }
 }
 viewpoint(art,height,road)
 village(art,height)
 return {land,road}
}

import {flowing} from './water-surface.js?v=21323'
import {khasautLine,khasautBridges,houses,streets,streams,grove} from './khasaut-data.js?v=2'
import {roadMesh} from './jilyTerrain.js?v=21323'

const {sin,cos,hypot,atan2,ceil}=Math
const stones=['#978b75','#776e60','#ab9f8a','#918977','#736f66']
const roofs=['#655f55','#98876e','#837d69','#4c504c','#b0a58a']
function saklya(art,height,[id,x,z,w,d,angle,kind]){
 const base=height(x,z)
 const f=art.place(x,base,z,angle)
 const corners=[-1,1].flatMap(a=>[-1,1].map(b=>{
  const [u,,v]=f.world(a*w*.5,0,b*d*.5)
  return height(u,v)
 }))
 const foundation=Math.max(2.3,base-Math.min(...corners)+.5)
 const h=kind===2?3.6:2.4+(id%5)*.16
 const wall=stones[id%stones.length]
 // Open remains have a broken perimeter. Surviving houses have low gables
 // and deep window reveals. The long building by the lane has a pale roof.
 if(kind===1){
  for(const side of [-1,1]){
   const count=ceil(w/1.25)
   for(let i=0;i<count;i++){
    const u=(i+.5)*w/count-w*.5
    const top=.36+1.68*(.5+.5*sin(id+i*1.56+side))
    f.box(u,(top-1.4)/2,side*d/2,w/count+.05,top+1.4,.56,stones[(id+i)%5])
   }
   f.box(side*w*.5,-.13,0,.55,2.2,d,wall)
  }
  for(let i=0;i<9;i++){
   const k=i*23.81+id
   f.part('stone',sin(k)*w*.46,.12,cos(k*.74)*d*.46,.55+.62*cos(k)**2,.67,.93,stones[i%5],k)
  }
  return
 }
 f.box(0,(h-foundation)/2,0,w,h+foundation,d,wall)
 f.box(0,-foundation*.5,0,w+.15,foundation+.2,d+.15,'#6f675a')
 const rise=kind===2?2.25:Math.min(1.58,d*.17)
 const roof=kind===2?'#e4e4db':roofs[id%5]
 const pitch=atan2(2*rise,d)
 for(const side of [-1,1]){
  f.box(0,h+rise*.5,side*d*.25,w+.48,.19,hypot(d*.5,rise)+.4,roof,0,0,0,side*pitch)
  f.box(0,h-.09,side*(d*.5+.1),w+.37,.16,.17,'#564a39')
  for(let j=0;j<Math.floor(w/3.6);j++){
   const u=(j+.5)*w/Math.floor(w/3.6)-w/2
   const door=j===0&&side===1
   const width=door?1.12:kind===2?1.18:.79
   f.box(u,door?1.02:1.57,side*(d*.5+.06),width,door?2.04:1.14,.15,door?'#644e3c':'#313838')
   if(!door)f.box(u,1.04,side*(d*.5+.12),width+.19,.09,.2,'#b3a794')
  }
  for(let i=0;i<6;i++){
   const depth=d*(1-(i+.5)/6)
   f.box(side*(w*.5-.11),h+(i+.5)*rise/6,0,.2,rise/6+.03,depth,wall)
  }
 }
 f.box(0,h+rise,0,w+.46,.16,.19,roof)
 if(kind!==2&&id%3===0)f.box(w*.25,h+rise*.75,0,.62,1.46,.68,'#766652')
}

function crossing(art,first,last){
 const [x,z,y]=khasautLine[first],[u,v,h]=khasautLine[last]
 const length=hypot(x-u,z-v),angle=atan2(v-z,u-x)
 const f=art.place((x+u)/2,(y+h)/2-880,(z+v)/2,angle)
 const slope=atan2(h-y,length)
 f.box(0,-.38,0,length+.4,.83,5.64,'#988e79',0,slope)
 for(const side of [-1,1]){
  f.box(0,.67,side*2.7,length,.12,.12,'#6f6755',0,slope)
  for(let j=0;j<=ceil(length/2);j++){
   const t=j/ceil(length/2)-.5
   f.box(t*length,.36+t*(h-y),side*2.7,.14,.8,.14,'#6c6254')
  }
  f.box(side*length*.5,-1.8,0,1.2,3.1,5.9,'#9d927e')
 }
}

export function buildKhasaut(road,art,terrain,city){
 const ground=(x,z)=>terrain.surface(x,z,true)
 city.trees.push(...grove)
 const gravel='#b6a382',ruts='#85765b',grass='#858451',bank='#90815f'
 function track(points,local=false){
  const w=local?1.72:2.46
  const mesh=roadMesh(points,[[-w-1.2,-.72],[-w,.09],[-w*.67,.15],[-.46,.11],[0,.19],
   [.46,.11],[w*.67,.15],[w,.09],[w+1.2,-.72]],[bank,gravel,ruts,gravel,grass,gravel,ruts,gravel,bank])
  mesh.name='Дорога в аул Хасаут'
  road.add(mesh)
 }
 for(let i=0;i<khasautLine.length-1;i+=210)track(khasautLine.slice(i,i+211))
 for(const street of streets)track(street,true)
 for(const [name,width,axis] of streams){
  const points=[]
  for(let i=0;i<axis.length;i+=2){
   const x=axis[i],z=axis[i+1]
   points.push([x,z,ground(x,z)+880.16])
  }
  const dry=!name
  const w=dry&&axis[0]< -16200?8:width/2
  const offsets=[[-w-1,-.3],[-w,.04],[0,.12],[w,.04],[w+1,-.3]]
  const mesh=roadMesh(points,offsets,
   dry?['#a39674','#bfad91','#c9ba9c','#c5b18b','#a09279']:['#908c70','#5c8584','#7ca19d','#5b8182','#918771'])
  if(!dry)flowing(mesh,offsets)
  mesh.name=name||'Каменистое русло'
  road.add(mesh)
 }
 art.level('land',1900)
 for(const [a,b] of khasautBridges)crossing(art,a,b)
 for(const [id,x,z,w,d,angle,kind] of houses){
  art.identify(kind===2?'Старая мечеть · Хасаут':'Аул Хасаут')
  saklya(art,ground,[id,x,z,w,d,angle,kind])
 }
 art.identify(null)
 // Low stone enclosures between the upper lanes and the river terrace.
 for(const [x,z,u,v] of [[-16542,21566,-16497,21539],[-16538,21569,-16506,21618],
  [-16506,21618,-16477,21598],[-16497,21539,-16477,21598],[-16376,21479,-16327,21462],
  [-16376,21479,-16355,21524],[-16355,21524,-16304,21504],[-16399,21606,-16382,21627],
  [-16399,21606,-16420,21616],[-16423,21677,-16423,21699],[-16423,21699,-16391,21699]]){
  const n=ceil(hypot(u-x,v-z)/2.5)
  for(let i=0;i<n;i++){
   const a=x+(u-x)*(i+.5)/n,b=z+(v-z)*(i+.5)/n
   const f=art.place(a,ground(a,b),b,atan2(v-z,u-x))
   f.box(0,.14,0,hypot(u-x,v-z)/n+.08,.95+.26*sin(i*1.24),.47,stones[i%5])
  }
 }
 for(const [x,z] of [[-16689,21865],[-16878,22056]]){
  const f=art.place(x,ground(x,z),z)
  f.cyl(0,.11,0,1.46,.37,'#77745d')
  f.cyl(0,.31,0,1.06,.06,'#52797b')
  f.cyl(0,.46,0,.22,.39,'#aeb3af')
 }
}

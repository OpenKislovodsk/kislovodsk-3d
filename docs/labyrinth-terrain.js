import {flowing} from './water-surface.js?v=21323'
import * as T from './three.module.min.js'
import {labLine,labStreams} from './labyrinth-data.js?v=1'
import {slabs,labName,labWalk,labBlocked} from './labyrinth.js?v=1'

const {sin,cos,hypot,ceil}=Math
function sandstoneTexture(){
 const size=256,pixels=new Uint8Array(size*size*4)
 let seed=125
 const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
 const grain=Array.from({length:size*size},random)
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const k=j*size+i
  const lichen=grain[(j>>3)*size+(i>>3)]
  const layer=sin(j*.51+.7*sin(i*.22)+.31*cos(i*.54))
  const value=153+86*grain[k]+18*layer+17*sin(i*.17+j*.23)
  const tint=lichen>.88?26:0
  pixels.set([value-tint,value-tint*.4,value-tint*1.3,255].map(v=>Math.min(255,Math.max(0,v))),k*4)
 }
 const map=new T.DataTexture(pixels,size,size)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true
 map.needsUpdate=true
 return map
}

function sandstone(terrain){
 const position=[],colors=[],uv=[]
 const tone=new T.Color()
 const strata=['#a69c8a','#b4a899','#9e8e7d','#b8ae9e','#b3a796','#b5a491']
 const caps=['#c6bfae','#d5cdbd','#b7b5a9','#c3bda6']
 function face(a,b,c,color,shade){
  position.push(...a,...b,...c)
  const horizontal=Math.abs(a[1]-b[1])+Math.abs(b[1]-c[1])<.45
  const alongX=Math.abs(b[0]-a[0])+Math.abs(c[0]-a[0])>Math.abs(b[2]-a[2])+Math.abs(c[2]-a[2])
  for(const [x,y,z] of [a,b,c])uv.push((alongX||horizontal?x:z)*.24,(horizontal?z:y)*.24)
  tone.set(color).multiplyScalar(shade)
  for(let i=0;i<3;i++)colors.push(tone.r,tone.g,tone.b)
 }
 for(const [id,{x,z,h,outline}] of slabs.entries()){
  const base=terrain.surface(x,z,true)
  const slices=ceil(h*2.8)
  let previous
  for(let j=0;j<=slices;j++){
   const t=j/slices
   const ring=outline.map(([u,v],k)=>{
    const erosion=.95+.048*sin(j*1.74+id*3)+.035*cos(k*8+id)+.03*sin(j*.41+k*4.4+id)
    const r=j===slices?.91:erosion
    const y=base-1.3+(h+1.3)*t+.1*sin(k*4+j*.85+id)+.09*cos(k+id*3)
    return [x+(u-x)*r,y,z+(v-z)*r]
   })
   if(previous)for(let k=0;k<ring.length;k++){
    const next=(k+1)%ring.length
    const color=strata[(j+id%2)%strata.length]
    const light=.96+.16*sin(k*1.7+id*.93+j*.63)
    face(previous[k],ring[k],previous[next],color,light)
    face(previous[next],ring[k],ring[next],color,light+.04)
   }
   previous=ring
  }
  const top=[x,base+h+.08,z]
  for(let k=0;k<previous.length;k++){
   const a=previous[k],b=previous[(k+1)%previous.length]
   face(top,b,a,caps[(id+k)%caps.length],.9+.1*cos(k+id))
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true,map:sandstoneTexture(),side:T.DoubleSide}))
 mesh.name=labName
 mesh.userData.landmark=labName
 return mesh
}

export function buildLabyrinth(road,terrain,roadMesh,city){
 for(let i=0;i<labLine.length-1;i+=220){
  const soil='#ad9b7b',edge='#a29b74',rut='#827660',grass='#858451'
  const mesh=roadMesh(labLine.slice(i,i+221),[[-3.6,-.54],[-2.52,.12],[-1.5,.09],[-.64,.12],[0,.2],
   [.64,.12],[1.5,.09],[2.52,.12],[3.6,-.54]],[edge,soil,rut,soil,grass,soil,rut,soil,edge])
  mesh.name='Дорога к Худесскому лабиринту'
  road.add(mesh)
 }
 const ground=(x,z)=>terrain.surface(x,z,true)
 const path=[]
 for(let i=1;i<labWalk.length;i++){
  const [a,b]=labWalk[i-1],[u,v]=labWalk[i],n=ceil(hypot(u-a,v-b)/2)
  for(let j=0;j<n;j++){
   const x=a+(u-a)*j/n,z=b+(v-b)*j/n
   path.push([x,z,ground(x,z)+880])
  }
 }
 const [x,z]=labWalk.at(-1)
 path.push([x,z,ground(x,z)+880])
 const trail=roadMesh(path,[[-.81,-.06],[-.57,.10],[0,.16],[.57,.10],[.81,-.06]],['#8a845a','#ab976f','#c1ae86','#ad9a75','#86805a'])
 trail.name=labName
 road.add(trail)
 for(const [name,width,axis] of labStreams){
  const stream=[]
  for(let i=0;i<axis.length;i+=2){
   const x=axis[i],z=axis[i+1]
   stream.push([x,z,ground(x,z)+880])
  }
  const w=width*.5
  const offsets=[[-w-.7,-.3],[-w,.1],[0,.17],[w,.1],[w+.7,-.3]]
  const mesh=flowing(roadMesh(stream,offsets,['#8a8172','#759599','#608e8a','#759599','#8a8172']),offsets)
  mesh.name=name||'Горный ручей'
  road.add(mesh)
 }
 const rocks=sandstone(terrain)
 road.add(rocks)
 // Forest on the outside of the arc, with an open grassy centre.
 for(let x=-27440;x< -26550;x+=11)for(let z=41550;z<42360;z+=11){
  const u=Math.round(x+4*cos(x*z)),v=Math.round(z+3*sin(x+z))
  if(u> -27017&&u< -26740&&v>41900&&v<42090)continue
  if(u> -26750&&v>41926&&v<42136)continue
  if(hypot(u+27051,v-41945)<32||labBlocked(u,v))continue
  if(labWalk.some(([a,b])=>hypot(u-a,v-b)<15))continue
  if(u> -26830&&v>42030)continue
  if(sin(u*.054)+sin(v*.071)+cos(u*v)>.9)continue
  city.trees.push(u,v)
 }
 return rocks
}

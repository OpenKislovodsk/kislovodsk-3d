import {flowing} from './water-surface.js?v=21323'
import {guardrail} from './guardrail.js?v=1'
import {flattenBuckets} from './sparse-grid.js?v=2125'
import {rockMaterial} from './crags.js?v=16'
import {buildMonks} from './bermamyt-monks.js?v=2'
import {buildAmphitheatre} from './bermamyt-amphitheatre.js?v=1'
import {buildRim} from './bermamyt-rim.js?v=2'
import {buildBermamyt} from './bermamyt.js?v=21323'
import {reliefNoise} from './relief-noise.js?v=206'
import {relief} from './ranges.js?v=21200'
import * as T from './three.module.min.js'
import {buildValley} from './narzan-valley.js?v=1'
import {buildObservatory} from './observatory.js?v=1'
import {buildViewpoint} from './shadzhatmaz.js?v=1'
import {line,bridges,gravel,channels} from './jily-road.js?v=4'
import {bermamytLine} from './bermamyt-road.js?v=1'
import {roadAt,roadGrade,connectApproach,plateauPaths,indexRoad} from './jily.js?v=37'

// The terrain is a triangular network with extra samples on the road and its shoulders.
export function mountainTerrain(bytes,{x0=-32120,z0=7000,step=.8,right=0,bottom=54000,refine}={}){
 const [count,faces]=new Uint32Array(bytes,0,2)
 const offset=8+6*count+2*(count%2)
 if(!count||!faces||offset+12*faces!==bytes.byteLength)throw Error('Invalid mountain terrain')
 const points=new Uint16Array(bytes,8,count*3)
 const index=new Uint32Array(bytes,offset,faces*3)
 const pos=new Float32Array(points.length),colors=new Float32Array(points.length)
 const tone=new T.Color(),meadow=new T.Color('#87965c'),rock=new T.Color('#726b61'),steppe=new T.Color('#9d9d67')
 for(let i=0;i<points.length;i+=3){
  const x=points[i]*step+x0,z=points[i+1]*step+z0,h=points[i+2]*.1-880
  pos[i]=x;pos[i+1]=h;pos[i+2]=z
  const noise=Math.sin(x*.004+Math.cos(z*.006))*.5+.5
  tone.copy(meadow).lerp(rock,T.MathUtils.smoothstep(h+noise*180,1230,2080))
  if(x0===-32120&&x< -20000&&z<26440){
   const rim=T.MathUtils.smoothstep(h,1590,1710)
   tone.copy(meadow).lerp(rock,rim*.36)
  }
  if(x0===-32120&&z>31000&&x< -12000){
   tone.copy(meadow).lerp(rock,T.MathUtils.smoothstep(h+noise*135,1440,1740))
   tone.lerp(steppe,.32)
  }
  if(x0===-32120&&z>50830&&z<51090&&x> -13930&&x< -13620){
   const fan=T.MathUtils.smoothstep(Math.hypot(x+13770,z-50955),22,79)
   tone.lerp(rock,1-fan)
  }
  tone.multiplyScalar(.78+.28*noise).toArray(colors,i)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.BufferAttribute(colors,3))
 geometry.setIndex(new T.BufferAttribute(index,1))
 geometry.computeVertexNormals()
 const normals=geometry.getAttribute('normal')
 for(let i=0;i<count;i++)if(x0!==-32120||pos[i*3]<-20000&&pos[i*3+2]<26440){
  tone.fromArray(colors,3*i).lerp(rock,T.MathUtils.smoothstep(1-normals.getY(i),.05,.45))
  tone.toArray(colors,3*i)
 }
 refine?.(geometry)
 const tiles=new Map()
 let flat
 const key=(x,z)=>Math.floor(x/250)*512+Math.floor(z/250)
 function surface(x,z,bed=false){
  if(x<x0||x>right||z<z0||z>bottom)return
  const road=bed?null:roadAt(x,z)
  if(road)return road.y
  const indices=geometry.index.array,pos=geometry.attributes.position.array
  if(!tiles.size){
   for(let i=0;i<indices.length;i+=3){
    const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3
    const l=Math.floor(Math.min(pos[a],pos[b],pos[c])/250),r=Math.floor(Math.max(pos[a],pos[b],pos[c])/250)
    const t=Math.floor(Math.min(pos[a+2],pos[b+2],pos[c+2])/250),d=Math.floor(Math.max(pos[a+2],pos[b+2],pos[c+2])/250)
    for(let u=l;u<=r;u++)for(let v=t;v<=d;v++){
     const k=u*512+v
     if(!tiles.has(k))tiles.set(k,[])
     tiles.get(k).push(i)
    }
   }
   flat=flattenBuckets(tiles)
  }
  const bucket=tiles.get(key(x,z))
  if(bucket===undefined)return
  for(let n=flat.starts[bucket];n<flat.starts[bucket+1];n++){
   const i=flat.items[n]
   const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3
   const dx=x-pos[a],dz=z-pos[a+2],bx=pos[b]-pos[a],bz=pos[b+2]-pos[a+2],cx=pos[c]-pos[a],cz=pos[c+2]-pos[a+2]
   const det=bx*cz-bz*cx
   const u=(dx*cz-dz*cx)/det,v=(bx*dz-bz*dx)/det
   if(u>=-1e-5&&v>=-1e-5&&u+v<=1.00001)return pos[a+1]*(1-u-v)+pos[b+1]*u+pos[c+1]*v
  }
 }
 return {surface,geometry}
}
export function roadMesh(points,offsets,colors,shift=gravel,continuous=false,join=false){
 const position=[],shades=[],idx=[],normal=new T.Vector2(),left=new T.Vector2(),right=new T.Vector2()
 const palette=colors.map(hex=>new T.Color(hex))
 for(let i=0;i<points.length;i++){
  const [x,z,h]=points[i]
  const a=continuous?line[Math.max(0,i+shift-1)]:points[Math.max(0,i-1)]
  const b=continuous?line[Math.min(line.length-1,i+shift+1)]:points[Math.min(points.length-1,i+1)]
  left.set(z-a[1],a[0]-x).normalize()
  right.set(b[1]-z,x-b[0]).normalize()
  if(a===points[i])left.copy(right)
  if(b===points[i])right.copy(left)
  normal.addVectors(left,right).multiplyScalar(.5)
  normal.multiplyScalar(1/Math.max(.54,normal.lengthSq()))
  const base=position.length/3
  const bridge=continuous&&offsets.length>3&&bridges.some(([start,end])=>i+shift>=start&&i+shift<=end)
  for(let j=0;j<offsets.length;j++){
   const [d,y]=offsets[j]
   const u=x+normal.x*d,v=z+normal.y*d
   const baseHeight=join?roadGrade(u,v,h-880):h-880
   position.push(u,baseHeight+(bridge&&Math.abs(d)>5?-1.1:y),v)
   const color=palette[j]
   if(i+shift<gravel)shades.push(.29,.245,.18)
   else shades.push(color.r,color.g,color.b)
   if(i&&j){
    const p=base+j,q=p-offsets.length
    idx.push(q-1,q,p-1,q,p,p-1)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(position,3))
 g.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 g.setIndex(idx);g.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const mesh=new T.Mesh(g,mat)
 mesh.name='Дорога на Джилы-Су'
 return mesh
}
function buildPlateau(road,art,terrain){
 // Share the highland grain between the track and the footpaths. World
 // coordinates keep the gravel continuous at the joins between sections.
 const surface=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 surface.onBeforeCompile=shader=>{
  shader.uniforms.gravelNoise={value:reliefNoise()}
  shader.vertexShader='varying vec2 gravelXZ;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   gravelXZ=position.xz;`)
  shader.fragmentShader='varying vec2 gravelXZ; uniform sampler2D gravelNoise;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float grain=texture2D(gravelNoise,gravelXZ*.32).r;
   float patches=texture2D(gravelNoise,gravelXZ*.028).r;
   diffuseColor.rgb*=.62+.48*grain+.28*patches;`)
 }
 const addTrack=(mesh,name)=>{
  mesh.material.dispose()
  mesh.material=surface
  mesh.name=name
  road.add(mesh)
 }
 // The unpaved track widens at the ridge, with a grassy strip between the two ruts.
 const sections=[[-4,-.48],[-3,.08],[-2.2,.13],[-1.65,.08],[-1.15,.1],[-.5,.2],[.5,.2],[1.15,.1],[1.65,.08],[2.2,.13],[3,.08],[4,-.48]]
 const soil='#978b73',rut='#75664e',grass='#7c8355',edge='#82785c'
 const color=[edge,soil,soil,rut,soil,grass,grass,soil,rut,soil,soil,edge]
 for(let i=0;i<bermamytLine.length-1;i+=230){
  const part=bermamytLine.slice(i,i+231)
  const mesh=roadMesh(part,sections,color)
  addTrack(mesh,'Дорога на Бермамыт')
 }
 for(const path of plateauPaths){
  const trail=[]
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i]
   const n=Math.ceil(Math.hypot(u-x,v-z)/2)
   for(let j=0;j<n;j++){
    const a=x+(u-x)*j/n,b=z+(v-z)*j/n
    trail.push([a,b,terrain.surface(a,b)+880])
   }
  }
  const [x,z]=path.at(-1)
  trail.push([x,z,terrain.surface(x,z)+880])
  const mesh=roadMesh(trail,[[-1.12,-.14],[-.67,.07],[0,.1],[.67,.07],[1.12,-.14]],
   ['#807454','#9b8969','#b0a185','#998766','#807454'])
  addTrack(mesh,'Тропа на Бермамыте')
 }
 art.level('land',1500)
 const rocks=new Set()
 const rockArt={...art,geometry(name,shape){
  rocks.add(shape)
  art.geometry(name,shape)
 },turf:art.geometry}
 buildRim(rockArt,terrain)
 buildMonks(rockArt,terrain)
 buildAmphitheatre(rockArt,terrain)
 // The shared cliff textures become available after the static batches
 // are assembled. Only the local rock meshes use this projection.
 return (scene,imagery)=>{
  const material=rockMaterial(undefined,imagery)
  for(const mesh of scene.children)if(rocks.has(mesh.geometry))mesh.material=material
 }
}
export function buildHighlands(scene,art,terrain,road841,height,hasGum,guardrails){
 const land=new T.Mesh(terrain.geometry,relief(scene,hasGum?[[-32120,7000,-12000,18000]]:[]))
 scene.add(land)
 const edge='#917f65',asphalt='#494b4d',white='#e0e0d6'
 const sections=[[-5.5,-.4],[-3.67,.09],[-3.48,.12],[-3.38,.14],[-3.22,.15],[-3.18,.15],[-.08,.16],[.08,.16],[3.18,.15],[3.22,.15],[3.38,.14],[3.48,.12],[3.67,.09],[5.5,-.4]]
 const colors=[edge,edge,edge,white,white,asphalt,asphalt,asphalt,asphalt,white,white,edge,edge,edge]
 const marks=[[-.065,.18],[.065,.18]]
 const road=new T.Group()
 scene.add(road)
 const finishRocks=buildPlateau(road,art,terrain)
 const bermamyt=buildBermamyt(road,art,terrain)
 buildViewpoint(road,art,terrain,roadMesh)
 buildObservatory(road,art,terrain,roadMesh,indexRoad)
 buildValley(road,art,terrain,roadMesh,indexRoad)
 // The city canvas ends at Z=7000. Keep a short overlap at its edge.
 const approach=connectApproach(road841,height).filter(([,z])=>z>=6990)
 road.add(roadMesh(approach,sections,colors,gravel))
 for(let i=0;i<line.length-1;i+=220){
  // Reuse the preceding and following tangents on either side of a tile seam.
  const part=line.slice(i,i+221)
  road.add(roadMesh(part,sections,colors,i,true))
  if(i+part.length>gravel)road.add(roadMesh(part.slice(Math.max(0,gravel-i)),marks,[white,white],Math.max(i,gravel),true))
 }
 for(const [width,points] of channels){
  const offsets=[[-width*.5,0],[0,.08],[width*.5,0]]
  const stream=flowing(roadMesh(points,offsets,['#669393','#80b4bd','#669393']),offsets)
  stream.name='Горная река'
  road.add(stream)
 }
 art.level('land',1700)
 for(const [first,last] of bridges){
  const [x,z,y]=line[first],[u,v,h]=line[last],length=Math.hypot(u-x,v-z)
  const angle=Math.atan2(v-z,u-x)
  const f=art.place((x+u)/2,(y+h)/2-880,(z+v)/2,angle)
  const slope=Math.atan2(h-y,length)
  f.box(0,-.96,0,length+.5,.41,8.1,'#aaa59a',0,slope)
  for(const side of [-1,1]){
   const nx=-(v-z)/length*side*3.78,nz=(u-x)/length*side*3.78
   guardrail(art,[[x+nx,y-880+.05,z+nz],[u+nx,h-880+.05,v+nz]],-side)
   f.box(0,.78,side*4.13,length,.17,.14,'#d2d3cd',0,slope)
   for(let j=0;j<=Math.ceil(length/3);j++){
    const s=j/Math.ceil(length/3)-.5
    f.box(length*s,.43+(h-y)*s,side*4.13,.11,.91,.14,'#6e7473')
   }
  }
  for(let j=1;j<length/25;j++){
   const s=j/Math.ceil(length/25)-.5
   const depth=Math.min(20,length*.22)
   const x0=x+(u-x)*(s+.5),z0=z+(v-z)*(s+.5)
   const base=terrain.surface(x0,z0,true)-.5
   const top=(y+h)/2-880+(h-y)*s-.84
   const span=Math.max(depth,top-base)
   f.box(length*s,(h-y)*s-.84-span/2,0,1.6,span,6.1,'#938d82')
  }
 }
 for(let i=gravel;i<line.length-2;i+=4){
  if(bridges.some(([a,b])=>i>=a&&i<=b))continue
  const [x,z,h]=line[i],[u,v]=line[i+1],a=Math.atan2(v-z,u-x)
  const f=art.place(x,h-880,z,a)
  for(const side of [-1,1]){
   f.box(0,.37,side*4.2,.12,1,.15,'#e1e0d6')
   f.box(0,.72,side*4.2,.14,.2,.16,'#393b3b')
   f.box(0,.74,side*4.2,.16,.07,.17,side===1?'#db4c38':'#faf7ec')
  }
 }
 // Low barriers line the outer bends of the valley roads.
 for(let i=gravel;i<line.length-2;i++){
  if(bridges.some(([a,b])=>i>=a&&i<=b))continue
  const [x,z,h]=line[i],[u,v,y]=line[i+1]
  const dx=u-x,dz=v-z,d=Math.hypot(dx,dz)
  const step=4.38/d
  for(const side of [-1,1]){
   const sx=(x+u)/2-dz*step*side,sz=(z+v)/2+dx*step*side
   if(height(sx-dz*step*side*4,sz+dx*step*side*4)>=(h+y)/2-884)continue
   guardrails?.add(i*side)
   const f=art.place(sx,(h+y)/2-880,sz,Math.atan2(dz,dx))
   f.box(0,.84,0,d+.65,.29,.13,'#c1c3bf',0,Math.atan2(y-h,d))
   for(let k=0;k<d;k+=4)f.box(k-d*.5,.37+(y-h)*(k/d-.5),0,.1,.95,.11,'#777d7a')
  }
 }
 return {land,road,bermamyt,finishRocks}
}

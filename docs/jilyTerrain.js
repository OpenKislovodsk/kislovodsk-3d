import {relief} from './ranges.js?v=2110'
import * as T from './three.module.min.js'
import {buildValley} from './narzan-valley.js?v=1'
import {buildObservatory} from './observatory.js?v=1'
import {buildViewpoint} from './shadzhatmaz.js?v=1'
import {line,bridges,gravel,channels} from './jily-road.js?v=4'
import {bermamytLine} from './bermamyt-road.js?v=1'
import {roadAt,roadGrade,connectApproach,plateauPaths,indexRoad} from './jily.js?v=35'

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
  }
  for(const i of tiles.get(key(x,z))||[]){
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
// The two Monks have different profiles. Keep the weathered ledges
// continuous around the pillars and sink the bottom ring into the slope.
function limestone(seed){
 const points=[],colors=[],sides=12
 const profile=[[-.42,.98],[-.08,1],[.12,.94],[.18,1.03],[.24,.99],[.29,.84],
  [.42,.79],[.46,.93],[.52,.87],[.56,.68],[.67,.62],[.71,.75],[.78,.71],[.84,.53],[.91,.51],[.98,.38]]
 // The smaller pillar has a long, eroded neck and a projecting cap.
 if(seed===1)profile.splice(6,10,[.39,.74],[.46,.77],[.52,.67],[.64,.57],[.76,.45],
  [.81,.5],[.85,.64],[.9,.62],[.94,.56],[.98,.31])
 if(seed===2)profile.splice(5,11,[.31,.95],[.34,.81],[.5,.82],[.54,.95],[.65,.89],
  [.73,.81],[.77,.78],[.8,.86],[.89,.78],[.94,.65],[.98,.57])
 const rings=profile.map(([y,r],j)=>Array.from({length:sides},(_,k)=>{
  const a=2*Math.PI*k/sides+seed*.38
  const shape=r*(.47+.056*Math.sin(3*a+seed)+.032*Math.cos(5*a+j*.55))
  const height=y+.022*Math.sin(a*2+seed)+.014*Math.sin(a*3-j*.46)+.038*Math.sin(a+seed+j*.32)
  return [shape*Math.cos(a)+.09*Math.sin(y*3+seed),height,shape*Math.sin(a)*.82+.06*y]
 }))
 function face(a,b,c,shade){
  points.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(shade,shade,shade)
 }
 for(let i=0;i<sides;i++){
  const k=(i+1)%sides
  for(let j=1;j<rings.length;j++){
   const lower=rings[j-1],upper=rings[j]
   const shade=(profile[j][1]>profile[j-1][1]?.83:1.03)+.09*Math.sin(i*4+j*2+seed)
   face(lower[i],upper[i],upper[k],shade)
   face(lower[i],upper[k],lower[k],shade)
  }
  face(rings.at(-1)[i],[.09*Math.sin(3+seed),1,.06],rings.at(-1)[k],1.1)
  face(rings[0][k],[0,-.42,0],rings[0][i],.6)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.computeVertexNormals()
 return geometry
}

function buildPlateau(road,art,terrain){
 // The unpaved track widens at the ridge, with a grassy strip between the two ruts.
 const sections=[[-4,-.48],[-3,.08],[-2.2,.13],[-1.65,.08],[-1.15,.1],[-.5,.2],[.5,.2],[1.15,.1],[1.65,.08],[2.2,.13],[3,.08],[4,-.48]]
 const soil='#a5987b',rut='#82745e',grass='#8e965d',edge='#b6a482'
 const color=[edge,soil,soil,rut,soil,grass,grass,soil,rut,soil,soil,edge]
 for(let i=0;i<bermamytLine.length-1;i+=230){
  const part=bermamytLine.slice(i,i+231)
  const mesh=roadMesh(part,sections,color)
  mesh.name='Дорога на Бермамыт'
  road.add(mesh)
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
  const mesh=roadMesh(trail,[[-.95,.12],[0,.17],[.95,.12]],['#a9956c','#baa883','#a9956c'])
  mesh.name='Тропа на Бермамыте'
  road.add(mesh)
 }
 art.level('land',1500)
 const wood='#806344',rail='#66533f',light='#ba9870'
 // Wooden viewing deck on the lip of the escarpment.
 const deck=art.place(-22283,terrain.surface(-22283,21934)+.24,21934,.77)
 deck.box(0,-.18,0,3.3,.28,7.8,wood)
 for(let i=0;i<35;i++)deck.box(0,.02,(i-17)*.22,3.22,.14,.211,i%3?light:'#a98960')
 for(const side of [-1,1]){
  deck.box(side*1.52,1.08,0,.14,.13,7.82,wood)
  for(let i=-2;i<=2;i++){
   deck.box(side*1.51,.57,i*1.87,.13,1.05,.13,rail)
   if(i<2)deck.rod(side*1.51,.1,i*1.87,side*1.51,1.05,(i+1)*1.87,.09,wood)
  }
  deck.box(side*1.27,-.32,-1.25,.23,.32,10.2,rail)
  deck.rod(side*1.27,-.44,3.48,side*1.27,-2.55,-1.45,.21,rail)
  deck.rod(side*1.27,-.38,2.1,side*1.27,-1.23,-.72,.17,wood)
 }
 deck.box(0,1.08,3.74,3.2,.13,.15,wood)
 deck.box(0,.6,3.74,3.1,.07,.1,wood)
 // Wind-eroded rock shoulders at the two viewpoints.
 const formations=[[-23097,20858,8,18],[-23087,20853,6,15],[-22606,21447,13,9]]
 for(const [i,[x,z,w,h]] of formations.entries()){
  const name='outcropPlateau'+i
  art.geometry(name,limestone(i))
  const f=art.place(x,terrain.surface(x,z,true),z,i*.73)
  f.part(name,0,0,0,w,h,w,i===2?'#938779':'#9e9180')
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
 buildPlateau(road,art,terrain)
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
  const stream=roadMesh(points,[[-width*.5,0],[0,.08],[width*.5,0]],['#669393','#80b4bd','#669393'])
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
 return {land,road}
}

import * as T from './three.module.min.js'
import {elbrusBounds as bounds,summit} from './elbrus-places.js?v=4'
import {lodges,valleyPaths,forest} from './elbrus-sites.js?v=2'
import {roundRibbon} from './road-bends.js?v=21320'
import {cableways} from './elbrus-lifts.js?v=1'
import {elbrusLife} from './elbrus-life.js?v=21323'

const {west,east,north,south}=bounds
const step=20,cols=(east-west)/step+1,rows=(south-north)/step+1
const clamp=T.MathUtils.clamp

export function elbrusTerrain(bytes){
 const samples=new Uint16Array(bytes)
 if(samples.length!==cols*rows)throw Error('Invalid Elbrus elevation grid')
 const at=(i,j)=>samples[j*cols+i]*.1-880
 function surface(x,z){
  if(x<west||x>east||z<north||z>south)return
  const u=(x-west)/step,v=(z-north)/step
  const i=Math.min(cols-2,Math.floor(u)),j=Math.min(rows-2,Math.floor(v)),a=u-i,b=v-j
  const p=at(i+1,j),q=at(i,j+1)
  return a+b<=1?at(i,j)*(1-a-b)+p*a+q*b:at(i+1,j+1)*(a+b-1)+p*(1-b)+q*(1-a)
 }
 return {surface,at}
}

// Use the full 20 m survey across the caldera, the main glacier and the
// inhabited valleys. Only the edges that meet an 80 m tile need stitching.
function tileStep(i,j){
 const x=west+(i+50)*step,z=north+(j+50)*step
 const summitArea=Math.hypot(x-summit[0],z-summit[1])<5800
 return summitArea||Math.hypot(x+18700,z-69000)<6500||Math.hypot(x+15000,z-72300)<5100?1:4
}

export function elbrusPatch(terrain,i0,j0){
 const i1=Math.min(cols-1,i0+100),j1=Math.min(rows-1,j0+100)
 const stride=tileStep(i0,j0)
 const left=tileStep(i0-100,j0)>stride,right=tileStep(i0+100,j0)>stride
 const northEdge=tileStep(i0,j0-100)>stride,southEdge=tileStep(i0,j0+100)>stride
 const pos=[],uv=[],indices=[]
 const n=Math.ceil((i1-i0)/stride),m=Math.ceil((j1-j0)/stride)
 function vertex(u,v,y){
  pos.push(west+u*step,y,north+v*step)
  uv.push(u/(cols-1),1-v/(rows-1))
 }
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const u=Math.min(i1,i0+i*stride),v=Math.min(j1,j0+j*stride)
  vertex(u,v,terrain.at(u,v))
 }
 // A narrow gully may cross a cell edge even when its diagonal is accurate.
 // Reuse the same measured midpoint on both sides of a split. The outside
 // edges keep their original spacing for the neighbouring fine tiles.
 const midpoints=new Map()
 const tolerance=12
 function edge(a,b,u,v){
  const y=terrain.at(u,v)
  if(Math.abs(y-(pos[3*a+1]+pos[3*b+1])*.5)<=tolerance)return
  const key=v*cols+u
  if(!midpoints.has(key)){
   midpoints.set(key,pos.length/3)
   vertex(u,v,y)
  }
  return midpoints.get(key)
 }
 for(let j=1;j<=m;j++)for(let i=1;i<=n;i++){
  const se=j*(n+1)+i,sw=se-1,ne=se-n-1,nw=ne-1
  if(stride===4&&i0+i*stride<=i1&&j0+j*stride<=j1){
   const u=i0+i*stride-2,v=j0+j*stride-2
   const y=terrain.at(u,v)
   const westMid=i>1?edge(nw,sw,u-2,v):undefined
   const southMid=j0+(j+1)*stride<=j1?edge(sw,se,u,v+2):undefined
   const eastMid=i0+(i+1)*stride<=i1?edge(ne,se,u+2,v):undefined
   const northMid=j>1?edge(nw,ne,u,v-2):undefined
   if(westMid||southMid||eastMid||northMid||Math.abs(y-(pos[ne*3+1]+pos[sw*3+1])*.5)>tolerance){
    const center=pos.length/3
    vertex(u,v,y)
    let last=nw
    for(const next of [westMid,sw,southMid,se,eastMid,ne,northMid,nw]){
     if(next===undefined)continue
     indices.push(last,next,center)
     last=next
    }
    continue
   }
   // Both diagonals cost two faces. Choose the one that better follows
   // the nine interior 20 m samples without moving the shared tile edges.
   const a=pos[nw*3+1],b=pos[sw*3+1],c=pos[ne*3+1],d=pos[se*3+1]
   if(Math.abs(y-(a+d)*.5)<=tolerance){
    let original=0,alternate=0
    for(let x=1;x<4;x++)for(let z=1;z<4;z++){
     const sample=terrain.at(u+x-2,v+z-2)
     const current=x+z<=4?a*(4-x-z)+b*z+c*x:d*(x+z-4)+b*(4-x)+c*(4-z)
     const flipped=x<=z?a*(4-z)+b*(z-x)+d*x:a*(4-x)+c*(x-z)+d*z
     original+=(sample-current*.25)**2
     alternate+=(sample-flipped*.25)**2
    }
    if(alternate<original){
     indices.push(nw,sw,se,nw,se,ne)
     continue
    }
   }
  }
  indices.push(nw,sw,ne,ne,sw,se)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 // Only the fine edge abutting a coarse tile is adjusted. Use the last
 // actual vertex of the tile for the short final row of the survey.
 function stitch(attribute,start,count,delta){
  const a=new T.Vector3(),b=new T.Vector3(),value=new T.Vector3()
  for(let i=0;i<count;i+=4){
   const end=Math.min(i+4,count)
   a.fromBufferAttribute(attribute,start+i*delta)
   b.fromBufferAttribute(attribute,start+end*delta)
   for(let j=i+1;j<end;j++){
    value.lerpVectors(a,b,(j-i)/(end-i))
    attribute.setXYZ(start+j*delta,value.x,value.y,value.z)
   }
  }
 }
 function matchEdges(attribute){
  if(left)stitch(attribute,0,m,n+1)
  if(right)stitch(attribute,n,m,n+1)
  if(northEdge)stitch(attribute,0,n,1)
  if(southEdge)stitch(attribute,m*(n+1),n,1)
 }
 matchEdges(g.attributes.position)
 g.computeVertexNormals()
 // On shared vertices use the gradient on both sides of the boundary.
 // This avoids a lighting seam when the neighbouring tiles differ in size.
 const normal=g.attributes.normal
 function smoothEdge(i,j){
  const u=Math.min(i1,i0+i*stride),v=Math.min(j1,j0+j*stride)
  const l=Math.max(0,u-1),r=Math.min(cols-1,u+1)
  const a=Math.max(0,v-1),b=Math.min(rows-1,v+1)
  const dx=(terrain.at(l,v)-terrain.at(r,v))/((r-l)*step)
  const dz=(terrain.at(u,a)-terrain.at(u,b))/((b-a)*step)
  const inv=1/Math.hypot(dx,1,dz)
  normal.setXYZ(j*(n+1)+i,dx*inv,inv,dz*inv)
 }
 for(let i=0;i<=n;i++){smoothEdge(i,0);smoothEdge(i,m)}
 for(let j=1;j<m;j++){smoothEdge(0,j);smoothEdge(n,j)}
 matchEdges(normal)
 if(stride===1)g.userData.grid=[n,m]
 return g
}

// From the city the summit is over 50 km away. The same vertices with every
// fourth grid line keep its outline and still meet the 80 m tiles.
export function distantIndex(n,m){
 const indices=[],stride=4
 for(let j=0;j<m;j+=stride)for(let i=0;i<n;i+=stride){
  const u=Math.min(n,i+stride),v=Math.min(m,j+stride)
  const nw=j*(n+1)+i,ne=j*(n+1)+u,sw=v*(n+1)+i,se=v*(n+1)+u
  indices.push(nw,sw,ne,ne,sw,se)
 }
 return indices
}

import {reliefNoise} from './relief-noise.js?v=206'
import {outcrop} from './crags.js?v=16'
function scree(){
 // A chipped slab shares the outcrop material but only needs 20 triangles.
 const g=new T.IcosahedronGeometry(.5,0)
 const p=g.attributes.position,colors=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  p.setXYZ(i,x+.32*y,y+.23*x,z*(1+.52*x))
  const shade=.76+.25*y
  colors.push(shade,shade,shade)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 return g
}

export function pastukhovRocks(group,art,ground,material){
 const rocks=['outcrop','outcrop1','outcrop2']
 for(const [index,key] of rocks.entries())art.geometry(key,outcrop(index))
 art.geometry('outcropScree',scree())
 art.level('land',2500)
 art.identify('Скалы Пастухова')
 // The outcrops run up the southern slope in narrow, broken bands.
 const stone=['#766f68','#53504e','#92887c','#635e58']
 const snow=[],uv=[],profile=[0,1,.79,.34,0]
 const run=[0,.6,1.1,1.52,1.98]
 for(let i=0;i<114;i++){
  const f=i/113
  const x=-20982-66*f+Math.sin(i*.46)*6,z=63316-474*f
  const side=Math.sin(i*3.27)
  const width=5+7*(.5+.5*Math.cos(i*2.42))
  for(const k of [-1,1]){
   const u=x+side*width*.55+k*6,v=z+Math.cos(i*1.13)*3
   const seed=i*2+k
   const h=3.3+Math.abs(Math.sin(seed*1.29))*6
   const dx=(ground(u+3,v)-ground(u-3,v))/6,dz=(ground(u,v+3)-ground(u,v-3))/6
   const angle=Math.atan2(-dx,dz)+.35*Math.sin(seed*1.39)
   const q=art.place(u,ground(u,v),v,angle)
   const roll=.19*Math.sin(seed*2.34),tilt=-Math.atan(Math.hypot(dx,dz))*.65
   const depth=4.3+2.6*Math.abs(Math.cos(seed*.92))
   q.part(rocks[(i+k+1)%3],0,.09*h,0,width*.91,h,depth,stone[(i+k+1)%4],0,roll,0,tilt)
   const [a,,b]=q.world(1.6*k,0,1.4)
   art.place(a,ground(a,b),b,angle).part(rocks[(i+k+2)%3],0,.09*h,0,width*.55,h*.7,4.5,stone[(i+2)%4],.32*k,-roll,0,tilt)
   // Drift accumulates along the outer flanks of the rock band. Its
   // crest needs to clear neighbouring blocks as well as its own.
   const rise=.65+.85*Math.abs(Math.sin(seed*.57))
   for(let row=0;row<profile.length;row++)for(let col=0;col<profile.length;col++){
    // Both axes run in reverse so the downhill apron faces the sky.
    const t=1-col*.5
    const [baseX,,pz]=q.world(t*width*.92,0,-depth*run[row]+.45*Math.sin(t*3+seed))
    const px=baseX+k*(width+8)*(.8+.2*profile[row])
    const bank=profile[row]*(1-t*t)
    snow.push(px,ground(px,pz)+rise*bank-.18,pz)
    uv.push((px-west)/(east-west),1-(pz-north)/(south-north))
   }
   for(let j=0;j<3;j++){
    const size=(1.6+.9*Math.cos(seed*1.63+j))/(1+j*.47)
    const [px,,pz]=q.world(k*width*(.7+.17*j),0,-depth*(.5+j*.48)+Math.sin(seed+j)*2)
    art.place(px,ground(px,pz),pz,seed*1.23+j).part('outcropScree',0,.09*size,0,size,size*.64,size*.77,stone[(i+j)%4],0,roll)
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(snow,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(snowIndices(snow.length/(3*profile.length**2),profile.length))
 geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,material)
 mesh.name='Эльбрус · Снег у скал Пастухова'
 mesh.receiveShadow=true
 group.add(mesh)
 art.identify('Эльбрус · Западная вершина')
 const [x,z]=summit
 const q=art.place(x,ground(x,z),z)
 for(let i=0;i<13;i++)q.part('stone',Math.sin(i*2.3)*1.15,.24,Math.cos(i*2.3)*1.15,.94,.84,1.3,stone[i%4])
 q.cyl(0,1.66,0,.045,3.28,'#4c5358')
 q.box(.53,2.89,0,1.06,.49,.05,'#bd443b')
 art.identify(null)
}

// Round sharp corners inside the available approach and exit lengths.
// Keep the road ends fixed so adjoining sections meet at their junctions.
// Follow the survey with a continuous ribbon. The Baksan data extends
// well beyond the height grid, so clip at the last in-bounds point.
export function valleyRibbon(points,ground,width,water){
 const vertices=[],indices=[],shades=[]
 const color=new T.Color(water?'#608590':'#676665')
 const trim=new T.Color(water?'#37636b':'#b09e82')
 const samples=[]
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i]
  const length=Math.hypot(u-x,v-z)
  if(!length||ground(x,z)==null)continue
  const end=ground(u,v)==null?T.MathUtils.clamp((east-x)/(u-x),0,1):1
  const count=Math.ceil(length*end/7)
  for(let k=0;k<=count;k++){
   if(!k&&samples.length)continue
   const t=end*k/count
   samples.push([x+(u-x)*t,z+(v-z)*t])
  }
  if(end!==1)break
 }
 if(samples.length<2)return
 for(let i=0;i<samples.length;i++){
  const [x,z]=samples[i]
  const [a,b]=samples[Math.max(0,i-1)],[u,v]=samples[Math.min(i+1,samples.length-1)]
  const length=Math.hypot(u-a,v-b)
  if(!length)continue
  const ax=(v-b)/length,az=(a-u)/length
  const base=vertices.length/3
  for(const offset of [-1,-.86,0,.86,1]){
   const px=Math.min(east,x+ax*offset*width/2),pz=z+az*offset*width/2
   const h=ground(px,pz)??ground(x,z)
   vertices.push(px,h+(Math.abs(offset)===1?-.18:.23),pz)
   const shade=Math.abs(offset)===1?trim:color
   shades.push(shade.r,shade.g,shade.b)
  }
  if(base)for(let j=0;j<4;j++){
   const a=base+j
   indices.push(a-5,a,a-4,a-4,a,a+1)
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

function valley(group,art,ground){
 const colors=['#bea58a','#d8d4c3','#978878','#c7bdac']
 const roofs=['#574c49','#3b5057','#834837','#454644']
 art.level('public',4200)
 for(const [i,[x,z,w,d,a,levels]] of lodges.entries()){
  const h=(levels??(w*d>150?3:1))*3.1
  const base=ground(x,z)
  if(base==null)continue
  const q=art.place(x,base,z,a)
  const district=Math.hypot(x+19250,z-70415)<780||Math.hypot(x+16582,z-71552)<550
  art.identify(district?(x< -18000?'Поляна Азау':'Терскол'):null)
  // Anchor buildings to both the uphill and downhill corners.
  let foot=base-2
  for(const u of [-w/2,w/2])for(const v of [-d/2,d/2]){
   const y=ground(x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a))
   foot=Math.min(foot,y??base)
  }
  q.box(0,(h+foot-base)/2,0,w,h+base-foot,d,colors[i%4])
  q.part('mansard',0,h+.82,0,w+.65,1.8,d+.62,roofs[(i*3)%4])
  for(const side of [-1,1])for(let j=0;j<h/3.1;j++){
   if(!district){
    q.box(0,1.82+3.1*j,d*.5*side,w*.82,1.27,.18,'#394e56')
    continue
   }
   const count=Math.max(1,Math.floor(w/3.4))
   const spacing=w/count
   for(let n=0;n<count;n++){
    const u=(n+.5-count/2)*spacing
    const y=1.82+3.1*j
    const depth=d*.5*side
    q.box(u,y,depth,spacing*.7,1.63,.15,'#e9e0d0')
    q.box(u,y,depth+side*.11,spacing*.61,1.36,.12,'#394e56',0,0,(j+n+i)%4===0?2:1)
    q.box(u,y,depth+side*.19,.07,1.4,.08,'#dfd4c8')
    if(j&&n%2===1&&w>11){
     q.box(u,y-.94,depth+side*.61,spacing*.86,.14,1.17,'#55443a')
     q.box(u,y-.5,depth+side*1.18,spacing*.86,.77,.09,'#775941')
    }
   }
  }
 }
 art.identify(null)
 const channel=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:24})
 const road=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 for(const [kind,points] of valleyPaths){
  const water=kind==='river',w=water?8:kind==='primary'?7.2:4
  const geometry=valleyRibbon(water?points:roundRibbon(points,w),ground,w,water)
  if(!geometry)continue
  const mesh=new T.Mesh(geometry,water?channel:road)
  mesh.name=water?'Река · Баксанское ущелье':'Дорога · Баксанское ущелье'
  group.add(mesh)
 }
 art.level('trees',1650)
 for(let i=0;i<forest.length;i+=2){
  const x=forest[i],z=forest[i+1]
  const y=ground(x,z)
  if(y>1980||y<1030)continue
  const h=13+4*Math.sin(i*.73)
  const q=art.place(x,y,z)
  art.conifer(q,h,i/2)
  if(i%6===0){
   q.part('hedge',1.4,.45,-1.5,1.7,1.15,1.8,'#608043')
  }
 }
}

function snowIndices(capacity,side){
 const indices=[]
 for(let k=0;k<capacity;k++)for(let j=1;j<side;j++)for(let i=1;i<side;i++){
  const a=k*side*side+j*side+i
  indices.push(a-side-1,a-1,a-side,a-side,a-1,a)
 }
 return indices
}

// Small wind-scoured ridges are local visual detail, never part of the
// survey used by the altimeter, flight clearance or the pedestrian routes.
export function glacierDetail(group,ground,material){
 const radius=430,spacing=22,capacity=384
 const profile=[0,.43,1,.21,0],side=profile.length
 const positions=new Float32Array(capacity*side*side*3)
 const uv=new Float32Array(capacity*side*side*2)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
 geometry.setAttribute('uv',new T.BufferAttribute(uv,2).setUsage(T.DynamicDrawUsage))
 geometry.setIndex(snowIndices(capacity,side))
 geometry.setDrawRange(0,0)
 const mesh=new T.Mesh(geometry,material??new T.MeshLambertMaterial({color:0xf2f4f6}))
 mesh.name='Эльбрус · Снежные гребни'
 mesh.receiveShadow=true
 mesh.frustumCulled=false
 mesh.visible=false
 group.add(mesh)
 const rand=(i,j)=>{
  const n=Math.sin(i*43.63+j*21.87)*18451.7
  return n-Math.floor(n)
 }
 let lastX=Infinity,lastZ=Infinity
 return camera=>{
  const {x,y,z}=camera.position
  // Keep the detail on the upper glacier, away from the Baksan roads,
  // lodges, pistes, lifts and the walkable summit plateau.
  if(x< -25500||x> -18000||z<58500||z>65250||y-ground(x,z)>850){
   mesh.visible=false
   return
  }
  mesh.visible=true
  if(Math.hypot(x-lastX,z-lastZ)<45)return
  lastX=x;lastZ=z
  const patches=[]
  for(let i=Math.floor((x-radius)/spacing);i<=Math.ceil((x+radius)/spacing);i++){
   for(let j=Math.floor((z-radius)/spacing);j<=Math.ceil((z+radius)/spacing);j++){
    const seed=rand(i,j)
    if(seed<.6)continue
    const u=(i+.2+.6*seed)*spacing,v=(j+.2+.6*rand(j,i))*spacing
    const distance=Math.hypot(u-x,v-z)
    if(distance>radius||v<59000||v>64700||u< -25000||u> -18500)continue
    if(Math.hypot(u-summit[0],v-summit[1])<90||Math.hypot(u+21340,v-61480)<90)continue
    const h=ground(u,v)
    if(h<3260)continue
    const dx=(ground(u+6,v)-ground(u-6,v))/12
    const dz=(ground(u,v+6)-ground(u,v-6))/12
    const slope=Math.hypot(dx,dz)
    if(!(slope>.15&&slope<1.05))continue
    patches.push({i,j,u,v,dx,dz,slope,distance,seed})
   }
  }
  patches.sort((a,b)=>a.distance-b.distance)
  const count=Math.min(capacity,patches.length)
  const reach=patches[capacity]?.distance??radius
  let cursor=0
  for(let k=0;k<count;k++){
   const {i,j,u,v,dx,dz,slope,distance,seed}=patches[k]
   // The crest follows the contour, with a softer windward shoulder
   // and a shorter lee face. Sample the ground at every vertex to wrap
   // the entire rim under the surrounding snow even across a DEM seam.
   const direction=Math.atan2(dz,dx)+.52*(rand(i+4,j)-.5)
   const a=Math.cos(direction),b=Math.sin(direction)
   const length=5+6*rand(i,j+19),width=2.8+2.4*rand(i+16,j)
   const rise=(.45+1.05*seed)*T.MathUtils.smoothstep(slope,.15,.68)
   const fade=1-T.MathUtils.smoothstep(distance,reach*.64,reach)
   for(let row=0;row<side;row++)for(let col=0;col<side;col++){
    const t=col/2-1,s=row/2-1
    const along=t*length
    const cross=(s+.15*Math.sin(t*3+seed*6))*width
    const px=u+along*b+cross*a,pz=v-along*a+cross*b
    const shape=profile[row]*(1-t*t)*(.8+.34*rand(i+col,j+row))
    const height=ground(px,pz)+rise*shape*fade-.18
    positions[cursor]=px;positions[cursor+1]=height;positions[cursor+2]=pz
    // Keep the satellite pattern continuous across the base of each ridge.
    const texel=cursor/3*2
    uv[texel]=(px-west)/(east-west)
    uv[texel+1]=1-(pz-north)/(south-north)
    cursor+=3
   }
  }
  geometry.setDrawRange(0,count*(side-1)**2*6)
  for(const attribute of [geometry.attributes.position,geometry.attributes.uv]){
   attribute.clearUpdateRanges()
   attribute.addUpdateRange(0,cursor/3*attribute.itemSize)
   attribute.needsUpdate=true
  }
  geometry.computeVertexNormals()
 }
}

export function buildElbrus(scene,art,terrain,refresh){
 const group=new T.Group()
 const map=new T.TextureLoader().load(new URL('./elbrus.jpg?v=1',import.meta.url).href,refresh)
 group.userData.map=map
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 const material=new T.MeshLambertMaterial({map,side:T.DoubleSide})
 material.onBeforeCompile=s=>{
  s.uniforms.glacier={value:reliefNoise()}
  s.vertexShader='varying vec3 slopePos;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n slopePos=position;')
  s.fragmentShader='uniform sampler2D glacier; varying vec3 slopePos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   // Keep crags and snow ripples legible below the satellite pixel scale.
   vec2 p=slopePos.xz+.39*slopePos.y;
   float distanceM=length(vViewPosition);
   float fade=1.-smoothstep(90.,1100.,distanceM);
   float ridgeFade=1.-smoothstep(400.,3100.,distanceM);
   vec2 cell=floor(p*4.);
   float noise=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))))-.5;
   float ripple=sin(p.x*.43+sin(p.y*.24))*cos(p.y*.36);
   // Wind-carved snow and dark seams mark the steepest faces of the glacier.
   float grain=texture2D(glacier,p/140.).r-.5;
   float ridge=texture2D(glacier,p/36.).r-.5;
   float steep=1.-abs(inverseTransformDirection(normal,viewMatrix).y);
   float ice=smoothstep(2200.,3300.,slopePos.y);
   float seam=texture2D(glacier,(p+vec2(1.,.54)*slopePos.y)/490.).r;
   float crevice=smoothstep(.57,.72,seam+.1*ridge)*smoothstep(.06,.28,steep);
   outgoingLight*=1.+fade*(.12*noise+.05*ripple)+ridgeFade*(.34*grain+.19*ridge);
   outgoingLight=mix(outgoingLight,outgoingLight*vec3(.64,.78,.9),crevice*ice*ridgeFade);
   float snowline=smoothstep(1950.,3200.,slopePos.y);
   outgoingLight+=diffuseColor.rgb*mix(.7,.12,snowline);
   outgoingLight+=vec3(.018,.026,.015)*(1.-snowline);
   // The broad ice flow remains visible after the close ripples fade.
   // Mipmaps filter the finer grains on the far side of the mountain.
   float distant=smoothstep(600.,3100.,distanceM)*(1.-smoothstep(17000.,37000.,distanceM));
   if(distant>.001){
    vec2 flow=vec2(dot(p,vec2(.82,-.57)),dot(p,vec2(.57,.82)));
    float drift=texture2D(glacier,(flow+vec2(84.,-110.)*seam)/1850.).r-.5;
    float cracks=texture2D(glacier,(flow+vec2(140.,36.)*drift)/vec2(270.,670.)).r-.5;
    float relief=.27*drift+.19*cracks+.12*(seam-.5);
    outgoingLight*=1.+distant*relief*mix(.74,1.,snowline);
    outgoingLight*=1.-.16*crevice*ice*distant;
   }
   #include <opaque_fragment>`)
 }
 // Use 20 m detail across the caldera and the upper glacier, with wider
 // sampling on the distant valleys. Match the outermost grid at the seams.
 const detailed=[]
 let close=false
 for(let j=(54000-north)/step;j<rows-1;j+=100)for(let i=0;i<cols-1;i+=100){
  const patch=elbrusPatch(terrain,i,j),mesh=new T.Mesh(patch,material)
  if(patch.userData.grid){
   const near=patch.index,far=new T.Uint16BufferAttribute(distantIndex(...patch.userData.grid),1)
   detailed.push({patch,near,far})
   patch.setIndex(far)
  }
  mesh.name='Эльбрус'
  mesh.receiveShadow=true
  group.add(mesh)
 }
 scene.add(group)
 pastukhovRocks(group,art,terrain.surface,material)
 valley(group,art,terrain.surface)
 const snow=glacierDetail(group,terrain.surface,material)
 const lifts=cableways(group,art,terrain.surface)
 const life=elbrusLife(group,art,terrain.surface,refresh)
 group.userData.active=false
 group.userData.update=(time,cam,on,people,season,night,day)=>{
  snow(cam)
  const {x,z}=cam.position
  // The detailed tiles end 14 km before this radius.
  const approaching=Math.hypot(x+19000,z-66000)<26000
  if(approaching!==close){
   close=approaching
   for(const {patch,near,far} of detailed)patch.setIndex(close?near:far)
  }
  group.userData.active=x> -25500&&x< -10500&&z>61000&&z<77000&&cam.position.y<9500
  if(group.userData.active)lifts(time)
  life(time,cam.position,on,people,season,night,day,group.userData.active)
 }
 return group
}

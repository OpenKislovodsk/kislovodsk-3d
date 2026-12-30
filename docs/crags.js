import * as T from './three.module.min.js'
import {reliefNoise} from './relief-noise.js?v=206'
import {roadAt} from './jily.js?v=37'

const {cos,sin,hypot,floor,fround,PI}=Math
const {smoothstep}=T.MathUtils

// Cross sections of a fractured slab, a sharp crest and a stepped ledge.
// Each uses the same closed topology, with different fold positions and
// elevations. The side walls share the exact rim vertices with the cap.
const profiles=[
 {stations:[-.75,-.14,0,.13,.77],heights:[.24,.5,.1,.47,.23]},
 {stations:[-.76,-.41,-.18,.24,.74],heights:[.16,.41,.69,.35,.13]},
 {stations:[-.78,-.26,.22,.39,.76],heights:[.22,.52,.48,.21,.13]}
]
export function outcrop(seed=0){
 const points=[],colors=[]
 const rand=(i,j)=>noise(i+seed*47,j+seed*19)
 const {stations,heights}=profiles[seed%profiles.length]
 const tilt=.35*(rand(1,82)-.5)
 const skew=.48*(rand(43,5)-.5)
 const top=[]
 for(let row=0;row<3;row++){
  const line=[]
  const crack=(rand(row,32)-.5)*.38+skew*(row-1)
  const span=row===1?1:.67+.32*rand(row,23)
  for(let col=0;col<5;col++){
   const i=row*5+col
   const x=crack+span*stations[col]+.1*(rand(i,6)-.5)
   const z=(row-1)*(.47+.43*rand(i,3))+.24*(rand(i,7)-.5)+.13*x
   const y=heights[col]+tilt*z+.14*(rand(i,4)-.5)+.09*(rand(row,19)-.5)
   line.push([x,y,z])
  }
  top.push(line)
 }
 const rim=[...top[0],top[1][4],...top[2].slice().reverse(),top[1][0]]
 // Keep the horizontal offset smaller than the narrow joints in the
 // rim. A wider overhang can fold the side faces back into the slab.
 const ledge=rim.map(([x,y,z],i)=>{
  const cut=1.04+.09*rand(i,8)
  return [x*cut+.04,y-.16-.08*rand(i,10),z*cut]
 })
 const bed=ledge.map(([x,y,z],i)=>{
  const fault=.94+.11*rand(i,11)
  // Follow the low points of the fracture instead of letting the bed
  // rise past the ledge at the ends of a deep crack.
  const height=Math.min(y-.17,-.13+.16*rand(i,12))
  return [x*fault-.05,height,z*fault]
 })
 const base=bed.map(([x,,z],i)=>[x*.85,-.8-.14*rand(i,13),z*.85])
 function face(a,b,c,shade){
  points.push(...a,...b,...c)
  // Darken the contact with the slope and leave the weathered tops pale.
  for(const p of [a,b,c]){
   const light=shade*(.72+.28*smoothstep(p[1],-.18,.38))
   colors.push(light,light,light)
  }
 }
 for(let row=0;row<2;row++)for(let col=0;col<4;col++){
  const a=top[row][col],b=top[row][col+1],c=top[row+1][col+1],d=top[row+1][col]
  // Darken the recessed faces, keeping the exposed crest lit.
  const shade=.9+.17*rand(row,col+17)
  const cut=heights[col+1]-heights[col]
  face(a,c,b,shade-.46*Math.max(0,-cut))
  face(a,d,c,shade-.38*Math.max(0,cut))
 }
 const layers=[base,bed,ledge,rim]
 for(let i=0;i<rim.length;i++){
  const next=(i+1)%rim.length
  for(let j=1;j<layers.length;j++){
   const a=layers[j-1][i],b=layers[j-1][next],c=layers[j][next],d=layers[j][i]
   const shade=[.6,.67,.89,1][j]+.18*(rand(i,j+20)-.5)
   face(a,c,b,shade);face(a,d,c,shade*.92)
  }
  face(base[i],base[next],[0,-.96,0],.49)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 g.userData.seam=bed
 return g
}

// Fragments are much smaller than the exposed beds. A flattened, chipped
// profile keeps the additional instances to twenty faces per stone.
function rubble(){
 const geometry=new T.IcosahedronGeometry(1)
 const p=geometry.attributes.position
 const colors=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const cut=1+.18*sin(7*x+3*z+4*y)
  p.setXYZ(i,x*cut+.18*y,y*.81,z*cut)
  colors.fill(.81+.23*y,3*i,3*i+3)
 }
 geometry.setAttribute('color',new T.BufferAttribute(colors,3))
 geometry.computeVertexNormals()
 return geometry
}

// Share the mountain projection and its directional lighting with the
// exposed slabs so that a stratum continues through the contact line.
export const cliffProjection=`
 vec3 cliffSurface(vec3 p,vec3 n,float rangeM,float broad,float variation,vec2 fieldUV,out vec3 face){
  float nearWeight=1.-smoothstep(60.,420.,rangeM);
  vec3 weights=pow(abs(n),vec3(4.));
  weights/=max(.001,dot(weights,vec3(1.)));
  // Drift the bedding with the local geology across tile and mesh
  // boundaries. The oblique scree sample has a different repeat period.
  vec3 q=p/21.;
  q.xz+=vec2(.52,-.42)*variation+vec2(.73,.46)*broad;
  q.y+=.082*q.x-.037*q.z+.27*broad+.13*variation;
  face=texture2D(cliffColor,q.zy).rgb*weights.x+
            texture2D(cliffColor,q.xz).rgb*weights.y+
            texture2D(cliffColor,q.xy).rgb*weights.z;
  vec3 scree=texture2D(stoneMap,fieldUV/39.).rgb;
  float weathering=smoothstep(-.28,.27,broad+.65*variation);
  vec3 stone=mix(scree,face,.49+.21*weathering+.21*nearWeight);
  // Cooler limestone in the Caucasus, with a little warm staining.
  float luma=dot(stone,vec3(.22,.69,.09));
  stone=mix(stone,vec3(luma)*vec3(.94,.99,1.10),.59);
  // Transform each normal sample into the corresponding world plane.
  // Apply only the change in direct light; shadows stay on the surface.
  vec2 side=texture2D(cliffNormal,q.zy).xy-.5;
  vec2 front=texture2D(cliffNormal,q.xy).xy-.5;
  vec2 top=texture2D(cliffNormal,q.xz).xy-.5;
  vec3 bump=vec3(0.,side.y,side.x)*weights.x+
            vec3(front.x,front.y,0.)*weights.z+
            vec3(top.x,0.,top.y)*weights.y;
  float pores=0.;
  #if NUM_DIR_LIGHTS > 0
   vec3 sunDir=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
   vec3 roughNormal=normalize(n+1.32*bump);
   pores=clamp(dot(roughNormal-n,sunDir),-.38,.38);
  #endif
  stone*=clamp(1.14+.49*broad+.27*variation+pores*nearWeight,.62,1.6);

  // Thin calcite seams follow the local dip. Let fractured and weathered
  // patches interrupt them, and fade subpixel seams before they alias.
  float phase=q.y*6.1+.24*q.z+2.4*scree.r+1.6*face.g+1.52*variation+2.7*bump.y;
  float footprint=fwidth(phase);
  float seam=abs(fract(phase)-.5);
  float width=.012+.03*weathering;
  float vein=(1.-smoothstep(width,width+footprint+.012,seam))*
             (1.-smoothstep(.055,.19,footprint));
  float exposed=smoothstep(.49,.76,.36*weathering+1.1*face.r+.26*bump.y-.23*scree.g);
  stone+=vec3(.08,.075,.06)*vein*exposed*nearWeight;

  // One close sample supplies chips and pores underfoot. Rotate its
  // projection away from the large beds so identical cuts never stack.
  float close=1.-smoothstep(18.,135.,rangeM);
  if(close>.01){
   vec2 chips=vec2(dot(p,vec3(.79,.12,.57)),dot(p,vec3(-.28,.94,.26)));
   chips+=vec2(.16,-.13)*(face.r-scree.g);
   vec3 grit=texture2D(stoneMap,chips/3.7).rgb;
   float grain=dot(grit,vec3(.22,.69,.09))-dot(scree,vec3(.22,.69,.09));
   stone*=clamp(1.+close*(1.64*grain+.21*dot(bump,vec3(.37,.56,.71))),.64,1.46);
  }
  return stone;
 }
`

const cliffDetail=`
 uniform sampler2D cliffColor,cliffNormal,stoneMap;
 uniform float cliffReady,detailReady;
 varying vec3 bedNormal;
 ${cliffProjection}
 vec3 bedSurface(vec3 p,vec3 n,float rangeM){
  vec2 xy=p.xz+p.y*vec2(.41,-.34);
  float broad=texture2D(rockNoise,xy/1080.).r-.5;
  float variation=texture2D(rockNoise,(xy+vec2(21.,-17.)*broad)/190.).r-.5;
  vec2 fieldUV=mat2(.78,.63,-.63,.78)*(p.xz+vec2(9.,-6.)*variation);
  vec3 face;
  return cliffSurface(p,n,rangeM,broad,variation,fieldUV,face);
 }
`

export function rockMaterial(coverage,imagery){
 const material=new T.MeshLambertMaterial({vertexColors:true})
 // Static outcrops and the camera-relative beds need distinct shader programs.
 material.customProgramCacheKey=()=>imagery?(coverage?'textured-beds':'textured-rock'):coverage?'moving-beds':'fixed-rock'
 material.onBeforeCompile=shader=>{
  shader.uniforms.rockNoise=imagery?.landGrain??{value:reliefNoise()}
  if(imagery){
   const {cliffColor,cliffNormal,cliffReady,stoneMap,detailReady}=imagery
   Object.assign(shader.uniforms,{cliffColor,cliffNormal,cliffReady,stoneMap,detailReady})
   shader.vertexShader='varying vec3 bedNormal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
     bedNormal=normalize(instanceMatrix[1].xyz);
    #endif
   `)
   shader.fragmentShader=shader.fragmentShader.replace('void main() {',cliffDetail+'\nvoid main() {')
  }
  if(coverage){
   // Distant beds recede into their anchor points instead of disappearing
   // at a hard altitude threshold. Static outcrops use the unscaled material.
   shader.uniforms.bedCoverage=coverage
   shader.vertexShader='uniform vec2 bedCoverage;\nattribute float bedInset;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
     // Lower the skirt vertically, without moving the exposed crest
     // sideways when the slope changes abruptly under the slab.
     if(bedInset>0. && position.y<.16){
      mat3 axes=mat3(instanceMatrix);
      vec3 lengths=vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]));
      vec3 vertical=vec3(axes[0].y,axes[1].y,axes[2].y)/lengths;
      transformed-=vertical*(bedInset*(1.-smoothstep(.03,.16,position.y)));
     }
     float rangeToBed=length(cameraPosition.xz-instanceMatrix[3].xz);
     transformed*=bedCoverage.x*(1.-smoothstep(.72*bedCoverage.y,bedCoverage.y,rangeToBed));
    #endif
   `)
  }
  shader.fragmentShader='uniform sampler2D rockNoise;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 rockPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
   vec2 coordinates=rockPoint.xz+rockPoint.y*vec2(.45,.84);
   float grain=texture2D(rockNoise,coordinates/8.).r-.5;
   float faults=texture2D(rockNoise,coordinates/38.).r-.5;
   float strength=1.-smoothstep(90.,690.,length(vViewPosition));
   float upper=smoothstep(.18,.87,inverseTransformDirection(normal,viewMatrix).y);
   float frost=upper*smoothstep(.05,.33,grain+faults*.7)*smoothstep(2350.,3550.,rockPoint.y);
   ${imagery?`
   if(cliffReady>=1.&&detailReady>=1.){
    vec3 faceNormal=inverseTransformDirection(normal,viewMatrix);
    vec3 projection=${coverage?'normalize(mix(bedNormal,faceNormal,.17+.33*upper))':'faceNormal'};
    vec3 rock=bedSurface(rockPoint,projection,length(vViewPosition));
    // Preserve the occlusion painted into the creases of each profile.
    // The cool, bright instance tint denotes exposed patches of snow.
    float snowCover=${coverage?'smoothstep(.34,.7,diffuseColor.b)':'0.'};
    vec3 incident=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)/max(diffuseColor.rgb,vec3(.032));
    vec3 stoneLight=rock*incident*clamp(.52+2.*diffuseColor.g,.64,1.13);
    ${coverage?'':'stoneLight*=vec3(1.34,1.23,1.12)*clamp(.7+diffuseColor.g,.74,1.15);'}
    outgoingLight=mix(outgoingLight,stoneLight,(1.-snowCover)*.92);
   }
   `:''}
   // Textured beds already contain the close rock grain in the shared
   // projection. Keep the original procedural detail as a fallback.
   ${imagery?'else':''}{
    outgoingLight*=1.+strength*(.65*grain+.67*faults);
    float close=1.-smoothstep(16.,230.,length(vViewPosition));
    if(close>.01){
     vec3 rockNormal=abs(normal*mat3(viewMatrix));
     vec2 plane=rockNormal.y>.62?rockPoint.xz:
      vec2(rockNormal.x>rockNormal.z?rockPoint.z:rockPoint.x,rockPoint.y);
     float pit=texture2D(rockNoise,plane/2.1).r;
     float flake=texture2D(rockNoise,plane/6.5).r;
     float vein=abs(fract(.63*plane.y+.31*plane.x+.83*flake)-.5);
     float line=(1.-smoothstep(.015,.095,vein))*(1.-smoothstep(.09,.46,fwidth(vein)));
     float moss=smoothstep(.52,.72,grain+.5)*smoothstep(.36,.64,upper)*(1.-smoothstep(1250.,2150.,rockPoint.y));
     outgoingLight*=1.+close*(.65*(pit-.5)+.56*(flake-.5)-.25*line);
     outgoingLight=mix(outgoingLight,outgoingLight*vec3(.76,.94,.62),moss*close);
    }
   }
   outgoingLight+=reflectedLight.indirectDiffuse*frost*.32;
   #include <opaque_fragment>`)
 }
 return material
}

function noise(i,j){
 const n=sin(i*12.9898+j*78.233)*43758.5453
 return n-floor(n)
}

function nearRoad(x,z){
 // Road sections are indexed in 100 m cells. A sample near the cell
 // boundary can also overlap a shoulder in the adjacent cell.
 const u=x-floor(x/100)*100,v=z-floor(z/100)*100
 const dx=u<18?-18:u>82?18:0,dz=v<18?-18:v>82?18:0
 return roadAt(x,z,18,true)||dx&&roadAt(x+dx,z,18,true)||
  dz&&roadAt(x,z+dz,18,true)||dx&&dz&&roadAt(x+dx,z+dz,18,true)
}

// Visual detail only. Keep the measured mesh, especially its seams and
// road grades, as the sole surface used by all movement and height queries.
export function crags(scene,height,compact=false,imagery){
 const spacing=compact?34:23,radius=compact?450:680,capacity=compact?220:850
 const coverage={value:new T.Vector2(1,radius)}
 const material=rockMaterial(coverage,imagery)
 function batch(geometry,name){
  const mesh=new T.InstancedMesh(geometry,material,capacity)
  geometry.setAttribute('bedInset',new T.InstancedBufferAttribute(new Float32Array(capacity),1))
  mesh.name=name
  mesh.count=0
  mesh.visible=false
  mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh)
  return mesh
 }
 const beds=[0,1,2].map(seed=>batch(outcrop(seed),'Скальные выходы'))
 const chips=batch(rubble(),'Осыпь')
 const meshes=[...beds,chips]
 const block=new T.Object3D(),normal=new T.Vector3(),up=new T.Vector3(0,1,0)
 const stone=new T.Color(),layer=new T.Color(),snow=new T.Color('#dbe3e6')
 const maxScreeSlope=1.65
 const support=new T.Vector3()
 // Give each fragment its own ground contact, including at changes of
 // pitch. A single projection from the parent slab would leave gaps.
 function scatter({i,j,u,v,dx,dz,slope,depth,color},limit){
  const n=3+floor(noise(i-2,j+6)*4)
  const reach=depth/Math.sqrt(1+slope*slope)
  for(let k=0;k<n&&chips.count<limit;k++){
   const t=(k+1)/n
   const run=reach*(.64+t*.68)+depth*.34*t
   const side=(noise(i+7*k,j+4)-.5)*depth*(.83+t)
   const x=fround(u-(dx*run+dz*side)/slope),z=fround(v-(dz*run-dx*side)/slope)
   const y=height(x,z)
   if(!Number.isFinite(y)||nearRoad(x,z))continue
   const gx=(height(x+1,z)-height(x-1,z))*.5,gz=(height(x,z+1)-height(x,z-1))*.5
   if(!(hypot(gx,gz)<maxScreeSlope))continue
   const size=Math.max(.49,Math.min(1.65,depth*(.35-.19*t)*(.68+.55*noise(i,j+k))))
   normal.set(-gx,1,-gz).normalize()
   block.quaternion.setFromUnitVectors(up,normal)
   block.rotateY(PI*noise(j-k,i))
   block.position.set(x,y-.18,z)
   block.scale.set(size,size*.79,size*.71)
   block.updateMatrix()
   chips.setMatrixAt(chips.count,block.matrix)
   chips.setColorAt(chips.count++,stone.copy(color).multiplyScalar(.76+.25*noise(i+k,j)))
  }
 }

 // Extend steep faces laterally along their contour. The outer block has
 // its own elevation and normal, so a fold in the DEM does not leave it
 // suspended at the height of the main block.
 function bed({u,v,h,dx,dz,slope},width,depth,direction,dip,variant,color){
  normal.set(-dx,1,-dz).normalize()
  block.quaternion.setFromUnitVectors(up,normal)
  block.rotateY(Math.atan2(dx,dz)+direction)
  block.rotateX(dip)
  block.position.set(u,h-.18,v)
  // A cliff exposes a thin stratum. Keep the contour span, but reduce
  // the projection along the surface normal as the face gets steeper.
  const relief=.94-.54*smoothstep(slope,1.35,2.6)
  block.scale.set(width,depth*relief,depth)
  block.updateMatrix()
  const mesh=beds[variant]
  // A broad slope normal can span two different terrain triangles.
  // Sample the lower seam so the exposed ledge meets the ground.
  let inset=0
  for(const p of mesh.geometry.userData.seam){
   support.fromArray(p).applyMatrix4(block.matrix)
   const ground=height(support.x,support.z)
   if(Number.isFinite(ground))inset=Math.max(inset,support.y-ground+.15)
  }
  mesh.geometry.attributes.bedInset.setX(mesh.count,Math.min(inset,depth*1.25))
  mesh.setMatrixAt(mesh.count,block.matrix)
  mesh.setColorAt(mesh.count++,color)
 }

 function extend({i,j,u,v,dx,dz,h,slope,width,depth,variant,direction,dip},side){
  const scale=.8+.23*noise(i+side,j+17)
  // Deeply fractured slabs have narrow tips. Increase the overlap on
  // cliffs so a change in pitch does not expose a gap between them.
  const reach=width*(1+scale)*(.48-.08*smoothstep(slope,1.35,1.9))
  // Stagger the neighbouring beds along the fall line while keeping
  // their long axes on the same contour.
  const drift=depth*.58*(noise(i+side,j+28)-.5)/Math.max(1,slope)
  const x=fround(u+(side*dz*reach+dx*drift)/slope),z=fround(v+(dz*drift-side*dx*reach)/slope)
  const y=height(x,z)
  if(!Number.isFinite(y)||Math.abs(y-h)>depth*.52||nearRoad(x,z))return false
  const gx=(height(x+4,z)-height(x-4,z))*.125,gz=(height(x,z+4)-height(x,z-4))*.125
  const gradient=hypot(gx,gz)
  // Reject opposite faces and changes of direction greater than 27 degrees.
  if(!(gradient>.5&&gradient<3.2&&dx*gx+dz*gz>.89*slope*gradient))return false
  // Adjacent blocks must not repeat the same fracture pattern.
  const nextVariant=(variant+1+floor(noise(i+17,j-31+side)*(beds.length-1)))%beds.length
  layer.copy(stone).multiplyScalar(.93+.12*noise(i+side,j+7))
  // Keep the same bedding direction across the fracture. A small change
  // in tilt breaks the surface without turning the next slab end over end.
  const next={i:i+side*11,j:j+7,u:x,v:z,h:y,dx:gx,dz:gz,slope:gradient,
   width:width*scale,depth:depth*scale,variant:nextVariant,
   direction:direction+.12*(noise(i+side,j-18)-.5),dip:dip+.08*(noise(i+side,j+15)-.5)}
  bed(next,next.width,next.depth,next.direction,next.dip,nextVariant,layer)
  return next
 }

 let lastX=Infinity,lastZ=Infinity,lastSeason
 return (camera,season)=>{
  const {x,y,z}=camera.position
  // In town use only the surveyed cliffs. High views use the original DEM.
  const altitude=x> -12000&&z<7000?radius:y-height(x,z)
  coverage.value.x=1-smoothstep(altitude,.64*radius,radius)
  if(coverage.value.x<=0){
   for(const mesh of meshes)mesh.visible=false
   return
  }
  for(const mesh of meshes)mesh.visible=true
  if(lastSeason===season&&hypot(x-lastX,z-lastZ)<spacing*2.5)return
  lastX=x;lastZ=z;lastSeason=season
  for(const mesh of meshes)mesh.count=0
  const slopes=[],fans=[]
  // Reserve part of the shared budget for the closest scree fans.
  const bedLimit=Math.floor(capacity*.78)
  const minX=floor((x-radius)/spacing),maxX=floor((x+radius)/spacing)
  const minZ=floor((z-radius)/spacing),maxZ=floor((z+radius)/spacing)
  for(let i=minX;i<=maxX;i++)for(let j=minZ;j<=maxZ;j++){
   const seed=noise(i,j)
   const u=fround(spacing*(i+.15+.7*seed)),v=fround(spacing*(j+.15+.7*noise(j,i)))
   const distance=hypot(u-x,v-z)
   if(distance>=radius||seed<.32)continue
   const h=height(u,v)
   if(!Number.isFinite(h)||h<360)continue
   const dx=(height(u+8,v)-height(u-8,v))/16
   const dz=(height(u,v+8)-height(u,v-8))/16
   const slope=hypot(dx,dz)
   if(!(slope>.56&&slope<3.2)||nearRoad(u,v))continue
   // Sparse, broken ribs instead of a uniform cover of loose stones.
   const band=sin(u*.017+v*.011+h*.065)+.54*cos(v*.026-u*.022)
   if(band<-.25&&slope<1.1)continue
   const scale=.65+.35*smoothstep(slope,.56,1.2)
   // Prefer sites along the same exposed stratum over isolated blocks.
   const priority=distance*(1+.44*Math.max(0,.65-band))
   slopes.push({i,j,u,v,h,dx,dz,slope,seed,scale,band,distance,priority})
  }
  // Select nearest slabs when the view covers an entire steep face. A
  // grid-order cutoff would leave one side of the camera without rocks.
  slopes.sort((a,b)=>a.priority-b.priority)
  let count=0
  // Reserve enough primary sites to keep long faces covered at either LOD.
  let extensions=bedLimit-Math.min(slopes.length,floor(bedLimit*.31))
  for(let k=0;k<slopes.length&&count<bedLimit;k++){
   const {i,j,u,v,h,dx,dz,slope,seed,scale,band,distance}=slopes[k]
   const width=scale*(3.2+5.3*seed),depth=width*(.4+.48*noise(i+31,j))
   const snowline=season==='winter'?1050:season==='spring'?1850:2180
   stone.set(h>1850?'#716d6a':'#897962').multiplyScalar(.8+.31*noise(i,j+12))
   // The high faces carry snow even in summer. Leave exposed ribs on
   // steep pitches and vary the accumulation over the whole stratum.
   const cover=smoothstep(h+band*160,snowline,snowline+560)
   stone.lerp(snow,cover*(.91-.34*smoothstep(slope,.78,1.9)))
   // Slabs with neighbours follow the same stratum more closely.
   const grouped=slope>.68&&depth>1.35
   const direction=(grouped?.17:.54)*(noise(i+6,j+39)-.5)+(seed>.72?PI:0)
   const dip=.18*(noise(i,j+15)-.5)
   const variant=floor(noise(i+17,j-31)*beds.length)
   bed(slopes[k],width,depth,direction,dip,variant,stone)
   count++
   if(grouped){
    const side=noise(i-4,j+6)>.5?1:-1
    // Trace the contour in both directions. Re-sample the slope at
    // each step so a broken ridge can turn or terminate naturally.
    const span=1+floor(3*noise(i,j+14))+Math.round(2*smoothstep(slope,1.2,2.4))
    for(const sign of [side,-side]){
     let site={...slopes[k],width,depth,variant,direction,dip}
     for(let n=0;n<span&&extensions&&count<bedLimit;n++){
      site=extend(site,sign)
      if(!site)break
      count++
      extensions--
     }
    }
   }
   // Loose debris settles on the gentler ground below a rock face.
   if(slope<maxScreeSlope&&distance<radius*.65&&depth>1.45&&noise(i+3,j-23)>.35){
    fans.push({i,j,u,v,dx,dz,slope,depth,color:stone.clone()})
   }
  }
  for(const fan of fans){
   if(chips.count>=capacity-count)break
   scatter(fan,capacity-count)
  }
  for(const mesh of meshes){
   if(!mesh.count)continue
   const inset=mesh.geometry.attributes.bedInset
   inset.clearUpdateRanges()
   inset.addUpdateRange(0,mesh.count)
   inset.needsUpdate=true
   mesh.instanceMatrix.clearUpdateRanges()
   mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
   mesh.instanceMatrix.needsUpdate=true
   mesh.instanceColor.clearUpdateRanges()
   mesh.instanceColor.addUpdateRange(0,mesh.count*3)
   mesh.instanceColor.needsUpdate=true
  }
 }
}
